'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function HowItWorks() {
  const { t } = useTranslation();
  
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-4 text-emerald-600">
          {t('how.title')}
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Menos de 2 segundos. Cero intermediarios.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              📱
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">1</div>
            <h3 className="text-xl font-bold mb-2">{t('how.step1')}</h3>
            <p className="text-gray-600">Cualquier QR de OXXO, CFE, Rappi, lo que sea</p>
          </div>
          
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              🔒
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">2</div>
            <h3 className="text-xl font-bold mb-2">{t('how.step2')}</h3>
            <p className="text-gray-600">Tecnología zero-knowledge. Ni nosotros vemos tus datos.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              💰
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">3</div>
            <h3 className="text-xl font-bold mb-2">{t('how.step3')}</h3>
            <p className="text-gray-600">Mejor crédito, mejores tasas, 100% bajo tu control</p>
          </div>
        </div>
      </div>
    </section>
  );
}
