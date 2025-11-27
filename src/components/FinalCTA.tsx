'use client';
import { useEffect, useState } from 'react';

export default function FinalCTA() {
  const [count, setCount] = useState(147);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch('https://tally.so/widgets/count/ODDp2M');
        const data = await res.json();
        if (data?.total) setCount(data.total);
      } catch (e) {}
    };
    fetchCount();
    const id = setInterval(fetchCount, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* MAIN WAITLIST CTA */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-emerald-600 mb-6">
            ¡Regístrate y vence al buitre hoy!
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-4">
            Sé de los primeros 10 000 en México
          </p>
          <p className="text-xl md:text-2xl text-gray-700 mb-10">
            Acceso prioritario + 6 meses de Premium gratis
          </p>

          <div className="my-12">
            <p className="text-2xl font-bold text-emerald-600">
              Ya son +{count.toLocaleString()} personas en la lista
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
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
            <script
              dangerouslySetInnerHTML={{
                __html:
                  `var d=document,w="https://tally.so/widgets/embed.js",v=function(){"undefined"!=typeof Tally?Tally.loadEmbeds():d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach(e=>e.src=e.dataset.tallySrc)};` +
                  `if("undefined"!=typeof Tally)v();else if(d.querySelector('script[src="'+w+'"]')==null){var s=d.createElement("script");s.src=w,s.onload=v,s.onerror=v,d.body.appendChild(s);}`
              }}
            />
          </div>

          <p className="mt-10 text-lg text-gray-600 font-medium">
            100% Gratuito de usar · Tus datos siempre privados · Cero spam
          </p>

          {/* Subtle partner nod — perfectly placed */}
          <p className="mt-12 text-sm text-gray-600 italic">
            ¿Eres banco o fintech? Escribe directo a daniel@qredivo.com
          </p>
        </div>
      </section>

      {/* TRY THE MVP BUTTON */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-black text-emerald-600 mb-8">
            Prueba el MVP ahora mismo · 5 segundos
          </h3>
          <a
            href="/scan"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-xl transition transform hover:scale-105"
          >
            Escanea cualquier recibo → Ve tu prueba ZK en vivo
          </a>
          <p className="mt-6 text-gray-600">
            Funciona con cualquier CFDI de los últimos 5 años · Sin registro
          </p>
        </div>
      </section>
    </>
  );
}
