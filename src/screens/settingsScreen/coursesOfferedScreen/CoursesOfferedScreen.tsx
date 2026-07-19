import React from 'react'
import { View, ScrollView, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Label, NavBar } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { commonStyles } from '../../../enums/StyleGuide'
import { PROGRAMS } from '../../../dummy/Dummies'
import { DepartmentTable, LevelChip } from '../../../components'
import useCoursesOfferedModalView from './useCoursesOfferedModalView'
import { styles } from './Styles'

const CoursesOfferedScreen = () => {
    const {
        navigation,
        levels,
        activeLevel,
        setActiveLevel,
        departmentData,
        currentData
    } = useCoursesOfferedModalView()

    return (
        <SafeAreaView style={commonStyles.safeArea} edges={['top']}>
            <NavBar
                leftIcon={IMAGES.LEFT_ARROW}
                leftPress={() => navigation.goBack()}
                leftIconStyle={{ height: 15, width: 15 }}
                title='Programs offered'
                titleStyle={{ lineHeight: 25 }} />

            <View >
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabsRow}
                >
                    {levels.map((lvl) => (
                        <LevelChip
                            key={lvl}
                            level={PROGRAMS[lvl].label}
                            active={activeLevel === lvl}
                            onPress={() => setActiveLevel(lvl)}
                        />
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={departmentData}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                renderItem={({ item }) => (
                    <DepartmentTable
                        department={item.department}
                        programs={item.programs}
                        startIndex={item.startIndex}
                    />
                )}

                ListFooterComponent={
                    <View style={styles.footer}>
                        <View style={styles.footerLine} />
                        <Label
                            style={styles.footerText}
                            label={`End of ${currentData.label} Programs`}
                        />
                        <View style={styles.footerLine} />
                    </View>
                }
            />
        </SafeAreaView>
    )
}

export default CoursesOfferedScreen