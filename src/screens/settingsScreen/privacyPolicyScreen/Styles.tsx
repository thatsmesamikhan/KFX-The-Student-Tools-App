import { StyleSheet } from "react-native";
import { COLORS, FONT, hp } from "../../../enums/StyleGuide";

export const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        paddingBottom: hp('3%'),
    },

    contentSection: {
        paddingHorizontal: 16,
    },

    sectionLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp('1.5%'),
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
        marginTop: hp('1.2%'),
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
        alignItems: 'center',
    },

    detailTitle: {
        fontSize: 16,
        fontFamily: FONT.bold,
        flex: 1,
        marginRight: 8,
    },

    gpaBadge: {
        backgroundColor: '#eef',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },

    gpaBadgeText: {
        fontSize: 12,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
    },

    pointsContainer: {
        marginTop: 12,
    },

    pointRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8,
    },

    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.darkBlue,
        marginTop: 6,
        marginRight: 8,
    },

    pointText: {
        flex: 1,
        fontSize: 12.5,
        color: COLORS.grey4,
        lineHeight: 18,
    },

    noteCard: {
        marginTop: hp('2%'),
        backgroundColor: '#fff7e6',
        borderRadius: 16,
        padding: 14,
        marginBottom: hp('1%'),
    },

    noteText: {
        fontSize: 12,
        color: '#8a6d1d',
        lineHeight: 18,
    },
})