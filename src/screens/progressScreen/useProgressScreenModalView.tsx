import { useEffect, useRef, useState } from "react"
import { Animated } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useSelector } from "react-redux"
import { selectCgpaSemesters } from "../../redux/slices/GpaSlice"
import LottieView from "lottie-react-native"
import { useNavigation } from '@react-navigation/native'
import { SVGS } from "../../assets/svgs"

type ChartDataType = {
    value: number
    label: string
}

type SelectedPointType = ChartDataType & {
    index: number
}

const useProgressScreenModalView = () => {
    const insets = useSafeAreaInsets()
    const [selectedPoint, setSelectedPoint] = useState<SelectedPointType | null>(null)
    const lottieRef = useRef<LottieView>(null)
    const cardAnim = useRef(new Animated.Value(0)).current
    const navigation = useNavigation();
    const cgpaSemesters = useSelector(selectCgpaSemesters)

    const savedSemesters = cgpaSemesters
        .filter(sem => sem.source === 'mmkv')
        .sort((a, b) => a.id - b.id)

    const progressData: ChartDataType[] = savedSemesters.map((sem, index) => ({
        value: parseFloat(sem.sgpa) || 0,
        label: `S${index + 1}`,
    }))

    const hasData = progressData.length > 0

    const latestSemester = savedSemesters[savedSemesters.length - 1]
    const currentSgpa = latestSemester ? parseFloat(latestSemester.sgpa).toFixed(2) : '—'
    const totalCredits = savedSemesters.reduce((sum, sem) => {
        const cr = parseFloat(sem.credits)
        return sum + (isNaN(cr) ? 0 : cr)
    }, 0)

    useEffect(() => {
        setSelectedPoint(null)
    }, [progressData.length])

    useEffect(() => {
        if (selectedPoint) {
            cardAnim.setValue(0)
            const anim = Animated.spring(cardAnim, {
                toValue: 1,
                useNativeDriver: true,
                tension: 80,
                friction: 9,
            })
            anim.start()
            return () => anim.stop()
        }
    }, [selectedPoint])

    const infoData = [
        {
            id: 1,
            info: currentSgpa,
            label: 'Current SGPA',
            icon: <SVGS.STAR_WITHIN_CIRCLE />
        },
        {
            id: 2,
            info: totalCredits > 0 ? totalCredits.toString() : '—',
            label: 'Total Credits',
            icon: <SVGS.STARS_WITHIN_CIRCLE />
        },
    ]
    return {
        insets,
        hasData,
        progressData,
        setSelectedPoint,
        selectedPoint,
        cardAnim,
        infoData,
        lottieRef,
        navigation
    }
}

export default useProgressScreenModalView