import { StyleSheet } from "react-native";
import { COLORS, FONT, hp } from "../../enums/StyleGuide";

export const styles = StyleSheet.create({

    contentSection: {
        paddingHorizontal: 16,
    },

    sectionLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    sectionLabel: {
        fontFamily: FONT.semiBold,
        fontSize: 13,
        color: COLORS.darkBlue,
        textTransform: 'uppercase',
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

    detailCard: {
        marginTop: hp('2%'),
        backgroundColor: COLORS.white,
        borderRadius: 20,
        elevation: 8,
        overflow: 'hidden',
    },

    detailAccentBar: {
        height: 4,
        backgroundColor: COLORS.darkBlue,
    },

    detailInner: {
        padding: 18,
    },

    detailTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    detailTitle: {
        fontSize: 18,
        fontFamily: FONT.bold
    },

    gpaBadge: {
        backgroundColor: '#eef',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },

    gpaBadgeText: {
        fontSize: 16,
        fontFamily: FONT.bold
    },

    detailGpa: {
        marginTop: 4,
        fontSize: 13,
        color: COLORS.grey3,
    },

    progressBarBg: {
        height: 6,
        backgroundColor: '#eee',
        borderRadius: 4,
        marginTop: 12,
        overflow: 'hidden',
    },

    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.darkBlue,
    },

    progressBarLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },

    progressBarLabel: {
        fontSize: 10,
        color: COLORS.grey3,
    },

    detailHint: {
        marginTop: 10,
        fontSize: 12,
        color: COLORS.grey4,
    },

    tapHint: {
        alignItems: 'center',
        marginTop: hp('2%'),
    },

    tapHintText: {
        color: COLORS.grey3,
        fontSize: 13
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },

    lottie: {
        width: '55%',
        height: hp('22%'),
    },

    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: hp('1%'),
        marginBottom : hp('1.5%')
    },

    infoCard: {
        width: '48%',
        padding: 15,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        elevation: 6,
    },
})