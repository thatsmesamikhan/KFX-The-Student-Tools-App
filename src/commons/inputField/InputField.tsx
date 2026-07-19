import { Image, ImageSourcePropType, KeyboardType, Platform, ReturnKeyTypeOptions, StyleSheet, Text, TextInput, TextInputSubmitEditingEvent, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import React, { useState } from 'react';
import { ACTIVE_OPACITY, COLORS, hp, FONT, wp } from '../../enums/StyleGuide';

type IconSource = ImageSourcePropType | React.ReactElement;
interface Props {
    mainStyle?: ViewStyle;
    placeHolder: string;
    inputFieldStyle?: TextStyle;
    iconButtonStyle?: ViewStyle;
    source?: IconSource
    iconPress?: () => void;
    keyBoardType?: KeyboardType;
    editable?: boolean;
    secureTextEntry?: boolean;
    onChangeText?: (text: string) => void;
    value?: string;
    error?: string;
    showError?: boolean;
    labelStyle?: TextStyle,
    label?: string,
    multiLine?: boolean,
    required?: boolean,
    autoFocus?: boolean,
    returnKeyType?: ReturnKeyTypeOptions,
    selectTextOnFocus?: boolean;
    maxLength?: number;
    onSubEdit?: (e: TextInputSubmitEditingEvent) => void;
    ref?: React.RefObject<TextInput>;
}
const InputField = ({
    mainStyle,
    placeHolder,
    inputFieldStyle,
    iconButtonStyle,
    source,
    iconPress,
    keyBoardType,
    editable = true,
    secureTextEntry = false,
    onChangeText,
    value,
    error,
    showError = false,
    labelStyle,
    label,
    multiLine = false,
    required = false,
    autoFocus = false,
    returnKeyType,
    selectTextOnFocus,
    maxLength,
    onSubEdit,
    ref
}: Props) => {
    const hasIcon = !!source;
    const showErrorVisuals = showError && !!error;
    const [isFocused, setIsFocused] = useState(false);
    return (
        <View style={{ width: '100%' }}>
            {label && (
                <Text style={[styles.labelStyle, labelStyle]}>
                    {label}{required && <Text style={{ color: COLORS.red }}> *</Text>}
                </Text>
            )}
            <View
                style={[
                    styles.mainStyle,
                    isFocused
                        ? { borderWidth: 2, borderBottomWidth: 2, borderColor: COLORS.darkBlue }
                        : { borderWidth: 0.5, borderBottomWidth: 0.5, borderColor: COLORS.grey2 },
                    mainStyle,
                    showErrorVisuals && styles.errorBorder,
                ]}
            >
                <TextInput
                    autoFocus={autoFocus}
                    returnKeyType={returnKeyType}
                    placeholder={placeHolder}
                    placeholderTextColor={COLORS.grey3}
                    keyboardType={keyBoardType}
                    editable={editable}
                    value={value}
                    allowFontScaling={false}
                    multiline={multiLine}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                    selectionColor={COLORS.goldLight}
                    style={[
                        styles.inputFieldStyle,
                        inputFieldStyle,
                        { width: hasIcon ? '85%' : '100%' },
                    ]}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    autoCorrect={false}
                    autoCapitalize="words"
                    selectTextOnFocus={selectTextOnFocus}
                    maxLength={maxLength}
                    onSubmitEditing={onSubEdit}
                    ref={ref}
                />
                {hasIcon && (
                    <TouchableOpacity
                        activeOpacity={ACTIVE_OPACITY}
                        onPress={iconPress}
                        style={[styles.iconButtonStyle, iconButtonStyle]}
                    >
                        {React.isValidElement(source) ? (
                            source
                        ) : (
                            <Image source={source} style={styles.iconStyle} />
                        )}
                    </TouchableOpacity>
                )}
            </View>
            {showErrorVisuals && (
                <Text style={styles.errorText}>{error}</Text>
            )}
        </View>
    );
};
export default InputField;
const styles = StyleSheet.create({
    mainStyle: {
        width: '100%',
        borderRadius: 10,
        backgroundColor: COLORS.white,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Platform.OS === 'ios' ? hp('1.5%') : hp('0.8%'),
        borderWidth: 2,
        borderColor: COLORS.transparent
    },
    inputFieldStyle: {
        borderRadius: 10,
        backgroundColor: COLORS.white,
        paddingLeft: '5%',
        color: COLORS.black
    },
    iconButtonStyle: {
        width: '15%',
        padding: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconStyle: {
        height: 13,
        width: 13,
    },
    errorBorder: {
        borderColor: COLORS.red,
        borderWidth: 2,
        borderBottomWidth: 2,
    },
    errorText: {
        color: COLORS.red,
        fontSize: 12,
        position: 'absolute',
        right: wp('3%'),
        bottom: -hp('2%'),
        fontFamily: FONT.semiBold
    },
    labelStyle: {
        marginTop: hp('2%'),
        marginBottom: hp('0.5%'),
        fontSize: 16,
        color: COLORS.black,
        fontFamily: FONT.bold
    }
});