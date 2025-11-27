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
          {/* Step 1 */}
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              Phone
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-bold mb-2">{t('how.step1')}</h3>
            <p className="text-gray-600 leading-relaxed">
              Cualquier recibo CFDI con QR<br />
              <span className="text-sm text-emerald-700 font-medium">
                (hasta 5 años atrás — regla del SAT)<sup>[1]</sup>
              </span>
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              Lock
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-bold mb-2">{t('how.step2')}</h3>
            <p className="text-gray-600 leading-relaxed">
              Generamos tu prueba zero-knowledge<br />
              <span className="text-sm text-emerald-700 font-medium">
                Ni nosotros ni nadie ve tus recibos exactos
              </span>
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              Money
            </div>
            <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-bold mb-2">{t('how.step3')}</h3>
            <p className="text-gray-600 leading-relaxed">
              El banco solo ve: prueba válida + puntaje + rangos<br />
              <span className="text-sm text-emerald-700 font-medium">
                Tú decides qué compartir y cuándo
              </span>
            </p>
          </div>
        </div>

        {/* Tiny source footnote — non-intrusive */}
        <p className="text-center text-xs text-gray-400 mt-12">
          [1] Artículo 30 del Código Fiscal de la Federación — conservación de CFDI por 5 años
        </p>
      </div>
    </section>
  );
}
