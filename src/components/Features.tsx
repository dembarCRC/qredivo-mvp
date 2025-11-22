'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function Features() {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12 text-emerald-600 dark:text-emerald-400">
        {t('features.title')}
      </h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg text-center">
          <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center text-3xl">Lock</div>
          <p className="mt-6 text-xl font-semibold">{t('features.f1')}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg text-center">
          <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center text-3xl">Free</div>
          <p className="mt-6 text-xl font-semibold">{t('features.f2')}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg text-center">
          <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center text-3xl">Receipt</div>
          <p className="mt-6 text-xl font-semibold">{t('features.f3')}</p>
        </div>
      </div>
    </section>
  );
}