import { View, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { commonStyles } from '../../../enums/StyleGuide'
import { NavBar, Label, ScreenHeader } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { useNavigation } from '@react-navigation/native'
import { policyData } from '../../../dummy/Dummies'
import { styles } from './Styles'

type PolicySectionProps = {
    title: string
    tag: string
    points: string[]
}

const PolicySection = ({ title, tag, points }: PolicySectionProps) => {
    return (
        <View style={styles.detailCard}>
            <View style={styles.detailAccentBar} />

            <View style={styles.detailInner}>
                <View style={styles.detailTopRow}>
                    <Label label={title} style={styles.detailTitle} />
                    <View style={styles.gpaBadge}>
                        <Label label={tag} style={styles.gpaBadgeText} />
                    </View>
                </View>

                <View style={styles.pointsContainer}>
                    {points.map((point, idx) => (
                        <View key={idx} style={styles.pointRow}>
                            <View style={styles.bullet} />
                            <Label label={point} style={styles.pointText} />
                        </View>
                    ))}
                </View>
            </View>
        </View>
    )
}

const PrivacyPolicyScreen = () => {
    const navigation = useNavigation()

    return (
        <SafeAreaView style={commonStyles.safeArea}>
            <NavBar
                leftIcon={IMAGES.LEFT_ARROW}
                leftPress={() => navigation.goBack()}
                leftIconStyle={{ height: 15, width: 15 }}
                title='Privacy Policy'
                titleStyle={{ lineHeight: 25 }}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                bounces={true}
            >
                <View style={styles.contentSection}>
                    <ScreenHeader
                        headerLabel='Your Privacy Matters'
                        subHeaderLabel='Last updated: June 2026. Here’s exactly what this app does — and doesn’t do — with your data.'
                    />

                    {policyData.map((item, index) => (
                        <React.Fragment key={index}>

                            <View style={styles.sectionLabelRow}>
                                <Label
                                    label={item.section}
                                    style={styles.sectionLabel}
                                />

                                <View style={styles.pill}>
                                    <Label
                                        label={item.badge}
                                        style={styles.pillText}
                                    />
                                </View>
                            </View>


                            <PolicySection
                                title={item.title}
                                tag={item.tag}
                                points={item.points}
                            />

                        </React.Fragment>
                    ))}

                    <View style={styles.noteCard}>
                        <Label
                            label='Questions about this policy? Contact us at support@yourapp.com and we’ll be happy to help.'
                            style={styles.noteText}
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default PrivacyPolicyScreen