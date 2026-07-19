import { StyleSheet, View, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, FONT, hp, commonStyles } from '../../../enums/StyleGuide'
import { NavBar, Label, ScreenHeader } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { useNavigation } from '@react-navigation/native'

type FormulaRow = {
    label: string
    value: string
}

type FormulaCardProps = {
    title: string
    tag: string
    formula: string
    description: string
    rows?: FormulaRow[]
}

const FormulaCard = ({ title, tag, formula, description, rows }: FormulaCardProps) => {
    return (
        <View style={styles.detailCard}>
            <View style={styles.detailAccentBar} />

            <View style={styles.detailInner}>
                <View style={styles.detailTopRow}>
                    <Label label={title} style={styles.detailTitle} />
                    <View style={styles.gpaBadge}>
                        <Label label={tag} style={styles.gpaBadgeText} />
                    </View>
                </View>

                <View style={styles.formulaBox}>
                    <Label label={formula} style={styles.formulaText} />
                </View>

                <Label label={description} style={styles.detailHint} />

                {rows && rows.length > 0 && (
                    <View style={styles.rowsContainer}>
                        {rows.map((row, idx) => (
                            <View
                                key={idx}
                                style={[
                                    styles.rowItem,
                                    idx !== rows.length - 1 && styles.rowItemBorder,
                                ]}
                            >
                                <Label label={row.label} style={styles.rowLabel} />
                                <Label label={row.value} style={styles.rowValue} />
                            </View>
                        ))}
                    </View>
                )}
            </View>
        </View>
    )
}

