import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { PROGRAMS } from '../../../dummy/Dummies'

const useCoursesOfferedModalView = () => {
    const navigation = useNavigation()
    const levels = Object.keys(PROGRAMS) as Array<keyof typeof PROGRAMS>
    const [activeLevel, setActiveLevel] = useState<keyof typeof PROGRAMS>('BS')
    const currentData = PROGRAMS[activeLevel]

    const departmentData = React.useMemo(() => {
        let index = 0
        return Object.entries(currentData.departments)
            .map(([dept, programs]) => {

                const item = {
                    id: dept,
                    department: dept,
                    programs,
                    startIndex: index
                }
                index += programs.length
                return item
            })
    }, [currentData])
    return {
        navigation,
        levels,
        activeLevel,
        setActiveLevel,
        departmentData,
        currentData
    }
}

export default useCoursesOfferedModalView