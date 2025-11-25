'use client';
import { useTranslation } from '@/components/LanguageProvider';
import Image from 'next/image';

export default function Hero() {
  const { t } = useTranslation();
  
  return (
    <section className="pt-20 pb-10 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
      <div className="mb-8">
        <Image 
          src="/vulture.png" 
          alt="Beat the Vulture" 
          width={256} 
          height={256}
          className="mx-auto animate-bounce-slow"
          style={{ animation: 'bounce-slow 3s ease-in-out infinite' }}
        />
      </div>
      
      <div className="max-w-4xl mx-auto">
        <div className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
          45 millones de mexicanos sin crédito
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-emerald-600 leading-tight mb-6">
          {t('hero.title')}
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-700 mb-4">
          {t('hero.subtitle')}
        </p>
        
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Construye crédito real desde tu vida diaria. 100% privado. 100% tuyo.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <input 
            type="text" 
            placeholder={t('cta.placeholder')}
            className="px-6 py-4 rounded-full text-black text-lg border-2 border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-96"
          />
          <button className="bg-emerald-600 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-emerald-700 transition shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto">
            {t('cta.button')}
          </button>
        </div>
        
        <div className="text-sm text-gray-500">
          🚀 {t('cta.subtitle')} • ✨ 100% gratis para siempre
        </div>
      </div>
      
      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}
