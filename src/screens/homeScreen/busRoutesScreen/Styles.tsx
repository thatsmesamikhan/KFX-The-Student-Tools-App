import { StyleSheet } from "react-native";
import { COLORS, FONT, hp } from "../../../enums/StyleGuide";

export const styles = StyleSheet.create({
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    cacheBanner: {
        backgroundColor: COLORS.light_blue,
        paddingHorizontal: 16,
        paddingVertical: 6,
        alignItems: 'center',
    },
    cacheBannerText: {
        fontSize: 12,
        color: COLORS.darkBlue,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 30,
    },
    lottieSmall: {
        width: '40%',
        height: hp('15%'),
    },
    loadingText: {
        color: COLORS.muted,
        marginTop: 10,
        fontSize: 14,
    },
    statusBanner: {
        backgroundColor: COLORS.light_blue,
        borderRadius: 10,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginTop: hp('1%'),
        alignItems: 'center',
    },
    offlineBanner: {
        backgroundColor: '#FEF3C7',
    },
    statusBannerText: {
        fontSize: 11,
        fontFamily: FONT.medium,
        color: COLORS.darkBlue,
    },
    tabRow: {
        flexDirection: 'row',
        backgroundColor: COLORS.light_blue,
        borderRadius: 12,
        padding: 4,
        marginBottom: hp('1.5%'),
        marginTop: hp('1.5%'),
    },
    tab: {
        flex: 1,
        paddingVertical: 9,
        alignItems: 'center',
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 5,
    },
    activeTab: {
        backgroundColor: COLORS.white,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    tabText: {
        fontSize: 13,
        color: COLORS.muted,
        fontFamily: FONT.medium,
        lineHeight: 20,
    },
    activeTabText: {
        color: COLORS.darkBlue,
        fontFamily: FONT.semiBold,
    },
    searchInputsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    swapBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.darkBlue,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp('0.5%'),
    },
    swapBtnText: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: FONT.bold,
    },
    resultsHeader: {
        marginBottom: hp('1%'),
    },
    hintText: {
        color: COLORS.muted,
        fontSize: 13,
        textAlign: 'center',
        marginVertical: hp('1%'),
    },
    resultsLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('1%'),
    },
    resultsCount: {
        fontFamily: FONT.semiBold,
        fontSize: 15,
    },
    sectionTitle: {
        fontFamily: FONT.semiBold,
        fontSize: 15,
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
        fontFamily: FONT.semiBold,
    },
    resultCard: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        padding: 14,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
        marginTop: hp('1%')
    },
    resultHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    routeBadge: {
        backgroundColor: COLORS.darkBlue,
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    routeBadgeText: {
        color: COLORS.white,
        fontSize: 11,
        fontFamily: FONT.bold,
    },
    routeName: {
        flex: 1,
        fontFamily: FONT.semiBold,
        fontSize: 14,
        color: COLORS.black,
    },
    directionBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    pickBadge: {
        backgroundColor: '#DCFCE7',
    },
    dropBadge: {
        backgroundColor: '#FEE2E2',
    },
    directionText: {
        fontSize: 10,
        fontFamily: FONT.bold,
        color: COLORS.black,
    },

    journeyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    journeyStop: {
        flex: 2,
    },
    stopName: {
        fontFamily: FONT.semiBold,
        fontSize: 13,
        color: COLORS.black,
        marginBottom: 2,
    },
    stopTime: {
        fontFamily: FONT.bold,
        fontSize: 16,
        color: COLORS.darkBlue,
    },
    stopTime2: {
        fontFamily: FONT.medium,
        fontSize: 13,
        color: COLORS.muted,
    },
    arrowContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5
    },
    arrowLine: {
        flex: 1,
        height: 1.5,
        backgroundColor: COLORS.grey,
    },
    busEmoji: {
        height: 17,
        width: 17,
        paddingHorizontal: 7,
    },

    resultFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    availabilityBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    availableToday: {
        backgroundColor: '#EFF6FF',
    },
    notToday: {
        backgroundColor: '#FEF2F2',
    },
    availabilityText: {
        fontSize: 11,
        fontFamily: FONT.semiBold,
    },
    countdownBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
    },
    nextBusBadge: {
        backgroundColor: COLORS.darkBlue,
    },
    countdownText: {
        fontSize: 12,
        fontFamily: FONT.bold,
        color: COLORS.darkBlue,
    },
    allRouteCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
        gap: 12,
    },
    allRouteLeft: {
        alignItems: 'center',
    },
    allRouteInfo: {
        flex: 1,
        gap: 3,
    },
    allRouteName: {
        fontFamily: FONT.semiBold,
        fontSize: 14,
        color: COLORS.black,
    },
    allRouteStops: {
        fontSize: 12,
        color: COLORS.muted,
        fontFamily: FONT.regular,
    },
    allRouteMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    metaText: {
        fontSize: 11,
        color: COLORS.darkBlue,
        fontFamily: FONT.medium,
    },
    chevron: {
        fontSize: 22,
        color: COLORS.muted,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp('7%')
    },
    lottie: {
        width: '35%',
        height: hp('14%'),
    },
    starBtn: {
        padding: 4,
    },
    starIcon: {
        fontSize: 18,
        color: COLORS.muted,
    },
    starIconActive: {
        color: '#F59E0B',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: hp('1.2%'),
        marginBottom: hp('0.5%'),
    },
    filterChip: {
        flex: 1,
        paddingVertical: 7,
        borderRadius: 18,
        backgroundColor: COLORS.light_blue,
        alignItems: 'center',
    },
    filterChipActive: {
        backgroundColor: COLORS.darkBlue,
    },
    filterChipText: {
        fontSize: 11,
        fontFamily: FONT.medium,
        color: COLORS.muted,
    },
    filterChipTextActive: {
        color: COLORS.white,
        fontFamily: FONT.semiBold,
    },
    recentsBox: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        marginTop: hp('1.2%'),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
    },
    recentsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    recentsTitle: {
        fontSize: 14,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
    },
    recentsClear: {
        fontSize: 12,
        color: COLORS.darkBlue,
        fontFamily: FONT.medium,
    },
    recentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 6,
    },
    recentItemText: {
        fontSize: 13,
        color: COLORS.black,
        fontFamily: FONT.regular,
        flex: 1,
        lineHeight: 15
    },
    heroCard: {
        backgroundColor: COLORS.darkBlue,
        borderRadius: 14,
        padding: 14,
        marginTop: hp('1.2%'),
    },
    heroLabel: {
        fontSize: 11,
        fontFamily: FONT.bold,
        color: COLORS.white,
        letterSpacing: 0.5,
    },
    heroRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 10,
        marginTop: 4,
    },
    heroTime: {
        fontSize: 22,
        fontFamily: FONT.bold,
        color: COLORS.white,
    },
    heroCountdown: {
        fontSize: 13,
        fontFamily: FONT.semiBold,
        color: '#FDE68A',
    },
    heroSub: {
        fontSize: 12,
        color: '#E0E7FF',
        fontFamily: FONT.medium,
        marginTop: 2,
    },
})