import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createMMKV } from 'react-native-mmkv'
import NetInfo from '@react-native-community/netinfo'

export const busStorage = createMMKV({ id: 'bus-schedule-storage' })

const SCHEDULE_CACHE_KEY = 'bus_schedule_cache'
const FAVORITES_KEY = 'bus_favorite_route_ids'
const RECENT_SEARCHES_KEY = 'bus_recent_searches'

const SCHEDULE_URL =
    'https://raw.githubusercontent.com/thatsmesamikhan/Bus-Schedule/refs/heads/main/schedule.json'

const FETCH_TIMEOUT_MS = 10000

export interface StopEntry {
    stop: string
    time_1: string
    time_2?: string
    days: string[]
    note?: string
}

export interface Route {
    route_id: string
    route_name: string
    pick: StopEntry[]
    drop: StopEntry[]
}

export interface ScheduleData {
    university: string
    last_updated?: string
    routes: Route[]
}

interface BusScheduleState {
    data: ScheduleData | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    refreshing: boolean
    error: string | null
    isFromCache: boolean
    isConnected: boolean
    favoriteRouteIds: string[]
    recentSearches: string[]
}

const readCache = (): ScheduleData | null => {
    try {
        const raw = busStorage.getString(SCHEDULE_CACHE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw) as ScheduleData
        if (!parsed || !Array.isArray(parsed.routes) || parsed.routes.length === 0) return null
        return parsed
    } catch {
        return null
    }
}

const writeCache = (data: ScheduleData): void => {
    try {
        busStorage.set(SCHEDULE_CACHE_KEY, JSON.stringify(data))
    } catch {
        // Storage failure must never crash the app
    }
}

export const readFavorites = (): string[] => {
    try {
        const raw = busStorage.getString(FAVORITES_KEY)
        if (!raw) return []
        return JSON.parse(raw) as string[]
    } catch {
        return []
    }
}

export const writeFavorites = (ids: string[]): void => {
    try {
        busStorage.set(FAVORITES_KEY, JSON.stringify(ids))
    } catch { }
}

export const readRecentSearches = (): string[] => {
    try {
        const raw = busStorage.getString(RECENT_SEARCHES_KEY)
        if (!raw) return []
        return JSON.parse(raw) as string[]
    } catch {
        return []
    }
}

export const writeRecentSearches = (searches: string[]): void => {
    try {
        busStorage.set(RECENT_SEARCHES_KEY, JSON.stringify(searches))
    } catch { }
}

const fetchFromNetwork = async (): Promise<ScheduleData> => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)

    let res: Response
    try {
        res = await fetch(`${SCHEDULE_URL}?cb=${Date.now()}`, {
            signal: controller.signal,
            headers: { 'Cache-Control': 'no-cache' },
        })
    } catch (err: any) {
        clearTimeout(timeoutId)
        if (err?.name === 'AbortError') {
            throw new Error('Request timed out. Check your connection and try again.')
        }
        throw new Error(err?.message ?? 'Network request failed. Check your connection.')
    }
    clearTimeout(timeoutId)

    if (!res.ok) {
        throw new Error(`Server error (${res.status}). Please try again.`)
    }

    let data: ScheduleData
    try {
        data = await res.json()
    } catch {
        throw new Error('Received invalid data from server.')
    }

    if (!data || !Array.isArray(data.routes) || data.routes.length === 0) {
        throw new Error('Schedule data is empty or corrupted.')
    }

    return data
}

export const fetchSchedule = createAsyncThunk<
    { data: ScheduleData; isFromCache: boolean },
    void,
    { rejectValue: string }
>('busSchedule/fetch', async (_, { rejectWithValue }) => {
    try {
        const netState = await NetInfo.fetch()
        const connected = !!(netState.isConnected && netState.isInternetReachable)

        if (connected) {
            try {
                const data = await fetchFromNetwork()
                writeCache(data)
                return { data, isFromCache: false }
            } catch (apiErr: any) {

                const cached = readCache()
                if (cached) return { data: cached, isFromCache: true }
                throw apiErr
            }
        } else {
            const cached = readCache()
            if (cached) return { data: cached, isFromCache: true }
            return rejectWithValue(
                'No internet connection and no saved schedule available. Connect to the internet and try again.',
            )
        }
    } catch (err: any) {
        return rejectWithValue(err?.message ?? 'Something went wrong.')
    }
})

