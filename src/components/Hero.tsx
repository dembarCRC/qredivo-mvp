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
      {/* HERO SECTION – unchanged except tiny copy fixes */}
      <section className="pt-16 pb-20 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
        {/* ... all your existing hero code stays exactly the same until the easter egg ... */}
        {/* EASTER EGG MODAL – FIXED VERSION */}
        {showEasterEgg && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-br from-emerald-900/95 via-gray-900/95 to-red-900/90 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-emerald-500/50 shadow-2xl">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <div className="text-5xl animate-bounce">🦅</div>
                  <div>
                    <h2 className="text-4xl font-black text-white">You Found It!</h2>
                    <p className="text-emerald-400 text-lg font-semibold">Smart investor move</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowEasterEgg(false)} 
                  className="text-gray-400 hover:text-white text-3xl font-bold p-2 rounded-full hover:bg-gray-800/50 transition-all"
                >
                  ×
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* PITCH DECK → NOW POINTS TO NOTION DATA ROOM */}
                <a 
                  href="https://www.notion.so/Qredivo-Investor-Data-Room-0d96a21e9b7842bbac3df0450faec8d5" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-br from-emerald-600/90 to-blue-700/90 hover:from-emerald-500 hover:to-blue-600 rounded-2xl p-8 text-center transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border-2 border-white/20"
                >
                  <div className="text-6xl mb-4">Chart Increasing</div>
                  <h3 className="font-black text-white text-2xl mb-3">Full Investor Data Room</h3>
                  <p className="text-emerald-100/90 text-lg">Pitch deck · Term sheet · Financials · Due Diligence · Risks</p>
                </a>

                {/* TALK NOW → unchanged */}
                <a 
                  href="https://wa.me/50672204316?text=Found%20the%20easter%20egg!%20Let's%20talk%20Pre-Seed"
                  className="group relative bg-gradient-to-br from-purple-600/90 to-pink-600/90 hover:from-purple-500 hover:to-pink-500 rounded-2xl p-8 text-center transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border-2 border-white/20"
                >
                  <div className="text-6xl mb-4">Speech Bubble</div>
                  <h3 className="font-black text-white text-2xl mb-3">Talk Now</h3>
                  <p className="text-purple-100/90 text-lg">WhatsApp → 5 min call · Closing Jan 31</p>
                </a>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-400 bg-black/30 rounded-xl p-4 font-mono">
                  P.S. You just joined the top 0.01% who found this 🦅
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
