import React, { useCallback } from 'react'
import { FlatList, TouchableOpacity, View, Image, RefreshControl } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ACTIVE_OPACITY, COLORS, commonStyles, hp } from '../../../enums/StyleGuide'
import { NavBar, Label, InputField, ScreenHeader, CustomButton, IconButton } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import LottieView from 'lottie-react-native'
import { LOTTIES } from '../../../assets/lotties'
import { fetchSchedule, toggleFavoriteRoute, clearRecentSearches, Route } from '../../../redux/slices/BusScheduleSlice'
import useBusRoutesModalView, { SearchResult } from './useBusRoutesModalView'
import { styles } from './Styles'
import { SVGS } from '../../../assets/svgs'

const BusRoutesScreen = () => {
    const {
        todayName,
        minutesUntil,
        minutesUntilStop,
        dispatch,
        favoriteRouteIds,
        formatTime,
        formatCountdown,
        status,
        isInitializing,
        navigation,
        error,
        isFromCache,
        isConnected,
        activeTab,
        searchResults,
        schedule,
        refreshing,
        onPullToRefresh,
        setActiveTab,
        fromQuery,
        setFromQuery,
        toQuery,
        setToQuery,
        swapStops,
        directionFilter,
        setDirectionFilter,
        hasSearchInput,
        recentSearches,
        nextBus,
        nextBusDisplayTime,
    } = useBusRoutesModalView()

    const renderSearchResult = useCallback(
        ({ item }: { item: SearchResult }) => {
            const today = todayName()
            const availableToday = item.fromStop.days.includes(today)
            const minsAway = minutesUntilStop(item.fromStop)
            const isNext = availableToday && minsAway > 0 && minsAway <= 60

            const t1Mins = minutesUntil(item.fromStop.time_1)
            const hasTime2 = !!item.fromStop.time_2
            const t2Mins = hasTime2 ? minutesUntil(item.fromStop.time_2!) : -Infinity
            const displayMins = t1Mins > 0 ? t1Mins : hasTime2 && t2Mins > 0 ? t2Mins : t1Mins

            return (
                <View style={styles.resultCard}>
                    <View style={styles.resultHeader}>
                        <View style={styles.routeBadge}>
                            <Label label={item.route.route_id} style={styles.routeBadgeText} />
                        </View>
                        <Label label={item.route.route_name} style={styles.routeName} numberOfLines={1} />
                        <View style={[styles.directionBadge, item.direction === 'pick' ? styles.pickBadge : styles.dropBadge]}>
                            <Label
                                label={item.direction === 'pick' ? '↑ TO UNI' : '↓ FROM UNI'}
                                style={styles.directionText}
                            />
                        </View>
                        <IconButton
                            iconStyle={{ height: 18, width: 18 }}
                            onPress={() => dispatch(toggleFavoriteRoute(item.route.route_id))}
                            icon={favoriteRouteIds.includes(item.route.route_id) ? IMAGES.FAV : IMAGES.UN_FAV} />
                    </View>

                    <View style={styles.journeyRow}>
                        <View style={styles.journeyStop}>
                            <Label label={item.fromStop.stop} style={styles.stopName} numberOfLines={2} />
                            <Label label={formatTime(item.fromStop.time_1)} style={styles.stopTime} />
                            {item.fromStop.time_2 ? (
                                <Label label={formatTime(item.fromStop.time_2)} style={styles.stopTime2} />
                            ) : null}
                        </View>

                        <View style={styles.arrowContainer}>
                            <View style={styles.arrowLine} />
                            <Image source={IMAGES.BUS} style={styles.busEmoji} />
                            <View style={styles.arrowLine} />
                        </View>

                        <View style={[styles.journeyStop, { alignItems: 'flex-end' }]}>
                            <Label label={item.toStop.stop} style={styles.stopName} numberOfLines={2} />
                            <Label label={formatTime(item.toStop.time_1)} style={styles.stopTime} />
                            {item.toStop.time_2 ? (
                                <Label label={formatTime(item.toStop.time_2)} style={styles.stopTime2} />
                            ) : null}
                        </View>
                    </View>

                    <View style={styles.resultFooter}>
                        <View style={[styles.availabilityBadge, availableToday ? styles.availableToday : styles.notToday]}>
                            <Label
                                label={availableToday ? `✓ Runs Today (${today})` : `✗ Not Today`}
                                style={[styles.availabilityText, { color: availableToday ? COLORS.darkBlue : COLORS.red }]}
                            />
                        </View>
                        {availableToday ? (
                            <View style={[styles.countdownBadge, isNext && styles.nextBusBadge]}>
                                <Label
                                    label={
                                        displayMins <= 0
                                            ? 'Departed'
                                            : isNext
                                                ? ` ${formatCountdown(displayMins)}`
                                                : formatCountdown(displayMins)
                                    }
                                    style={[styles.countdownText, isNext && { color: COLORS.white }]}
                                />
                            </View>
                        ) : null}
                    </View>
                </View>
            )
        },
        [favoriteRouteIds, dispatch, todayName, minutesUntil, minutesUntilStop, formatTime, formatCountdown],
    )

    const renderAllRoute = useCallback(
        ({ item }: { item: Route }) => {
            const firstPick = item.pick[0]
            const lastPick = item.pick[item.pick.length - 1]
            return (
                <View style={styles.allRouteCard}>
                    <View style={styles.allRouteLeft}>
                        <View style={styles.routeBadge}>
                            <Label label={item.route_id} style={styles.routeBadgeText} />
                        </View>
                    </View>
                    <View style={styles.allRouteInfo}>
                        <Label label={item.route_name} style={styles.allRouteName} numberOfLines={1} />
                        <Label
                            label={`${firstPick?.stop ?? ''}  →  ${lastPick?.stop ?? ''}`}
                            style={styles.allRouteStops}
                            numberOfLines={1}
                        />
                        <View style={styles.allRouteMeta}>
                            <Label label={`${item.pick.length} stops`} style={styles.metaText} />
                            <Label label='  •  ' style={styles.metaText} />
                            <Label label={`Departs ${formatTime(firstPick?.time_1 ?? '')}`} style={styles.metaText} />
                        </View>
                    </View>
                    <IconButton
                        iconStyle={{ height: 18, width: 18 }}
                        onPress={() => dispatch(toggleFavoriteRoute(item.route_id))}
                        icon={favoriteRouteIds.includes(item.route_id) ? IMAGES.FAV : IMAGES.UN_FAV} />

                    <SVGS.RIGHT_ARROW />
                </View>
            )
        },
        [favoriteRouteIds, dispatch, formatTime],
    )

    if (isInitializing) {
        return (
            <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
                <NavBar
                    leftIcon={IMAGES.LEFT_ARROW}
                    leftPress={() => navigation.goBack()}
                    leftIconStyle={{ height: 15, width: 15 }}
                    title='Bus Schedule'
                    titleStyle={{ lineHeight: 25 }}
                />
                <View style={styles.centered}>
                    <LottieView
                        source={LOTTIES.LOCATION}
                        autoPlay
                        loop
                        speed={0.9}
                        style={styles.lottieSmall}
                    />
                    <Label label='Loading schedule...' style={styles.loadingText} />
                </View>
            </SafeAreaView>
        )
    }

    if (status === 'failed' && !schedule) {
        return (
            <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
                <NavBar
                    leftIcon={IMAGES.LEFT_ARROW}
                    leftPress={() => navigation.goBack()}
                    leftIconStyle={{ height: 15, width: 15 }}
                    title='Bus Schedule'
                    titleStyle={{ lineHeight: 25 }}
                />
                <View style={styles.emptyContainer}>
                    <LottieView
                        source={LOTTIES.ERROR}
                        autoPlay
                        loop={false}
                        speed={0.62}
                        style={styles.lottie}
                    />
                    <ScreenHeader
                        containerStyle={{ alignItems: 'center' }}
                        subHeaderLabelStyle={{ textAlign: 'center', fontSize: 13 }}
                        headerLabel='Could not load schedule'
                        subHeaderLabel={error ?? 'Check your internet connection and try again.'}
                        headerLabelStyle={{ fontSize: 16 }}
                    />
                    <CustomButton
                        buttonStyle={{ width: '65%' }}
                        title='Retry'
                        onPress={() => dispatch(fetchSchedule())}
                    />
                </View>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
            <NavBar
                leftIcon={IMAGES.LEFT_ARROW}
                leftPress={() => navigation.goBack()}
                leftIconStyle={{ height: 15, width: 15 }}
                title='Bus Schedule'
                titleStyle={{ lineHeight: 25 }}
            />

            {isFromCache && (
                <View style={styles.cacheBanner}>
                    <Label
                        label={isConnected ? 'Showing saved schedule' : 'Offline — showing saved schedule'}
                        style={styles.cacheBannerText}
                    />
                </View>
            )}

            {!isFromCache && status === 'failed' && error && (
                <View style={styles.cacheBanner}>
                    <Label label={error} style={styles.cacheBannerText} numberOfLines={1} />
                </View>
            )}

            <FlatList
                data={(activeTab === 'search' ? searchResults : (schedule?.routes ?? [])) as any}
                keyExtractor={(item) =>
                    activeTab === 'search'
                        ? `${(item as SearchResult).route.route_id}-${(item as SearchResult).direction}-${(item as SearchResult).fromStop.stop}-${(item as SearchResult).toStop.stop}`
                        : (item as Route).route_id
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onPullToRefresh}
                        tintColor={COLORS.darkBlue}
                        colors={[COLORS.darkBlue]}
                    />
                }
                ListHeaderComponent={
                    <>
                        <View style={styles.tabRow}>
                            <TouchableOpacity
                                activeOpacity={ACTIVE_OPACITY}
                                style={[styles.tab, activeTab === 'search' && styles.activeTab]}
                                onPress={() => setActiveTab('search')}
                            >
                                <Image source={IMAGES.SEARCH} style={{ height: 14, width: 14 }} />
                                <Label label='Find Bus' style={[styles.tabText, activeTab === 'search' && styles.activeTabText]} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                activeOpacity={ACTIVE_OPACITY}
                                style={[styles.tab, activeTab === 'all' && styles.activeTab]}
                                onPress={() => setActiveTab('all')}
                            >
                                <Image source={IMAGES.BUS} style={{ height: 14, width: 14 }} />
                                <Label label='All Routes' style={[styles.tabText, activeTab === 'all' && styles.activeTabText]} />
                            </TouchableOpacity>
                        </View>

                        {activeTab === 'search' && (
                            <>
                                <View style={styles.searchInputsRow}>
                                    <View style={{ flex: 1 }}>
                                        <InputField
                                            placeHolder='From (e.g. Khanpur Ada)'
                                            value={fromQuery}
                                            onChangeText={setFromQuery}
                                            source={fromQuery.length > 0 ? IMAGES.CROSS : undefined}
                                            labelStyle={{ marginTop: 0 }}
                                            iconPress={() => setFromQuery('')}
                                        />
                                        <InputField
                                            placeHolder='To (e.g. University)'
                                            value={toQuery}
                                            onChangeText={setToQuery}
                                            source={toQuery.length > 0 ? IMAGES.CROSS : undefined}
                                            iconPress={() => setToQuery('')}
                                            mainStyle={{ marginTop: hp('1%') }}
                                        />
                                    </View>
                                    <IconButton
                                        disabled={!fromQuery && !toQuery}
                                        onPress={swapStops}
                                        icon={IMAGES.SWAP}
                                        iconStyle={{ tintColor: COLORS.darkBlue, height: 20, width: 20 }}
                                        iconContainer={{ backgroundColor: COLORS.light_blue }}
                                    />
                                </View>

                                <View style={styles.filterRow}>
                                    {(['all', 'pick', 'drop'] as const).map((f) => (
                                        <TouchableOpacity
                                            key={f}
                                            activeOpacity={ACTIVE_OPACITY}
                                            style={[styles.filterChip, directionFilter === f && styles.filterChipActive]}
                                            onPress={() => setDirectionFilter(f)}
                                        >
                                            <Label
                                                label={f === 'all' ? 'Both Ways' : f === 'pick' ? 'To University' : 'From University'}
                                                style={[styles.filterChipText, directionFilter === f && styles.filterChipTextActive]}
                                            />
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                {!hasSearchInput && recentSearches.length > 0 && (
                                    <View style={styles.recentsBox}>
                                        <View style={styles.recentsHeader}>
                                            <Label label='Recent Searches' style={styles.recentsTitle} />
                                            <TouchableOpacity
                                                activeOpacity={ACTIVE_OPACITY}
                                                onPress={() => dispatch(clearRecentSearches())}
                                            >
                                                <Label label='Clear' style={styles.recentsClear} />
                                            </TouchableOpacity>
                                        </View>
                                        {recentSearches.map((entry) => {
                                            const pipeIdx = entry.indexOf('|')
                                            const from = pipeIdx >= 0 ? entry.slice(0, pipeIdx) : entry
                                            const to = pipeIdx >= 0 ? entry.slice(pipeIdx + 1) : ''
                                            return (
                                                <TouchableOpacity
                                                    key={entry}
                                                    activeOpacity={ACTIVE_OPACITY}
                                                    style={styles.recentItem}
                                                    onPress={() => {
                                                        setFromQuery(from)
                                                        setToQuery(to)
                                                    }}
                                                >
                                                    <Image
                                                        source={IMAGES.CLOCK}
                                                        style={{ tintColor: COLORS.darkBlue, height: 12, width: 12 }}
                                                    />
                                                    <Label
                                                        label={`${from || 'Anywhere'}  →  ${to || 'Anywhere'}`}
                                                        style={styles.recentItemText}
                                                        numberOfLines={1}
                                                    />
                                                </TouchableOpacity>
                                            )
                                        })}
                                    </View>
                                )}

                                {hasSearchInput && nextBus && nextBusDisplayTime ? (
                                    <View style={styles.heroCard}>
                                        <Label label='NEXT BUS' style={styles.heroLabel} />
                                        <View style={styles.heroRow}>
                                            <Label label={formatTime(nextBusDisplayTime)} style={styles.heroTime} />
                                            <Label
                                                label={formatCountdown(minutesUntil(nextBusDisplayTime))}
                                                style={styles.heroCountdown}
                                            />
                                        </View>
                                        <Label
                                            label={`${nextBus.route.route_name}  •  ${nextBus.fromStop.stop} → ${nextBus.toStop.stop}`}
                                            style={styles.heroSub}
                                            numberOfLines={1}
                                        />
                                    </View>
                                ) : null}

                                {hasSearchInput && searchResults.length > 0 && (
                                    <View style={[styles.resultsLabelRow, { marginTop: hp('1.2%') }]}>
                                        <Label label='Results' style={styles.sectionTitle} />
                                        <View style={styles.pill}>
                                            <Label
                                                label={`${searchResults.length} route${searchResults.length !== 1 ? 's' : ''}`}
                                                style={styles.pillText}
                                            />
                                        </View>
                                    </View>
                                )}
                            </>
                        )}

                        {activeTab === 'all' && (
                            <View style={styles.resultsLabelRow}>
                                <Label label='All Routes' style={styles.sectionTitle} />
                                <View style={styles.pill}>
                                    <Label label={`${schedule?.routes?.length ?? 0} Routes`} style={styles.pillText} />
                                </View>
                            </View>
                        )}
                    </>
                }
                renderItem={activeTab === 'search' ? renderSearchResult : (renderAllRoute as any)}
                ListEmptyComponent={
                    activeTab === 'all' ? null : (
                        <View style={styles.emptyContainer} key={hasSearchInput ? 'no-results' : 'idle'}>
                            <LottieView
                                source={hasSearchInput ? LOTTIES.ERROR : LOTTIES.LOCATION}
                                autoPlay
                                loop={false}
                                speed={hasSearchInput ? 0.7 : 0.62}
                                style={styles.lottie}
                            />
                            <ScreenHeader
                                containerStyle={{ alignItems: 'center' }}
                                subHeaderLabelStyle={{ textAlign: 'center', fontSize: 13 }}
                                headerLabel={hasSearchInput ? 'No routes found' : 'Search for your stop above'}
                                subHeaderLabel={
                                    hasSearchInput
                                        ? 'Try different stop names or switch direction filter'
                                        : `e.g. From "Khanpur Ada" to "University"`
                                }
                                headerLabelStyle={{ fontSize: 16 }}
                            />
                        </View>
                    )
                }
            />
        </SafeAreaView>
    )
}

export default BusRoutesScreen