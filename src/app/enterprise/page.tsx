'use client';
export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <section className="pt-20 pb-10 px-6 text-center border-b">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-emerald-600 mb-4">
            Qredivo
          </h1>
          <p className="text-2xl text-gray-700">
            El motor de crédito privado para la economía real
          </p>
        </div>
      </section>

      {/* NEW: Honest but strong enterprise signal – right at the top */}
      <section className="py-12 px-6 bg-emerald-50">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
            Actualmente en conversaciones avanzadas con bancos y fintechs líderes en México para integración durante 2026.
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

      {/* The Number That Matters – toned down for realism */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">El número que importa</h2>
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl font-black text-emerald-600 mb-4">~110B</div>
            <p className="text-xl text-gray-700 mb-4">
              Facturas electrónicas anuales proyectadas globalmente para 2028 (Billentis Report 2025)
            </p>
            <p className="text-gray-600">
              Si capturamos solo el 2–3 % de este volumen → oportunidad de miles de millones en ingresos.
            </p>
          </div>
        </div>
      </section>

      {/* Revenue Model – unchanged (already solid) */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Modelo de Ingresos</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">Verification</div>
              <h3 className="text-2xl font-bold mb-4">Verificación de Pruebas</h3>
              <p className="text-gray-600 mb-4">
                Prestamistas pagan $0.80-$4 USD por verificación zero-knowledge
              </p>
              <p className="text-emerald-600 font-bold text-xl">
                Promedio esperado: ~$1.10
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">Loan</div>
              <h3 className="text-2xl font-bold mb-4">Comisión de Préstamos</h3>
              <p className="text-gray-600 mb-4">
                1-2 % sobre préstamos originados
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">Premium</div>
              <h3 className="text-2xl font-bold mb-4">Premium Usuarios</h3>
              <p className="text-gray-600 mb-4">
                $4.99/mes para funciones avanzadas
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">Enterprise</div>
              <h3 className="text-2xl font-bold mb-4">SaaS Empresarial</h3>
              <p className="text-gray-600 mb-4">
                White-label para neobancos y lenders
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the page (projections, Mexico wedge, etc.) – unchanged */}
      {/* ... keep everything else exactly as you had it ... */}

      {/* Contact – slightly warmer */}
      <section className="py-16 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-8">
            ¿Interesado en integrar o invertir?
          </h2>
          <p className="text-xl mb-8">
            Escribime directo — estoy respondiendo personalmente.
          </p>
          <div className="space-y-4 text-lg">
            <p>Daniel Meléndez</p>
            <p>
              <a href="mailto:daniel@qredivo.com" className="underline hover:no-underline">
                daniel@qredivo.com
              </a>
            </p>
            <p>+506 7220 4316 (WhatsApp)</p>
          </div>
        </div>
      </section>

      {/* Footer unchanged */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        © 2025 Qredivo • Confidencial
      </footer>
    </main>
  );
}
