'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function HowItWorks() {
  const { t } = useTranslation();
  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12 text-emerald-600 dark:text-emerald-400">
        {t('how.title')}
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="text-center">
          <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6">1</div>
          <p className="text-xl font-semibold">{t('how.step1')}</p>
        </div>
        <div className="text-center">
          <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6">2</div>
          <p className="text-xl font-semibold">{t('how.step2')}</p>
        </div>
        <div className="text-center">
          <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6">3</div>
          <p className="text-xl font-semibold">{t('how.step3')}</p>
        </div>
      </div>
    </section>
  );
}