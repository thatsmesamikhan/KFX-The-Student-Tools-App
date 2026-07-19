import { StyleSheet } from "react-native"
import { COLORS, FONT, wp } from "../../../enums/StyleGuide"

export const screenStyles = StyleSheet.create({
    leftArrowStyle: {
        height: 15,
        width: 15
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    fab: {
        position: 'absolute',
        right: wp('5%'),
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        height: 56,
        paddingHorizontal: 22,
        borderRadius: 28,
        backgroundColor: COLORS.darkBlue,
        elevation: 10,
        shadowColor: COLORS.darkBlue,
        shadowOpacity: 0.35,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        zIndex: 20,
    },
    fabLabel: {
        fontSize: 14,
        fontFamily: FONT.semiBold,
        color: COLORS.white,
        lineHeight: 20
    },
    noDocContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    noDocText: {
        fontSize: 15,
        color: COLORS.darkBlue
    },
})

export const listStyles = StyleSheet.create({
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 4
    }
})