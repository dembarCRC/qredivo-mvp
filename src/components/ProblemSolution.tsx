'use client';

export default function ProblemSolution() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6 text-red-400">El problema</h2>
            <div className="space-y-4 text-lg">
              <p>❌ No tienes tarjeta de crédito</p>
              <p>❌ Los bancos no ven tu historial real</p>
              <p>❌ Pagas todo en efectivo o con cripto</p>
              <p>❌ El buró te ignora o te castiga</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-4xl font-black mb-6 text-emerald-400">La solución</h2>
            <div className="space-y-4 text-lg">
              <p>✅ Cada recibo CFDI cuenta</p>
              <p>✅ Tú controlas qué compartes</p>
              <p>✅ Privacidad total (zero-knowledge)</p>
              <p>✅ Historial real = mejores tasas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
