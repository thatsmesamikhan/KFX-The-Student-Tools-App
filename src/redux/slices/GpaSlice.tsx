import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV({ id: 'gpa-storage' })
export const SEMESTERS_KEY = 'saved_semesters'

export type CalculatorType = 'By Marks' | 'By Grades'

export interface Subject {
    id: number
    name: string
    obtained: string
    total: string
    grade: string
    credit: string
}

export interface SavedSemester {
    id: number
    sgpa: string
    credits: string
    source: 'mmkv' | 'manual'
}

interface AppState {
    calculatorType: CalculatorType
    subjects: Subject[]
    cgpaSemesters: SavedSemester[]
}

const GRADE_POINTS: Record<string, number> = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0,
}

export const readSemestersFromMmkv = (): SavedSemester[] => {
    try {
        const raw = storage.getString(SEMESTERS_KEY)
        return raw ? (JSON.parse(raw) as SavedSemester[]) : []
    } catch {
        return []
    }
}

const writeSemestersToMmkv = (semesters: SavedSemester[]) => {
    storage.set(SEMESTERS_KEY, JSON.stringify(semesters))
}

type RootSliceState = { app: AppState }

export const selectCalculatorType = (s: RootSliceState) => s.app.calculatorType
export const selectSubjects = (s: RootSliceState) => s.app.subjects
export const selectCgpaSemesters = (s: RootSliceState) => s.app.cgpaSemesters

export const selectComputedSubjects = createSelector(
    [(s: RootSliceState) => s.app.subjects,
    (s: RootSliceState) => s.app.calculatorType],
    (subjects, calculatorType) => {
        return subjects.map(sub => {
            if (calculatorType === 'By Marks') {
                const obt = parseFloat(sub.obtained)
                const tot = parseFloat(sub.total)

                if (!isNaN(obt) && !isNaN(tot) && tot > 0) {
                    const pct = (obt / tot) * 100
                    const gp = percentToGradePoint(pct)
                    const grade = gradePointToLetter(gp)
                    return { ...sub, gradePoints: gp.toFixed(2), grade }
                }

                return { ...sub, gradePoints: '—', grade: '—' }
            } else {
                const upper = sub.grade.trim().toUpperCase()
                const gp = GRADE_POINTS[upper]

                if (gp !== undefined) {
                    return { ...sub, gradePoints: gp.toFixed(2), grade: upper }
                }

                return { ...sub, gradePoints: '—', grade: sub.grade }
            }
        })
    }
)

export const selectSgpaStats = createSelector(
    [selectComputedSubjects, (s: RootSliceState) => s.app.calculatorType],
    (computed, calculatorType) => {
        let weightedSum = 0
        let totalCredits = 0
        let weightedPct = 0

        for (const sub of computed) {
            const cr = parseFloat(sub.credit)
            const gp = parseFloat(sub.gradePoints)

            if (!isNaN(cr) && cr > 0 && !isNaN(gp)) {
                weightedSum += gp * cr
                totalCredits += cr

                if (calculatorType === 'By Marks') {
                    const obt = parseFloat(sub.obtained)
                    const tot = parseFloat(sub.total)

                    if (!isNaN(obt) && !isNaN(tot) && tot > 0) {
                        weightedPct += (obt / tot) * 100 * cr
                    }
                }
            }
        }

        const sgpa =
            totalCredits > 0
                ? (weightedSum / totalCredits).toFixed(2)
                : '—'

        const avgPercent =
            totalCredits > 0
                ? (weightedPct / totalCredits).toFixed(1) + '%'
                : '—'

        return {
            sgpa,
            totalCredits: totalCredits > 0 ? totalCredits.toString() : '—',
            avgPercent,
        }
    }
)

export const selectCgpaStats = createSelector(
    [(s: RootSliceState) => s.app.cgpaSemesters],
    (allSemesters) => {
        const semesters = allSemesters.filter(sem => sem.source === 'mmkv')
        let weightedSum = 0
        let totalCredits = 0

        for (const sem of semesters) {
            const sgpa = parseFloat(sem.sgpa)
            const cr = parseFloat(sem.credits)
            if (!isNaN(sgpa) && !isNaN(cr) && cr > 0) {
                weightedSum += sgpa * cr
                totalCredits += cr
            }
        }

        const cgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : '—'
        return { cgpa, totalCredits: totalCredits > 0 ? totalCredits.toString() : '—' }
    }
)

function percentToGradePoint(pct: number): number {
    if (pct >= 95) return 4.0
    if (pct >= 86) return 4.0
    if (pct >= 80) return 3.7
    if (pct >= 76) return 3.3
    if (pct >= 72) return 3.0
    if (pct >= 68) return 2.7
    if (pct >= 64) return 2.3
    if (pct >= 60) return 2.0
    if (pct >= 57) return 1.7
    if (pct >= 54) return 1.3
    if (pct >= 50) return 1.0
    return 0.0
}

