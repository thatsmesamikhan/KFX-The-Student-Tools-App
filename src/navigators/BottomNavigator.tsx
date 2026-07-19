import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'
import { SCREENS } from '../enums';
import * as ui from '../screens'
import { IMAGES } from '../assets/images';
import { Image, Pressable, StyleSheet } from 'react-native';
import { COLORS, hp, TEXT_STYLE } from '../enums/StyleGuide';

const BottomNavigators = () => {
    const Tab = createBottomTabNavigator();
    const tabIcons: Record<string, { active: any; inactive: any }> = {
        [SCREENS.HOME_SCREEN]: {
            active: IMAGES.FOCUSED_HOME,
            inactive: IMAGES.UN_FOCUSED_HOME,
        },
        [SCREENS.PROGRESS_SCREEN]: {
            active: IMAGES.FOCUSED_PROGRESS,
            inactive: IMAGES.UN_FOCUSED_PROGRESS,
        },
        [SCREENS.FILES_SCREEN]: {
            active: IMAGES.FOCUSED_FILE,
            inactive: IMAGES.UN_FOCUSED_FILE,
        },
        [SCREENS.SETTINGS_SCREEN]: {
            active: IMAGES.FOCUSED_SETTING,
            inactive: IMAGES.UN_FOCUSED_SETTING,
        },
    };
    const getTabIcon = (routeName: string) => ({ focused }: { focused: boolean }) => {
        const iconSet = tabIcons[routeName];
        if (!iconSet) return null;

        return (
            <Image
                source={focused ? iconSet.active : iconSet.inactive}
                style={styles.iconStyle}
            />
        );
    };
    return (
        <Tab.Navigator screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: getTabIcon(route.name),
            tabBarActiveTintColor: COLORS.black,
            tabBarInactiveTintColor: COLORS.black,
            tabBarStyle: styles.tabBarStyle,
            tabBarButton: (props) => {
                const { ref, ...rest } = props as any;

                return (
                    <Pressable
                        {...rest}
                        android_ripple={{ borderless: true, color: COLORS.light_blue }}
                    />
                );
            }
        })}>
            <Tab.Screen options={{ tabBarAllowFontScaling: false, tabBarLabel: 'Home', tabBarLabelStyle: TEXT_STYLE.smallTextMedium }} name={SCREENS.HOME_SCREEN} component={ui.HomeScreen} />
            <Tab.Screen options={{ tabBarAllowFontScaling: false, tabBarLabel: 'Progress', tabBarLabelStyle: TEXT_STYLE.smallTextMedium }} name={SCREENS.PROGRESS_SCREEN} component={ui.ProgressScreen} />
            <Tab.Screen options={{ tabBarAllowFontScaling: false, tabBarLabel: 'Files', tabBarLabelStyle: TEXT_STYLE.smallTextMedium }} name={SCREENS.FILES_SCREEN} component={ui.FilesScreen} />
            <Tab.Screen options={{ tabBarAllowFontScaling: false, tabBarLabel: 'Settings', tabBarLabelStyle: TEXT_STYLE.smallTextMedium }} name={SCREENS.SETTINGS_SCREEN} component={ui.SettingsScreen} />
        </Tab.Navigator>
    )
}

export default BottomNavigators
const styles = StyleSheet.create({
    iconStyle: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
        tintColor: COLORS.darkBlue
    },
    tabBarStyle: {
        height: hp('10%'),
        paddingTop: hp('0.7%'),
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25
    }
});
