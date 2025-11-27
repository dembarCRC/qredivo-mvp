'use client';

export default function WhyNow() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-6 text-emerald-600">
          ¿Por qué ahora?
        </h2>

        <div className="bg-white p-8 rounded-3xl shadow-xl space-y-6">
          {/* 1 */}
          <p className="text-xl text-gray-700 leading-relaxed">
            Desde enero 2022 (obligatorio total julio 2023) <strong>todos los negocios en México</strong> deben emitir facturas CFDI 4.0 digitales.<sup>[1]</sup>
          </p>

          {/* 2 */}
          <p className="text-xl text-gray-700 leading-relaxed">
            El gobierno ya pagó la infraestructura → <strong>~3.6 mil millones de recibos verificables al año</strong> (estimación 2025).<sup>[2]</sup>
          </p>

          {/* 3 — punchline */}
          <p className="text-2xl font-black text-emerald-600">
            Nosotros solo la desbloqueamos para ti.
          </p>
        </div>

        {/* Tiny clean footnote */}
        <p className="mt-8 text-xs text-gray-400">
          [1] Resolución Miscelánea Fiscal SAT 2022–2023 · [2] Estimación SAT/Avalara 2025
        </p>
      </div>
    </section>
  );
}
