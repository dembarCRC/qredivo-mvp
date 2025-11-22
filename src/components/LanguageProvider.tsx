'use client';

import { createContext, useContext, useCallback } from 'react';
import i18n from 'i18next';
import { initReactI18next, useTranslation as useTranslationBase } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: { translation: { /* tus textos en inglés aquí */ } },
  es: { translation: { /* tus textos en español aquí */ } }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    interpolation: { escapeValue: false }
  });

const LanguageContext = createContext<{ changeLanguage: (lng: string) => Promise<void> }>({
  changeLanguage: async () => {}
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const changeLanguage = useCallback(async (lng: string) => {
    await i18n.changeLanguage(lng);
  }, []);

  return (
    <LanguageContext.Provider value={{ changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const { t, i18n } = useTranslationBase();
  const { changeLanguage } = useContext(LanguageContext);
  return { t, i18n, changeLanguage };
};