import { StyleSheet } from "react-native"
import { COLORS, FONT, hp, wp } from "../../../enums/StyleGuide"

export const screenStyles = StyleSheet.create({
    headerLabel: {
        fontSize: 19
    },
    subHeaderLabel: {
        fontSize: 13
    },
    leftArrowStyle: {
        height: 15,
        width: 15
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    completeBtn: {
        height: 42,
        paddingHorizontal: 18,
        borderRadius: 14,
        backgroundColor: COLORS.darkBlue,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: COLORS.darkBlue,
        shadowOpacity: 0.3,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },
    completeBtnText: {
        fontSize: 14,
        fontFamily: FONT.semiBold,
        color: COLORS.white,
        letterSpacing: 0.1
    },
    fabIcon: {
        tintColor: COLORS.white,
        height: 30,
        width: 30
    },
    fab: {
        backgroundColor: COLORS.darkBlue,
        position: 'absolute',
        zIndex: 20,
        right: wp('5%'),
        height: 58,
        width: 58,
        bottom: hp('5%')
    },
})

export const listStyles = StyleSheet.create({
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 4
    }
})