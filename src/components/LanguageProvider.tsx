'use client';

import React, { createContext } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      hero: { title: "Beat the Vulture", subtitle: "Your OXXO receipts are now your credit history", cta: "Join the waitlist – It’s free" },
      features: { title: "Why thousands are already scanning", f1: "Private · Zero-knowledge", f2: "100% free forever", f3: "Works with any CFDI receipt" },
      how: { title: "From receipt to credit in 3 steps", step1: "Scan any receipt", step2: "We create your private proof", step3: "Share only what you want" },
      cta: { title: "Be the first in Mexico", subtitle: "Launch: February 2026", placeholder: "Your phone or email", button: "I want in" }
    }
  },
  es: {
    translation: {
      hero: { title: "Vencer al Buitre", subtitle: "Tus recibos de OXXO ahora son tu historial crediticio", cta: "Apúntate a la lista – es gratis" },
      features: { title: "Por eso miles ya están escaneando", f1: "Privado · Cero conocimiento", f2: "100% gratis para siempre", f3: "Funciona con cualquier recibo CFDI" },
      how: { title: "Del recibo al crédito en 3 pasos", step1: "Escanea cualquier recibo", step2: "Creamos tu prueba privada", step3: "Comparte solo lo que quieras" },
      cta: { title: "Sé de los primeros en México", subtitle: "Lanzamos febrero 2026", placeholder: "Tu celular o correo", button: "¡Yo quiero!" }
    }
  }
};

// Initialize i18n on the client only once
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'es',
      interpolation: { escapeValue: false },
      react: { useSuspense: false }
    });
}

type LanguageContextValue = {
  changeLanguage: (lng: string) => Promise<void>;
};

export const LanguageContext = createContext<LanguageContextValue>({
  changeLanguage: async () => {}
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const changeLanguage = (lng: string) => i18n.changeLanguage(lng);

  return (
    <LanguageContext.Provider value={{ changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Small custom hook that mirrors the API you used in the app
export const useTranslation = () => {
  const t = i18n.t.bind(i18n) as (key: string | string[], options?: any) => string;
  const changeLanguage = (lng: string) => i18n.changeLanguage(lng);
  return { t, changeLanguage, i18n };
};