'use client';
import { useEffect, useState } from 'react';

export default function FinalCTA() {
  const [count, setCount] = useState(147);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch('https://tally.so/widgets/count/ODDp2M');
       _alive const data = await res.json();
        if (data?.total) setCount(data.total);
      } catch (e) {}
    };
    fetchCount();
    const id = setInterval(fetchCount, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* DUAL CTA — crystal clear split */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-emerald-600 mb-6">
            ¡Regístrate y vence al buitre hoy!
          </h2>

          <p className="text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">
            +{count.toLocaleString()} personas ya en la lista · Acceso prioritario + 6 meses Premium gratis
          </p>

          {/* TWO BIG BUTTONS — mobile stacked, desktop side-by-side */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* USER CTA */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-emerald-500">
              <p className="text-3xl font-black text-emerald-600 mb-6">Quiero crédito más barato</p>
              <div className="bg-white rounded-2xl overflow-hidden">
                <iframe
                  data-tally-src="https://tally.so/embed/ODDp2M?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                  loading="lazy"
                  width="100%"
                  height="240"
                  frameBorder="0"
                  marginHeight="0"
                  marginWidth="0"
                  title="Qredivo Waitlist"
                />
              </div>
              <p className="mt-6 text-sm text-gray-600">
                100% gratuito de usar · Tus datos siempre privados · Cero spam
              </p>
            </div>

            {/* PARTNER / INVESTOR CTA */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-2xl p-8 text-white flex flex-col justify-center">
              <p className="text-3xl font-black mb-6">Eres banco, fintech o inversionista</p>
              <p className="text-xl mb-8 opacity-90">
                8 conversaciones activas · Queremos hablar contigo
              </p>
              <a
                href="https://calendly.com/daniel-qredivo/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-blue-700 hover:bg-gray-100 font-bold text-xl px-10 py-6 rounded-2xl transition transform hover:scale-105"
              >
                Reserva 15 minutos
              </a>
              <p className="mt-6 text-sm opacity-80">
                O escribe directo → daniel@qredivo.com · +506 7220 4316 (WhatsApp)
              </p>
            </div>
          </div>

          {/* MVP DEMO BUTTON — still here, slightly lower */}
          <div className="mt-20">
            <p className="text-3xl font-black text-emerald-600 mb-6">
              Prueba el MVP ahora mismo · 5 segundos
            </p>
            <a
              href="/scan"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-xl transition transform hover:scale-105"
            >
              Escanea cualquier recibo → Ve tu prueba ZK en vivo
            </a>
            <p className="mt-4 text-gray-600">
              Funciona con cualquier CFDI de los últimos 5 años · Sin registro
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