const GpaFormulaScreen = () => {
    const navigation = useNavigation()

    return (
        <SafeAreaView style={commonStyles.safeArea}>
            <NavBar
                leftIcon={IMAGES.LEFT_ARROW}
                leftPress={() => navigation.goBack()}
                leftIconStyle={{ height: 15, width: 15 }}
                title='Formulas'
                titleStyle={{ lineHeight: 25 }}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                bounces={true}
            >
                <View style={styles.contentSection}>
                    <ScreenHeader
                        headerLabel='How We Calculate'
                        subHeaderLabel='A quick breakdown of the SGPA and CGPA formulas used in this app.'
                    />

                    <View style={styles.sectionLabelRow}>
                        <Label label='SGPA · By Marks' style={styles.sectionLabel} />
                        <View style={styles.pill}>
                            <Label label='Marks Based' style={styles.pillText} />
                        </View>
                    </View>

                    <FormulaCard
                        title='Percentage → Grade Point'
                        tag='Step 1'
                        formula='Percentage = (Obtained ÷ Total) × 100'
                        description='Each subject’s marks are first converted into a percentage, which is then mapped to a grade point using the scale below.'
                        rows={[
                            { label: '95% and above', value: '4.00 (A+)' },
                            { label: '86% – 94%', value: '4.00 (A)' },
                            { label: '80% – 85%', value: '3.70 (A-)' },
                            { label: '76% – 79%', value: '3.30 (B+)' },
                            { label: '72% – 75%', value: '3.00 (B)' },
                            { label: '68% – 71%', value: '2.70 (B-)' },
                            { label: '64% – 67%', value: '2.30 (C+)' },
                            { label: '60% – 63%', value: '2.00 (C)' },
                            { label: '57% – 59%', value: '1.70 (C-)' },
                            { label: '54% – 56%', value: '1.30 (D+)' },
                            { label: '50% – 53%', value: '1.00 (D)' },
                            { label: 'Below 50%', value: '0.00 (F)' },
                        ]}
                    />

                    <View style={styles.sectionLabelRow}>
                        <Label label='SGPA · By Grades' style={styles.sectionLabel} />
                        <View style={styles.pill}>
                            <Label label='Grade Based' style={styles.pillText} />
                        </View>
                    </View>

                    <FormulaCard
                        title='Letter Grade → Grade Point'
                        tag='Step 1'
                        formula='Grade Point = Lookup(Letter Grade)'
                        description='If you already know your letter grade, it’s matched directly to its grade point using this scale.'
                        rows={[
                            { label: 'A+ / A', value: '4.00' },
                            { label: 'A-', value: '3.70' },
                            { label: 'B+', value: '3.30' },
                            { label: 'B', value: '3.00' },
                            { label: 'B-', value: '2.70' },
                            { label: 'C+', value: '2.30' },
                            { label: 'C', value: '2.00' },
                            { label: 'C-', value: '1.70' },
                            { label: 'D+', value: '1.30' },
                            { label: 'D', value: '1.00' },
                            { label: 'F', value: '0.00' },
                        ]}
                    />

                    <View style={styles.sectionLabelRow}>
                        <Label label='SGPA Formula' style={styles.sectionLabel} />
                        <View style={styles.pill}>
                            <Label label='Per Semester' style={styles.pillText} />
                        </View>
                    </View>

                    <FormulaCard
                        title='Semester GPA (SGPA)'
                        tag='Step 2'
                        formula='SGPA = Σ(Grade Point × Credit) ÷ Σ(Credit)'
                        description='Every subject’s grade point is multiplied by its credit hours. These weighted values are summed and divided by the total credits for the semester.'
                        rows={[
                            { label: 'Weighted Sum', value: 'GP₁×Cr₁ + GP₂×Cr₂ + ...' },
                            { label: 'Total Credits', value: 'Cr₁ + Cr₂ + ...' },
                            { label: 'Avg %', value: '(Σ % × Cr) ÷ Σ Cr' },
                        ]}
                    />

                    <View style={styles.sectionLabelRow}>
                        <Label label='CGPA Formula' style={styles.sectionLabel} />
                        <View style={styles.pill}>
                            <Label label='Overall' style={styles.pillText} />
                        </View>
                    </View>

                    <FormulaCard
                        title='Cumulative GPA (CGPA)'
                        tag='Final'
                        formula='CGPA = Σ(SGPA × Sem Credits) ÷ Σ(Sem Credits)'
                        description='Once a semester is saved, its SGPA is weighted by that semester’s total credits. All saved semesters are then combined the same way to produce your overall CGPA.'
                        rows={[
                            { label: 'Weighted Sum', value: 'SGPA₁×Cr₁ + SGPA₂×Cr₂ + ...' },
                            { label: 'Total Credits', value: 'Cr₁ + Cr₂ + ...' },
                        ]}
                    />

                    <View style={styles.noteCard}>
                        <Label
                            label='Note: Only saved semesters are included in CGPA calculations. Subjects with missing or invalid marks/credits are automatically excluded from totals.'
                            style={styles.noteText}
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default GpaFormulaScreen

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        paddingBottom: hp('3%'),
    },

    contentSection: {
        paddingHorizontal: 16,
    },

    sectionLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('2.5%'),
    },

    sectionLabel: {
        fontFamily: FONT.semiBold,
        fontSize: 13,
        color: COLORS.darkBlue,
        textTransform: 'uppercase',
    },

    pill: {
        backgroundColor: COLORS.darkBlue,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
    },

    pillText: {
        color: COLORS.white,
        fontSize: 11,
    },

    detailCard: {
        marginTop: hp('1.2%'),
        backgroundColor: COLORS.white,
        borderRadius: 20,
        elevation: 8,
        overflow: 'hidden',
    },

    detailAccentBar: {
        height: 4,
        backgroundColor: COLORS.darkBlue,
    },

    detailInner: {
        padding: 18,
    },

    detailTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    detailTitle: {
        fontSize: 16,
        fontFamily: FONT.bold,
        flex: 1,
        marginRight: 8,
    },

    gpaBadge: {
        backgroundColor: '#eef',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },

    gpaBadgeText: {
        fontSize: 12,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
    },

    formulaBox: {
        marginTop: 12,
        backgroundColor: '#f4f6fb',
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 12,
    },

    formulaText: {
        fontSize: 13,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
        textAlign: 'center',
    },

    detailHint: {
        marginTop: 10,
        fontSize: 12,
        color: COLORS.grey4,
        lineHeight: 18,
    },

    rowsContainer: {
        marginTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },

    rowItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },

    rowItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },

    rowLabel: {
        fontSize: 12,
        color: COLORS.grey3,
    },

    rowValue: {
        fontSize: 12,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
    },

    noteCard: {
        marginTop: hp('2%'),
        backgroundColor: '#fff7e6',
        borderRadius: 16,
        padding: 14,
        marginBottom: hp('1%'),
    },

    noteText: {
        fontSize: 12,
        color: '#8a6d1d',
        lineHeight: 18,
    },
})