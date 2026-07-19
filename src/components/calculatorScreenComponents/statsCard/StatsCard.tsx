import { Animated, StyleSheet, View } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { Label } from '../../../commons';
import { COLORS, FONT, hp } from '../../../enums/StyleGuide';

const StatsCard = ({ stats, selectedType }: { stats: any; selectedType: string }) => {
    const scaleAnim = useRef(new Animated.Value(0.95)).current
    const opacityAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 100, friction: 8 }),
            Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]).start()
    }, [stats.sgpa])

    return (
        <Animated.View style={[styles.card, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.cardAccent} />
            <View style={styles.cardInner}>
                <View style={styles.topSection}>
                    <Label style={styles.mainLabel} label='SEMESTER GPA' />
                    <Label style={styles.mainValue} label={stats.sgpa || '--'} />
                </View>
                <View style={styles.divider} />
                <View style={styles.bottomSection}>
                    <View style={styles.statItem}>
                        <Label style={styles.statValue} label={stats.totalCredits} />
                        <Label style={styles.statLabel} label='Credit Hours' />
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Label style={styles.statValue}
                            label={selectedType === 'By Marks' ? stats.avgPercent : '—'}
                        />
                        <Label style={styles.statLabel} label='Avg. Percentage' />
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Label style={styles.statValue} label={stats.totalCredits !== '—' ? `${parseFloat(stats.totalCredits) > 0 ? '✓' : '—'}` : '—'} />
                        <Label style={styles.statLabel} label='Status' />
                    </View>
                </View>
            </View>
        </Animated.View >
    )
}

export default StatsCard

const styles = StyleSheet.create({
    card: {
        width: '100%',
        borderRadius: 22,
        backgroundColor: COLORS.white,
        marginBottom: hp('1.5%'),
        overflow: 'hidden',
        elevation: 8,
        shadowColor: COLORS.darkBlue,
        shadowOpacity: 0.12,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
        marginTop: hp('1.5%'),
    },
    cardAccent: {
        height: 5,
        width: '100%',
        backgroundColor: COLORS.darkBlue,
    },
    cardInner: {
        padding: 20,
    },
    topSection: {
        marginBottom: 14,
    },
    mainLabel: {
        fontSize: 10,
        fontFamily: FONT.medium,
        color: COLORS.grey3,
        letterSpacing: 2.4,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    mainValue: {
        fontSize: 46,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
        lineHeight: 50,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.grey,
        opacity: 0.3,
        marginBottom: 14,
    },
    bottomSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 19,
        fontFamily: FONT.bold,
        color: COLORS.textColor,
    },
    statLabel: {
        fontSize: 10,
        fontFamily: FONT.medium,
        color: COLORS.grey3,
        marginTop: 3,
        letterSpacing: 0.3,
        textAlign: 'center',
    },
    statDivider: {
        width: 1,
        height: 32,
        backgroundColor: COLORS.grey,
        opacity: 0.4,
    },
})