import { ScrollView, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { commonStyles, wp } from '../../enums/StyleGuide'
import { IMAGES } from '../../assets/images'
import { Label, NavBar, ScreenHeader } from '../../commons'
import { AcademicRecordCard, SmartBannerAd, UtilityCard } from '../../components'
import { SCREENS } from '../../enums'
import { utilitiesData } from '../../dummy/Dummies'
import useHomeScreenModalView from './useHomeScreenModalView'
import { styles } from './Styles'
import { BannerAdSize } from 'react-native-google-mobile-ads';
import { ADS } from '../../ads/GoogleAds'


const HomeScreen = () => {
    const { chartData, navigation, cgpa, latestSgpa, hasAcademicData } = useHomeScreenModalView();

    return (
        <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
            <NavBar title='KFX' leftIcon={IMAGES.APP_ICON} />
            <ScrollView contentContainerStyle={commonStyles.screenContainer}>
                <ScreenHeader headerLabel='Welcome' subHeaderLabel='Your academic journey at a glance.' />
                <AcademicRecordCard
                    data={chartData}
                    detailStatPress={() =>
                        navigation.navigate(SCREENS.PROGRESS_SCREEN as never)
                    }
                    CGPA={cgpa}
                    SGPA={latestSgpa}
                    isEmpty={!hasAcademicData}
                />
                <Label label='Quick utilities' style={styles.quickUtilitiesLabel} />
                <View style={styles.utilitiesContainer}>
                    {utilitiesData.map((item) => (
                        <UtilityCard key={item.id} item={item} onPress={() => navigation.navigate(item?.screen as never)} />
                    ))}
                </View>
                <SmartBannerAd
                    unitId={ADS.BANNER_ADD}
                    size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                    width={wp('100%')}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

export default HomeScreen