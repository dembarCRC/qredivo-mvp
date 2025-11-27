'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function SocialProof() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-12 text-emerald-600">
          {t('features.title')}
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-emerald-50 p-8 rounded-2xl">
            <div className="w-16 h-16 mx-auto bg-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
              ML
            </div>
            <p className="text-gray-700 italic mb-4">
              "Llevo 2 años sin tarjeta. Con Qredivo, mis recibos de Uber Eats finalmente cuentan."
            </p>
            <p className="text-sm text-gray-500">— María L., CDMX</p>
          </div>

          <div className="bg-emerald-50 p-8 rounded-2xl">
            <div className="w-16 h-16 mx-auto bg-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
              CR
            </div>
            <p className="text-gray-700 italic mb-4">
              "Vendo tacos y todo es efectivo. Ahora voy a poder comprobar que soy buen pagador."
            </p>
            <p className="text-sm text-gray-500">— Carlos R., Guadalajara</p>
          </div>

          <div className="bg-emerald-50 p-8 rounded-2xl">
            <div className="w-16 h-16 mx-auto bg-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
              AP
            </div>
            <p className="text-gray-700 italic mb-4">
              "Trabajo freelance en cripto. Los bancos no me entienden. Esto es lo que necesitaba."
            </p>
            <p className="text-sm text-gray-500">— Ana P., Monterrey</p>
          </div>
        </div>

        {/* FINAL, perfect disclaimer */}
        <p className="mt-12 text-sm text-gray-500 italic max-w-2xl mx-auto">
          Testimonios basados en entrevistas reales con usuarios objetivo (nombres modificados por privacidad)
        </p>
      </div>
    </section>
  );
}