export const refreshSchedule = createAsyncThunk<
    { data: ScheduleData; isFromCache: boolean },
    void,
    { rejectValue: string }
>('busSchedule/refresh', async (_, { rejectWithValue }) => {
    try {
        const netState = await NetInfo.fetch()
        const connected = !!(netState.isConnected && netState.isInternetReachable)

        if (connected) {
            try {
                const data = await fetchFromNetwork()
                writeCache(data)
                return { data, isFromCache: false }
            } catch (apiErr: any) {
                const cached = readCache()
                if (cached) return { data: cached, isFromCache: true }
                throw apiErr
            }
        } else {
            const cached = readCache()
            if (cached) return { data: cached, isFromCache: true }
            return rejectWithValue('No internet connection. Could not refresh schedule.')
        }
    } catch (err: any) {
        return rejectWithValue(err?.message ?? 'Something went wrong.')
    }
})

const initialState: BusScheduleState = {
    data: null,
    status: 'idle',
    refreshing: false,
    error: null,
    isFromCache: false,
    isConnected: true,
    favoriteRouteIds: readFavorites(),
    recentSearches: readRecentSearches(),
}

const busScheduleSlice = createSlice({
    name: 'busSchedule',
    initialState,
    reducers: {
        resetSchedule(state) {
            state.data = null
            state.status = 'idle'
            state.error = null
            state.refreshing = false
            state.isFromCache = false
        },
        setConnected(state, action: { payload: boolean }) {
            state.isConnected = action.payload
        },
        toggleFavoriteRoute(state, action: { payload: string }) {
            const routeId = action.payload
            if (!routeId) return
            const exists = state.favoriteRouteIds.includes(routeId)
            const next = exists
                ? state.favoriteRouteIds.filter((id) => id !== routeId)
                : [...state.favoriteRouteIds, routeId]
            state.favoriteRouteIds = next
            writeFavorites(next)
        },
        addRecentSearch(state, action: { payload: { from: string; to: string } }) {
            const from = action.payload.from?.trim() ?? ''
            const to = action.payload.to?.trim() ?? ''
            if (!from && !to) return
            const key = `${from}|${to}`
            const withoutDup = state.recentSearches.filter((r) => r !== key)
            const next = [key, ...withoutDup].slice(0, 5)
            state.recentSearches = next
            writeRecentSearches(next)
        },
        clearRecentSearches(state) {
            state.recentSearches = []
            writeRecentSearches([])
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSchedule.pending, (state) => {
                state.status = 'loading'
                state.error = null
                state.refreshing = false
            })
            .addCase(fetchSchedule.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.data = action.payload.data
                state.isFromCache = action.payload.isFromCache
                state.error = null
                state.refreshing = false
            })
            .addCase(fetchSchedule.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.payload ?? 'Something went wrong.'
                state.refreshing = false
            })
            .addCase(refreshSchedule.pending, (state) => {
                state.refreshing = true
                state.error = null
            })
            .addCase(refreshSchedule.fulfilled, (state, action) => {
                state.refreshing = false
                state.status = 'succeeded'
                state.data = action.payload.data
                state.isFromCache = action.payload.isFromCache
                state.error = null
            })
            .addCase(refreshSchedule.rejected, (state, action) => {
                state.refreshing = false
                if (!state.data) state.status = 'failed'
                state.error = action.payload ?? 'Could not refresh.'
            })
    },
})

export const {
    resetSchedule,
    setConnected,
    toggleFavoriteRoute,
    addRecentSearch,
    clearRecentSearches,
} = busScheduleSlice.actions

export default busScheduleSlice.reducer