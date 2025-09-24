import React, { useEffect } from 'react';
import { initReactI18next } from 'react-i18next';
import i18n from 'i18next';
import * as Localization from 'expo-localization';

// Import translation files
import en from '../../locales/en.json';
import hi from '../../locales/hi.json';

const resources = {
  en: { translation: en },
  hi: { translation: hi },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: Localization.locale.startsWith('hi') ? 'hi' : 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const locale = Localization.locale.startsWith('hi') ? 'hi' : 'en';
    i18n.changeLanguage(locale);
  }, []);

  return <>{children}</>;
}
