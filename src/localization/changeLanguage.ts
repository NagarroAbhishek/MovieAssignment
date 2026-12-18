
import {I18nManager} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import i18n from './i18n';
import {LANGUAGE_KEY} from './constants';


export const changeAppLanguage = async (): Promise<void> => {
  const newLanguage = i18n.language.startsWith('ar') ? 'en' : 'ar';

  await AsyncStorage.setItem(LANGUAGE_KEY, newLanguage);
//   await i18n.changeLanguage(newLanguage);

  const shouldUseRTL = newLanguage === 'ar';

  I18nManager.allowRTL(true);
  I18nManager.forceRTL(shouldUseRTL);

  RNRestart.Restart();
};
