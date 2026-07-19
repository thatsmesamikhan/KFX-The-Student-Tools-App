import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ACTIVE_OPACITY, COLORS, hp, TEXT_STYLE } from '../../../enums/StyleGuide'
import { Label } from '../../../commons'

interface utilitiesItemProps {
    id: number
    title: string
    icon: ImageSourcePropType
}

interface item {
    item: utilitiesItemProps,
    onPress?: () => void
}

const UtilityCard = ({ item, onPress }: item) => {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={ACTIVE_OPACITY} style={styles.utilityCard}>
            <View style={styles.iconWrapper}>
                <Image source={item.icon} style={styles.icon} />
            </View>

            <Label
                label={item.title}
                style={[TEXT_STYLE.textSemiBold, styles.utilityText]}
            />
        </TouchableOpacity>
    )
}

export default UtilityCard

const styles = StyleSheet.create({
    utilityCard: {
        width: '49%',
        borderRadius: 18,
        backgroundColor: COLORS.white,
        paddingVertical: hp('3%'),
        alignItems: 'center',
        marginTop: hp('1%'),
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
    },
    iconWrapper: {
        padding: 12,
        borderRadius: 12,
        backgroundColor: COLORS.bgColor,
        marginBottom: hp('1%'),
    },
    icon: {
        height: 26,
        width: 26,
        tintColor: COLORS.darkBlue,
    },
    utilityText: {
        textAlign: 'center',
    },
})