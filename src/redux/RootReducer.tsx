import { combineReducers } from '@reduxjs/toolkit'
import GpaReducer from './slices/GpaSlice'
import ScanReducer from './slices/ScanSlice'
import ScanDocReducer from './slices/ScanDocSlice'
import CompressorReducer from './slices/CompressorSlice'
import BusScheduleReducer from './slices/BusScheduleSlice'
import connectivityReducer from './slices/ConnectivitySlice'

const RootReducer = combineReducers({
    app: GpaReducer,
    scan: ScanReducer,
    scanDoc: ScanDocReducer,
    compressor: CompressorReducer,
    busSchedule: BusScheduleReducer,
    connectivity: connectivityReducer
})

export default RootReducer
export type RootState = ReturnType<typeof RootReducer>