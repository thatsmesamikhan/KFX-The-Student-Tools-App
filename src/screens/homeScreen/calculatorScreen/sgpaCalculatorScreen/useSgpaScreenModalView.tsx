import { useDispatch, useSelector } from "react-redux";
import { addSubject, CalculatorType, deleteSubject, saveSemesterData, selectCalculatorType, selectComputedSubjects, selectSgpaStats, setCalculatorType, updateSubjectField } from "../../../../redux/slices/GpaSlice";
import { useRef, useState } from "react";
import { Platform, TextInput } from "react-native";
import { showToast } from "../../../../utils/ScanExportUtils";

const validateField = (
    field: 'obtained' | 'total' | 'credit' | 'grade',
    value: string,
    sibling?: { obtained?: string; total?: string }
): string | null => {
    const num = parseFloat(value)

    if (field === 'obtained') {
        if (value === '') return null
        if (isNaN(num) || num < 0) return 'Must be ≥ 0'
        if (num > 1000) return 'Seems too high'
        if (sibling?.total) {
            const tot = parseFloat(sibling.total)
            if (!isNaN(tot) && num > tot) return `Can't exceed total (${tot})`
        }
    }

    if (field === 'total') {
        if (value === '') return null
        if (isNaN(num) || num <= 0) return 'Must be > 0'
        if (num > 1000) return 'Seems too high'
        if (sibling?.obtained) {
            const obt = parseFloat(sibling.obtained)
            if (!isNaN(obt) && obt > num) return `Less than obtained (${obt})`
        }
    }

    if (field === 'credit') {
        if (value === '') return null
        if (isNaN(num) || num <= 0) return 'Must be > 0'
        if (num > 6) return 'Usually ≤ 6 hrs'
        if (!Number.isInteger(num)) return 'Whole numbers only'
    }

    if (field === 'grade') {
        if (value === '') return null
        const valid = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F']
        if (!valid.includes(value.toUpperCase())) return 'Use A+, A, B+… or F'
    }

    return null
}

const validateSubject = (item: any, type: string): string | null => {
    if (type === 'By Marks') {
        const obtErr = validateField('obtained', item.obtained ?? '', { total: item.total })
        if (obtErr) return `${item.name}: ${obtErr}`
        const totErr = validateField('total', item.total ?? '', { obtained: item.obtained })
        if (totErr) return `${item.name}: ${totErr}`
        const crErr = validateField('credit', item.credit ?? '')
        if (crErr) return `${item.name}: ${crErr}`
    } else {
        const grErr = validateField('grade', item.grade ?? '')
        if (grErr) return `${item.name}: ${grErr}`
        const crErr = validateField('credit', item.credit ?? '')
        if (crErr) return `${item.name}: ${crErr}`
    }
    return null
}

