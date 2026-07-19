import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
    addManualSemester,
    deleteSemester,
    saveManualSemester,
    selectCgpaSemesters,
    selectCgpaStats,
    updateSemesterField,
} from '../../../../redux/slices/GpaSlice'
import { Animated } from 'react-native'
import { COLORS } from '../../../../enums/StyleGuide'
import { showToast } from '../../../../utils/ScanExportUtils'

const useCgpaCalculatorScreen = () => {
    const dispatch = useDispatch()
    const semesters = useSelector(selectCgpaSemesters)
    const stats = useSelector(selectCgpaStats)

    const [deleteModal, setDeleteModal] = useState(false)
    const [semesterToDelete, setSemesterToDelete] = useState<number | null>(null)
    const [saveTargetId, setSaveTargetId] = useState<number | null>(null)

    // FIX critical #2: removed hydrateCgpaFromMmkv from here — call it once at
    // app startup in App.tsx or store setup, not on every screen mount.
    // Hydrating on every mount can duplicate manual semesters across re-navigations.

    const cardAnimations = useRef<{ [id: number]: Animated.Value }>({})

    // FIX critical #4 + critical #2: Animations are now started in a useEffect,
    // not during render. This also prunes stale animation values for deleted/replaced
    // semester IDs, preventing the memory leak from accumulating Animated.Value handles.
    useEffect(() => {
        const currentIds = new Set(semesters.map(s => s.id))

        // Prune stale keys — semester was deleted or replaced by hydration
        Object.keys(cardAnimations.current).forEach(key => {
            const id = Number(key)
            if (!currentIds.has(id)) {
                delete cardAnimations.current[id]
            }
        })

        // Start entrance animation for any new semester ID
        semesters.forEach(sem => {
            if (!cardAnimations.current[sem.id]) {
                cardAnimations.current[sem.id] = new Animated.Value(0)
                Animated.spring(cardAnimations.current[sem.id], {
                    toValue: 1,
                    useNativeDriver: true,
                    tension: 60,
                    friction: 8,
                }).start()
            }
        })
    }, [semesters])

    // Returns the animation value for a semester — safe to call in render since
    // values are always pre-created by the useEffect above.
    const getCardAnim = (id: number): Animated.Value => {
        // Fallback for the rare case render runs before useEffect (first frame)
        if (!cardAnimations.current[id]) {
            cardAnimations.current[id] = new Animated.Value(1)
        }
        return cardAnimations.current[id]
    }

    const handleFieldChange = (id: number, field: 'sgpa' | 'credits', value: string) => {
        dispatch(updateSemesterField({ id, field, value }))
    }

    const confirmDelete = (id: number) => {
        setSemesterToDelete(id)
        setDeleteModal(true)
    }

    const handleDeleteConfirmed = () => {
        if (semesterToDelete !== null) {
            // FIX medium #5: dispatch BEFORE deleting the ref to prevent the list
            // re-rendering and calling getCardAnim for the deleted ID before cleanup.
            dispatch(deleteSemester(semesterToDelete))
            // Ref cleanup happens in the useEffect that watches semesters
        }
        setSemesterToDelete(null)
        setDeleteModal(false)
    }

    const handleDeleteCancelled = () => {
        setSemesterToDelete(null)
        setDeleteModal(false)
    }

    const handleAddSemester = () => {
        dispatch(addManualSemester())
    }

    const handleSavePress = (id: number) => {
        setSaveTargetId(id)
    }

    const handleSaveConfirmed = () => {
        if (saveTargetId === null) return

        // FIX critical #3: Second line of defence — validate before dispatching.
        // canSave already gates the UI button, but this guards against future callers.
        const sem = semesters.find(s => s.id === saveTargetId)
        if (sem) {
            const s = parseFloat(sem.sgpa)
            const c = parseFloat(sem.credits)
            if (isNaN(s) || s < 0 || s > 4.0 || isNaN(c) || c <= 0) {
                showToast('error', 'Invalid Values', 'SGPA must be 0–4.0 and credits must be greater than 0.')
                setSaveTargetId(null)
                return
            }
        }

        dispatch(saveManualSemester(saveTargetId))
        setSaveTargetId(null)
    }

    // FIX minor #3: Derive saveTargetSemester here instead of using an IIFE in JSX.
    // The IIFE ran on every render — this is memoized by the selector.
    const saveTargetSemester = semesters.find(s => s.id === saveTargetId) ?? null

    const getSemesterCalcLabel = (sgpa: string, credits: string): string => {
        const s = parseFloat(sgpa)
        const c = parseFloat(credits)
        if (!isNaN(s) && !isNaN(c) && c > 0) {
            // FIX minor #1: credits are whole numbers — avoid float display artifacts.
            return `${s.toFixed(2)} SGPA  ·  ${Math.round(c)} Credits`
        }
        return 'Enter values above'
    }

    // FIX critical #3: Strict range validation — SGPA must be 0–4.0, credits > 0.
    // Previously only checked > 0, allowing values like 99 or -1 to corrupt CGPA.
    const canSave = (sgpa: string, credits: string): boolean => {
        const s = parseFloat(sgpa)
        const c = parseFloat(credits)
        return (
            !isNaN(s) && s >= 0 && s <= 4.0 &&
            !isNaN(c) && c > 0 && c <= 30
        )
    }

    const getGpaColor = (gpa: number): string => {
        if (gpa >= 3.7) return COLORS.green
        if (gpa >= 3.0) return COLORS.blue2
        if (gpa >= 2.0) return COLORS.goldLight
        return COLORS.red
    }

    const cgpa = parseFloat(stats.cgpa) || 0

    // FIX medium #4: Expose raw stats.cgpa string so the screen can show '—'
    // for standing when no valid data exists, instead of showing "At Risk" at cgpa=0.
    const cgpaIsValid = stats.cgpa !== '—' && !isNaN(parseFloat(stats.cgpa))

    const getStandingLabel = (gpa: number): string => {
        if (!cgpaIsValid) return '—'
        if (gpa >= 3.7) return 'Excellent'
        if (gpa >= 3.0) return 'Good'
        if (gpa >= 2.0) return 'Average'
        return 'At Risk'
    }

    return {
        semesters,
        handleAddSemester,
        stats,
        getGpaColor,
        cgpa,
        cgpaIsValid,
        getStandingLabel,
        getCardAnim,
        confirmDelete,
        handleFieldChange,
        getSemesterCalcLabel,
        canSave,
        handleSavePress,
        deleteModal,
        handleDeleteCancelled,
        handleDeleteConfirmed,
        saveTargetId,
        setSaveTargetId,
        handleSaveConfirmed,
        saveTargetSemester,
    }
}

export default useCgpaCalculatorScreen