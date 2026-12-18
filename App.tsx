import React, {useEffect, useState} from 'react';
import {ActivityIndicator, I18nManager, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import i18n from './src/localization/i18n';
import {LANGUAGE_KEY} from './src/localization/constants';
import {store, persistor} from './src/store/store';
import RootNavigator from './src/navigation/RootNavigator';

const RESTART_GUARD_KEY = 'RTL_RESTART_ATTEMPTED';

const App = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const savedLanguage = (await AsyncStorage.getItem(LANGUAGE_KEY)) || 'en';
        const shouldUseRTL = savedLanguage.startsWith('ar');

        // 1. Apply the saved language to the text
        await i18n.changeLanguage(savedLanguage);

        // 2. Sync the native direction
        I18nManager.allowRTL(true);

        if (I18nManager.isRTL !== shouldUseRTL) {
          const alreadyTried = await AsyncStorage.getItem(RESTART_GUARD_KEY);

          if (!alreadyTried) {
            await AsyncStorage.setItem(RESTART_GUARD_KEY, '1');
            I18nManager.forceRTL(shouldUseRTL);
            RNRestart.restart();
            return;
          }
          // Already restarted once and it still mismatches: don't loop.
          console.warn('RTL could not be applied. Check android:supportsRtl.');
        }

        // Direction is in sync (or we gave up), so clear the guard
        await AsyncStorage.removeItem(RESTART_GUARD_KEY);
      } catch (error) {
        console.warn('Language initialization failed:', error);
      }

      setReady(true);
    };

    initializeApp();
  }, []);

  if (!ready) {
    return <Loader />;
  }

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate loading={<Loader />} persistor={persistor}>
          <RootNavigator />
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
};

const Loader = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <ActivityIndicator size="large" color="#1565C0" />
  </View>
);

export default App;