const useSgpaScreenModalView = () => {
    const dispatch = useDispatch()
    const computedSubjects = useSelector(selectComputedSubjects)
    const selectedType = useSelector(selectCalculatorType)
    const stats = useSelector(selectSgpaStats)

    const hasSubjects = computedSubjects.length > 0

    const [subModalVisible, setSubModalVisible] = useState(false)
    const [subjectName, setSubjectName] = useState('')
    const [subjectNameError, setSubjectNameError] = useState<string | null>(null)
    const [subDeleteModal, setSubDeleteModal] = useState(false)
    const [subjectToDelete, setSubjectToDelete] = useState<number | null>(null)
    const [saveConfirmModal, setSaveConfirmModal] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<Record<string, string | null>>({})

    const modalInputRef = useRef<TextInput>(null)

    const setFieldError = (id: number, field: string, error: string | null) => {
        setFieldErrors(prev => ({ ...prev, [`${id}_${field}`]: error }))
    }

    const getFieldError = (id: number, field: string) => fieldErrors[`${id}_${field}`] ?? null

    const openAddSubjectModal = () => {
        setSubjectName('')
        setSubjectNameError(null)
        setSubModalVisible(true)
    }

    const handleModalShow = () => {
        setTimeout(() => modalInputRef.current?.focus(), Platform.OS === 'android' ? 100 : 0)
    }

    const handleSubjectNameChange = (text: string) => {
        setSubjectName(text)
        if (subjectNameError) setSubjectNameError(null)
    }

    const handleAddSubject = (nameFromModal?: string) => {
        const trimmed = (typeof nameFromModal === 'string' ? nameFromModal : subjectName).trim()
        if (!trimmed) {
            setSubjectNameError('Subject name cannot be empty')
            return
        }
        if (trimmed.length < 2) {
            setSubjectNameError('Name must be at least 2 characters')
            return
        }
        const duplicate = computedSubjects.some(
            s => s.name.toLowerCase() === trimmed.toLowerCase()
        )
        if (duplicate) {
            setSubjectNameError('A subject with this name already exists')
            return
        }
        dispatch(addSubject(trimmed))
        setSubjectName('')
        setSubjectNameError(null)
        setSubModalVisible(false)
    }

    const handleCancelModal = () => {
        setSubjectName('')
        setSubjectNameError(null)
        setSubModalVisible(false)
    }

    const handleTypeChange = (value: string | null) => {
        if (value) {
            dispatch(setCalculatorType(value as CalculatorType))
            setFieldErrors({})
        }
    }

    const handleFieldChange = (id: number, field: string, value: string) => {
        dispatch(updateSubjectField({ id, field: field as any, value }))

        const subject = computedSubjects.find(s => s.id === id)
        if (!subject) return

        let err: string | null = null
        if (field === 'obtained') {
            err = validateField('obtained', value, { total: subject.total })
            const totErr = validateField('total', subject.total ?? '', { obtained: value })
            setFieldError(id, 'total', totErr)
        } else if (field === 'total') {
            err = validateField('total', value, { obtained: subject.obtained })
            const obtErr = validateField('obtained', subject.obtained ?? '', { total: value })
            setFieldError(id, 'obtained', obtErr)
        } else if (field === 'credit') {
            err = validateField('credit', value)
        } else if (field === 'grade') {
            err = validateField('grade', value)
        }

        setFieldError(id, field, err)
    }

    const confirmDelete = (id: number) => {
        setSubjectToDelete(id)
        setSubDeleteModal(true)
    }

    const handleDeleteConfirmed = () => {
        if (subjectToDelete !== null) {
            dispatch(deleteSubject(subjectToDelete))
            setFieldErrors(prev => {
                const next = { ...prev }
                Object.keys(next).forEach(k => {
                    if (k.startsWith(`${subjectToDelete}_`)) delete next[k]
                })
                return next
            })
        }
        setSubjectToDelete(null)
        setSubDeleteModal(false)
    }

    const handleSavePress = () => {
        if (computedSubjects.length === 0) {
            showToast("error", "No Subjects", "Please add at least one subject before saving.")
            return
        }

        const hasErrors = Object.values(fieldErrors).some(e => e !== null)
        if (hasErrors) {
            showToast("error", "Fix Errors", "Please fix the highlighted errors before saving.")
            return
        }

        for (const subject of computedSubjects) {
            const err = validateSubject(subject, selectedType)
            if (err) {
                showToast("error", "Incomplete Data", `${err}\n\nPlease fill in all required fields.`)
                return
            }
        }

        const sgpaNum = parseFloat(stats.sgpa)
        const credNum = parseFloat(stats.totalCredits)
        if (isNaN(sgpaNum) || isNaN(credNum) || stats.sgpa === '—' || stats.totalCredits === '—') {
            showToast("error", "Incomplete Data", "Please fill in all subject details before saving.")
            return
        }

        setSaveConfirmModal(true)
    }

    const handleSaveConfirmed = () => {
        dispatch(saveSemesterData({ sgpa: stats.sgpa, credits: stats.totalCredits }))
        setFieldErrors({})
        setSaveConfirmModal(false)
    }

    const hasAnyError = Object.values(fieldErrors).some(e => e !== null)

    return {
        handleTypeChange,
        selectedType,
        hasSubjects,
        stats,
        hasAnyError,
        computedSubjects,
        confirmDelete,
        handleFieldChange,
        getFieldError,
        handleSavePress,
        openAddSubjectModal,
        subModalVisible,
        handleModalShow,
        handleCancelModal,
        subjectNameError,
        modalInputRef,
        subjectName,
        handleSubjectNameChange,
        handleAddSubject,
        subDeleteModal,
        handleDeleteConfirmed,
        setSubjectToDelete,
        setSubDeleteModal,
        saveConfirmModal,
        handleSaveConfirmed,
        setSaveConfirmModal
    }
}

export default useSgpaScreenModalView