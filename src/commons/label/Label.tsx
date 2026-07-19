import { StyleSheet, Text, StyleProp, TextStyle, TextProps } from 'react-native'
import React from 'react'
import { COLORS, TEXT_STYLE } from '../../enums/StyleGuide'

interface Props extends TextProps {
    label: string
    style?: StyleProp<TextStyle>
    allowFontScaling?: boolean
}

const Label = ({
    label,
    style,
    allowFontScaling = false,
    ...rest
}: Props) => {
    return (
        <Text
            allowFontScaling={allowFontScaling}
            style={[
                TEXT_STYLE.smallTitleSemiBold,
                styles.labelStyle,
                style
            ]}
            {...rest}
        >
            {label}
        </Text>
    )
}

export default Label

const styles = StyleSheet.create({
    labelStyle: {
        color: COLORS.textColor
    }
})