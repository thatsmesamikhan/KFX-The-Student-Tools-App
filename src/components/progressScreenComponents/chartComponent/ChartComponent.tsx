import { ScrollView, StyleSheet, View } from 'react-native'
import React from 'react'
import { LineChart } from 'react-native-gifted-charts'
import { Label } from '../../../commons'
import { COLORS, FONT, hp } from '../../../enums/StyleGuide'


interface ChartDataType {
    value: number
    label: string
}

interface ChartComponentProps {
    progressData: ChartDataType[]
    setSelectedPoint: (point: ChartDataType & { index: number }) => void
    selectedIndex?: number | null
}

const ChartComponent = ({ progressData, setSelectedPoint, selectedIndex }: ChartComponentProps) => {
    const Y_AXIS_WIDTH = 65
    const chartWidth = Math.max(
        progressData.length * 70 + Y_AXIS_WIDTH + 50,
        280
    )
    const values = progressData.map(d => d.value)
    const maxVal = values.length ? Math.max(...values) : 0
    const avgVal = values.length ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : '—'

    return (
        <View style={styles.chartWrapper}>
            <View style={styles.statsStrip}>
                <View style={styles.statItem}>
                    <Label label={progressData?.length.toString()} style={styles.statValue} />
                    <Label label='Semesters' style={styles.statLabel} />
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Label label={maxVal.toFixed(2)} style={styles.statValue} />
                    <Label label='Best SGPA' style={styles.statLabel} />
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Label label={avgVal.toString()} style={styles.statValue} />
                    <Label label='Average' style={styles.statLabel} />
                </View>
            </View>

            <View style={styles.axisRow}>
                <Label label='SGPA' style={styles.yAxisLabel} />
            </View>

            <ScrollView
                key={progressData.length}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
                bounces={false}
            >
                <LineChart
                    data={progressData.map((item, i) => ({
                        ...item,
                        dataPointColor: i === selectedIndex ? COLORS.light_blue : COLORS.darkBlue,
                        dataPointRadius: i === selectedIndex ? 8 : 5,
                        showValuesAsDataPointsText: true,
                    }))}
                    yAxisLabelWidth={Y_AXIS_WIDTH}
                    width={chartWidth}
                    spacing={70}
                    initialSpacing={24}
                    endSpacing={60}
                    areaChart
                    curved
                    isAnimated
                    animationDuration={900}
                    thickness={2.5}
                    color={COLORS.light_blue}
                    startFillColor={COLORS.darkBlue}
                    endFillColor={COLORS.white}
                    startOpacity={0.18}
                    endOpacity={0.01}
                    dataPointsColor={COLORS.darkBlue}
                    dataPointsRadius={5}
                    yAxisColor="transparent"
                    xAxisColor={COLORS.grey3 ?? '#e0e0e0'}
                    xAxisThickness={1}
                    yAxisTextStyle={styles.axisText}
                    xAxisLabelTextStyle={styles.axisText}
                    maxValue={4}
                    noOfSections={4}
                    showValuesAsDataPointsText
                    textFontSize={11}
                    textColor={COLORS.darkBlue}
                    textShiftY={-8}
                    rulesType="solid"
                    rulesColor={`${COLORS.grey3 ?? '#e0e0e0'}50`}
                    rulesThickness={1}
                    showReferenceLine1
                    referenceLine1Position={3.0}
                    referenceLine1Config={{
                        color: `${COLORS.light_blue}60`,
                        dashWidth: 4,
                        dashGap: 6,
                        thickness: 1,
                    }}
                    onPress={(item: ChartDataType, index: number) => {
                        setSelectedPoint({ ...item, index })
                    }}
                />
            </ScrollView>
            <Label label='Semester →' style={styles.xAxisLabel} />
        </View>
    )
}

export default ChartComponent

const styles = StyleSheet.create({
    chartWrapper: {
        marginTop: hp('1.5%'),
        backgroundColor: COLORS.white,
        borderRadius: 20,
        paddingTop: 16,
        paddingBottom: 14,
        paddingHorizontal: 4,
        shadowColor: '#1a2a5e',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.10,
        shadowRadius: 16,
        elevation: 8,
        overflow: 'hidden',
    },
    statsStrip: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginHorizontal: 12,
        marginBottom: 16,
        backgroundColor: COLORS.light_blue,
        borderRadius: 12,
        paddingVertical: 10,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        height: 28,
        backgroundColor: COLORS.grey,
    },
    statValue: {
        fontFamily: FONT.bold,
        fontSize: 18,
        color: COLORS.darkBlue,
        letterSpacing: 0.2,
    },
    statLabel: {
        fontFamily: FONT.regular,
        fontSize: 11,
        color: COLORS.grey3 ?? '#888',
        marginTop: 2,
        letterSpacing: 0.3,
    },
    axisRow: {
        paddingLeft: 14,
        marginBottom: 2,
    },
    yAxisLabel: {
        fontFamily: FONT.semiBold,
        fontSize: 12,
        color: COLORS.darkBlue,
        letterSpacing: 1,
        textTransform: 'uppercase',
        opacity: 0.65,
    },
    scrollContainer: {
        paddingLeft: 12,
        paddingRight: 20,
    },
    axisText: {
        color: COLORS.black,
        fontSize: 11,
        fontFamily: FONT.regular,
    },
    xAxisLabel: {
        marginTop: 6,
        marginRight: 16,
        alignSelf: 'flex-end',
        fontFamily: FONT.semiBold,
        fontSize: 12,
        color: COLORS.darkBlue,
        opacity: 0.65,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    },
})