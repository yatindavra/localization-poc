import { i18nLocale } from '@/i18n/locales/en.json';
import { AppString } from '@/i18n/locales/hi.json';
import { useMemo } from 'react';


export const useLocalization = () => {
  return useMemo(() => {
    const localizedStrings  = {} ;

    (Object.keys(AppString)).forEach((key) => {
      localizedStrings[key] = i18nLocale.t(AppString[key]);
    });

    return localizedStrings;
  }, []);
};