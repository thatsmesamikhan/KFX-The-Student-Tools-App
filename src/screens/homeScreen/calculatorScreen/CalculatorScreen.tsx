import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, commonStyles } from '../../../enums/StyleGuide'
import { NavBar } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { SCREENS } from '../../../enums'
import * as ui from '../../../screens'
import { styles } from './Styles'

const CalculatorScreen = () => {
    const navigation = useNavigation();
    const Tab = createMaterialTopTabNavigator();

    return (
        <SafeAreaView style={commonStyles.safeArea}>
            <NavBar title='GPA Calculator'
                leftIcon={IMAGES.LEFT_ARROW}
                leftIconStyle={styles.leftArrowStyle}
                leftPress={() => navigation.goBack()} />
            <Tab.Navigator
                screenOptions={{
                    tabBarActiveTintColor: COLORS.white,
                    tabBarInactiveTintColor: COLORS.grey3,
                    tabBarLabelStyle: styles.tabBarLabelStyle,
                    tabBarStyle: styles.tabBarStyle,
                    tabBarItemStyle: styles.tabBarItemStyle,
                    tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
                    tabBarPressColor: 'transparent',
                }}
            >
                <Tab.Screen
                    name={SCREENS.SGPA_CALCULATOR_SCREEN}
                    component={ui.SgpaCalculatorScreen}
                    options={{
                        tabBarLabel: 'SGPA Calculator',
                        tabBarAllowFontScaling: false
                    }}
                />

                <Tab.Screen
                    name={SCREENS.CGPA_CALCULATOR_SCREEN}
                    component={ui.CgpaCalculatorScreen}
                    options={{
                        tabBarLabel: 'CGPA Calculator',
                        tabBarAllowFontScaling: false
                    }}
                />
            </Tab.Navigator>
        </SafeAreaView>
    )
}

export default CalculatorScreen