'use client';

import React, { useEffect, useState } from 'react';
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

// Initialize i18n immediately
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: 'es',
    fallbackLng: 'es',
    defaultNS: 'translation', // Explicitly set default namespace
    ns: ['translation'], // Available namespaces
    debug: true, // Enable debug mode to see what's happening
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Ensure i18n is ready
    if (i18n.isInitialized) {
      console.log('i18n initialized with language:', i18n.language);
      console.log('Available translations:', i18n.store.data);
      setMounted(true);
    }
  }, []);

  // Show loading state until i18n is ready
  if (!mounted) {
    return <div>Loading...</div>;
  }

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

export const useTranslation = useI18nextTranslation;