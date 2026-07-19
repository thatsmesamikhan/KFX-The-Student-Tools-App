import { useEffect, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { Animated, Easing } from "react-native";
import { BOTTOM_TAB } from "../../enums";

const useSplashScreenModalView = () => {
    const navigation = useNavigation<any>();
    const logoAnim = useRef(new Animated.Value(0)).current;
    const textAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.timing(logoAnim, {
                toValue: 1,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(textAnim, {
                toValue: 1,
                duration: 600,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }),
        ]).start();

        const timer = setTimeout(() => {
            navigation.reset({
                index: 0,
                routes: [
                    {
                        name: BOTTOM_TAB.BOTTOM_NAVIGATOR,
                    },
                ],
            });
        }, 2600);

        return () => clearTimeout(timer);
    }, []);

    return {
        logoAnim,
        textAnim,
    };
};

export default useSplashScreenModalView;