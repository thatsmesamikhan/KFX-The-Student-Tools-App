import React, { useRef, useState } from 'react'
import { FlatList, Image, Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CustomButton, Label, NavBar, ScreenHeader } from '../../../commons'
import { ACTIVE_OPACITY, COLORS, commonStyles, FONT, hp, wp } from '../../../enums/StyleGuide'
import { useNavigation } from '@react-navigation/native'
import { IMAGES } from '../../../assets/images'
import { CompressedPdfsCard } from '../../../components'
import { pick } from '@react-native-documents/picker';
import { showToast } from '../../../utils/ScanExportUtils'
import { convert } from 'react-native-pdf-to-image';
import { Image as CompressorImage } from 'react-native-compressor';
import { createPdf } from 'react-native-pdf-from-image'
import RNBlobUtil from 'react-native-blob-util';
import { LOTTIES } from '../../../assets/lotties';
import LottieView from 'lottie-react-native'
import { headerData } from '../../../dummy/Dummies'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../redux/RootReducer'
import {
    PickedFile,
    CompressedDoc,
    setSelectedFile,
    setDocPickLoader,
    setIsCompressing,
    setLoadingLabel,
    resetLoadingLabel,
    addCompressedDoc,
    removeCompressedDoc,
} from '../../../redux/slices/CompressorSlice'
import { openPdfFile, sharePdfFile } from '../../../utils/CompressedPdfUtils'
import { ADS } from '../../../ads/GoogleAds'
import useInterstitialAd from '../../../utils/useInterstitialAd'

class CompressionCancelledError extends Error {
    constructor() {
        super('Compression cancelled by user')
        this.name = 'CompressionCancelledError'
    }
}

class CompressionTimeoutError extends Error {
    constructor(label?: string) {
        super(label ? `Compression timed out: ${label}` : 'Compression timed out')
        this.name = 'CompressionTimeoutError'
    }
}

const MAX_FILE_SIZE_BYTES = 40 * 1024 * 1024
const TARGET_BYTES = 1.9 * 1024 * 1024
const MIN_VALID_PDF_BYTES = 500
const QUALITY_FLOOR = 0.04
const DIMENSION_FLOOR = 250
const ADAPTIVE_ROUNDS = 5
const STABLE_FILE_TIMEOUT_MS = 12_000
const IMAGE_COMPRESS_TIMEOUT_MS = 30_000
const INTER_COMPRESSION_DELAY_MS = 400

