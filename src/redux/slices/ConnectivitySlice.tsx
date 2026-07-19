import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ConnectivityState {
    isConnected: boolean
}

const initialState: ConnectivityState = {
    isConnected: true,
}

const connectivitySlice = createSlice({
    name: 'connectivity',
    initialState,
    reducers: {
        setConnected(state, action: PayloadAction<boolean>) {
            state.isConnected = action.payload
        },
    },
})

export const { setConnected } = connectivitySlice.actions
export default connectivitySlice.reducer