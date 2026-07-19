import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV({ id: 'compressor-storage' })
export const COMPRESSED_DOCS_KEY = 'compressed_docs'

export type PickedFile = {
    uri: string
    name?: string
    size?: number
    type?: string
}

export type CompressedDoc = {
    id: string
    docName: string
    uri: string
    size: string
    date: string
}

interface CompressorState {
    selectedFile: PickedFile | null
    docPickLoader: boolean
    isCompressing: boolean
    loadingLabel: string
    recentDocs: CompressedDoc[]
    allDocs: CompressedDoc[]
}

const RECENT_LIMIT   = 3
const MAX_STORED_DOCS = 50

// ── Type guard ────────────────────────────────────────────────────────────────

const isCompressedDoc = (v: any): v is CompressedDoc =>
    v != null &&
    typeof v.id      === 'string' &&
    typeof v.uri     === 'string' &&
    typeof v.docName === 'string' &&
    typeof v.size    === 'string' &&
    typeof v.date    === 'string'

// ── MMKV helpers ─────────────────────────────────────────────────────────────

const readAllDocsFromMMKV = (): CompressedDoc[] => {
    try {
        const raw = storage.getString(COMPRESSED_DOCS_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []
        // Drop any malformed entries so they never crash the FlatList renderer
        return parsed.filter(isCompressedDoc)
    } catch {
        return []
    }
}

const writeAllDocsToMMKV = (docs: CompressedDoc[]): void => {
    try {
        storage.set(COMPRESSED_DOCS_KEY, JSON.stringify(docs.slice(0, MAX_STORED_DOCS)))
    } catch (err) {
        console.error('[CompressorSlice] Failed to persist docs:', err)
    }
}

// ── Initial state ─────────────────────────────────────────────────────────────

const initialAllDocs = readAllDocsFromMMKV()

const initialState: CompressorState = {
    selectedFile:  null,
    docPickLoader: false,
    isCompressing: false,
    loadingLabel:  'Processing…',
    recentDocs:    initialAllDocs.slice(0, RECENT_LIMIT),
    allDocs:       initialAllDocs,
}

// ── Slice ─────────────────────────────────────────────────────────────────────

const compressorSlice = createSlice({
    name: 'compressor',
    initialState,
    reducers: {

        setSelectedFile(state, action: PayloadAction<PickedFile | null>) {
            state.selectedFile = action.payload
        },

        setDocPickLoader(state, action: PayloadAction<boolean>) {
            state.docPickLoader = action.payload
        },

        setIsCompressing(state, action: PayloadAction<boolean>) {
            state.isCompressing = action.payload
        },

        setLoadingLabel(state, action: PayloadAction<string>) {
            state.loadingLabel = action.payload
        },

        resetLoadingLabel(state) {
            state.loadingLabel = 'Processing…'
        },

        addCompressedDoc(state, action: PayloadAction<CompressedDoc>) {
            // Always read fresh from MMKV so concurrent writes don't lose data
            const current    = readAllDocsFromMMKV()
            const updatedAll = [action.payload, ...current].slice(0, MAX_STORED_DOCS)
            writeAllDocsToMMKV(updatedAll)
            state.allDocs    = updatedAll
            state.recentDocs = updatedAll.slice(0, RECENT_LIMIT)
        },

        removeCompressedDoc(state, action: PayloadAction<string>) {
            const current    = readAllDocsFromMMKV()
            const updatedAll = current.filter(doc => doc.id !== action.payload)
            writeAllDocsToMMKV(updatedAll)
            state.allDocs    = updatedAll
            state.recentDocs = updatedAll.slice(0, RECENT_LIMIT)
        },

        refreshDocs(state) {
            const current    = readAllDocsFromMMKV()
            state.allDocs    = current
            state.recentDocs = current.slice(0, RECENT_LIMIT)
        },
    },
})

export const {
    setSelectedFile,
    setDocPickLoader,
    setIsCompressing,
    setLoadingLabel,
    resetLoadingLabel,
    addCompressedDoc,
    removeCompressedDoc,
    refreshDocs,
} = compressorSlice.actions

export default compressorSlice.reducer