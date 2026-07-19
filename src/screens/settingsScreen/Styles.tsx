import { StyleSheet } from "react-native";
import { COLORS, FONT, hp } from "../../enums/StyleGuide";

export const styles = StyleSheet.create({
    listContent: {
        paddingHorizontal: 16,
        paddingTop: hp('1%'),
    },

    snackbar: {
        backgroundColor: COLORS.black,
        marginHorizontal: 16,
        elevation: 5,
    },
    snackbarText: {
        fontFamily: FONT.regular,
        color: COLORS.white,
        fontSize: 14,
    },
    bannerWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
})