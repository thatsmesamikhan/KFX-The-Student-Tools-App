import { Image, ImageSourcePropType, ImageStyle, StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'
import React from 'react'
import { ACTIVE_OPACITY } from '../../enums/StyleGuide'

interface props {
    iconContainer?: StyleProp<ViewStyle>,
    icon: ImageSourcePropType,
    iconStyle?: StyleProp<ImageStyle>,
    onPress?: () => void,
    disabled?: boolean
}

const IconButton = ({ iconContainer, icon, iconStyle, onPress, disabled = false }: props) => {
    return (
        <TouchableOpacity activeOpacity={ACTIVE_OPACITY} onPress={onPress} disabled={disabled} style={[styles.iconContainer, iconContainer]}>
            <Image source={icon} style={[styles.iconStyle, iconStyle]} />
        </TouchableOpacity>
    )
}

export default IconButton

const styles = StyleSheet.create({
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconStyle: {
        height: 35,
        width: 35
    }
})