import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { BannerAd, BannerAdProps } from 'react-native-google-mobile-ads'
import { RootState } from '../../../redux/RootReducer'

type SmartBannerAdProps = Omit<BannerAdProps, 'onAdFailedToLoad' | 'onAdLoaded'>

const SmartBannerAd = (props: SmartBannerAdProps) => {
    const isConnected = useSelector((state: RootState) => state.connectivity.isConnected)
    const [failed, setFailed] = useState(false)

    if (!isConnected || failed) return null

    return (
        <BannerAd
            {...props}
            onAdFailedToLoad={(error) => {
                console.log('Banner ad failed to load:', error)
                setFailed(true)
            }}
            onAdLoaded={() => setFailed(false)}
        />
    )
}

export default SmartBannerAd