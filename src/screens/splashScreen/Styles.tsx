import { StyleSheet } from "react-native";
import { COLORS, FONT, hp } from "../../enums/StyleGuide";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bgColor,
        alignItems: 'center',
        justifyContent: 'center',
    },

    logoContainer: {
        marginBottom: hp('6%'),
        width: hp('20%'),
        height: hp('20%'),
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
        elevation: 10,
    },

    logo: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },

    textContainer: {
        alignItems: 'center',
        position: 'absolute',
        bottom: hp('12%'),
    },

    brandTitle: {
        fontSize: 38,
        color: COLORS.darkBlue,
        letterSpacing: 2,
        fontFamily: FONT.bold
    },

    line: {
        width: 28,
        height: 2,
        backgroundColor: COLORS.darkBlue,
        opacity: 0.3,
        marginVertical: 8,
        borderRadius: 2,
    },

    subTitle: {
        fontSize: 15,
        color: COLORS.black,
        opacity: 0.6,
        letterSpacing: 0.8,
    },
});