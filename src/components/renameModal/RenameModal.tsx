import {
    Animated,
    ImageSourcePropType,
    ImageStyle,
    Keyboard,
    Modal,
    Platform,
    StyleProp,
    StyleSheet,
    TextInput,
    View,
    ViewStyle,
} from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { showToast } from '../../utils/ScanExportUtils'
import { CustomButton, IconButton, InputField, ScreenHeader } from '../../commons'
import { COLORS, hp, wp } from '../../enums/StyleGuide'

interface props {
    visible: boolean
    defaultName?: string
    onConfirm: (name: string) => void
    onCancel: () => void
    icon: ImageSourcePropType
    iconStyle?: ImageStyle
    title: string
    subTitle: string
    placeHolder: string
    mainActionTitle: string
    inputRef?: React.RefObject<TextInput>
    error?: string
    showError?: boolean
    actionsStyle?: StyleProp<ViewStyle>
    onShow?: () => void
    onSubmitEditing?: () => void
}

const RenameModal: React.FC<props> = ({
    visible,
    defaultName,
    onConfirm,
    onCancel,
    icon,
    iconStyle,
    title,
    subTitle,
    placeHolder,
    mainActionTitle,
    error,
    showError,
    inputRef,
    actionsStyle,
    onShow,
    onSubmitEditing,
}) => {
    const [name, setName] = useState(defaultName ?? '')
    const translateY = useRef(new Animated.Value(0)).current

    useEffect(() => {
        if (visible) setName(defaultName ?? '')
    }, [visible, defaultName])

    useEffect(() => {
        if (!visible) {
            translateY.setValue(0)
            return
        }

        const showEventName = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
        const hideEventName = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

        const showSub = Keyboard.addListener(showEventName, (e) => {
            const keyboardHeight = e.endCoordinates.height
            Animated.spring(translateY, {
                toValue: -(keyboardHeight / 2 + 16),
                useNativeDriver: true,
                bounciness: 4,
            }).start()
        })

        const hideSub = Keyboard.addListener(hideEventName, () => {
            Animated.spring(translateY, {
                toValue: 0,
                useNativeDriver: true,
                bounciness: 4,
            }).start()
        })

        return () => {
            showSub.remove()
            hideSub.remove()
        }
    }, [visible])

    const handleConfirm = () => {
        const trimmed = name.trim()
        if (!trimmed) {
            showToast('error', 'Invalid Name', 'Please enter a valid file name.')
            return
        }
        onConfirm(trimmed.replace(/\.pdf$/i, ''))
    }

    return (
        <Modal
            transparent
            visible={visible}
            onShow={onShow}
            statusBarTranslucent
            animationType="fade"
            onRequestClose={onCancel}
        >
            <View style={renameStyles.backdrop}>
                <Animated.View
                    style={[
                        renameStyles.modalContainer,
                        { transform: [{ translateY }] },
                    ]}
                >
                    <IconButton
                        icon={icon}
                        iconContainer={renameStyles.iconContainerStyle}
                        iconStyle={[renameStyles.iconStyle, iconStyle]}
                    />

                    <ScreenHeader
                        headerLabel={title}
                        headerLabelStyle={renameStyles.title}
                        subHeaderLabelStyle={renameStyles.subtitle}
                        subHeaderLabel={subTitle}
                    />

                    <InputField
                        value={name}
                        onChangeText={setName}
                        placeHolder={placeHolder}
                        autoFocus
                        selectTextOnFocus
                        maxLength={80}
                        ref={inputRef}
                        returnKeyType="done"
                        onSubEdit={handleConfirm}
                        //@ts-ignore
                        onSubmitEditing={onSubmitEditing ?? handleConfirm}
                        error={error}
                        showError={showError}
                    />

                    <View style={[renameStyles.actions, actionsStyle]}>
                        <CustomButton
                            buttonStyle={renameStyles.btnCancel}
                            titleStyle={renameStyles.btnCancelText}
                            title="Cancel"
                            onPress={onCancel}
                        />
                        <CustomButton
                            buttonStyle={{ marginTop: 0, width: '64%' }}
                            titleStyle={renameStyles.btnSaveText}
                            title={mainActionTitle}
                            onPress={handleConfirm}
                        />
                    </View>
                </Animated.View>
            </View>
        </Modal>
    )
}

export default RenameModal

const renameStyles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(10,18,40,0.52)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    iconContainerStyle: {
        backgroundColor: COLORS.light_blue,
    },
    iconStyle: {
        width: 22,
        height: 22,
        tintColor: COLORS.red,
    },
    modalContainer: {
        width: wp('90%'),
        borderRadius: 16,
        backgroundColor: '#fff',
        elevation: 10,
        padding: 20,
    },
    title: {
        fontSize: 18,
        color: COLORS.darkBlue,
        letterSpacing: -0.3,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 12,
        color: COLORS.grey2,
        lineHeight: 17,
        marginBottom: 18,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('2%'),
    },
    btnCancel: {
        marginTop: 0,
        width: '34%',
        backgroundColor: COLORS.grey,
    },
    btnCancelText: {
        fontSize: 14,
        color: COLORS.grey3,
    },
    btnSaveText: {
        fontSize: 14,
        color: COLORS.white,
        letterSpacing: 0.1,
    },
})