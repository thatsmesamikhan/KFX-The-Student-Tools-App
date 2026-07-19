import { SectionList, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, commonStyles, hp, wp } from '../../enums/StyleGuide'
import { Label, NavBar } from '../../commons'
import { ButtonCard, SectionHeader, SmartBannerAd, WarningModal } from '../../components'
import { Snackbar } from 'react-native-paper'
import { sections } from '../../dummy/Dummies'
import useSettingsScreenModalView from './useSettingsScreenModalView'
import { styles } from './Styles'
import { BannerAdSize } from 'react-native-google-mobile-ads'
import { ADS } from '../../ads/GoogleAds'

const SettingsScreen = () => {
    const BANNER_HEIGHT = hp('8%')
    const { HandleButtons, insets, versionVisible, setVersionVisible, resetVisible, setResetVisible, handleResetAppData, isResetting } = useSettingsScreenModalView()
    return (
        <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
            <NavBar title='Settings' titleStyle={{ lineHeight: 25 }} />

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item, index, section }) => (
                    <ButtonCard
                        item={item}
                        index={index}
                        section={section}
                        onPress={() => HandleButtons(item)}
                    />
                )}
                renderSectionHeader={SectionHeader}
                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={false}
                contentContainerStyle={[
                    styles.listContent,
                    { paddingBottom: insets.bottom + hp('3%') + BANNER_HEIGHT }
                ]}
                SectionSeparatorComponent={() => <View style={{ height: 4 }} />}
            />
            {
                versionVisible &&
                <Snackbar
                    visible={versionVisible}
                    onDismiss={() => setVersionVisible(false)}
                    duration={3000}
                    action={{
                        label: 'OK',
                        onPress: () => setVersionVisible(false),
                        textColor: COLORS.light_blue,

                    }}
                    style={styles.snackbar}
                >
                    <Label label='App version: 1.0.0' style={styles.snackbarText} />

                </Snackbar>
            }
            {
                resetVisible &&
                <WarningModal
                    visible={resetVisible}
                    title="Reset app data"
                    subTitle="This will permanently remove your saved preferences and app data. Do you want to continue?"
                    cancelPress={() => setResetVisible(false)}
                    mainFuncPress={handleResetAppData}
                    mainFuncTitle={isResetting ? "Please wait..." : "Reset"}
                    mainFuncButtonStyle={{ backgroundColor: COLORS.red }}
                    mainFuncButtonText={isResetting ? { color: COLORS.red } : { color: COLORS.white }}
                    headerTextStyle={{ color: COLORS.red }}
                    disabled={isResetting}
                />

            }
            <View style={styles.bannerWrapper}>
                <SmartBannerAd
                    unitId={ADS.BANNER_ADD}
                    size={BannerAdSize.LARGE_BANNER}
                    width={wp('100%')}
                />
            </View>
        </SafeAreaView>
    )
}

export default SettingsScreen