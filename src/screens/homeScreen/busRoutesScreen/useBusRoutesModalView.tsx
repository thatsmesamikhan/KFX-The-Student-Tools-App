import { fetchSchedule, refreshSchedule, addRecentSearch, Route, StopEntry, setConnected } from '../../../redux/slices/BusScheduleSlice'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../redux/RootReducer'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import NetInfo from '@react-native-community/netinfo'

export interface SearchResult {
    route: Route
    direction: 'pick' | 'drop'
    fromStop: StopEntry
    toStop: StopEntry
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const timeToMinutes = (time: string): number => {
    if (!time) return -1
    const parts = time.split(':')
    if (parts.length < 2) return -1
    const h = Number(parts[0])
    const m = Number(parts[1])
    if (isNaN(h) || isNaN(m)) return -1
    return h * 60 + m
}

const formatTime = (time: string): string => {
    if (!time) return '--:--'
    const parts = time.split(':')
    if (parts.length < 2) return '--:--'
    const h = Number(parts[0])
    const m = Number(parts[1])
    if (isNaN(h) || isNaN(m)) return '--:--'
    const period = h >= 12 ? 'PM' : 'AM'
    const hour = h % 12 === 0 ? 12 : h % 12
    return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}

const nowMinutes = (): number => {
    const d = new Date()
    return d.getHours() * 60 + d.getMinutes()
}

const todayName = (): string => DAY_NAMES[new Date().getDay()] ?? 'Monday'

const minutesUntilStop = (stop: StopEntry): number => {
    const now = nowMinutes()
    const t1 = timeToMinutes(stop.time_1)
    const t2 = stop.time_2 ? timeToMinutes(stop.time_2) : -1

    const candidates: number[] = []
    if (t1 >= 0) candidates.push(t1 - now)
    if (t2 >= 0) candidates.push(t2 - now)
    if (candidates.length === 0) return -Infinity

    const upcoming = candidates.filter((c) => c > 0)
    if (upcoming.length > 0) return Math.min(...upcoming)
    return Math.max(...candidates)
}

const minutesUntil = (time: string): number => timeToMinutes(time) - nowMinutes()

const formatCountdown = (mins: number): string => {
    if (mins <= 0) return 'Departed'
    if (mins < 60) return `${mins}m`
    return `${Math.floor(mins / 60)}h ${mins % 60}m`
}

const normalizeStopText = (s: string): string =>
    s
        .toLowerCase()
        .replace(/[().,/\-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

const stopMatches = (stop: string, query: string): boolean => {
    if (!stop || !query) return false
    return normalizeStopText(stop).includes(normalizeStopText(query))
}

const useBusRoutesModalView = () => {
    const navigation = useNavigation<any>()
    const dispatch = useDispatch<any>()

    const { data: schedule, status, refreshing, error, isFromCache, isConnected, favoriteRouteIds, recentSearches } =
        useSelector((state: RootState) => state.busSchedule)

    const [fromQuery, setFromQuery] = useState('')
    const [toQuery, setToQuery] = useState('')
    const [activeTab, setActiveTab] = useState<'search' | 'all'>('search')
    const [directionFilter, setDirectionFilter] = useState<'all' | 'pick' | 'drop'>('all')

    const [isInitializing, setIsInitializing] = useState(true)
    const isMountedRef = useRef(true)

    useEffect(() => {
        isMountedRef.current = true
        return () => {
            isMountedRef.current = false
        }
    }, [])

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            const connected = !!(state.isConnected && state.isInternetReachable)
            if (isMountedRef.current) dispatch(setConnected(connected))
        })
        return unsubscribe
    }, [dispatch])

    useFocusEffect(
        useCallback(() => {
            setIsInitializing(true)
            dispatch(fetchSchedule())

            return () => {
                setIsInitializing(true)
            }
        }, [dispatch]),
    )

    useEffect(() => {
        if (status === 'succeeded' || status === 'failed') {
            setIsInitializing(false)
        }
    }, [status])

    const hasSearchInput = !!(fromQuery.trim() || toQuery.trim())

    const onPullToRefresh = useCallback(() => {
        dispatch(refreshSchedule())
    }, [dispatch])

    const searchResults = useMemo<SearchResult[]>(() => {
        if (!schedule || !hasSearchInput) return []

        const from = fromQuery.trim()
        const to = toQuery.trim()

        const results: SearchResult[] = []
        const directions =
            directionFilter === 'all' ? (['pick', 'drop'] as const) : ([directionFilter] as const)

        for (const route of schedule.routes) {
            for (const direction of directions) {
                const stops = route[direction]
                if (!stops || stops.length < 2) continue

                const matchAllIndices = (query: string): number[] =>
                    stops.reduce<number[]>(
                        (acc, s, i) => (stopMatches(s.stop, query) ? [...acc, i] : acc),
                        [],
                    )

                let fromIndices: number[]
                let toIndices: number[]

                if (from && to) {
                    fromIndices = matchAllIndices(from)
                    toIndices = matchAllIndices(to)
                } else if (from) {
                    fromIndices = matchAllIndices(from)
                    toIndices = [stops.length - 1]
                } else {
                    fromIndices = [0]
                    toIndices = matchAllIndices(to)
                }

                if (fromIndices.length === 0 || toIndices.length === 0) continue

                for (const fromIdx of fromIndices) {
                    for (const toIdx of toIndices) {
                        if (fromIdx >= toIdx) continue
                        results.push({
                            route,
                            direction,
                            fromStop: stops[fromIdx]!,
                            toStop: stops[toIdx]!,
                        })
                    }
                }
            }
        }

        const seen = new Set<string>()
        const deduped = results.filter((r) => {
            const key = `${r.route.route_id}|${r.direction}|${r.fromStop.stop}|${r.toStop.stop}`
            if (seen.has(key)) return false
            seen.add(key)
            return true
        })

        deduped.sort((a, b) => {
            const aFav = favoriteRouteIds.includes(a.route.route_id) ? 0 : 1
            const bFav = favoriteRouteIds.includes(b.route.route_id) ? 0 : 1
            if (aFav !== bFav) return aFav - bFav

            const aMins = minutesUntilStop(a.fromStop)
            const bMins = minutesUntilStop(b.fromStop)

            if (aMins > 0 && bMins > 0) return aMins - bMins
            if (aMins > 0) return -1
            if (bMins > 0) return 1
            return timeToMinutes(a.fromStop.time_1) - timeToMinutes(b.fromStop.time_1)
        })

        return deduped
    }, [schedule, fromQuery, toQuery, hasSearchInput, directionFilter, favoriteRouteIds])

    // ── Next bus (memoized) ───────────────────────────────────────────────────
    const nextBus = useMemo<SearchResult | null>(() => {
        const today = todayName()
        const upcoming = searchResults.filter(
            (r) => r.fromStop.days.includes(today) && minutesUntilStop(r.fromStop) > 0,
        )
        return upcoming[0] ?? null
    }, [searchResults])

    const nextBusDisplayTime = useMemo<string | null>(() => {
        if (!nextBus) return null
        const now = nowMinutes()
        const t1 = timeToMinutes(nextBus.fromStop.time_1)
        const t2 = nextBus.fromStop.time_2 ? timeToMinutes(nextBus.fromStop.time_2) : -1

        if (t2 >= 0 && t2 > now && (t1 <= now || t2 < t1)) return nextBus.fromStop.time_2!
        return nextBus.fromStop.time_1
    }, [nextBus])

    useEffect(() => {
        if (!hasSearchInput || searchResults.length === 0) return
        const timeout = setTimeout(() => {
            if (isMountedRef.current) {
                dispatch(addRecentSearch({ from: fromQuery.trim(), to: toQuery.trim() }))
            }
        }, 1200)
        return () => clearTimeout(timeout)
    }, [hasSearchInput, fromQuery, toQuery, searchResults.length, dispatch])

    const swapStops = useCallback(() => {
        setFromQuery((prevFrom) => {
            setToQuery(prevFrom)
            return toQuery
        })
    }, [toQuery])

    return {
        schedule,
        searchResults,
        nextBus,
        nextBusDisplayTime,
        favoriteRouteIds,
        recentSearches,
        status,
        isInitializing,
        refreshing,
        error,
        isFromCache,
        isConnected,
        activeTab,
        setActiveTab,
        fromQuery,
        setFromQuery,
        toQuery,
        setToQuery,
        directionFilter,
        setDirectionFilter,
        hasSearchInput,
        dispatch,
        navigation,
        onPullToRefresh,
        swapStops,
        todayName,
        minutesUntil,
        minutesUntilStop,
        formatTime,
        formatCountdown,
    }
}

export default useBusRoutesModalView