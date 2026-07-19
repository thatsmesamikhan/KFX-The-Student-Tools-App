import { useSelector } from 'react-redux'
import { selectCgpaSemesters, selectCgpaStats } from '../../redux/slices/GpaSlice';
import { useNavigation } from '@react-navigation/native'
import { COLORS } from '../../enums/StyleGuide';

const useHomeScreenModalView = () => {
    const navigation = useNavigation();

    const cgpaSemesters = useSelector(selectCgpaSemesters)
    const { cgpa } = useSelector(selectCgpaStats)

    const savedSemesters = cgpaSemesters.filter(sem => sem.source === 'mmkv')

    const latestSgpa = savedSemesters.length > 0
        ? savedSemesters[savedSemesters.length - 1].sgpa
        : '—'

    const hasAcademicData = cgpa !== '—' && latestSgpa !== '—'

    const chartData = savedSemesters.map((sem, index) => {
        const sgpaNum = parseFloat(sem.sgpa)
        const value = !isNaN(sgpaNum) ? (sgpaNum / 4) * 100 : 0
        return {
            value,
            frontColor: index % 3 === 2 ? COLORS.goldLight : COLORS.gold,
        }
    })
    return {
        chartData,
        navigation,
        cgpa,
        latestSgpa,
        hasAcademicData
    }
}

export default useHomeScreenModalView