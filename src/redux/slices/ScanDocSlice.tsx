import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { createMMKV } from 'react-native-mmkv'

export const scanStorage = createMMKV({ id: 'scan-docs' })

const STORAGE_KEY = 'scanDocs'

export type ScannedDocImage = {
    id: string
    uri: string
    addedAt: number
}

export type ScannedDoc = {
    id: string
    title: string
    pages: ScannedDocImage[]
    createdAt: number
    updatedAt: number
    pageCount: number
}

interface ScanDocState {
    docs: ScannedDoc[]
    activeDocId: string | null
}

function persistDocs(docs: ScannedDoc[]): void {
    try {
        scanStorage.set(STORAGE_KEY, JSON.stringify(docs))
    } catch {
        // Silently fail — in-memory state is still valid
    }
}

export function loadDocsFromStorage(): ScannedDoc[] {
    try {
        const raw = scanStorage.getString(STORAGE_KEY)
        if (!raw) return []
        return JSON.parse(raw) as ScannedDoc[]
    } catch {
        return []
    }
}

const initialState: ScanDocState = {
    docs: loadDocsFromStorage(),
    activeDocId: null,
}

const ScanDocSlice = createSlice({
    name: 'scanDoc',
    initialState,
    reducers: {
        saveDoc(state, action: PayloadAction<{ pages: ScannedDocImage[]; title: string }>) {
            const { pages, title } = action.payload
            if (!pages.length) return
            const now = Date.now()
            const newDoc: ScannedDoc = {
                id: `doc-${now}-${Math.random().toString(36).slice(2)}`,
                title,
                pages,
                createdAt: now,
                updatedAt: now,
                pageCount: pages.length,
            }
            state.docs.unshift(newDoc)
            state.activeDocId = newDoc.id
            persistDocs(state.docs)
        },

        appendPagesToDoc(state, action: PayloadAction<{ docId: string; pages: ScannedDocImage[] }>) {
            const { docId, pages } = action.payload
            const doc = state.docs.find(d => d.id === docId)
            if (!doc) return
            doc.pages = [...doc.pages, ...pages]
            doc.pageCount = doc.pages.length
            doc.updatedAt = Date.now()
            persistDocs(state.docs)
        },

        reorderDocPages(state, action: PayloadAction<{ docId: string; pages: ScannedDocImage[] }>) {
            const { docId, pages } = action.payload
            const doc = state.docs.find(d => d.id === docId)
            if (!doc) return
            doc.pages = pages
            doc.updatedAt = Date.now()
            persistDocs(state.docs)
        },

        deleteDocPage(state, action: PayloadAction<{ docId: string; pageId: string }>) {
            const { docId, pageId } = action.payload
            const doc = state.docs.find(d => d.id === docId)
            if (!doc) return
            doc.pages = doc.pages.filter(p => p.id !== pageId)
            doc.pageCount = doc.pages.length
            doc.updatedAt = Date.now()
            persistDocs(state.docs)
        },

        renameDoc(state, action: PayloadAction<{ docId: string; title: string }>) {
            const { docId, title } = action.payload
            const doc = state.docs.find(d => d.id === docId)
            if (!doc) return
            doc.title = title
            doc.updatedAt = Date.now()
            persistDocs(state.docs)
        },

        deleteDoc(state, action: PayloadAction<string>) {
            state.docs = state.docs.filter(d => d.id !== action.payload)
            if (state.activeDocId === action.payload) {
                state.activeDocId = null
            }
            persistDocs(state.docs)
        },

        setActiveDoc(state, action: PayloadAction<string | null>) {
            state.activeDocId = action.payload
        },

        clearAllDocs(state) {
            state.docs = []
            state.activeDocId = null
            scanStorage.remove(STORAGE_KEY)
        },
    },
})

export const {
    saveDoc,
    appendPagesToDoc,
    reorderDocPages,
    deleteDocPage,
    renameDoc,
    deleteDoc,
    setActiveDoc,
    clearAllDocs,
} = ScanDocSlice.actions

export default ScanDocSlice.reducer