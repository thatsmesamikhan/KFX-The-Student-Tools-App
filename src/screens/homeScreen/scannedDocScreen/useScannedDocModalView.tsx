import React, { useCallback, useMemo, useRef, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../redux/RootReducer'
import { appendPagesToDoc, deleteDocPage, ScannedDoc, ScannedDocImage } from '../../../redux/slices/ScanDocSlice'
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { ensureCameraPermission, performSaveImages, performSavePdf, performShareImages, performSharePdf, ShareActionType, showToast, timestamp } from '../../../utils/ScanExportUtils'
import { launchScanner } from '@dariyd/react-native-document-scanner'

const useScannedDocModalView = () => {
    const insets = useSafeAreaInsets()
    const navigation = useNavigation<any>()
    const dispatch = useDispatch()

    const { docs, activeDocId } = useSelector((state: RootState) => state.scanDoc)
    const doc: ScannedDoc | undefined = docs.find(d => d.id === activeDocId)

    const [isScanning, setIsScanning] = useState(false)
    const [shareModalVisible, setShareModalVisible] = useState(false)
    const [deletePageModal, setDeletePageModal] = useState(false)
    const [pendingDeletePageId, setPendingDeletePageId] = useState<string | null>(null)
    const [renamePdfVisible, setRenamePdfVisible] = useState(false)
    const [renamePdfDefault, setRenamePdfDefault] = useState('')
    const [renameDocVisible, setRenameDocVisible] = useState(false)
    const [deleteDocModal, setDeleteDocModal] = useState(false)
    const isScanningRef = useRef(false)
    const renamePdfResolveRef = useRef<((name: string | null) => void) | null>(null)

    const imageUris = useMemo(() => doc?.pages.map((p: { uri: any }) => p.uri) ?? [], [doc])

    const headerOpacity = useSharedValue(0)
    const headerTranslateY = useSharedValue(-12)

    React.useEffect(() => {
        headerOpacity.value = withTiming(1, { duration: 400 })
        headerTranslateY.value = withTiming(0, { duration: 400 })
    }, [])

    const headerAnimStyle = useAnimatedStyle(() => ({
        opacity: headerOpacity.value,
        transform: [{ translateY: headerTranslateY.value }],
    }))

    React.useEffect(() => {
        return () => {
            renamePdfResolveRef.current?.(null)
            renamePdfResolveRef.current = null
        }
    }, [])

    const promptPdfName = useCallback((): Promise<string | null> => {
        return new Promise(resolve => {
            renamePdfResolveRef.current = resolve
            setRenamePdfDefault(`ScanX_${timestamp()}`)
            setRenamePdfVisible(true)
        })
    }, [])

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
                msg.includes('User did not share') || msg.includes('cancel') || err?.dismissedAction === true
            if (!isCancelled) {
                showToast('error', 'Export Failed', msg || 'Something went wrong.')
            }
            throw err
        }
    }, [imageUris, promptPdfName])

    const handleAddPages = useCallback(async () => {
        if (isScanningRef.current || !doc) return
        isScanningRef.current = true
        const permitted = await ensureCameraPermission()
        if (!permitted) return

        setIsScanning(true)
        try {
            const result = await launchScanner({ quality: 0.9 })
            if (result.didCancel) return
            if (result.error) {
                showToast('error', 'Scanner Error', result.errorMessage ?? 'An error occurred.')
                return
            }
            const newPages: ScannedDocImage[] = (result.images ?? []).map(
                (img: { uri: string }) => ({
                    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    uri: img.uri,
                    addedAt: Date.now(),
                }),
            )

            if (newPages.length > 0) {
                dispatch(appendPagesToDoc({ docId: doc.id, pages: newPages }))
                showToast('success', `${newPages.length} Page${newPages.length !== 1 ? 's' : ''} Added`)
            } else {
                showToast('info', 'No pages scanned')
            }

        } catch (err: any) {
            showToast('error', 'Scanner Error', err?.message ?? 'Could not launch the scanner.')
        } finally {
            isScanningRef.current = false
            setIsScanning(false)
        }
    }, [doc, dispatch])

    const handleDeletePage = useCallback((pageId: string) => {
        setPendingDeletePageId(pageId)
        setDeletePageModal(true)
    }, [])

    const confirmDeletePage = useCallback(() => {
        if (doc && pendingDeletePageId) {
            if (doc.pages.length === 1) {
                showToast('error', 'Cannot remove the last page')
                setPendingDeletePageId(null)
                setDeletePageModal(false)
                return
            }
            dispatch(deleteDocPage({ docId: doc.id, pageId: pendingDeletePageId }))
            showToast('info', 'Page Removed')
        }
        setPendingDeletePageId(null)
        setDeletePageModal(false)
    }, [doc, pendingDeletePageId, dispatch])

    return {
        doc,
        headerAnimStyle,
        setRenameDocVisible,
        navigation,
        setDeleteDocModal,
        setShareModalVisible,
        dispatch,
        handleDeletePage,
        insets,
        handleAddPages,
        isScanning,
        shareModalVisible,
        handleExportAction,
        renamePdfVisible,
        renamePdfDefault,
        setRenamePdfVisible,
        renamePdfResolveRef,
        deletePageModal,
        setPendingDeletePageId,
        setDeletePageModal,
        confirmDeletePage,
        renameDocVisible,
        deleteDocModal,
    }
}

export default useScannedDocModalView