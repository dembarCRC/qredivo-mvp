'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function CTA() {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-emerald-600 text-white text-center">
      <h2 className="text-5xl font-black mb-4">{t('cta.title')}</h2>
      <p className="text-2xl mb-10">{t('cta.subtitle')}</p>
      <input 
        type="text" 
        placeholder={t('cta.placeholder')} 
        className="px-8 py-4 rounded-full text-black text-lg max-w-md w-full" 
      />
      <button className="mt-6 bg-black text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-gray-800 transition ml-4">
        {t('cta.button')}
      </button>
    </section>
  );
}