import { useDispatch, useSelector } from 'react-redux'
import { deleteDoc, setActiveDoc } from '../../redux/slices/ScanDocSlice'
import RNBlobUtil from 'react-native-blob-util'
import { open } from 'react-native-file-viewer-turbo'
import { showToast } from '../../utils/ScanExportUtils'
import { useMemo, useState } from 'react'
import { RootState } from '../../redux/RootReducer'
import { useNavigation } from '@react-navigation/native'
import { SCREENS } from '../../enums'
import { removeCompressedDoc, CompressedDoc } from '../../redux/slices/CompressorSlice'
import { openPdfFile, sharePdfFile } from '../../utils/CompressedPdfUtils'

const useFileScreenModalView = () => {
    const dispatch = useDispatch()
    const navigation = useNavigation<any>()
    const docs = useSelector((state: RootState) => state.scanDoc.docs)
    const compressedDocs = useSelector((state: RootState) => state.compressor.allDocs)
    const [searchQuery, setSearchQuery] = useState('')
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)
    const [deleteCompressedTarget, setDeleteCompressedTarget] = useState<CompressedDoc | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)

    const filteredDocs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        if (!q) return docs
        return docs.filter(doc => doc.title.toLowerCase().includes(q))
    }, [docs, searchQuery])

    const filteredCompressedDocs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        if (!q) return compressedDocs
        return compressedDocs.filter(doc => doc.docName.toLowerCase().includes(q))
    }, [compressedDocs, searchQuery])

    const isFullyEmpty = docs.length === 0 && compressedDocs.length === 0

    const toPlainPath = (uri: string): string =>
        uri.startsWith('file://') ? uri.replace('file://', '') : uri

    const handleDeletePress = (docId: string) => {
        setDeleteTargetId(docId)
    }

    const handleDeleteConfirm = async () => {
        if (!deleteTargetId) return
        const doc = docs.find(d => d.id === deleteTargetId)
        if (doc?.pages?.length) {
            await Promise.all(
                doc.pages.map(async (page) => {
                    try {
                        const plainPath = toPlainPath(page.uri)
                        const exists = await RNBlobUtil.fs.exists(plainPath)
                        if (exists) await RNBlobUtil.fs.unlink(plainPath)
                    } catch {

                    }
                })
            )
        }

        dispatch(deleteDoc(deleteTargetId))
        setDeleteTargetId(null)
    }

    const handleDeleteCancel = () => {
        setDeleteTargetId(null)
    }

    const handleCardPress = (docId: string) => {
        dispatch(setActiveDoc(docId))
        navigation.navigate(SCREENS.SCANNED_DOC_SCREEN)
    }

    const handleCompressedShare = async (
        item: CompressedDoc
    ) => {
        if (isProcessing) return
        setIsProcessing(true)
        try {
            await sharePdfFile({
                uri: item.uri,
                docName: item.docName,
                toPlainPath,
            })

        } finally {
            setIsProcessing(false)
        }
    }

    const handleCompressedPreview = async (
        item: CompressedDoc
    ): Promise<void> => {

        if (isProcessing) return

        setIsProcessing(true)

        try {
            await openPdfFile({
                uri: item.uri,
                toPlainPath,
            })

        } finally {
            setIsProcessing(false)
        }
    }


    const handleCompressedDeletePress = (item: CompressedDoc) => {
        setDeleteCompressedTarget(item)
    }

    const handleCompressedDeleteCancel = () => {
        setDeleteCompressedTarget(null)
    }

    const handleCompressedDeleteConfirm = async (): Promise<void> => {
        if (!deleteCompressedTarget) return
        const item = deleteCompressedTarget
        setDeleteCompressedTarget(null)
        try {
            const plainPath = toPlainPath(item.uri)
            const exists = await RNBlobUtil.fs.exists(plainPath)
            if (exists) await RNBlobUtil.fs.unlink(plainPath)
        } catch {
            showToast("error", "Delete Failed", "Could not delete the file. Please try again.");
        }
        finally {
            dispatch(removeCompressedDoc(item.id))
            showToast('success', 'Deleted', 'The file has been removed.')
        }
    }

    const getRelativeTime = (timestamp: number): string => {
        const diffMs = Date.now() - timestamp
        const diffSec = Math.floor(diffMs / 1000)
        if (diffSec < 60) return `${diffSec}s ago`
        const diffMin = Math.floor(diffSec / 60)
        if (diffMin < 60) return `${diffMin}m ago`
        const diffHr = Math.floor(diffMin / 60)
        if (diffHr < 24) return `${diffHr}h ago`
        const diffDay = Math.floor(diffHr / 24)
        if (diffDay < 7) return `${diffDay}d ago`
        return new Date(timestamp).toLocaleDateString(undefined, {
            day: '2-digit', month: 'short', year: 'numeric',
        })
    }
    return {
        handleCardPress,
        getRelativeTime,
        handleDeletePress,
        isFullyEmpty,
        navigation,
        filteredCompressedDocs,
        searchQuery,
        setSearchQuery,
        docs,
        filteredDocs,
        compressedDocs,
        isProcessing,
        handleCompressedShare,
        handleCompressedPreview,
        handleCompressedDeletePress,
        handleCompressedDeleteCancel,
        handleCompressedDeleteConfirm,
        deleteCompressedTarget,
        deleteTargetId,
        handleDeleteCancel,
        handleDeleteConfirm,
    }
}

export default useFileScreenModalView