function gradePointToLetter(gp: number): string {
    if (gp >= 4.0) return 'A'
    if (gp >= 3.7) return 'A-'
    if (gp >= 3.3) return 'B+'
    if (gp >= 3.0) return 'B'
    if (gp >= 2.7) return 'B-'
    if (gp >= 2.3) return 'C+'
    if (gp >= 2.0) return 'C'
    if (gp >= 1.7) return 'C-'
    if (gp >= 1.3) return 'D+'
    if (gp >= 1.0) return 'D'
    return 'F'
}

function nextSemesterId(semesters: SavedSemester[]): number {
    if (semesters.length === 0) return 1
    return Math.max(...semesters.map(s => s.id)) + 1
}

const initialState: AppState = {
    calculatorType: 'By Marks',
    subjects: [],
    cgpaSemesters: readSemestersFromMmkv(),
}

const GpaSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setCalculatorType(state, action: PayloadAction<CalculatorType>) {
            state.calculatorType = action.payload
        },

        addSubject(state, action: PayloadAction<string>) {
            const id = state.subjects.length > 0 ? Math.max(...state.subjects.map(s => s.id)) + 1 : 1
            state.subjects.push({
                id,
                name: action.payload,
                obtained: '',
                total: '',
                grade: '',
                credit: '',
            })
        },

        updateSubjectField(
            state,
            action: PayloadAction<{ id: number; field: keyof Subject; value: string }>
        ) {
            const sub = state.subjects.find(s => s.id === action.payload.id)
            if (sub) {
                ; (sub as any)[action.payload.field] = action.payload.value
            }
        },

        deleteSubject(state, action: PayloadAction<number>) {
            state.subjects = state.subjects.filter(s => s.id !== action.payload)
        },

        saveSemesterData(
            state,
            action: PayloadAction<{ sgpa: string; credits: string }>
        ) {
            const { sgpa, credits } = action.payload
            const sgpaNum = parseFloat(sgpa);
            const credNum = parseFloat(credits);
            if (isNaN(sgpaNum) || isNaN(credNum) || credNum <= 0) return;
            const newSemester: SavedSemester = {
                id: nextSemesterId(state.cgpaSemesters),
                sgpa,
                credits,
                source: 'mmkv',
            }
            state.cgpaSemesters.push(newSemester)
            writeSemestersToMmkv(state.cgpaSemesters)
            state.subjects = []
        },

        saveManualSemester(state, action: PayloadAction<number>) {
            const sem = state.cgpaSemesters.find(s => s.id === action.payload)
            if (sem) {
                sem.source = 'mmkv'
                const mmkvOnes = state.cgpaSemesters.filter(s => s.source === 'mmkv')
                writeSemestersToMmkv(mmkvOnes)
            }
        },

        hydrateCgpaFromMmkv(state) {
            const saved = readSemestersFromMmkv()
            const manual = state.cgpaSemesters.filter(s => s.source === 'manual')
            const merged = [...saved]
            for (const m of manual) {
                if (!merged.find(s => s.id === m.id)) {
                    merged.push(m)
                }
            }
            merged.sort((a, b) => a.id - b.id)
            state.cgpaSemesters = merged
        },

        addManualSemester(state) {
            const id = nextSemesterId(state.cgpaSemesters)
            state.cgpaSemesters.push({
                id,
                sgpa: '',
                credits: '',
                source: 'manual',
            })
        },

        updateSemesterField(
            state,
            action: PayloadAction<{ id: number; field: 'sgpa' | 'credits'; value: string }>
        ) {
            const sem = state.cgpaSemesters.find(s => s.id === action.payload.id)
            if (sem) {
                sem[action.payload.field] = action.payload.value
            }
        },

        deleteSemester(state, action: PayloadAction<number>) {
            state.cgpaSemesters = state.cgpaSemesters.filter(s => s.id !== action.payload)
            const mmkvOnes = state.cgpaSemesters.filter(s => s.source === 'mmkv')
            writeSemestersToMmkv(mmkvOnes)
        },

        clearAllSemesters(state) {
            state.cgpaSemesters = []
            storage.remove(SEMESTERS_KEY)
        },
    },
})

export const {
    setCalculatorType,
    addSubject,
    updateSubjectField,
    deleteSubject,
    saveSemesterData,
    hydrateCgpaFromMmkv,
    addManualSemester,
    updateSemesterField,
    deleteSemester,
    clearAllSemesters,
    saveManualSemester,

} = GpaSlice.actions

export default GpaSlice.reducer