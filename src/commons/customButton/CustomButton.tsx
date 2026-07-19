import { StyleProp, StyleSheet, TextStyle, TouchableOpacity, ViewStyle, Image, ImageSourcePropType } from 'react-native'
import React from 'react'
import { ACTIVE_OPACITY, COLORS, hp, TEXT_STYLE } from '../../enums/StyleGuide'
import Label from '../label'

interface props {
    title: string,
    icon?: React.ReactNode,
    iconSource?: ImageSourcePropType,
    iconSize?: number,
    buttonStyle?: StyleProp<ViewStyle>,
    titleStyle?: StyleProp<TextStyle>,
    onPress?: () => void,
    disabled?: boolean
}

const CustomButton = ({
    title,
    icon,
    iconSource,
    iconSize = 20,
    buttonStyle,
    titleStyle,
    onPress,
    disabled = false
}: props) => {
    return (
        <TouchableOpacity activeOpacity={ACTIVE_OPACITY} disabled={disabled} onPress={onPress} style={[styles.buttonStyle, buttonStyle]}>
            {icon}
            {iconSource && (
                <Image
                    source={iconSource}
                    style={{ width: iconSize, height: iconSize, resizeMode: 'contain' }}
                />
            )}

            <Label
                style={[TEXT_STYLE.bigTextSemiBold, styles.titleStyle, titleStyle]}
                label={title}
            />
        </TouchableOpacity>
    )
}

export default CustomButton

const styles = StyleSheet.create({
    buttonStyle: {
        width: '100%',
        borderRadius: 14,
        padding: 10,
        backgroundColor: COLORS.darkBlue,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 13,
        marginTop: hp('2%')
    },
    titleStyle: {
        color: COLORS.white,
        lineHeight: 20
    }
})