import { View, Animated } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { CustomButton, EmptyStateCard, IconButton, InputField, KeyboardAware, Label } from '../../../../commons'
import { IMAGES } from '../../../../assets/images'
import { SVGS } from '../../../../assets/svgs'
import { WarningModal } from '../../../../components'
import { COLORS, commonStyles, hp } from '../../../../enums/StyleGuide'
import useCgpaCalculatorScreen from './useCgpaCalculatorScreen'
import { styles } from './Styles'

const CgpaCalculatorScreen = () => {
    const {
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
    } = useCgpaCalculatorScreen()

    return (
        <SafeAreaView edges={[]} style={commonStyles.safeArea}>
            <KeyboardAware contentContainerStyle={styles.scrollContent}>

                {semesters.length === 0 ? (
                    <EmptyStateCard
                        containerStyle={{ paddingHorizontal: 16 }}
                        image={IMAGES.CGPA_EMPTY_ICON}
                        title="No semesters yet"
                        subtitle={`Save a semester from the SGPA calculator or tap "Add Semester" below.`}
                        buttonTitle="Add Semester"
                        onButtonPress={handleAddSemester}
                        buttonIcon={<SVGS.PLUS_CIRCLE height={20} width={20} />}
                    />

                ) : (

                    <>
                        <LinearGradient
                            colors={[COLORS.textDarkColor, COLORS.darkBlue, COLORS.textDarkColor]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.cgpaCard}
                        >
                            <View style={styles.ringOuter} />
                            <View style={styles.ringInner} />

                            <View style={styles.cgpaCardTop}>
                                <View>
                                    <Label label='Cumulative GPA' style={styles.cgpaCardLabel} />
                                    <Label label={stats.cgpa} style={[styles.cgpaCardValue, { color: getGpaColor(cgpa) }]} />
                                </View>

                                <View style={styles.cgpaCircle}>
                                    <View style={[styles.cgpaCircleInner, { borderColor: getGpaColor(cgpa) }]}>
                                        <Label
                                            label={cgpaIsValid ? cgpa.toFixed(1) : '—'}
                                            style={[styles.cgpaCircleText, { color: getGpaColor(cgpa) }]}
                                        />
                                        <Label label='/ 4.0' style={styles.cgpaCircleScale} />
                                    </View>
                                </View>
                            </View>

                            <View style={styles.cgpaDivider} />
                            <View style={styles.cgpaCardBottom}>
                                <View style={styles.cgpaStat}>
                                    <Label label={semesters.length.toString()} style={styles.cgpaStatValue} />
                                    <Label label='Semesters' style={styles.cgpaStatLabel} />
                                </View>
                                <View style={styles.cgpaStatDivider} />
                                <View style={styles.cgpaStat}>
                                    <Label label={stats.totalCredits || '0'} style={styles.cgpaStatValue} />
                                    <Label label='Credit Hours' style={styles.cgpaStatLabel} />
                                </View>
                                <View style={styles.cgpaStatDivider} />
                                <View style={styles.cgpaStat}>
                                    <Label
                                        style={[styles.cgpaStatValue, { color: getGpaColor(cgpa) }]}
                                        label={getStandingLabel(cgpa)}
                                    />
                                    <Label label='Standing' style={styles.cgpaStatLabel} />
                                </View>
                            </View>
                        </LinearGradient>

                        <View style={styles.sectionHeader}>
                            <Label label='Semesters' style={styles.sectionTitle} />
                            <View style={styles.sectionBadge}>
                                <Label label={semesters.length.toString()} style={styles.sectionBadgeText} />
                            </View>
                        </View>

                        {semesters.map((sem, index) => {
                            const anim = getCardAnim(sem.id)
                            return (
                                <Animated.View
                                    key={sem.id}
                                    style={[
                                        styles.semesterCard,
                                        {
                                            opacity: anim,
                                            transform: [{
                                                translateY: anim.interpolate({
                                                    inputRange: [0, 1],
                                                    outputRange: [24, 0],
                                                }),
                                            }],
                                        },
                                    ]}
                                >
                                    <View style={styles.cardHeader}>
                                        <View style={styles.cardHeaderLeft}>
                                            <View style={[
                                                styles.semesterBadgeCircle,
                                                sem.source === 'mmkv' && styles.semesterBadgeCircleSaved,
                                            ]}>
                                                <Label label={(index + 1).toString()} style={styles.semesterBadgeNum} />
                                            </View>
                                            <View>
                                                <Label label={`Semester ${index + 1}`} style={styles.cardTitle} />
                                                {sem.source === 'mmkv' && (
                                                    <View style={styles.savedChip}>
                                                        <View style={styles.savedDot} />
                                                        <Label label='Saved' style={styles.savedChipText} />
                                                    </View>
                                                )}
                                            </View>
                                        </View>
                                        <IconButton
                                            onPress={() => confirmDelete(sem.id)}
                                            icon={IMAGES.TRASH}
                                            iconContainer={styles.deleteBtn}
                                            iconStyle={styles.trashIcon}
                                        />
                                    </View>

                                    <View style={styles.inputRow}>
                                        <View style={styles.inputWrap}>
                                            <InputField
                                                label="SGPA"
                                                placeHolder="3.75"
                                                value={sem.sgpa}
                                                onChangeText={text => handleFieldChange(sem.id, 'sgpa', text)}
                                                keyBoardType="numeric"
                                                editable={sem.source !== 'mmkv'}
                                                mainStyle={styles.inputMain}
                                                inputFieldStyle={styles.inputInner}
                                            />
                                        </View>
                                        <View style={styles.inputDivider} />
                                        <View style={styles.inputWrap}>
                                            <InputField
                                                label="Credits"
                                                placeHolder="18"
                                                value={sem.credits}
                                                onChangeText={text => handleFieldChange(sem.id, 'credits', text)}
                                                keyBoardType="numeric"
                                                editable={sem.source !== 'mmkv'}
                                                mainStyle={styles.inputMain}
                                                inputFieldStyle={styles.inputInner}
                                            />
                                        </View>
                                    </View>

                                    <View style={styles.summaryRow}>
                                        <Label
                                            style={styles.summaryLabel}
                                            label={sem.source === 'mmkv' ? 'From SGPA Calculator' : 'Manual entry'}
                                        />
                                        <Label style={styles.summaryValue} label={getSemesterCalcLabel(sem.sgpa, sem.credits)} />
                                    </View>

                                    {sem.source === 'manual' && canSave(sem.sgpa, sem.credits) && (
                                        <CustomButton
                                            title='Save Semester'
                                            onPress={() => handleSavePress(sem.id)}
                                            buttonStyle={styles.cardSaveBtn}
                                        />
                                    )}
                                </Animated.View>
                            )
                        })}

                        <View style={{ height: hp('8%') }} />
                    </>
                )}
            </KeyboardAware>

            {
                semesters.length !== 0 &&
                <IconButton
                    icon={IMAGES.PLUS}
                    onPress={handleAddSemester}
                    iconStyle={styles.fabIcon}
                    iconContainer={styles.fab}
                />
            }

            {deleteModal && (
                <WarningModal
                    visible={deleteModal}
                    cancelPress={handleDeleteCancelled}
                    mainFuncTitle='Delete'
                    title='Delete Semester?'
                    subTitle='This semester will be permanently removed from your CGPA.'
                    mainFuncPress={handleDeleteConfirmed}
                />
            )}

            {saveTargetId !== null && (
                <WarningModal
                    visible={saveTargetId !== null}
                    title='Save Semester?'
                    subTitle={
                        saveTargetSemester
                            ? `SGPA: ${saveTargetSemester.sgpa}  ·  Credits: ${saveTargetSemester.credits}\n\nThis will permanently save the semester data.`
                            : 'This will permanently save the semester data.'
                    }
                    mainFuncTitle='Save'
                    mainFuncPress={handleSaveConfirmed}
                    cancelPress={() => setSaveTargetId(null)}
                />
            )}
        </SafeAreaView>
    )
}

export default CgpaCalculatorScreen