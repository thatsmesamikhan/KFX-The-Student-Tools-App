import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { IconButton, InputField, Label } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { COLORS, FONT } from '../../../enums/StyleGuide'


const SubjectCard = ({
    item,
    selectedType,
    onDelete,
    onFieldChange,
    getFieldError,
}: {
    item: any
    selectedType: string
    onDelete: (id: number) => void
    onFieldChange: (id: number, field: string, value: string) => void
    getFieldError: (id: number, field: string) => string | null
}) => {
    const isByMarks = selectedType === 'By Marks'
    const hasResult = item.gradePoints !== '—'

    const obtainedErr = getFieldError(item.id, 'obtained')
    const totalErr = getFieldError(item.id, 'total')
    const creditErr = getFieldError(item.id, 'credit')
    const gradeErr = getFieldError(item.id, 'grade')
    const hasError = !!(obtainedErr || totalErr || creditErr || gradeErr)

    return (
        <View style={[styles.subjectCard, hasError && styles.subjectCardError]}>
            <View style={styles.subjectHeader}>
                <View style={[styles.subjectDot, hasError && styles.subjectDotError]} />
                <Text allowFontScaling={false} style={styles.subjectName} numberOfLines={1}>{item.name}</Text>
                <IconButton
                    onPress={() => onDelete(item.id)}
                    // icon={<Image source={IMAGES.TRASH} style={styles.trashIcon} />}
                    icon={IMAGES.TRASH}
                    iconContainer={styles.deleteBtn}
                    iconStyle={styles.trashIcon}
                />
            </View>

            <View style={styles.inputRow}>
                {isByMarks ? (
                    <>
                        <View style={styles.inputWrap}>
                            <InputField
                                label="Obtained"
                                placeHolder="0"
                                value={item.obtained}
                                onChangeText={(t: string) => onFieldChange(item.id, 'obtained', t)}
                                keyBoardType="numeric"
                                //@ts-ignore
                                mainStyle={[styles.inputMain, obtainedErr ? styles.inputError : null]}
                                inputFieldStyle={styles.inputBg}
                            />
                            {obtainedErr ?
                                <Label style={styles.inlineError}
                                    label={obtainedErr} />
                                : null}
                        </View>
                        <View style={styles.inputWrap}>
                            <InputField
                                label="Total"
                                placeHolder="100"
                                value={item.total}
                                onChangeText={(t: string) => onFieldChange(item.id, 'total', t)}
                                keyBoardType="numeric"
                                //@ts-ignore
                                mainStyle={[styles.inputMain, totalErr ? styles.inputError : null]}
                                inputFieldStyle={styles.inputBg}
                            />
                            {totalErr ? <Label style={styles.inlineError} label={totalErr} /> : null}
                        </View>
                        <View style={styles.inputWrap}>
                            <InputField
                                label="Cr. Hrs"
                                placeHolder="3"
                                value={item.credit}
                                onChangeText={(t: string) => onFieldChange(item.id, 'credit', t)}
                                keyBoardType="numeric"
                                //@ts-ignore
                                mainStyle={[styles.inputMain, creditErr ? styles.inputError : null]}
                                inputFieldStyle={styles.inputBg}
                            />
                            {creditErr ? <Label style={styles.inlineError} label={creditErr} /> : null}
                        </View>
                    </>
                ) : (
                    <>
                        <View style={styles.inputWrapHalf}>
                            <InputField
                                label="Grade (A+, B…)"
                                placeHolder="A+"
                                value={item.grade}
                                onChangeText={(t: string) => onFieldChange(item.id, 'grade', t.toUpperCase())}
                                //@ts-ignore
                                mainStyle={[styles.inputMain, gradeErr ? styles.inputError : null]}
                                inputFieldStyle={styles.inputBg}
                            />
                            {gradeErr ? <Label style={styles.inlineError} label={gradeErr} /> : null}
                        </View>
                        <View style={styles.inputWrapHalf}>
                            <InputField
                                label="Cr. Hours"
                                placeHolder="3"
                                value={item.credit}
                                onChangeText={(t: string) => onFieldChange(item.id, 'credit', t)}
                                keyBoardType="numeric"
                                //@ts-ignore
                                mainStyle={[styles.inputMain, creditErr ? styles.inputError : null]}
                                inputFieldStyle={styles.inputBg}
                            />
                            {creditErr ? <Label style={styles.inlineError} label={creditErr} /> : null}
                        </View>
                    </>
                )}
            </View>

            <View style={styles.calcRow}>
                <Label style={styles.calcLabel} label='Auto-calculated' />
                {hasResult ? (
                    <View style={styles.calcBadge}>
                        <Text allowFontScaling={false} style={styles.calcBadgeText}>{item.gradePoints} GPA · {item.grade}</Text>
                    </View>
                ) : (
                    <Label style={styles.calcEmpty} label='Fill in values above' />
                )}
            </View>
        </View>
    )
}

export default SubjectCard

const styles = StyleSheet.create({
    subjectCard: {
        width: '100%',
        borderRadius: 18,
        backgroundColor: COLORS.white,
        marginBottom: 10,
        padding: 14,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    subjectCardError: {
        borderColor: '#FCA5A5',
        backgroundColor: '#FFFAFA',
    },
    subjectHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 0.6,
        borderColor: COLORS.grey,
    },
    subjectDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.darkBlue,
        marginRight: 10,
        opacity: 0.75,
    },
    subjectDotError: {
        backgroundColor: COLORS.red,
        opacity: 1,
    },
    subjectName: {
        fontFamily: FONT.semiBold,
        fontSize: 16,
        color: COLORS.darkBlue,
        flex: 1,
        marginRight: 8,
    },
    trashIcon: {
        height: 18,
        width: 18,
        tintColor: COLORS.white,
    },
    deleteBtn: {
        width: 34,
        height: 34,
        borderRadius: 9,
        backgroundColor: COLORS.red,
    },

    inputRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 8,
        borderBottomWidth: 0.6,
        borderColor: COLORS.grey,
    },
    inputWrap: {
        width: '32%',
    },
    inputWrapHalf: {
        width: '48%',
    },
    inputMain: {
        borderWidth: 0,
        borderBottomWidth: 0,
        backgroundColor: COLORS.light_blue,
    },
    inputError: {
        borderWidth: 1.5,
        borderBottomWidth: 1.5,
        borderColor: '#FCA5A5',
        backgroundColor: '#FFF5F5',
    },
    inputBg: {
        backgroundColor: COLORS.light_blue,
    },
    inlineError: {
        fontFamily: FONT.regular,
        fontSize: 9,
        color: COLORS.red,
        marginTop: 2,
        paddingHorizontal: 4,
    },
    calcRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 9,
    },
    calcLabel: {
        fontFamily: FONT.regular,
        color: COLORS.grey3,
        fontSize: 11,
    },
    calcBadge: {
        backgroundColor: COLORS.light_blue,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
    },
    calcBadgeText: {
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
        fontSize: 11,
    },
    calcEmpty: {
        fontFamily: FONT.regular,
        color: COLORS.grey3,
        fontSize: 11,
        fontStyle: 'italic',
    },
})