import { useCallback, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads'
import { RootState } from '../redux/RootReducer'

const useInterstitialAd = (unitId: string) => {
    const isConnected = useSelector((state: RootState) => state.connectivity.isConnected)

    const interstitialRef = useRef(InterstitialAd.createForAdRequest(unitId))
    const loadedRef = useRef(false)

    const loadAd = useCallback(() => {
        loadedRef.current = false
        interstitialRef.current.load()
    }, [])

    useEffect(() => {
        const interstitial = interstitialRef.current

        const unsubLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
            loadedRef.current = true
        })

        const unsubError = interstitial.addAdEventListener(AdEventType.ERROR, (error) => {
            console.log('Interstitial failed to load:', error)
            loadedRef.current = false
        })

        loadAd()

        return () => {
            unsubLoaded()
            unsubError()
        }
    }, [loadAd])

    const showAd = useCallback((onDone: () => void) => {
        const interstitial = interstitialRef.current

        if (!isConnected || !loadedRef.current) {
            onDone()
            return
        }

        let called = false
        const finish = () => {
            if (called) return
            called = true
            unsubClosed()
            unsubShowError()
            onDone()
            loadAd()
        }

        const unsubClosed = interstitial.addAdEventListener(AdEventType.CLOSED, finish)
        const unsubShowError = interstitial.addAdEventListener(AdEventType.ERROR, finish)

        interstitial.show()
    }, [isConnected, loadAd])

    return { showAd }
}

export default useInterstitialAd