const CompressorScreen = () => {
    const navigation = useNavigation()
    const dispatch = useDispatch()
    const [isProcessing, setIsProcessing] = useState(false)
    const { showAd } = useInterstitialAd(ADS.INTERSTITIAL)

    const selectedFile = useSelector((state: RootState) => state.compressor.selectedFile)
    const docPickLoader = useSelector((state: RootState) => state.compressor.docPickLoader)
    const isCompressing = useSelector((state: RootState) => state.compressor.isCompressing)
    const loadingLabel = useSelector((state: RootState) => state.compressor.loadingLabel)
    const recentDocs = useSelector((state: RootState) => state.compressor.recentDocs)

    const isCompressingRef = useRef(false)
    const cancelRequestedRef = useRef(false)
    const tempFilesRef = useRef<string[]>([])
    const lastRunFinishedAt = useRef<number>(0)

    const toPlainPath = (uri: string): string =>
        uri.startsWith('file://') ? uri.replace('file://', '') : uri

    const toFileUri = (path: string): string =>
        path.startsWith('file://') ? path : `file://${path}`

    const sleep = (ms: number): Promise<void> =>
        new Promise(resolve => setTimeout(resolve, ms))

    const getFileSizeBytes = async (uri: string): Promise<number> => {
        try {
            const stat = await RNBlobUtil.fs.stat(toPlainPath(uri))
            return Number(stat.size) || 0
        } catch {
            return 0
        }
    }

    const withTimeout = <T,>(
        promise: Promise<T>,
        ms: number,
        label: string,
    ): Promise<T> =>
        new Promise<T>((resolve, reject) => {
            const timer = setTimeout(
                () => reject(new CompressionTimeoutError(label)),
                ms,
            )
            promise.then(
                val => { clearTimeout(timer); resolve(val) },
                err => { clearTimeout(timer); reject(err) },
            )
        })

    const waitForStableFile = async (uri: string): Promise<number> => {
        const plainPath = toPlainPath(uri)
        const deadline = Date.now() + STABLE_FILE_TIMEOUT_MS
        let lastSize = -1

        while (Date.now() < deadline) {
            throwIfCancelled()

            const exists = await RNBlobUtil.fs.exists(plainPath)
            if (exists) {
                const size = await getFileSizeBytes(uri)
                if (size > 0 && size === lastSize) return size
                lastSize = size
            } else {
                lastSize = -1
            }

            await sleep(200)
        }

        return lastSize > 0 ? lastSize : await getFileSizeBytes(uri)
    }

    const isLikelyValidPdf = async (uri: string, size: number): Promise<boolean> => {
        if (size < MIN_VALID_PDF_BYTES) return false
        try {
            return await RNBlobUtil.fs.exists(toPlainPath(uri))
        } catch {
            return false
        }
    }


    const formatBytes = (bytes: number): string => {
        if (bytes < 1024) return `${bytes} B`
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
    }

    const todayLabel = (): string =>
        new Date().toLocaleDateString('en-GB', {
            day: '2-digit', month: 'short', year: 'numeric',
        })

    const extractImagePaths = (result: any): string[] => {
        if (!result) return []
        if (Array.isArray(result)) return result
        if (Array.isArray(result.outputFiles) && result.outputFiles.length) return result.outputFiles
        if (Array.isArray(result.filePath) && result.filePath.length) return result.filePath
        if (Array.isArray(result.images) && result.images.length) return result.images
        if (typeof result.outputFile === 'string') return [result.outputFile]
        if (typeof result.filePath === 'string') return [result.filePath]
        const firstArray = Object.values(result).find(
            v => Array.isArray(v) && (v as any[]).length > 0
        )
        if (firstArray) return firstArray as string[]
        return []
    }

    const throwIfCancelled = () => {
        if (cancelRequestedRef.current) {
            throw new CompressionCancelledError();
        }
    };

    const safeUnlink = async (path?: string): Promise<void> => {
        if (!path) return
        try {
            const plain = toPlainPath(path)
            const exists = await RNBlobUtil.fs.exists(plain)
            if (exists) await RNBlobUtil.fs.unlink(plain)
        } catch {
            // best-effort — never crash the pipeline over a failed delete
        }
    }

    const cleanupTempFiles = async (keep?: string): Promise<void> => {
        const toClean = tempFilesRef.current.filter(p => p !== keep)
        await Promise.all(toClean.map(safeUnlink))
        tempFilesRef.current = keep ? [keep] : []
    }

    const compressImageBatch = async (
        imagePaths: string[],
        quality: number,
        maxDimension: number,
    ): Promise<string[]> => {
        const results: string[] = []

        for (const imgPath of imagePaths) {
            throwIfCancelled()

            try {
                const compressed = await withTimeout(
                    CompressorImage.compress(toFileUri(imgPath), {
                        compressionMethod: 'manual',
                        quality,
                        maxWidth: maxDimension,
                        maxHeight: maxDimension,
                        output: 'jpg'
                    }),
                    IMAGE_COMPRESS_TIMEOUT_MS,
                    `compress page ${results.length + 1}`,
                )
                tempFilesRef.current.push(compressed)
                results.push(compressed)
            } catch (err) {
                if (err instanceof CompressionCancelledError) throw err
                console.warn('[compress] Page compression failed, using original:', imgPath, err)
                results.push(imgPath)
            }
        }

        return results
    }


    const buildPdf = (imagePaths: string[], name: string): string => {
        try {
            const result = createPdf({
                imagePaths: imagePaths.map(toFileUri),
                name,
                paperSize: 'A4',
            })
            console.log('[buildPdf] result:', JSON.stringify(result))
            if (!result?.filePath) {
                throw new Error(
                    `createPdf returned no filePath. Raw: ${JSON.stringify(result)}`
                )
            }
            return result.filePath
        } catch (err) {
            console.error('[buildPdf] createPdf threw:', err)
            throw err
        }
    }

    const pickDocument = async (): Promise<void> => {
        if (docPickLoader) return
        try {
            dispatch(setDocPickLoader(true))
            const result = await pick({
                allowMultiSelection: false,
                type: ['application/pdf'],
            })
            const file = result?.[0] as PickedFile | undefined
            if (!file?.uri) {
                showToast('error', 'Unable to Select File', 'That file could not be read. Please choose another PDF.')
                return
            }
            if ((file.size ?? 0) > MAX_FILE_SIZE_BYTES) {
                showToast('error', 'File Too Large', 'Please choose a PDF smaller than 40MB.')
                return
            }
            dispatch(setSelectedFile(file))
            showToast('success', 'File Selected', 'Your file has been selected successfully.')
        } catch (err: unknown) {
            const message = (err as any)?.message ?? ''
            if (!/cancel/i.test(message)) {
                showToast('error', 'Unable to Select File', 'Please try again or choose a different PDF file.')
            }
        } finally {
            dispatch(setDocPickLoader(false))
        }
    }

    const handleShare = async (item: CompressedDoc): Promise<void> => {
        if (isProcessing) return
        setIsProcessing(true)
        try {
            const exists = await RNBlobUtil.fs.exists(toPlainPath(item.uri))
            if (!exists) {
                showToast('error', 'File Missing', 'This file no longer exists on your device.')
                return
            }
            await sharePdfFile({ uri: item.uri, docName: item.docName, toPlainPath })
        } catch (err) {
            console.error('[share]', err)
            showToast('error', 'Share Failed', 'Could not share this file. Please try again.')
        } finally {
            setIsProcessing(false)
        }
    }

    const startCompression = async (file: PickedFile): Promise<void> => {
        if (isCompressingRef.current) return
        isCompressingRef.current = true
        cancelRequestedRef.current = false
        tempFilesRef.current = []

        const msSinceLast = Date.now() - lastRunFinishedAt.current
        if (msSinceLast < INTER_COMPRESSION_DELAY_MS) {
            await sleep(INTER_COMPRESSION_DELAY_MS - msSinceLast)
        }

        dispatch(setIsCompressing(true))

        try {

            dispatch(setLoadingLabel('Preparing PDF...'))
            const plainPdfPath = toPlainPath(file.uri)
            const conversionResult = await convert(plainPdfPath)
            throwIfCancelled()

            const rawImagePaths = extractImagePaths(conversionResult)
            if (!rawImagePaths.length) {
                throw new Error(
                    `No images produced from PDF. convert() returned: ${JSON.stringify(conversionResult)}`
                )
            }

            const pageCount = rawImagePaths.length
            const originalSize = await getFileSizeBytes(file.uri)

            console.log(`[compression] pages:${pageCount} originalSize:${formatBytes(originalSize)}`)

            let maxDimension =
                pageCount <= 5 ? 1600 :
                    pageCount <= 15 ? 1200 :
                        pageCount <= 40 ? 900 : 650
            let quality = 0.8

            let outputPath = ''
            let finalSize = Infinity
            let validPdf = false
            let round = 1

            const buildAndCheck = async (q: number, dim: number): Promise<void> => {
                dispatch(setLoadingLabel('Compressing...'))

                const compressedImages = await compressImageBatch(rawImagePaths, q, dim)
                throwIfCancelled()

                dispatch(setLoadingLabel('Finishing up...'))

                const previousOutput = outputPath
                const pdfName = `compressed_${Date.now()}_r${round}.pdf`
                const builtPath = buildPdf(compressedImages, pdfName)
                outputPath = builtPath
                tempFilesRef.current.push(outputPath)

                finalSize = await waitForStableFile(outputPath)
                validPdf = await isLikelyValidPdf(outputPath, finalSize)

                if (previousOutput) await safeUnlink(previousOutput)

                console.log(
                    `[compression] round:${round} q:${q.toFixed(2)} dim:${dim}` +
                    ` size:${formatBytes(finalSize)} valid:${validPdf}`
                )
            }

            await buildAndCheck(quality, maxDimension)

            while (round < ADAPTIVE_ROUNDS && (!validPdf || finalSize >= TARGET_BYTES)) {
                throwIfCancelled()
                round++

                const ratio = (validPdf && finalSize > 0)
                    ? Math.sqrt(TARGET_BYTES / finalSize)
                    : 0.65 // previous round was invalid — shrink hard

                quality = Math.max(QUALITY_FLOOR, Math.min(0.85, quality * Math.min(ratio, 0.92)))
                maxDimension = Math.max(DIMENSION_FLOOR, Math.round(maxDimension * Math.min(ratio, 0.92)))

                await buildAndCheck(quality, maxDimension)
            }

            if (!validPdf || finalSize >= TARGET_BYTES) {
                throwIfCancelled()
                round++
                console.log('[compression] Fallback round at floor settings')
                quality = QUALITY_FLOOR
                maxDimension = DIMENSION_FLOOR
                await buildAndCheck(quality, maxDimension)
            }

            throwIfCancelled()

            if (!outputPath || !validPdf) {
                throw new Error('Could not produce a valid compressed PDF after all rounds.')
            }

            const newDoc: CompressedDoc = {
                id: Date.now().toString(),
                docName: file.name?.endsWith('.pdf')
                    ? `CompressorX_${file.name}`
                    : `CompressorX_${file.name ?? 'document'}.pdf`,
                uri: outputPath,
                size: formatBytes(finalSize),
                date: todayLabel(),
            }

            dispatch(addCompressedDoc(newDoc))
            dispatch(setSelectedFile(null))
            await cleanupTempFiles(outputPath)

            const underTarget = finalSize < TARGET_BYTES
            if (underTarget) {
                showToast('success', 'Compressed!', `File reduced to ${formatBytes(finalSize)}.`)
            } else {
                showToast('info', 'Compressed', `Reduced to ${formatBytes(finalSize)} — this PDF is very dense so 2MB wasn't reachable at readable quality.`)
            }

        } catch (err) {
            if (err instanceof CompressionCancelledError) {
                showToast('info', 'Cancelled', 'Compression was cancelled.')
            } else if (err instanceof CompressionTimeoutError) {
                console.error('[compression] Timeout:', err)
                showToast('error', 'Timed Out', 'Compression took too long. Please try a smaller PDF.')
            } else {
                console.error('[compression] Pipeline error:', err)
                showToast('error', 'Compression Failed', 'Something went wrong. Please try again.')
            }
            await cleanupTempFiles()
        } finally {
            lastRunFinishedAt.current = Date.now()
            isCompressingRef.current = false
            cancelRequestedRef.current = false
            dispatch(setIsCompressing(false))
            dispatch(resetLoadingLabel())
        }
    }

    const compressFile = (file: PickedFile) => {
        if (!isCompressingRef.current) startCompression(file)
    }

    const handleResetAppData = (file: PickedFile) => {
        showAd(() => { compressFile(file) })
    }

    const cancelCompression = () => {
        if (!cancelRequestedRef.current) {
            cancelRequestedRef.current = true
            dispatch(setLoadingLabel('Cancelling…'))
        }
    }

    const handlePreview = async (item: CompressedDoc): Promise<void> => {
        if (isProcessing) return
        setIsProcessing(true)
        try {
            const exists = await RNBlobUtil.fs.exists(toPlainPath(item.uri))
            if (!exists) {
                showToast('error', 'File Missing', 'This file no longer exists on your device.')
                return
            }
            await openPdfFile({ uri: item.uri, toPlainPath })
        } catch (err) {
            console.error('[preview]', err)
            showToast('error', 'Unable to Open', 'This file could not be opened. Please re-compress it.')
        } finally {
            setIsProcessing(false)
        }
    }

    const handleDelete = async (item: CompressedDoc): Promise<void> => {
        try {
            await safeUnlink(item.uri)
            dispatch(removeCompressedDoc(item.id))
            showToast('success', 'Deleted', 'The file has been removed.')
        } catch (err) {
            console.error('[delete]', err)
            showToast('error', 'Delete Failed', 'Could not delete the file. Please try again.')
        }
    }


    return (
        <SafeAreaView style={commonStyles.safeArea}>

            <NavBar
                leftIcon={IMAGES.LEFT_ARROW}
                leftPress={() => navigation.goBack()}
                leftIconStyle={{ height: 15, width: 15 }}
                title="CompressorX"
                titleStyle={{ lineHeight: 25 }}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >
                <View style={styles.pillRow}>
                    {headerData.map((item) => (
                        <React.Fragment key={item.id}>
                            <View style={styles.pill}>
                                <Label label={item.value} style={styles.pillValue} />
                                <Label label={item.label} style={styles.pillLabel} />
                            </View>
                            {item.id !== 3 && <View style={styles.pillDivider} />}
                        </React.Fragment>
                    ))}
                </View>

                <View style={styles.uploadCard}>
                    <View style={styles.iconWrapper}>
                        <Image source={IMAGES.ADD_PDF} style={styles.uploadIcon} />
                    </View>

                    <ScreenHeader
                        headerLabel={selectedFile ? selectedFile.name : 'Select PDF to compress'}
                        headerLabelStyle={styles.uploadTitle}
                        numOfLines={1}
                        ellipSizeMode="middle"
                        subHeaderLabel={
                            selectedFile
                                ? `${selectedFile.size
                                    ? (selectedFile.size / 1024 / 1024).toFixed(2)
                                    : '0'} MB`
                                : 'Upload your PDF file and reduce its size while keeping the quality.'
                        }
                        containerStyle={styles.uploadTextContainer}
                        subHeaderLabelStyle={styles.uploadSubtitle}
                    />

                    {selectedFile ? (
                        <CustomButton
                            disabled={isCompressing}
                            onPress={() => handleResetAppData(selectedFile)}
                            title="Compress File"
                            buttonStyle={styles.chooseButton}
                        />
                    ) : (
                        <CustomButton
                            disabled={docPickLoader}
                            onPress={pickDocument}
                            title={docPickLoader ? 'Processing…' : 'Choose File'}
                            buttonStyle={styles.chooseButton}
                        />
                    )}
                </View>

                <ScreenHeader
                    headerLabel="Recents"
                    headerLabelStyle={styles.recentTitle}
                />

                {recentDocs.length > 0 ? (
                    <FlatList
                        data={recentDocs}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <CompressedPdfsCard
                                item={item}
                                sharePress={() => !isProcessing && handleShare(item)}
                                trashPress={() => handleDelete(item)}
                                previewPress={() => !isProcessing && handlePreview(item)}
                            />
                        )}
                    />
                ) : (
                    <View style={styles.emptyState}>
                        <Image source={IMAGES.SAVE_AS_PDF} style={styles.emptyIcon} />
                        <Label label="No compressed files yet" style={styles.emptyTitle} />
                        <Label label="Files you compress will show up here." style={styles.emptySubtitle} />
                    </View>
                )}
            </ScrollView>

            {
                isCompressing &&
                <Modal
                    onRequestClose={cancelCompression}
                    visible={isCompressing}
                    transparent
                    animationType="fade"
                    statusBarTranslucent
                >
                    <View style={styles.loaderOverlay}>
                        <View style={styles.loaderCard}>
                            <LottieView
                                source={LOTTIES.LOADER}
                                autoPlay
                                loop
                                style={styles.lottie}
                            />
                            <Label label={loadingLabel} style={styles.loaderLabel} />

                            <TouchableOpacity activeOpacity={ACTIVE_OPACITY} onPress={cancelCompression} style={styles.cancelButton}>
                                <Label label='Cancel' style={styles.cancelButtonText} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            }

        </SafeAreaView>
    )
}

