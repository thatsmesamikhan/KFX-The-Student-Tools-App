import { StyleSheet } from "react-native";
import { COLORS, hp } from "../../enums/StyleGuide";

export const styles = StyleSheet.create({
    scannedList: {
        paddingVertical: 10,
        paddingLeft: 2,
        paddingRight: 20,
    },
    sectionTitle: {
        alignSelf: 'flex-start',
        marginTop: hp('1%'),
    },
    emptyText: {
        color: COLORS.muted,
        fontSize: 13,
        marginVertical: hp('1.5%'),
    },
    compressedHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginTop: hp('1%'),
    },
    pill: {
        backgroundColor: COLORS.darkBlue,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
    },
    pillText: {
        color: COLORS.white,
        fontSize: 11,
    },
    emptyScreenContainer: {
        flex: 1,
        justifyContent: 'center',
    },
})