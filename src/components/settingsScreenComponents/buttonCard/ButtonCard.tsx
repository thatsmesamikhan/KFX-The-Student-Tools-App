import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ACTIVE_OPACITY, COLORS, TEXT_STYLE } from '../../../enums/StyleGuide'
import { Label } from '../../../commons'
import { SVGS } from '../../../assets/svgs'

const getBorderRadius = (index: number, total: number) => {
    const RADIUS = 16
    if (total === 1) return { borderTopLeftRadius: RADIUS, borderTopRightRadius: RADIUS, borderBottomLeftRadius: RADIUS, borderBottomRightRadius: RADIUS }
    if (index === 0) return { borderTopLeftRadius: RADIUS, borderTopRightRadius: RADIUS, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }
    if (index === total - 1) return { borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: RADIUS, borderBottomRightRadius: RADIUS }
    return { borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }
}

const ButtonCard = ({ item, index, section, onPress }: { item: any; index: number; section: any, onPress?: () => void }) => {
    const total = section.data.length
    const isLast = index === total - 1
    const borderRadii = getBorderRadius(index, total)

    return (
        <TouchableOpacity
            activeOpacity={ACTIVE_OPACITY}
            style={[styles.itemContainer, borderRadii]}
            onPress={onPress}
        >
            <View style={styles.itemLeft}>
                <View style={styles.iconWrapper}>
                    <Image source={item.icon} style={styles.icon} />
                </View>
                <Label label={item.title} style={styles.itemLabel} />
            </View>

            <View style={styles.arrowContainer}>
                <SVGS.RIGHT_ARROW />
            </View>

            {!isLast && <View style={styles.divider} />}
        </TouchableOpacity>
    )
}

export default ButtonCard

const CARD_SHADOW = {
    shadowColor: COLORS.darkBlue,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
}

const styles = StyleSheet.create({
    itemContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        paddingLeft: 14,
        paddingRight: 16,
        backgroundColor: COLORS.white,
        overflow: 'hidden',
        position: 'relative',
        ...CARD_SHADOW,
    },

    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        flex: 1,
    },

    iconWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: COLORS.bgColor,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: COLORS.darkBlue,
        // @ts-ignore – works on iOS; elevation handles Android
        borderOpacity: 0.06,
    },

    icon: {
        height: 21,
        width: 21,
        tintColor: COLORS.darkBlue,
        resizeMode: 'contain',
    },
    itemLabel: {
        ...TEXT_STYLE.bigText,
        color: COLORS.darkBlue,
        flex: 1,
        fontSize: 15,
        letterSpacing: -0.1,
    },
    arrowContainer: {
        opacity: 0.3,
        marginLeft: 6,
    },
    divider: {
        position: 'absolute',
        bottom: 0,
        left: 14 + 42 + 13,
        right: 0,
        height: StyleSheet.hairlineWidth,
        backgroundColor: COLORS.darkBlue,
        opacity: 0.1,
    },
})