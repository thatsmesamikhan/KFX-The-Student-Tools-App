import React from 'react';
import { Animated, View, Image } from 'react-native';
import { IMAGES } from '../../assets/images';
import { Label } from '../../commons';
import { styles } from './Styles';
import useSplashScreenModalView from './useSplashScreenModalView';

const SplashScreen = () => {
    const { logoAnim, textAnim } = useSplashScreenModalView();
    return (
        <View style={styles.container}>

            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: logoAnim,
                        transform: [
                            {
                                scale: logoAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0.85, 1],
                                }),
                            },
                        ],
                    },
                ]}
            >
                <Image source={IMAGES.APP_ICON} style={styles.logo} />
            </Animated.View>

            <Animated.View
                style={[
                    styles.textContainer,
                    {
                        opacity: textAnim,
                        transform: [
                            {
                                translateY: textAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [18, 0],
                                }),
                            },
                        ],
                    },
                ]}
            >
                <Label label="KFX" style={styles.brandTitle} />

                <View style={styles.line} />

                <Label label="Student Tools" style={styles.subTitle} />
            </Animated.View>

        </View>
    );
};

export default SplashScreen;