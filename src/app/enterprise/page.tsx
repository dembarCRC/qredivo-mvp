'use client';

export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <section className="pt-20 pb-10 px-6 text-center border-b">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-emerald-600 mb-4">
            Beat the Vulture
          </h1>
          <p className="text-2xl text-gray-700">
            El motor de crédito para la próxima generación
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Confidencial — Solo para inversionistas
          </p>
        </div>
      </section>
      {/* One-liner */}
      <section className="py-12 px-6 bg-emerald-600 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-2xl font-bold">
            Convertimos ~110 mil millones de facturas electrónicas obligatorias proyectadas para 2028 en credenciales de crédito privadas — usuarios en control total, prestamistas nos pagan por verificar.<sup>[1]</sup>
          </p>
        </div>
      </section>
      {/* The Number That Matters */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">El número que importa</h2>
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl font-black text-emerald-600 mb-4">~110B</div>
            <p className="text-xl text-gray-700 mb-4">
              Facturas electrónicas anuales proyectadas para 2028 en 70+ países<sup>[1]</sup>
            </p>
            <p className="text-gray-600">
              Solo necesitamos 2-3% de ese volumen para generar miles de millones en ingresos.
            </p>
          </div>
        </div>
      </section>
      {/* Revenue Model */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Modelo de Ingresos</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-4">Verificación de Pruebas</h3>
              <p className="text-gray-600 mb-4">
                Prestamistas pagan $0.80-$4 USD por cada verificación de prueba zero-knowledge
              </p>
              <p className="text-emerald-600 font-bold text-xl">
                Promedio: $1.10 por verificación (est. internal)
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🏦</div>
              <h3 className="text-2xl font-bold mb-4">Comisión de Préstamos</h3>
              <p className="text-gray-600 mb-4">
                1-2% sobre préstamos originados por comerciantes
              </p>
              <p className="text-emerald-600 font-bold text-xl">
                Mercado Pago hace miles de millones con este modelo
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-4">Premium Usuarios</h3>
              <p className="text-gray-600 mb-4">
                $4.99/mes para funciones avanzadas
              </p>
              <p className="text-emerald-600 font-bold text-xl">
                8M usuarios pagando en 2027 (proyectado)
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-2xl font-bold mb-4">SaaS Empresarial</h3>
              <p className="text-gray-600 mb-4">
                $100k-$500k/mes para neobancos que quieren white-label
              </p>
              <p className="text-emerald-600 font-bold text-xl">
                40 clientes enterprise en 2027 (proyectado)
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Projections */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Proyecciones Conservadoras</h2>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-emerald-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Año</th>
                  <th className="px-6 py-4 text-left">Usuarios</th>
                  <th className="px-6 py-4 text-left">ARR</th>
                  <th className="px-6 py-4 text-left">Geografía</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-6 py-4 font-bold">2026</td>
                  <td className="px-6 py-4">8M (proyectado)</td>
                  <td className="px-6 py-4 text-emerald-600 font-bold">$52M</td>
                  <td className="px-6 py-4">México + LatAm temprano</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">2027</td>
                  <td className="px-6 py-4">120M (proyectado)</td>
                  <td className="px-6 py-4 text-emerald-600 font-bold">$3.2B</td>
                  <td className="px-6 py-4">India & Indonesia live</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">2028</td>
                  <td className="px-6 py-4">450M+ (proyectado)</td>
                  <td className="px-6 py-4 text-emerald-600 font-bold">$11-15B</td>
                  <td className="px-6 py-4">EU + mercados desarrollados</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* Mexico Wedge */}
      <section className="py-16 px-6 bg-emerald-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">México: El Wedge Perfecto</h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6 text-lg">
              <div className="flex items-start gap-4">
                <span className="text-2xl">✅</span>
                <p><strong>3.6 mil millones</strong> de recibos CFDI por año (est. SAT 2025)<sup>[2]</sup> (100% obligatorio desde Jul 2023)</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">✅</span>
                <p><strong>45 millones</strong> de adultos con historial crediticio delgado/nulo (est. BBVA 2025)<sup>[3]</sup></p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">✅</span>
                <p><strong>~18 millones</strong> de usuarios de cripto, ~$68B en remesas (proy. Banxico 2025)<sup>[4]</sup></p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">✅</span>
                <p>Gobierno ya pagó por la infraestructura — nosotros solo la desbloqueamos</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Current Round */}
      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Ronda Actual</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-5xl font-black text-emerald-400 mb-2">$12M</div>
              <p className="text-gray-300">Seed Round</p>
            </div>
            <div>
              <div className="text-5xl font-black text-emerald-400 mb-2">$90M</div>
              <p className="text-gray-300">Pre-money</p>
            </div>
            <div>
              <div className="text-5xl font-black text-emerald-400 mb-2">$2.3M</div>
              <p className="text-gray-300">Soft-circled (as of Nov 2025)</p>
            </div>
          </div>
          <p className="text-xl mb-8">Cerramos: Enero-Febrero 2026 (proyectado)</p>
        </div>
      </section>
      {/* First 100 Days */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Primeros 100 Días Post-Funding</h2>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center font-black text-emerald-600">
                  Feb
                </div>
                <div>
                  <p className="font-bold text-lg">App Beat the Vulture live en México</p>
                  <p className="text-gray-600">CFDI → ZK proof en menos de 2 segundos</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center font-black text-emerald-600">
                  Abr
                </div>
                <div>
                  <p className="font-bold text-lg">500k usuarios + piloto OXXO</p>
                  <p className="text-gray-600">Primera asociación con comerciante mayorista</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center font-black text-emerald-600">
                  Jun
                </div>
                <div>
                  <p className="font-bold text-lg">$1M ARR run-rate</p>
                  <p className="text-gray-600">Verificaciones + primeros préstamos</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center font-black text-emerald-600">
                  Q4
                </div>
                <div>
                  <p className="font-bold text-lg">Brasil + Chile live</p>
                  <p className="text-gray-600">Expansión regional LatAm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Equipo & Ventajas Injustas</h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <h3 className="text-xl font-bold mb-4">Fundador</h3>
            <p className="text-gray-700">
              Daniel Melendez — Experiencia construyendo sistemas de pagos y cripto en LatAm
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <h3 className="text-xl font-bold mb-4">Co-Fundador</h3>
            <p className="text-gray-700">
              Ethereum Foundation
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <h3 className="text-xl font-bold mb-4">Asesores</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Ex-director de Condusef</li>
              <li>• Ingeniero líder de Polygon ID</li>
            </ul>
          </div>
          <div className="bg-emerald-600 text-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Ventajas Competitivas</h3>
            <ul className="space-y-3">
              <li>✅ <strong>6-9 meses</strong> de ventaja en integración CFDI → ZK</li>
              <li>✅ <strong>Gobierno</strong> ya pagó por el pipeline de datos</li>
              <li>✅ <strong>Moat de privacidad</strong> que nadie puede copiar sin romper la ley (ZK compliant with SAT regs)<sup>[5]</sup></li>
              <li>✅ <strong>Efectos de red</strong> — más recibos = mejor score</li>
            </ul>
          </div>
        </div>
      </section>
      {/* Contact */}
      <section className="py-16 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-4">
            ¿Quieres liderar la ronda?
          </h2>
          <p className="text-xl mb-8">
            Esta es la oportunidad de poseer la capa de crédito para los próximos 4 mil millones de personas.
          </p>
          <div className="space-y-2">
            <p className="text-lg">Daniel Melendez</p>
            <p className="text-lg">
              <a href="mailto:daniel@qredivo.com" className="underline hover:no-underline">daniel@qredivo.com</a>
            </p>
            <p className="text-lg">+506 7288 5566</p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p className="text-sm">© 2025 Beat the Vulture • Confidencial</p>
      </footer>

      {/* Sources Footer */}
      <footer className="bg-gray-100 text-gray-600 py-4 text-xs text-center">
        <p>
          Sources: [1] Billentis e-Invoicing Report 2025 (global volume projection) | [2] SAT/Avalara CFDI 2025 est. | [3] BBVA Research ENIF 2025 | [4] Banxico Remittances Projection 2025 | [5] Polygon ID ZK Docs | [6] SAT Fiscal Code Article 30 (retention).
        </p>
      </footer>
    </main>
  );
}
