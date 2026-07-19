import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../../redux/RootReducer"
import React, { useCallback, useMemo, useRef } from "react"
import { addImages, openRenamePdfModal, openShareModal, resetSession, ScannedImage, setScanningState } from "../../../redux/slices/ScanSlice"
import { ensureCameraPermission, performSaveImages, performSavePdf, performShareImages, performSharePdf, ShareActionType, showToast, timestamp } from "../../../utils/ScanExportUtils"
import { launchScanner } from "@dariyd/react-native-document-scanner"
import { saveDoc } from "../../../redux/slices/ScanDocSlice"
import { SCREENS } from "../../../enums"
import useInterstitialAd from "../../../utils/useInterstitialAd"
import { ADS } from "../../../ads/GoogleAds"

const useScanImageViewModal = () => {
    const insets = useSafeAreaInsets()
    const navigation = useNavigation<any>()
    const dispatch = useDispatch()
    const {
        images,
        isScanning,
        shareModalVisible,
        deleteModalVisible,
        renamePdfVisible,
        renamePdfDefault,
    } = useSelector((state: RootState) => state.scan)

    const { showAd } = useInterstitialAd(ADS.INTERSTITIAL)

    const hasPages = images.length > 0
    const imageUris = useMemo(() => images.map(img => img.uri), [images])

    const renamePdfResolveRef = useRef<((name: string | null) => void) | null>(null)

    React.useEffect(() => {
        return () => {
            renamePdfResolveRef.current?.(null)
            renamePdfResolveRef.current = null
        }
    }, [])

    const promptPdfName = useCallback((): Promise<string | null> => {
        return new Promise(resolve => {
            renamePdfResolveRef.current = resolve
            dispatch(openRenamePdfModal(`ScanX_${timestamp()}`))
        })
    }, [dispatch])

    const handleExportAction = useCallback(async (action: ShareActionType) => {
        if (!imageUris.length) {
            showToast('error', 'No pages to export')
            return
        }
        try {
            switch (action) {
                case 'share_pdf':
                    await performSharePdf(imageUris)
                    break
                case 'save_pdf': {
                    const name = await promptPdfName()
                    if (!name) throw Object.assign(new Error('cancel'), { dismissedAction: true })
                    await performSavePdf(imageUris, name)
                    break
                }
                case 'save_images':
                    await performSaveImages(imageUris)
                    break
                case 'share_images':
                    await performShareImages(imageUris)
                    break
            }
        } catch (err: any) {
            const msg = err?.message ?? ''
            const isCancelled =
                msg.includes('User did not share') ||
                msg.includes('cancel') ||
                err?.dismissedAction === true
            if (!isCancelled) {
                showToast('error', 'Export Failed', msg || 'Something went wrong.')
            }
            throw err
        }
    }, [imageUris, promptPdfName])

    const handleScan = useCallback(async () => {
        if (isScanning) return
        const permitted = await ensureCameraPermission()
        if (!permitted) return

        dispatch(setScanningState(true))
        try {
            const result = await launchScanner({ quality: 0.9 })
            if (result.didCancel) return
            if (result.error) {
                showToast('error', 'Scanner Error', result.errorMessage ?? 'An unexpected error occurred.')
                return
            }
            const newImages: ScannedImage[] = (result.images ?? []).map(
                (img: { uri: string }) => ({
                    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    uri: img.uri,
                    addedAt: Date.now(),
                }),
            )
            if (newImages.length > 0) {
                dispatch(addImages(newImages))
                showToast(
                    'success',
                    `${newImages.length} Page${newImages.length !== 1 ? 's' : ''} Added`,
                    'Long-press any page to reorder.',
                )
            } else {
                showToast('info', 'No pages scanned')
            }

        } catch (err: any) {
            showToast('error', 'Scanner Error', err?.message ?? 'Could not launch the scanner.')
        } finally {
            dispatch(setScanningState(false))
        }
    }, [isScanning, dispatch])

    const completeAction = useCallback(() => {
        if (!hasPages || images.length === 0) return
        const defaultTitle = `Scan ${new Date().toLocaleDateString('en-GB', {
            day: '2-digit', month: 'short', year: 'numeric',
        })}`
        dispatch(saveDoc({ pages: images, title: defaultTitle }))

        setTimeout(() => {
            dispatch(resetSession())
        }, 500)
        navigation.navigate(SCREENS.SCANNED_DOC_SCREEN)
    }, [hasPages, images, dispatch, navigation])

    const handleComplete = useCallback(() => {
        if (!hasPages || images.length === 0) return
        showAd(() => completeAction())
    }, [hasPages, images, showAd, completeAction])

    const handleSharePress = useCallback(() => {
        showAd(() => dispatch(openShareModal()))
    }, [showAd, dispatch])

    return {
        hasPages,
        images,
        navigation,
        dispatch,
        handleComplete,
        handleSharePress,
        insets,
        handleScan,
        isScanning,
        shareModalVisible,
        handleExportAction,
        renamePdfVisible,
        renamePdfDefault,
        renamePdfResolveRef,
        deleteModalVisible
    }
}

export default useScanImageViewModal