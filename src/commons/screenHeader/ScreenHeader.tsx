import { StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { COLORS, FONT, hp } from '../../enums/StyleGuide'
import Label from '../label'

interface props {
    containerStyle?: StyleProp<ViewStyle>,
    headerLabelStyle?: StyleProp<TextStyle>,
    headerLabel?: string,
    subHeaderLabelStyle?: StyleProp<TextStyle>,
    subHeaderLabel?: string,
    numOfLines?: number,
    ellipSizeMode?: 'head' | 'middle' | 'tail' | 'clip'
}

const ScreenHeader = ({ containerStyle, headerLabelStyle, headerLabel, subHeaderLabelStyle, subHeaderLabel, numOfLines, ellipSizeMode }: props) => {
    return (
        <View style={[styles.containerStyle, containerStyle]}>
            {
                headerLabel &&
                <Label ellipsizeMode={ellipSizeMode} numberOfLines={numOfLines} label={headerLabel} style={[styles.headerLabelStyle, headerLabelStyle]} />
            }
            {
                subHeaderLabel &&
                <Label label={subHeaderLabel} style={[styles.subHeaderLabelStyle, subHeaderLabelStyle]} />
            }
        </View>
    )
}

export default ScreenHeader

const styles = StyleSheet.create({
    containerStyle: {
        alignItems: 'flex-start',
        justifyContent: 'center',
        width: '100%',
        marginTop: hp('1%'),
    },
    headerLabelStyle: {
        fontFamily: FONT.semiBold,
        fontSize: 22,
        color: COLORS.textColor
    },
    subHeaderLabelStyle: {
        fontFamily: FONT.regular,
        fontSize: 15,
        color: COLORS.grey3,
        marginTop: -5
    }
})