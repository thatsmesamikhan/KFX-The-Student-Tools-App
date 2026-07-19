import { StyleSheet } from "react-native";
import { COLORS, FONT } from "../../../enums/StyleGuide";

export const styles = StyleSheet.create({
    tabsRow: {
        paddingHorizontal: 16,
        gap: 8,
        flexDirection: 'row',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 32,
    },

    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 24,
        marginTop: 5,
        gap: 10,
    },
    footerLine: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.grey2,
    },
    footerText: {
        color: COLORS.grey2,
        fontSize: 11,
        fontFamily: FONT.regular,
        letterSpacing: 0.4,
    },
})