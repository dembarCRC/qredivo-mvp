'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [count, setCount] = useState(147);
  const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    const browserLang = navigator.language || navigator.languages[0] || 'en';
    setLang(browserLang.startsWith('es') ? 'es' : 'en');
  }, []);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch('https://tally.so/widgets/count/ODDp2M');
        const data = await res.json();
        if (data?.total) setCount(data.total);
      } catch (e) {}
    };
    fetchCount();
    const interval = setInterval(fetchCount, 60000);
    return () => clearInterval(interval);
  }, []);

  // Easter egg (still works)
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.altKey) {
        window.open('https://1drv.ms/p/c/526101ef0fd80b4a/Ec7oGbuav-5HjuQzuOu-YjUBp_ioXGHIGVdwxb5maxgkSg?e=cqsLWn', '_blank');
      }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);

  const content = {
    en: {
      title: "QREDIVO: Beat the vulture!",
      tagline: "Global Tax Infrastructure Leverage",
      bullets: [
        "Turning everyday tax receipts into private credit history",
        "Mexico launch: February 2026",
        "Raising $12M Seed @ $90M pre-money",                 // ← FIXED
        `MVP live — +${count.toLocaleString()} people joined in <72h`,
        "8 active conversations with banks & fintechs",
      ],
      demoButton: "See ZK proof live · 5 seconds · No sign-up",
    },
    es: {
      title: "QREDIVO: Vence al buitre",
      tagline: "Aprovechamiento global de infraestructura fiscal",
      bullets: [
        "Convirtiendo recibos fiscales diarios en historial crediticio privado",
        "Lanzamiento México: Febrero 2026",
        "Levantando $12M Seed @ $90M pre-money",             // ← FIXED
        `MVP vivo — +${count.toLocaleString()} personas en <72h`,
        "8 conversaciones activas con bancos y fintechs",
      ],
      demoButton: "Ver prueba ZK en vivo · 5 segundos · Sin registro",
    },
  };

  const { title, tagline, bullets, demoButton } = content[lang];

  return (
    <section className="pt-16 pb-20 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
      <div className="mb-10 cursor-pointer">
        <Image
          src="/vulture.png"
          alt="Beat the Vulture"
          width={280}
          height={280}
          className="mx-auto hover:drop-shadow-2xl transition-all"
          priority
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          <span className="text-neutral-900">QREDIVO:</span>{' '}
          <span className="text-red-600">{title.split(': ')[1]}</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-8 font-medium">{tagline}</p>

        <div className="space-y-5 text-left md:text-center max-w-3xl mx-auto text-lg md:text-xl">
          {bullets.map((bullet, i) => (
            <p
              key={i}
              className={`font-medium ${
                i >= 3 ? 'text-emerald-600 font-bold text-2xl md:text-3xl' : 'text-gray-800'
              }`}
            >
              • {bullet}
            </p>
          ))}
        </div>

        {/* ZK DEMO BUTTON — IMPULSE CLICKS */}
        <div className="mt-12">
          <a
            href="/scan"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-xl transition transform hover:scale-105"
          >
            {demoButton}
          </a>
        </div>

        <p className="mt-10">
          <a
            href="https://qredivo.com"
            className="text-3xl md:text-4xl font-bold text-blue-600 underline hover:text-blue-800 transition"
          >
            qredivo.com
          </a>
        </p>

        {/* TALLY FORM */}
        <div className="mt-16 max-w-xl mx-auto">
          <div data-tally-src="https://tally.so/r/wvG8L5?transparent=1" data-tally-layout="modal" data-tally-width="100%" data-tally-emoji-text="PotatoLightning" data-tally-emoji-animation="wave" data-tally-auto-close="2000"></div>
          <script dangerouslySetInnerHTML={{ __html: `(function(t,a,l,y){t.Tally=function(){t.Tally.q=t.Tally.q||[];t.Tally.q.push(arguments)};t.Tally.q=t.Tally.q||[];var s=a.createElement(l);s.src="https://tally.so/widgets/embed.js";s.async=1;var f=a.getElementsByTagName(l)[0];f.parentNode.insertBefore(s,f)})(window,document,"script");` }} />
        </div>

        <p className="mt-12 text-xs text-gray-400">
          Sources: SAT CFDI volume (2025), BBVA Research ENIF 2025, Banxico remittances
        </p>

        {/* Investor hint — now visible */}
        <p className="mt-12 text-xs text-gray-400">
          Investors → hold Option/Alt + click the vulture • or write daniel@qredivo.com
        </p>
      </div>
    </section>
  );
}
