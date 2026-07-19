import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, Image, ImageSourcePropType, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import ScreenHeader from '../screenHeader';
import CustomButton from '../customButton';
import { COLORS, WIDTH } from '../../enums/StyleGuide';

interface Props {
    image: ImageSourcePropType;
    title: string;
    subtitle: string;
    buttonTitle?: string;
    buttonIcon?: React.ReactNode;
    onButtonPress?: () => void;
    imageSize?: number;
    containerStyle?: StyleProp<ViewStyle>;
    loading?: boolean
}

const EmptyStateCard = ({
    image,
    title,
    subtitle,
    buttonTitle,
    buttonIcon,
    onButtonPress,
    imageSize = WIDTH * 0.8,
    containerStyle,
    loading = false
}: Props) => {

    const imageAnim = useRef(new Animated.Value(0)).current;
    const contentAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.stagger(200, [
            Animated.timing(imageAnim, {
                toValue: 1,
                duration: 700,
                useNativeDriver: true,
            }),

            Animated.timing(contentAnim, {
                toValue: 1,
                duration: 700,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const imageTranslateY = imageAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-40, 0],
    });

    const contentTranslateY = contentAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [40, 0],
    });

    return (
        <View style={[styles.container, containerStyle]}>

            <Animated.View
                style={{
                    opacity: imageAnim,
                    transform: [{ translateY: imageTranslateY }],
                }}
            >
                <Image
                    source={image}
                    style={{
                        width: imageSize,
                        height: imageSize,
                        resizeMode: 'contain',
                    }}
                />
            </Animated.View>

            <Animated.View
                style={{
                    opacity: contentAnim,
                    transform: [{ translateY: contentTranslateY }],
                    width: '100%',
                    alignItems: 'center',
                }}
            >
                <ScreenHeader
                    containerStyle={{ alignItems: 'center' }}
                    headerLabelStyle={{ textAlign: 'center' }}
                    subHeaderLabelStyle={{ textAlign: 'center' }}
                    headerLabel={title}
                    subHeaderLabel={subtitle}
                />

                {!!buttonTitle && (
                    <CustomButton
                        disabled={loading}
                        title={loading ? 'Please wait...' : buttonTitle}
                        icon={
                            loading
                                ? <ActivityIndicator size="small" color={COLORS.white} />
                                : buttonIcon
                        }
                        onPress={onButtonPress}
                        buttonStyle={{
                            width: '78%',
                        }}
                    />
                )}
            </Animated.View>

        </View>
    );
};

export default EmptyStateCard;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
});