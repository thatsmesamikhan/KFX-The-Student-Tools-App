import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as ui from '../screens'
import { BOTTOM_TAB, SCREENS } from '../enums';
import BottomNavigators from './BottomNavigator';

const RootNavigators = () => {
    const Stack = createNativeStackNavigator();
    return (
        <NavigationContainer >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name={SCREENS.SPLASH_SCREEN} component={ui.SplashScreen} />
                <Stack.Screen name={BOTTOM_TAB.BOTTOM_NAVIGATOR} component={BottomNavigators} />
                <Stack.Screen name={SCREENS.CALCULATOR_SCREEN} component={ui.CalculatorScreen} />
                <Stack.Screen name={SCREENS.SCAN_IMAGE_SCREEN} component={ui.ScanImageScreen} />
                <Stack.Screen name={SCREENS.COMPRESSOR_SCREEN} component={ui.CompressorScreen} />
                <Stack.Screen name={SCREENS.BUS_ROUTES_SCREEN} component={ui.BusRoutesScreen} />
                <Stack.Screen name={SCREENS.SCANNED_DOC_SCREEN} component={ui.ScannedDocScreen} />
                <Stack.Screen name={SCREENS.COURSES_OFFERED_SCREEN} component={ui.CoursesOfferedScreen} />
                <Stack.Screen name={SCREENS.GPA_FORMULA_SCREEN} component={ui.GpaFormulaScreen} />
                <Stack.Screen name={SCREENS.PRIVACY_POLICY_SCREEN} component={ui.PrivacyPolicyScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigators