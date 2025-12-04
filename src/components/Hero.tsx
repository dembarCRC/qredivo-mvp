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
                className={`font-medium ${i >= 2 ? 'text-emerald-600 font-bold text-xl md:text-2xl' : 'text-gray-800'}`}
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

          <div className="mt-10">
            <a href="https://qredivo.com" className="text-3xl md:text-4xl font-bold text-blue-600 underline hover:text-blue-800 transition">
              qredivo.com
            </a>
          </div>

          <div className="mt-16 max-w-xl mx-auto">
            <div data-tally-src="https://tally.so/r/wvG8L5?transparent=1" data-tally-layout="modal" data-tally-width="100%" data-tally-emoji-text="Eagle" data-tally-emoji-animation="wave" data-tally-auto-close="2000"></div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(t,a,l,y){t.Tally=function(){t.Tally.q=t.Tally.q||[];t.Tally.q.push(arguments)};t.Tally.q=t.Tally.q||[];var s=a.createElement(l);s.src="https://tally.so/widgets/embed.js";s.async=1;var f=a.getElementsByTagName(l)[0];f.parentNode.insertBefore(s,f)})(window,document,"script");`,
              }}
            />
          </div>

          <div className="mt-12 space-y-4">
            <p className="text-xs text-gray-400">
              Sources: SAT CFDI volume (2025), BBVA Research ENIF 2025, Banxico remittances
            </p>
            <p className="text-xs text-gray-500 bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-lg p-3 font-mono">
              Investors: Hold <kbd className="bg-black/20 px-2 py-1 rounded">Option/Alt</kbd> + click vulture
              <span className="ml-2">or long-press 500ms on mobile</span>
            </p>
          </div>
        </div>
      </section>

      {/* EASTER EGG MODAL – FIXED WITH REAL EMOJIS + DATA ROOM LINK */}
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
                className={`font-medium ${i >= 2 ? 'text-emerald-600 font-bold text-xl md:text-2xl' : 'text-gray-800'}`}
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

          <div className="mt-10">
            <a href="https://qredivo.com" className="text-3xl md:text-4xl font-bold text-blue-600 underline hover:text-blue-800 transition">
              qredivo.com
            </a>
          </div>

          <div className="mt-16 max-w-xl mx-auto">
            <div data-tally-src="https://tally.so/r/wvG8L5?transparent=1" data-tally-layout="modal" data-tally-width="100%" data-tally-emoji-text="Eagle" data-tally-emoji-animation="wave" data-tally-auto-close="2000"></div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(t,a,l,y){t.Tally=function(){t.Tally.q=t.Tally.q||[];t.Tally.q.push(arguments)};t.Tally.q=t.Tally.q||[];var s=a.createElement(l);s.src="https://tally.so/widgets/embed.js";s.async=1;var f=a.getElementsByTagName(l)[0];f.parentNode.insertBefore(s,f)})(window,document,"script");`,
              }}
            />
          </div>

          <div className="mt-12 space-y-4">
            <p className="text-xs text-gray-400">
              Sources: SAT CFDI volume (2025), BBVA Research ENIF 2025, Banxico remittances
            </p>
            <p className="text-xs text-gray-500 bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-lg p-3 font-mono">
              Investors: Hold <kbd className="bg-black/20 px-2 py-1 rounded">Option/Alt</kbd> + click vulture
              <span className="ml-2">or long-press 500ms on mobile</span>
            </p>
          </div>
        </div>
      </section>

      {/* EASTER EGG MODAL – FIXED WITH REAL EMOJIS + DATA ROOM LINK */}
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
              <a
                href="https://www.notion.so/Qredivo-Investor-Data-Room-0d96a21e9b7842bbac3df0450faec8d5"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-br from-emerald-600/90 to-blue-700/90 hover:from-emerald-500 hover:to-blue-600 rounded-2xl p-8 text-center transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border-2 border-white/20"
              >
                <div className="text-6xl mb-4">📊</div>
                <h3 className="font-black text-white text-2xl mb-3">Full Investor Data Room</h3>
                <p className="text-emerald-100/90 text-lg">Deck · Term sheet · Financials · Due Diligence · Risks</p>
              </a>

              <a
                href="https://wa.me/50672204316?text=Found%20the%20easter%20egg!%20Let's%20talk%20Pre-Seed"
                className="group relative bg-gradient-to-br from-purple-600/90 to-pink-600/90 hover:from-purple-500 hover:to-pink-500 rounded-2xl p-8 text-center transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border-2 border-white/20"
              >
                <div className="text-6xl mb-4">💬</div>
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
    </>
  );
}              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
