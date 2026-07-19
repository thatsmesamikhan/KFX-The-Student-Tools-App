import { showToast } from '../../utils/ScanExportUtils'
import { useDispatch } from 'react-redux'
import { clearAllSemesters } from '../../redux/slices/GpaSlice'
import { clearAllDocs } from '../../redux/slices/ScanDocSlice'
import { COMPRESSED_DOCS_KEY, refreshDocs, storage } from '../../redux/slices/CompressorSlice'
import { resetSession } from '../../redux/slices/ScanSlice'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Linking } from 'react-native'
import useInterstitialAd from '../../utils/useInterstitialAd'
import { ADS } from '../../ads/GoogleAds'

const useSettingsScreenModalView = () => {
    const insets = useSafeAreaInsets()
    const [versionVisible, setVersionVisible] = useState(false)
    const [resetVisible, setResetVisible] = useState(false)
    const [isResetting, setIsResetting] = useState(false)
    const { showAd } = useInterstitialAd(ADS.INTERSTITIAL)
    const navigation = useNavigation();
    const dispatch = useDispatch()

    const driveUrl =
        "https://drive.google.com/drive/folders/1WoISos2Ig8kE-GPc8BApFbZy981qlgWy?usp=sharing"

    const loadSchedule = async () => {
        try {
            await Linking.openURL(driveUrl)
        } catch (error) {
            showToast("error", "Failed to load schedule", "Please try again in a moment.");
        }
    }

    const resetAppData = async () => {
        setIsResetting(true)
        try {
            dispatch(clearAllSemesters())
            dispatch(clearAllDocs())
            storage.remove(COMPRESSED_DOCS_KEY)
            dispatch(refreshDocs())
            dispatch(resetSession())
            setResetVisible(false)
            showToast("success", "App data cleared", "All your data has been reset successfully.")
        } catch (error) {
            showToast("error", "Reset failed", "Something went wrong. Please try again.")
        } finally {
            setIsResetting(false)
        }
    }

    const HandleButtons = (item: any) => {
        if (item?.isVersion) {
            setVersionVisible(true)
        } else if (item?.isReset) {
            setResetVisible(true)
        } else if (item?.isSchedule) {
            loadSchedule();
        }
        else {
            navigation.navigate(item?.screen as never)
        }
    }

    const handleResetAppData = () => {
        showAd(() => { resetAppData() })
    }

    return {
        HandleButtons,
        insets,
        versionVisible,
        setVersionVisible,
        resetVisible,
        setResetVisible,
        handleResetAppData,
        isResetting
    }
}

export default useSettingsScreenModalView