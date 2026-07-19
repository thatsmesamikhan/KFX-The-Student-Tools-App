import { Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'

const AnimatedCard = ({ children, index }: { children: React.ReactNode; index: number }) => {
    const anim = useRef(new Animated.Value(0)).current
    useEffect(() => {
        Animated.timing(anim, {
            toValue: 1,
            duration: 280,
            delay: index * 60,
            useNativeDriver: true,
        }).start()
    }, [])
    return (
        <Animated.View
            style={{
                opacity: anim,
                transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
            }}
        >
            {children}
        </Animated.View>
    )
}

export default AnimatedCard