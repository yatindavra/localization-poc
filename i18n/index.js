// i18n.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Custom detector that reads from AsyncStorage first, then falls back to device locale
const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: async (callback) => {
    try {
      const saved = await AsyncStorage.getItem('user-language');
      if (saved) return callback(saved);
    } catch {}
    // fallback to device locale
    const deviceLocale = Localization.getLocales()[0]?.languageCode ?? 'en';
    callback(deviceLocale);
  },
  init: () => {},
  cacheUserLanguage: async (lng) => {
    try {
      await AsyncStorage.setItem('user-language', lng);
    } catch {}
  },
};

// Import translation resources
const resources = {
  en: { translation: require('./locales/en.json') },
  hi: { translation: require('./locales/hi.json') },
  // add more...
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

export default i18n;