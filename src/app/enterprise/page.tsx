'use client';

export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <section className="pt-20 pb-10 px-6 text-center border-b">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-emerald-600 mb-4">Qredivo</h1>
          <p className="text-2xl text-gray-700">El motor de crédito privado para la economía real</p>
        </div>
      </section>

      {/* Enterprise signal */}
      <section className="py-12 px-6 bg-emerald-50">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
            Actualmente en conversaciones avanzadas con bancos y fintechs líderes en México para integración durante 2026.
          </p>
        </div>
      </section>

      {/* Round status */}
      <section className="py-8 px-6 bg-white border-b">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xl text-gray-700">
            Levantando <strong>$12M Seed @ $90M pre-money</strong> · Cierre proyectado enero–febrero 2026
          </p>
        </div>
      </section>

      {/* One-liner */}
      <section className="py-12 px-6 bg-emerald-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-2xl font-bold">
            Convertimos facturas electrónicas obligatorias en credenciales de crédito privadas — usuarios en control total, prestamistas pagan por verificar.
          </p>
        </div>
      </section>

      {/* B2B PROBLEM */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12 text-emerald-600">El segmento que rechazas hoy</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-red-50 p-8 rounded-2xl">
              <p className="text-xl font-bold text-gray-800 mb-3">Altos rechazos</p>
              <p className="text-gray-700">en clientes cash / cripto / remesas</p>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl">
              <p className="text-xl font-bold text-gray-800 mb-3">Scores tradicionales</p>
              <p className="text-gray-700">no capturan el historial real de gasto CFDI</p>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl">
              <p className="text-xl font-bold text-gray-800 mb-3">Riesgo regulatorio</p>
              <p className="text-gray-700">al pedir datos sensibles sin necesidad</p>
            </div>
          </div>
        </div>
      </section>

      {/* B2B SOLUTION */}
      <section className="py-20 px-6 bg-emerald-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12 text-emerald-600">Origina mejor y más rápido</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Menos fricción KYC</h3>
              <p className="text-gray-700">Underwriting instantáneo con pruebas ZK — sin pedir recibos crudos</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Nueva capa de datos</h3>
              <p className="text-gray-700">+3.6 mil millones de CFDI verificables al año que hoy ignoras</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Cumplimiento mejorado</h3>
              <p className="text-gray-700">Ves patrones de gasto real — nunca datos sensibles del cliente</p>
            </div>
          </div>
        </div>
      </section>

      {/* GOLDEN COMPLIANCE COMFORT LINE */}
      <section className="py-14 px-6 bg-blue-50">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-lg md:text-xl font-medium text-blue-900 leading-relaxed">
            Diseñado para complementar —nunca reemplazar— tus procesos KYC/AML existentes.
          </p>
          <p className="text-base text-blue-800 mt-3">
            Cumplimiento total con SAT, CNBV y mejores prácticas internacionales de privacidad desde el día uno.
          </p>
        </div>
      </section>

      {/* Rest of your existing sections (The Number, Revenue Model, Contact, etc.) */}
      {/* → keep exactly as you already have them — they’re perfect */}

      <section className="py-20 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-8">¿Interesado en integrar o invertir?</h2>
          <p className="text-xl mb-8">Escribime directo — estoy respondiendo personalmente.</p>
          <div className="space-y-4 text-lg">
            <p>Daniel Meléndez</p>
            <p><a href="mailto:daniel@qredivo.com" className="underline hover:no-underline">daniel@qredivo.com</a></p>
            <p>+506 7220 4316 (WhatsApp)</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        © 2025 Qredivo • Confidencial
      </footer>
    </main>
  );
}
