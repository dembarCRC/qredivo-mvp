'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function FinalCTA() {
  const { t } = useTranslation();
  
  return (
    <section className="py-20 bg-emerald-600 text-white text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-5xl font-black mb-4">{t('cta.title')}</h2>
        <p className="text-2xl mb-4">{t('cta.subtitle')}</p>
        <p className="text-lg mb-8 opacity-90">
          Las primeras 10,000 personas en la lista reciben acceso prioritario + 6 meses gratis de Premium
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
          <input 
            type="text" 
            placeholder={t('cta.placeholder')}
            className="px-8 py-4 rounded-full text-black text-lg w-full sm:flex-1 focus:outline-none focus:ring-4 focus:ring-emerald-300"
          />
          <button className="bg-black text-white px-12 py-4 rounded-full text-xl font-bold hover:bg-gray-800 transition shadow-xl w-full sm:w-auto">
            {t('cta.button')}
          </button>
        </div>
        
        <p className="text-sm mt-6 opacity-75">
          🔒 Tu información está segura. Cero spam. Solo actualizaciones importantes.
        </p>
      </div>
    </section>
  );
}
