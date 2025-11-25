'use client';

import React from 'react';
import { I18nextProvider, useTranslation as useI18nextTranslation } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      hero: { 
        title: "Beat the Vulture", 
        subtitle: "Your OXXO receipts are now your credit history", 
        cta: "Join the waitlist — It's free" 
      },
      features: { 
        title: "Why thousands are already scanning", 
        f1: "Private · Zero-knowledge", 
        f2: "100% free forever", 
        f3: "Works with any CFDI receipt" 
      },
      how: { 
        title: "From receipt to credit in 3 steps", 
        step1: "Scan any receipt", 
        step2: "We create your private proof", 
        step3: "Share only what you want" 
      },
      cta: { 
        title: "Be the first in Mexico", 
        subtitle: "Launch: February 2026", 
        placeholder: "Your phone or email", 
        button: "I want in" 
      }
    }
  },
  es: {
    translation: {
      hero: { 
        title: "Vencer al Buitre", 
        subtitle: "Tus recibos de OXXO ahora son tu historial crediticio", 
        cta: "Apúntate a la lista — es gratis" 
      },
      features: { 
        title: "Por eso miles ya están escaneando", 
        f1: "Privado · Cero conocimiento", 
        f2: "100% gratis para siempre", 
        f3: "Funciona con cualquier recibo CFDI" 
      },
      how: { 
        title: "Del recibo al crédito en 3 pasos", 
        step1: "Escanea cualquier recibo", 
        step2: "Creamos tu prueba privada", 
        step3: "Comparte solo lo que quieras" 
      },
      cta: { 
        title: "Sé de los primeros en México", 
        subtitle: "Lanzamos febrero 2026", 
        placeholder: "Tu celular o correo", 
        button: "¡Yo quiero!" 
      }
    }
  }
};

// Initialize i18n ONCE at module level
const initI18n = () => {
  if (!i18n.isInitialized) {
    i18n
      .use(initReactI18next)
      .init({
        resources,
        lng: 'es',
        fallbackLng: 'es',
        defaultNS: 'translation',
        ns: ['translation'],
        keySeparator: '.',
        interpolation: {
          escapeValue: false
        },
        react: {
          useSuspense: false
        },
        // Prevent re-initialization
        initImmediate: false
      });
  }
  return i18n;
};

// Call immediately at module level
const i18nInstance = initI18n();

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
}

export function useTranslation() {
  return useI18nextTranslation();
}
