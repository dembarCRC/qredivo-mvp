'use client';

import { useTranslation } from './LanguageProvider';
import { ShieldCheckIcon, CurrencyDollarIcon, DocumentTextIcon } from '@heroicons/react/24/solid';

export default function Features() {
  const { t } = useTranslation();
  const features = [
    { icon: ShieldCheckIcon, text: t('features.f1'), color: 'text-green-600' },
    { icon: CurrencyDollarIcon, text: t('features.f2'), color: 'text-emerald-600' },
    { icon: DocumentTextIcon, text: t('features.f3'), color: 'text-teal-600' }
  ];
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12">{t('features.title')}</h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        {features.map((f, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg text-center">
            <f.icon className={`w-16 h-16 mx-auto ${f.color}`} />
            <p className="mt-6 text-xl font-semibold">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}