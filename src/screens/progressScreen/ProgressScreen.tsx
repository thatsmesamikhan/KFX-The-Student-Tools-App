import { View, ScrollView, Animated } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FONT, hp, TEXT_STYLE, commonStyles, wp } from '../../enums/StyleGuide'
import { CustomButton, Label, NavBar, ScreenHeader } from '../../commons'
import { ChartComponent, SmartBannerAd } from '../../components'
import LottieView from 'lottie-react-native'
import { LOTTIES } from '../../assets/lotties'
import { SCREENS } from '../../enums'
import useProgressScreenModalView from './useProgressScreenModalView'
import { styles } from './Styles'
import { ADS } from '../../ads/GoogleAds'
import { BannerAdSize } from 'react-native-google-mobile-ads'

const ProgressScreen = () => {
    const { insets, hasData, progressData, setSelectedPoint, selectedPoint, cardAnim, infoData, lottieRef, navigation } = useProgressScreenModalView();

    return (
        <SafeAreaView edges={['top']} style={commonStyles.safeArea}>

            <NavBar title='Progress' titleStyle={{ lineHeight: 25 }} />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: insets.bottom + hp('1%'),
                }}
                bounces={true}
            >

                {hasData ? (
                    <View style={styles.contentSection}>
                        <ScreenHeader
                            headerLabel='My Progress'
                            subHeaderLabel='Semester-wise performance review.'
                        />
                        <View style={styles.sectionLabelRow}>
                            <Label label='SGPA Trend' style={styles.sectionLabel} />
                            <View style={styles.pill}>
                                <Label label={`${progressData.length} Sems`} style={styles.pillText} />
                            </View>
                        </View>

                        <ChartComponent
                            progressData={progressData}
                            setSelectedPoint={setSelectedPoint}
                            selectedIndex={selectedPoint?.index ?? null}
                        />

                        {selectedPoint ? (
                            <Animated.View
                                style={[
                                    styles.detailCard,
                                    {
                                        opacity: cardAnim,
                                        transform: [
                                            {
                                                translateY: cardAnim.interpolate({
                                                    inputRange: [0, 1],
                                                    outputRange: [20, 0],
                                                }),
                                            },
                                        ],
                                    },
                                ]}
                            >
                                <View style={styles.detailAccentBar} />

                                <View style={styles.detailInner}>
                                    <View style={styles.detailTopRow}>
                                        <Label label={selectedPoint.label} style={styles.detailTitle} />
                                        <View style={styles.gpaBadge}>
                                            <Label
                                                label={selectedPoint.value.toFixed(2)}
                                                style={styles.gpaBadgeText}
                                            />
                                        </View>
                                    </View>

                                    <Label
                                        label={`SGPA · ${selectedPoint.value.toFixed(2)}`}
                                        style={styles.detailGpa}
                                    />

                                    <View style={styles.progressBarBg}>
                                        <View
                                            style={[
                                                styles.progressBarFill,
                                                {
                                                    width: `${Math.min((selectedPoint.value / 4) * 100, 100)}%`,
                                                },
                                            ]}
                                        />
                                    </View>

                                    <View style={styles.progressBarLabels}>
                                        <Label label='0.0' style={styles.progressBarLabel} />
                                        <Label label='4.0' style={styles.progressBarLabel} />
                                    </View>

                                    <Label
                                        label='Performance trend for this semester is recorded.'
                                        style={styles.detailHint}
                                    />
                                </View>
                            </Animated.View>
                        ) : (
                            <View style={styles.tapHint}>
                                <Label
                                    label='Tap a data point to explore'
                                    style={styles.tapHintText}
                                />
                            </View>
                        )}

                        <View style={styles.infoRow}>
                            {infoData.map((item) => (
                                <View key={item.id} style={styles.infoCard}>
                                    {item.icon}
                                    <ScreenHeader
                                        headerLabel={item.info}
                                        headerLabelStyle={{ fontFamily: FONT.bold, fontSize: 20 }}
                                        subHeaderLabel={item.label}
                                        subHeaderLabelStyle={TEXT_STYLE.text}
                                    />
                                </View>
                            ))}
                        </View>

                        <SmartBannerAd
                            unitId={ADS.BANNER_ADD}
                            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                            width={wp('100%')}
                        />

                    </View>
                ) : (
                    <View style={styles.emptyContainer}>
                        <LottieView
                            ref={lottieRef}
                            source={LOTTIES.PROGRESS}
                            autoPlay={!hasData}
                            loop={false}
                            speed={0.62}
                            style={styles.lottie}
                        />

                        <ScreenHeader
                            containerStyle={{ alignItems: 'center' }}
                            subHeaderLabelStyle={{ textAlign: 'center' }}
                            headerLabel='No records yet'
                            subHeaderLabel='Your semester results will appear here once they are available.'
                        />
                        <CustomButton title='Add Semester' onPress={() => navigation.navigate(SCREENS.CALCULATOR_SCREEN as never)} />
                    </View>
                )}

            </ScrollView>
        </SafeAreaView>
    )
}

export default ProgressScreen