import { View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import useSgpaScreenModalView from './useSgpaScreenModalView';
import { CustomButton, EmptyStateCard, IconButton, KeyboardAware, Label } from '../../../../commons';
import { styles } from './Styles';
import { dropDownData } from '../../../../dummy/Dummies';
import { hp } from '../../../../enums/StyleGuide';
import { IMAGES } from '../../../../assets/images';
import { AnimatedCard, RenameModal, StatsCard, SubjectCard, WarningModal } from '../../../../components';
import { SVGS } from '../../../../assets/svgs';
import { SegmentSwitch } from '../../../../components/calculatorScreenComponents';

const SgpaCalculatorScreen = () => {

    const {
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
        handleAddSubject,
        subDeleteModal,
        handleDeleteConfirmed,
        setSubjectToDelete,
        setSubDeleteModal,
        saveConfirmModal,
        handleSaveConfirmed,
        setSaveConfirmModal
    } = useSgpaScreenModalView();

    return (
        <SafeAreaView edges={[]} style={styles.container}>
            <KeyboardAware contentContainerStyle={styles.scrollContent}>

                <View style={styles.headerRow}>
                    <SegmentSwitch options={dropDownData} value={selectedType} onChange={handleTypeChange} />
                </View>

                {hasSubjects && <StatsCard stats={stats} selectedType={selectedType} />}

                {hasSubjects ? (
                    <>
                        <View style={styles.sectionRow}>
                            <Label label="Your Subjects" style={styles.sectionLabel} />
                            {hasAnyError && (
                                <View style={styles.errorPill}>
                                    <Label label=' ⚠ Fix errors' style={styles.errorPillText} />
                                </View>
                            )}
                        </View>

                        {computedSubjects.map((item, index) => (
                            <AnimatedCard key={item.id} index={index}>
                                <SubjectCard
                                    item={item}
                                    selectedType={selectedType}
                                    onDelete={confirmDelete}
                                    onFieldChange={handleFieldChange}
                                    getFieldError={getFieldError}
                                />
                            </AnimatedCard>
                        ))}

                        <CustomButton
                            onPress={handleSavePress}
                            title="Save Semester"
                            //@ts-ignore
                            buttonStyle={[styles.saveBtn, hasAnyError && styles.saveBtnDisabled]}
                        />
                    </>
                ) :
                    (
                        <EmptyStateCard
                            containerStyle={{ paddingHorizontal: 16 }}
                            image={IMAGES.SGPA_EMPTY_ICON}
                            title="No subjects yet"
                            subtitle="Add your first subject to start calculating your SGPA."
                            buttonTitle="Add Subject"
                            onButtonPress={openAddSubjectModal}
                            buttonIcon={<SVGS.PLUS_CIRCLE height={20} width={20} />}
                        />
                    )
                }

            </KeyboardAware>

            {
                hasSubjects &&
                <IconButton
                    icon={IMAGES.PLUS}
                    onPress={openAddSubjectModal}
                    iconStyle={styles.fabIcon}
                    iconContainer={styles.fab}
                />
            }

            {subModalVisible && (
                <RenameModal
                    visible={subModalVisible}
                    onShow={handleModalShow}
                    //@ts-ignore
                    inputRef={modalInputRef}
                    icon={IMAGES.SUBJECT}
                    title='New Subject'
                    subTitle='Enter a unique name for this subject.'
                    placeHolder='e.g. Digital Logic Design'
                    mainActionTitle='Add'
                    onConfirm={handleAddSubject}
                    onCancel={handleCancelModal}
                    error={subjectNameError ?? undefined}
                    showError={!!subjectNameError}
                    actionsStyle={{ marginTop: hp('3%') }}
                    onSubmitEditing={() => handleAddSubject()}
                />
            )}

            {subDeleteModal && (
                <WarningModal
                    visible={subDeleteModal}
                    title="Delete Subject?"
                    subTitle="This subject and its marks will be permanently removed."
                    mainFuncTitle="Delete"
                    mainFuncPress={handleDeleteConfirmed}
                    cancelPress={() => {
                        setSubjectToDelete(null)
                        setSubDeleteModal(false)
                    }}
                />
            )}

            {saveConfirmModal && (
                <WarningModal
                    visible={saveConfirmModal}
                    title="Save Semester?"
                    subTitle={`SGPA: ${stats.sgpa}  ·  Credits: ${stats.totalCredits}\n\nThis will be saved to your CGPA and all subjects will be cleared.`}
                    mainFuncTitle="Save"
                    mainFuncPress={handleSaveConfirmed}
                    cancelPress={() => setSaveConfirmModal(false)}
                />
            )}
        </SafeAreaView>
    )
}

export default SgpaCalculatorScreen