'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useEasterEgg } from '../hooks/useEasterEgg';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export default function Hero() {
  const [count, setCount] = useState(147);
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [isAltPressed, setIsAltPressed] = useState(false);

  // Language detection
  useEffect(() => {
    const browserLang = navigator.language || navigator.languages[0] || 'en';
    setLang(browserLang.startsWith('es') ? 'es' : 'en');
  }, []);

  // Waitlist counter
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

  // Alt key visual feedback + easter egg
  useEffect(() => {
    const down = (e: KeyboardEvent) => e.altKey && setIsAltPressed(true);
    const up = () => setIsAltPressed(false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  const vultureRef = useEasterEgg<HTMLImageElement>(() => {
    setShowEasterEgg(true);
  });

  const content = {
    en: {
      title: "QREDIVO: Beat the vulture!",
      tagline: "Global Tax Infrastructure Leverage",
      bullets: [
        "Turning everyday tax receipts into private credit history",
        "Mexico launch: February 2026",
        "Raising $1.5M Pre-Seed | $15M Cap",
        "Round Oversubscribed ($2.3M interest) — closing Jan 31",
        "First 10 investors → guaranteed pro-rata in Series A",
        `MVP live — +${count.toLocaleString()} joined in <72h`,
      ],
      demoButton: "See ZK proof live · 2 seconds · No sign-up",
    },
    es: {
      title: "QREDIVO: Vence al buitre",
      tagline: "Aprovechamiento global de infraestructura fiscal",
      bullets: [
        "Convirtiendo recibos fiscales diarios en historial crediticio privado",
        "Lanzamiento México: Febrero 2026",
        "Levantando $1.5M Pre-Seed | $15M Cap",
        "Ronda sobresuscrita ($2.3M interés) — cierra Ene 31",
        "Primeros 10 inversionistas → pro-rata garantizado en Serie A",
        `MVP vivo — +${count.toLocaleString()} personas en <72h`,
      ],
      demoButton: "Ver prueba ZK en vivo · 2 segundos · Sin registro",
    },
  };

  const { title, tagline, bullets, demoButton } = content[lang];

  return (
    <>
      <section className="pt-16 pb-20 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
        <div className="mb-10 relative">
          <Image
            ref={vultureRef}
            src="/vulture.png"
            alt="Beat the Vulture"
            width={280}
            height={280}
            className={`mx-auto transition-all duration-500 select-none ${
              isAltPressed
                ? 'animate-pulse ring-4 ring-red-500/60 shadow-2xl scale-110'
                : 'hover:drop-shadow-2xl hover:scale-105'
            }`}
            priority
            title={isAltPressed ? "Click or long-press NOW!" : "Investors: Hold Option/Alt + click"}
          />
          {isAltPressed && (
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 to-pink-600 text-white px-5 py-2 rounded-full text-sm font-bold animate-bounce shadow-2xl z-10">
              CLICK OR LONG-PRESS NOW!
            </div>
          )}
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
                  i >= 2 ? 'text-emerald-600 font-bold text-xl md:text-2xl' : 'text-gray-800'
                }`}
              >
                • {bullet}
              </p>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="/scan"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-xl transition transform hover:scale-105"
            >
              {demoButton}
            </a>
          </div>

          {/* Rest of your existing code (tally form, sources, easter egg modal, etc.) stays exactly the same */}
          {/* ... */}
        </div>
      </section>

      {/* Easter egg modal stays unchanged */}
      {showEasterEgg && (/* your existing modal */)}
    </>
  );
}
