'use client';

import { useTranslation } from './LanguageProvider';

export default function HowItWorks() {
  const { t } = useTranslation();
  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">{t('how.title')}</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {[1,2,3].map((n) => (
          <div key={n} className="text-center">
            <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6">{n}</div>
            <p className="text-xl font-semibold">{t(`how.step${n}`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}