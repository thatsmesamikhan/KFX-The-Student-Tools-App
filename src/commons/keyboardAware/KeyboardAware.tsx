import React from 'react';
import { Platform, RefreshControlProps, StyleSheet, ViewStyle } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface Props {
    children: React.ReactNode;
    style?: ViewStyle;
    contentContainerStyle?: ViewStyle;
    refreshControl?: React.ReactElement<RefreshControlProps>;
}

const KeyboardAware = ({ children, style, contentContainerStyle, refreshControl }: Props) => {
    return (
        <KeyboardAwareScrollView
            refreshControl={refreshControl}
            style={[styles.mainView, style]}
            contentContainerStyle={[styles.containerStyle, contentContainerStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            enableOnAndroid={true}
            extraScrollHeight={Platform.OS === 'ios' ? 40 : 80}
            extraHeight={Platform.OS === 'ios' ? 100 : 150}
        >
            {children}
        </KeyboardAwareScrollView>
    );
};

export default KeyboardAware;

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        width: '100%',
    },
    containerStyle: {
        paddingBottom: 80,
    },
});
