import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type ScannedImage = {
    id: string
    uri: string
    addedAt: number
}

interface ScanState {
    images: ScannedImage[]
    isScanning: boolean
    shareModalVisible: boolean
    deleteModalVisible: boolean
    pendingDeleteId: string | null
    renamePdfVisible: boolean
    renamePdfDefault: string
}

const initialState: ScanState = {
    images: [],
    isScanning: false,
    shareModalVisible: false,
    deleteModalVisible: false,
    pendingDeleteId: null,
    renamePdfVisible: false,
    renamePdfDefault: '',
}

const ScanSlice = createSlice({
    name: 'scan',
    initialState,
    reducers: {
        setScanningState(state, action: PayloadAction<boolean>) {
            state.isScanning = action.payload
        },

        addImages(state, action: PayloadAction<ScannedImage[]>) {
            state.images = [...state.images, ...action.payload]
        },
        reorderImages(state, action: PayloadAction<ScannedImage[]>) {
            state.images = action.payload
        },
        clearImages(state) {
            state.images = []
        },
        requestDelete(state, action: PayloadAction<string>) {
            state.pendingDeleteId = action.payload
            state.deleteModalVisible = true
        },
        confirmDelete(state) {
            if (state.pendingDeleteId) {
                state.images = state.images.filter(img => img.id !== state.pendingDeleteId)
            }
            state.pendingDeleteId = null
            state.deleteModalVisible = false
        },
        cancelDelete(state) {
            state.pendingDeleteId = null
            state.deleteModalVisible = false
        },
        openShareModal(state) {
            state.shareModalVisible = true
        },
        closeShareModal(state) {
            state.shareModalVisible = false
        },
        openRenamePdfModal(state, action: PayloadAction<string>) {
            state.renamePdfDefault = action.payload
            state.renamePdfVisible = true
        },
        closeRenamePdfModal(state) {
            state.renamePdfVisible = false
        },
        resetSession() {
            return initialState
        },
    },
})

export const {
    setScanningState,
    addImages,
    reorderImages,
    clearImages,
    requestDelete,
    confirmDelete,
    cancelDelete,
    openShareModal,
    closeShareModal,
    openRenamePdfModal,
    closeRenamePdfModal,
    resetSession,
} = ScanSlice.actions

export default ScanSlice.reducer