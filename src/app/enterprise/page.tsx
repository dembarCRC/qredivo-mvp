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
            Actualmente en conversaciones avanzadas con <strong>8 bancos y fintechs</strong> líderes en México para integración Q1 2026.
          </p>
        </div>
      </section>

      {/* Round status - UPDATED TO MATCH STRATEGY */}
      <section className="py-8 px-6 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-emerald-100 border border-emerald-200 rounded-full px-6 py-2">
            <p className="text-lg text-emerald-800 font-medium">
              Levantando <strong>$1.5M Pre-Seed | $15M Cap</strong> (Sobresuscrito) · Cierre 31 de enero
            </p>
          </div>
        </div>
      </section>

      {/* One-liner */}
      <section className="py-12 px-6 bg-emerald-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-2xl font-bold leading-relaxed">
            Convertimos facturas electrónicas obligatorias en credenciales de crédito privadas — usuarios en control total, prestamistas pagan por verificar.
          </p>
        </div>
      </section>

      {/* B2B PROBLEM */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12 text-emerald-600">El segmento que rechazas hoy</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-red-50 p-8 rounded-2xl border border-red-100">
              <p className="text-xl font-bold text-gray-800 mb-3">Altos rechazos</p>
              <p className="text-gray-700">en clientes cash / cripto / remesas sin historial en buró tradicional.</p>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl border border-red-100">
              <p className="text-xl font-bold text-gray-800 mb-3">Datos Ciegos</p>
              <p className="text-gray-700">Los scores actuales no ven el gasto real en OXXO, CFE o Farmacias.</p>
            </div>
            <div className="bg-red-50 p-8 rounded-2xl border border-red-100">
              <p className="text-xl font-bold text-gray-800 mb-3">Fricción KYC</p>
              <p className="text-gray-700">Pedir PDFs bancarios y recibos físicos mata tu conversión digital.</p>
            </div>
          </div>
        </div>
      </section>

      {/* B2B SOLUTION */}
      <section className="py-20 px-6 bg-emerald-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12 text-emerald-600">Origina mejor y más rápido</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Underwriting Instantáneo</h3>
              <p className="text-gray-700">Verificación criptográfica de ingresos y gastos en &lt;2 segundos vía SAT.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Privacidad Zero-Knowledge</h3>
              <p className="text-gray-700">Verificas solvencia sin tocar (ni almacenar) los datos sensibles del usuario.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-emerald-600 mb-3">Capa de Datos Nueva</h3>
              <p className="text-gray-700">Accede a los 3.6 mil millones de facturas anuales que hoy ignoras.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GOLDEN COMPLIANCE COMFORT LINE */}
      <section className="py-14 px-6 bg-blue-50 border-y border-blue-100">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-lg md:text-xl font-bold text-blue-900 leading-relaxed mb-2">
            Diseñado para complementar —nunca reemplazar— tus procesos KYC/AML existentes.
          </p>
          <p className="text-base text-blue-700">
            Cumplimiento total con estándares CNBV y mejores prácticas de privacidad (GDPR/LFPDPPP).
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-8">¿Interesado en integrar o invertir?</h2>
          <p className="text-xl mb-8">Escribime directo — estamos cerrando el sindicato estratégico.</p>
          <div className="space-y-4 text-lg font-medium">
            <p>Daniel Meléndez</p>
            <p><a href="mailto:daniel@qredivo.com" className="underline hover:text-emerald-200 transition">daniel@qredivo.com</a></p>
            <p className="flex items-center justify-center gap-2">
              <span>WhatsApp:</span>
              <a href="https://wa.me/50672204316" className="underline hover:text-emerald-200 transition">+506 7220 4316</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        © 2025 Qredivo • Confidencial
      </footer>
    </main>
  );
}
