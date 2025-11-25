'use client';

export default function WhyNow() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-6 text-emerald-600">¿Por qué ahora?</h2>
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <p className="text-xl text-gray-700 mb-4">
            Desde 2022, <strong>todos los negocios en México</strong> están obligados a emitir facturas CFDI 4.0 digitales.
          </p>
          <p className="text-xl text-gray-700 mb-4">
            El gobierno ya construyó la infraestructura. <strong>3.6 mil millones de recibos verificables al año.</strong>
          </p>
          <p className="text-xl text-gray-700 font-bold text-emerald-600">
            Nosotros solo la desbloqueamos para ti.
          </p>
        </div>
      </div>
    </section>
  );
}
