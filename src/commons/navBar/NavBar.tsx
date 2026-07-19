import { ImageSourcePropType, ImageStyle, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import Label from '../label'
import { COLORS, commonStyles, FONT, hp } from '../../enums/StyleGuide'
import IconButton from '../iconButton'

interface props {
    navBarStyle?: StyleProp<ViewStyle>,
    leftIcon?: ImageSourcePropType,
    leftIconStyle?: StyleProp<ImageStyle>,
    title: string,
    titleStyle?: StyleProp<TextStyle>,
    rightIcon?: ImageSourcePropType,
    rightIconStyle?: StyleProp<ImageStyle>,
    leftPress?: () => void,
    rightPress?: () => void,
    rightContainer?: React.ReactNode
}

const NavBar = ({ navBarStyle, leftIcon, leftIconStyle, title, titleStyle, rightIcon, rightIconStyle, leftPress, rightPress, rightContainer }: props) => {
    return (
        <View style={[commonStyles.justifyView, styles.navBarStyle, navBarStyle]}>
            <View style={[commonStyles.justifyView, { gap: 5 }]}>
                {
                    leftIcon &&
                    <IconButton onPress={leftPress} icon={leftIcon} iconStyle={leftIconStyle} />
                }

                <Label label={title} style={[styles.labelStyle, titleStyle]} />
            </View>
            {
                rightIcon &&
                <IconButton onPress={rightPress} icon={rightIcon} iconStyle={rightIconStyle} />
            }
            {
                rightContainer && rightContainer
            }

        </View>
    )
}

export default NavBar

const styles = StyleSheet.create({
    labelStyle: {
        lineHeight: 15,
        fontSize: 17,
        fontFamily : FONT.medium
    },
    navBarStyle: {
        width: '100%',
        paddingHorizontal: 16,
        marginTop: hp('1%'),
        borderBottomWidth: 0.2,
        paddingBottom: 10,
        borderColor: COLORS.grey,
    }
})