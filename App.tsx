import React, { useEffect } from 'react';
import RootNavigators from './src/navigators/RootNavigators';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider, useDispatch } from 'react-redux';
import { store } from './src/redux/store';
import Toast from 'react-native-toast-message';
import { PaperProvider } from 'react-native-paper';
import mobileAds from 'react-native-google-mobile-ads';
import { setConnected } from './src/redux/slices/ConnectivitySlice';
import NetInfo from '@react-native-community/netinfo';

const AppContent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('AdMob SDK initialized:', adapterStatuses);
      })
      .catch(error => {
        console.error('AdMob initialization failed:', error);
      });

    const unsubscribe = NetInfo.addEventListener(state => {
      dispatch(setConnected(!!(state.isConnected && state.isInternetReachable)));
    });

    return unsubscribe;
  }, [dispatch]);

  return (
    <PaperProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <RootNavigators />
        <Toast />
      </GestureHandlerRootView>
    </PaperProvider>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;