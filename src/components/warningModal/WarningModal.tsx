import { Modal, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { COLORS, FONT, hp } from '../../enums/StyleGuide'
import { CustomButton, ScreenHeader } from '../../commons';

interface props {
    visible: boolean;
    title: string;
    subTitle?: string;
    cancelPress: () => void;
    mainFuncPress: () => void;
    mainFuncTitle: string;
    headerTextStyle?: StyleProp<TextStyle>
    mainFuncButtonStyle?: StyleProp<ViewStyle>
    mainFuncButtonText?: StyleProp<TextStyle>,
    disabled?: boolean
}

const WarningModal = ({ visible, title, subTitle, cancelPress, mainFuncPress, mainFuncTitle, headerTextStyle, mainFuncButtonStyle, mainFuncButtonText, disabled = false }: props) => {
    return (
        <Modal transparent animationType="fade" visible={visible} statusBarTranslucent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>

                    <ScreenHeader
                        headerLabel={title}
                        subHeaderLabel={subTitle}
                        containerStyle={styles.headerContainer}
                        headerLabelStyle={[styles.headerText, headerTextStyle]}
                        subHeaderLabelStyle={styles.subHeaderText}
                    />

                    <View style={styles.actionsContainer}>
                        <CustomButton
                            onPress={cancelPress}
                            buttonStyle={styles.cancelButton}
                            titleStyle={styles.cancelText}
                            title="Cancel"
                        />

                        <CustomButton
                            onPress={mainFuncPress}
                            buttonStyle={[styles.actionButton, mainFuncButtonStyle]}
                            titleStyle={[styles.actionText, mainFuncButtonText]}
                            title={mainFuncTitle}
                            disabled={disabled}
                        />
                    </View>

                </View>
            </View>
        </Modal>
    )
}

export default WarningModal

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },

    modalContainer: {
        width: '100%',
        maxWidth: 340,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingTop: 32,
        paddingBottom: 24,
        shadowColor: '#0F172A',
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.12,
        shadowRadius: 20,
        elevation: 8,
    },

    headerContainer: {
        alignItems: 'center',
        paddingHorizontal: 4,
    },

    headerText: {
        fontSize: 19,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
        textAlign: 'center',
        letterSpacing: -0.2,
    },

    subHeaderText: {
        fontSize: 14,
        fontFamily: FONT.regular,
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 20,
        color: COLORS.grey3,
        opacity: 0.85,
    },

    actionsContainer: {
        flexDirection: 'row',
        marginTop: hp('3.5%'),
        gap: 12,
        width: '100%',
    },

    cancelButton: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        height: 46,
        borderRadius: 12,
        marginTop: 0,
    },

    cancelText: {
        fontSize: 14,
        fontFamily: FONT.medium,
        color: COLORS.grey3,
    },

    actionButton: {
        flex: 1,
        height: 46,
        borderRadius: 12,
        marginTop: 0,
    },

    actionText: {
        fontSize: 14,
        fontFamily: FONT.medium,
        color: COLORS.white,
    },
});