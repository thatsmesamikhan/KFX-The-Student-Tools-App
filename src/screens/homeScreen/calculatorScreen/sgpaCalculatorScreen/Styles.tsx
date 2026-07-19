import { Platform, StyleSheet } from "react-native";
import { COLORS, FONT, hp, wp } from "../../../../enums/StyleGuide";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bgColor,
    },

    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: hp('13%'),
    },

    hidden: {
        display: 'none',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('0.5%'),
        marginBottom: hp('0.5%'),
    },
    screenTitle: {
        fontFamily: FONT.bold,
        fontSize: 22,
        color: COLORS.textColor,
        letterSpacing: -0.3,
    },
    screenSubtitle: {
        fontFamily: FONT.regular,
        fontSize: 12,
        color: COLORS.grey3,
        marginTop: 2,
    },

    sectionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp('0.5%'),
        marginBottom: hp('0.8%'),
        justifyContent: 'space-between',
    },
    sectionLabel: {
        marginTop: 0,
        marginBottom: 0,
    },
    errorPill: {
        backgroundColor: '#FEE2E2',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#FCA5A5',
    },
    errorPillText: {
        fontFamily: FONT.semiBold,
        fontSize: 11,
        color: COLORS.red,
    },

    addBtn: {
        position: 'absolute',
        bottom: 12,
        width: '88%',
        alignSelf: 'center',
        backgroundColor: COLORS.textDarkColor
    },
    saveBtn: {
        marginTop: hp('1.5%'),
        marginBottom: hp('10%'),
        width: '100%',
        backgroundColor: COLORS.darkBlue,

    },
    saveBtnDisabled: {
        opacity: 0.5,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.52)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 28,
    },
    modalBox: {
        width: '100%',
        backgroundColor: COLORS.white,
        borderRadius: 24,
        paddingHorizontal: 24,
        paddingBottom: 24,
        paddingTop: 0,
        elevation: 20,
        shadowColor: '#000',
        shadowOpacity: 0.22,
        shadowRadius: 28,
        shadowOffset: { width: 0, height: 12 },
        overflow: 'hidden',
    },
    modalAccent: {
        height: 5,
        width: '100%',
        backgroundColor: COLORS.darkBlue,
        marginBottom: 20,
        marginHorizontal: -24,
        alignSelf: 'stretch',
    },
    modalTitle: {
        fontFamily: FONT.bold,
        fontSize: 20,
        color: COLORS.darkBlue,
        marginBottom: 4,
    },
    modalSubtitle: {
        fontFamily: FONT.regular,
        fontSize: 13,
        color: COLORS.grey3,
        marginBottom: 18,
        lineHeight: 18,
    },
    modalInputWrapper: {
        backgroundColor: COLORS.light_blue,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: Platform.OS === 'ios' ? 14 : 4,
        marginBottom: 6,
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    modalInputError: {
        borderColor: '#FCA5A5',
        backgroundColor: '#FFF5F5',
    },
    modalInput: {
        fontFamily: FONT.medium,
        fontSize: 16,
        color: COLORS.textColor,
    },
    modalFieldError: {
        fontFamily: FONT.regular,
        fontSize: 12,
        color: COLORS.red,
        marginBottom: 14,
        marginLeft: 4,
    },
    modalActions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 8,
    },
    modalCancelBtn: {
        flex: 1,
        paddingVertical: 13,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: COLORS.darkBlue,
        alignItems: 'center',
        backgroundColor: COLORS.white,
    },
    modalCancelText: {
        fontFamily: FONT.semiBold,
        fontSize: 15,
        color: COLORS.darkBlue,
    },
    modalAddBtn: {
        flex: 1,
        paddingVertical: 13,
        borderRadius: 12,
        backgroundColor: COLORS.darkBlue,
        alignItems: 'center',
    },
    fabIcon: {
        tintColor: COLORS.white,
        height: 20,
        width: 20
    },
    fab: {
        backgroundColor: COLORS.gold,
        position: 'absolute',
        zIndex: 20,
        right: wp('5%'),
        height: 58,
        width: 58,
        bottom: hp('4%'),
        elevation : 20
    },

})