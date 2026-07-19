import { StyleSheet } from "react-native";
import { COLORS, FONT } from "../../../enums/StyleGuide";

export const styles = StyleSheet.create({
    leftArrowStyle: {
        height: 15,
        width: 15
    },
    tabBarStyle: {
        marginHorizontal: 16,
        marginTop: 12,
        borderRadius: 16,
        backgroundColor: COLORS.light_blue,

        elevation: 0,
        shadowOpacity: 0,
    },
    tabBarLabelStyle: {
        fontFamily: FONT.bold,
        fontSize: 13,
        textTransform: 'none',
    },
    tabBarItemStyle: {
        borderRadius: 14,
    },
    tabBarIndicatorStyle: {
        height: '85%',
        marginVertical: 4,
        marginHorizontal: 4,
        borderRadius: 12,
        backgroundColor: COLORS.darkBlue,
    },
});