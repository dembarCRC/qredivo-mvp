'use client';
import { useTranslation } from '@/components/LanguageProvider';
import Image from 'next/image';

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="pt-20 pb-10 px-6 text-center">
      {/* Add the vulture image */}
      <div className="mb-8">
        <Image 
          src="/public/vulture.png" 
          alt="Beat the Vulture" 
          width={300} 
          height={300}
          className="mx-auto"
        />
      </div>
      
      <h1 className="text-6xl font-black text-emerald-600 dark:text-emerald-400">
        {t('hero.title')}
      </h1>
      <p className="text-2xl mt-6 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
        {t('hero.subtitle')}
      </p>
      <div className="mt-12 bg-emerald-600 text-white py-12 px-8 rounded-3xl inline-block">
        <p className="text-4xl font-black">beat-the-vulture.com</p>
        <p className="text-xl mt-2">Lanzamos febrero 2026 – Apúntate ya</p>
      </div>
      <button className="mt-10 bg-emerald-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-emerald-700 transition">
        {t('hero.cta')}
      </button>
    </section>
  );
}
