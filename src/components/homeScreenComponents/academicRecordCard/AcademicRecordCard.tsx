import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useRef } from 'react'
import LottieView from 'lottie-react-native'
import { Label, ScreenHeader } from '../../../commons';
import { IMAGES } from '../../../assets/images';
import { LOTTIES } from '../../../assets/lotties';
import { ACTIVE_OPACITY, COLORS, FONT, hp, wp } from '../../../enums/StyleGuide';
import { BarChart } from 'react-native-gifted-charts'
import { SVGS } from '../../../assets/svgs';


interface ChartData {
    value: number;
    label?: string;
    frontColor?: string;
}

interface props {
    CGPA: string,
    SGPA: string,
    detailStatPress: () => void
    data: ChartData[];
    isEmpty?: boolean;
}

const HomeScreenGpaCard = ({ CGPA, SGPA, detailStatPress, data, isEmpty }: props) => {
    const lottieRef = useRef<LottieView>(null)

    if (isEmpty) {
        return (
            <View style={styles.card}>
                <View style={styles.emptyContainer}>
                    <LottieView
                        ref={lottieRef}
                        source={LOTTIES.NO_DATA}
                        autoPlay
                        loop={false}
                        speed={0.62}
                        style={styles.lottie}
                    />

                    <ScreenHeader
                        containerStyle={{ alignItems: 'center' }}
                        subHeaderLabelStyle={{ textAlign: 'center' }}
                        headerLabel='No records yet'
                        subHeaderLabel='Your semester results will appear here once they are available.'
                    />
                </View>
            </View>
        )
    }

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Label label='ACADEMIC RECORD' style={styles.cardTagline} />
                    <Label label='Performance Overview' style={styles.cardTitle} />
                </View>
                <Image source={IMAGES.GRAD_CAP} style={styles.gradCap} />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
                <View style={styles.block}>
                    <Label label='Current CGPA' style={styles.statLabel} />
                    <Label label={CGPA} style={styles.statValue} />
                    <View style={[styles.statBar, { width: '73%', backgroundColor: COLORS.gold }]} />
                </View>

                <View style={styles.separator} />

                <View style={styles.block}>
                    <Label label='Current SGPA' style={styles.statLabel} />
                    <Label label={SGPA} style={[styles.statValue, { color: COLORS.goldLight }]} />
                    <View style={[styles.statBar, { width: '77%', backgroundColor: COLORS.goldLight }]} />
                </View>
            </View>

            <View style={styles.divider} />

            <Label label='Semester Trend' style={styles.chartLabel} />
            <View style={styles.chartWrapper}>
                <BarChart
                    data={data}
                    height={hp('8%')}
                    barWidth={wp('5.5%')}
                    spacing={wp('1.5%')}
                    roundedTop
                    yAxisThickness={0}
                    xAxisThickness={0}
                    rulesThickness={0}
                    hideYAxisText
                    hideRules
                    maxValue={100}
                    noOfSections={3}
                    isAnimated
                    width={wp('75%')}
                    adjustToWidth={false}
                />
            </View>

            <View style={styles.divider} />

            <TouchableOpacity
                activeOpacity={ACTIVE_OPACITY}
                onPress={detailStatPress}
                style={styles.cta}
            >
                <Label label='View Detailed Stats' style={styles.ctaText} />
                <SVGS.PROGRESS_ARROW color={COLORS.gold} />
            </TouchableOpacity>
        </View>
    )
}

export default HomeScreenGpaCard

const styles = StyleSheet.create({
    card: {
        width: '100%',
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 20,
        marginTop: hp('1%'),
        shadowColor: '#000',
        shadowOpacity: 0.45,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
        overflow: 'hidden',
        borderTopWidth: 1,
        borderTopColor: COLORS.gold,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    cardTagline: {
        fontSize: 10,
        letterSpacing: 2.5,
        color: COLORS.gold,
        fontFamily: FONT.medium,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    cardTitle: {
        fontSize: 17,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
        letterSpacing: 0.3,
    },
    gradCap: {
        height: wp('14%'),
        width: wp('14%'),
        resizeMode: 'contain',
        opacity: 0.85,
        marginTop: -4,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.grey,
        marginVertical: 14,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    block: {
        flex: 1,
    },
    separator: {
        width: 1,
        backgroundColor: COLORS.grey,
        marginHorizontal: 16,
        alignSelf: 'stretch',
    },
    statLabel: {
        fontSize: 11,
        color: COLORS.black,
        fontFamily: FONT.medium,
        letterSpacing: 0.5,
        marginBottom: 6,
    },
    statValue: {
        fontSize: 30,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
        letterSpacing: -0.5,
        lineHeight: 34,
    },
    statBar: {
        height: 2,
        borderRadius: 2,
        marginTop: 8,
        opacity: 0.7,
    },
    chartLabel: {
        fontSize: 11,
        color: COLORS.black,
        fontFamily: FONT.medium,
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: 10,
    },
    chartWrapper: {
        overflow: 'hidden',
        width: '100%',
        alignItems: 'flex-start',
    },
    cta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 6,
    },
    ctaText: {
        fontSize: 13,
        fontFamily: FONT.medium,
        color: COLORS.gold,
        letterSpacing: 0.3,
    },
    emptyContainer: {
        width: '100%',
        minHeight: hp('22%'),
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
    },
    lottie: {
        width: wp('40%'),
        height: wp('40%'),
    },
})