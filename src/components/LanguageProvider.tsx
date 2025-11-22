'use client';

import { createContext, useContext, useCallback } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      hero: { title: "Beat the Vulture", subtitle: "Your OXXO receipts are now your credit history", cta: "Join the waitlist – It's free" },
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

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    interpolation: { escapeValue: false }
  });

type LanguageContextType = {
  changeLanguage: (lng: string) => Promise<void>;
};

const LanguageContext = createContext<LanguageContextType>({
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
  const { t } = i18n;
  const { changeLanguage } = useContext(LanguageContext);
  return { t, changeLanguage };
};