export default CompressorScreen

const styles = StyleSheet.create({
    container: { paddingHorizontal: 16, paddingBottom: 30 },
    pillRow: { flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 14, overflow: 'hidden', marginTop: hp('2%'), marginBottom: hp('2%'), elevation: 2 },
    pill: { flex: 1, alignItems: 'center', paddingVertical: hp('1.5%') },
    pillValue: { fontSize: wp('4%'), fontFamily: FONT.semiBold, color: COLORS.darkBlue },
    pillLabel: { fontSize: wp('2.8%'), color: COLORS.black, marginTop: hp('0.3%') },
    pillDivider: { width: 1, backgroundColor: COLORS.darkBlue, marginVertical: hp('1%') },
    uploadCard: { backgroundColor: COLORS.white, borderRadius: 22, paddingVertical: hp('5%'), paddingHorizontal: 20, alignItems: 'center', borderWidth: 1, borderColor: COLORS.darkBlue, borderStyle: 'dashed', shadowColor: COLORS.black, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4 },
    iconWrapper: { height: 80, width: 80, borderRadius: 40, backgroundColor: '#EEF5FF', justifyContent: 'center', alignItems: 'center', marginBottom: 18 },
    uploadIcon: { height: 50, width: 50, resizeMode: 'contain' },
    uploadTextContainer: { alignItems: 'center', width: '100%' },
    uploadTitle: { fontSize: 18, textAlign: 'center' },
    uploadSubtitle: { textAlign: 'center', fontSize: 13, marginTop: 5, lineHeight: 19 },
    chooseButton: { marginTop: 22, borderRadius: 50, paddingHorizontal: 35 },
    recentTitle: { fontSize: 20 },
    emptyState: { alignItems: 'center', paddingVertical: hp('4%') },
    emptyIcon: { height: 50, width: 50, resizeMode: 'contain', opacity: 0.4, marginBottom: 12, tintColor: COLORS.red },
    emptyTitle: { fontSize: 15, fontWeight: '600', color: COLORS.black },
    emptySubtitle: { fontSize: 12, color: COLORS.black, opacity: 0.6, marginTop: 4, textAlign: 'center' },
    loaderOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center' },
    loaderCard: { backgroundColor: COLORS.white, borderRadius: 20, paddingVertical: hp('3%'), paddingHorizontal: wp('8%'), alignItems: 'center', minWidth: wp('60%') },
    lottie: { width: wp('30%'), height: wp('30%') },
    loaderLabel: { marginTop: hp('1%'), fontSize: 14, textAlign: 'center', color: COLORS.black, marginBottom: hp('1%') },
    cancelButton: {
        borderRadius: 30,
        backgroundColor: COLORS.red,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 3,
        paddingHorizontal: 50,
        marginTop: hp('1%')
    },
    cancelButtonText: { color: COLORS.white, fontSize: 16 },
})