'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [count, setCount] = useState(147);
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [isAltPressed, setIsAltPressed] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);

  // Your existing language detection
  useEffect(() => {
    const browserLang = navigator.language || navigator.languages[0] || 'en';
    setLang(browserLang.startsWith('es') ? 'es' : 'en');
  }, []);

  // Your existing waitlist counter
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

  // ENHANCED EASTER EGG: Alt/Option + Click OR Mobile Long-Press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey) { // Alt (Win/Linux) + Option (Mac)
        setIsAltPressed(true);
      }
    };
    
    const handleKeyUp = () => {
      setIsAltPressed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // DESKTOP: Alt + Click vulture
  const handleVultureClick = (e: React.MouseEvent) => {
    if (isAltPressed || e.altKey || e.metaKey) {
      e.preventDefault();
      trackEasterEgg('vulture_alt_click_desktop');
      setShowEasterEgg(true);
    }
  };

  // MOBILE: Long-press 3 seconds
  const handleVultureTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    const timer = setTimeout(() => {
      trackEasterEgg('vulture_long_press_mobile');
      setShowEasterEgg(true);
    }, 3000);
    setLongPressTimer(timer);
  };

  const handleTouchEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  // TRACK INVESTOR ENGAGEMENT
  const trackEasterEgg = (method: string) => {
    if (typeof window !== 'undefined') {
      // Google Analytics / Vercel Analytics
      window.gtag?.('event', 'easter_egg', {
        event_category: 'investor_engagement',
        event_label: method,
        value: 1
      });
      
      // Console for debugging
      console.log('🦅🥔 EASTER EGG TRIGGERED:', method);
    }
  };

  const content = {
    en: {
      title: "QREDIVO: Beat the vulture!",
      tagline: "Global Tax Infrastructure Leverage",
      bullets: [
        "Turning everyday tax receipts into private credit history",
        "Mexico launch: February 2026",
        "Raising $12M Seed @ $90M pre-money",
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
        "Levantando $12M Seed @ $90M pre-money",
        `MVP vivo — +${count.toLocaleString()} personas en <72h`,
        "8 conversaciones activas con bancos y fintechs",
      ],
      demoButton: "Ver prueba ZK en vivo · 5 segundos · Sin registro",
    },
  };

  const { title, tagline, bullets, demoButton } = content[lang];

  return (
    <>
      <section className="pt-16 pb-20 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
        <div className="mb-10 relative">
          {/* ENHANCED VULTURE WITH HOVER EFFECTS */}
          <Image
            src="/vulture.png"
            alt="Beat the Vulture"
            width={280}
            height={280}
            className={`
              mx-auto transition-all duration-500
              ${isAltPressed 
                ? 'animate-pulse ring-2 ring-red-500/50 shadow-2xl scale-105' 
                : 'hover:drop-shadow-2xl hover:scale-105'
              }
              select-none cursor-${isAltPressed ? 'pointer' : 'default'}
            `}
            priority
            onClick={handleVultureClick}
            onTouchStart={handleVultureTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            title={isAltPressed 
              ? "👀 Click me NOW for the deck!" 
              : "Investors: Hold Option/Alt + click (or long-press 3s on mobile)"
            }
          />
          
          {/* HINT TOOLTIP - Shows when Alt pressed */}
          {isAltPressed && (
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 
              bg-gradient-to-r from-red-600/90 to-pink-600/90 
              text-white px-4 py-2 rounded-full text-sm font-bold 
              animate-bounce shadow-lg border border-white/20">
              🥔👀 DECK INSIDE! Click NOW
            </div>
          )}
        </div>

        {/* YOUR EXISTING CONTENT - UNCHANGED */}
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
          <div className="mt-12">
            <a
              href="/scan"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-xl transition transform hover:scale-105"
            >
              {demoButton}
            </a>
          </div>
          <div className="mt-10">
            <a
              href="https://qredivo.com"
              className="text-3xl md:text-4xl font-bold text-blue-600 underline hover:text-blue-800 transition"
            >
              qredivo.com
            </a>
          </div>
          
          {/* YOUR WAITLIST FORM - UNCHANGED */}
          <div className="mt-16 max-w-xl mx-auto">
            <div data-tally-src="https://tally.so/r/wvG8L5?transparent=1" data-tally-layout="modal" data-tally-width="100%" data-tally-emoji-text="PotatoLightning" data-tally-emoji-animation="wave" data-tally-auto-close="2000"></div>
            <script dangerouslySetInnerHTML={{ __html: `(function(t,a,l,y){t.Tally=function(){t.Tally.q=t.Tally.q||[];t.Tally.q.push(arguments)};t.Tally.q=t.Tally.q||[];var s=a.createElement(l);s.src="https://tally.so/widgets/embed.js";s.async=1;var f=a.getElementsByTagName(l)[0];f.parentNode.insertBefore(s,f)})(window,document,"script");` }} />
          </div>

          {/* SOURCES + ENHANCED INVESTOR HINT */}
          <div className="mt-12 space-y-4">
            <p className="text-xs text-gray-400">
              Sources: SAT CFDI volume (2025), BBVA Research ENIF 2025, Banxico remittances
            </p>
            <p className="text-xs text-gray-500 bg-gradient-to-r from-red-500/10 to-pink-500/10 
              border border-red-500/20 rounded-lg p-3 font-mono">
              💡 Investors: Hold <kbd className="bg-black/20 px-2 py-1 rounded">Option/Alt</kbd> + click vulture 
              <span className="ml-2">👆 or long-press 3s on mobile</span>
            </p>
          </div>
        </div>
      </section>

      {/* EASTER EGG MODAL - DECK + CTA */}
      {showEasterEgg && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-emerald-900/95 via-gray-900/95 to-red-900/90 
            rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto 
            border-2 border-gradient-to-r from-emerald-500 to-red-500/50 shadow-2xl">
            
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="text-5xl animate-bounce">🥔⚡</div>
                <div>
                  <h2 className="text-4xl font-black text-white">You Found It!</h2>
                  <p className="text-emerald-400 text-lg font-semibold">Smart investor move 🦅</p>
                </div>
              </div>
              <button
                onClick={() => setShowEasterEgg(false)}
                className="text-gray-400 hover:text-white text-3xl font-bold p-2 rounded-full 
                  hover:bg-gray-800/50 transition-all"
              >
                ×
              </button>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* DECK DOWNLOAD */}
              <a
                href="https://1drv.ms/p/c/526101ef0fd80b4a/Ec7oGbuav-5HjuQzuOu-YjUBp_ioXGHIGVdwxb5maxgkSg?e=cqsLWn" // YOUR DECK LINK
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-br from-emerald-600/90 to-blue-700/90 
                  hover:from-emerald-500 hover:to-blue-600 rounded-2xl p-8 text-center 
                  transition-all duration-500 transform hover:scale-105 hover:shadow-2xl 
                  border-2 border-white/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-red-500/20 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-6xl mb-4 relative z-10">📊</div>
                <h3 className="font-black text-white text-2xl mb-3 relative z-10">Pitch Deck</h3>
                <p className="text-emerald-100/90 text-lg relative z-10">
                  10 slides · $12M @ $90M pre · $2.3M soft-circled
                </p>
                <p className="mt-4 text-sm text-gray-300 relative z-10 font-mono">
                  Spots filling fast → First 10 investors get priority beta
                </p>
              </a>
              
              {/* INSTANT CONTACT */}
              <a
                href="https://wa.me/50672204316?text=👀%20Found%20the%20easter%20egg!%20Let's%20talk%20deck%20+%20term%20sheet"
                className="group relative bg-gradient-to-br from-purple-600/90 to-pink-600/90 
                  hover:from-purple-500 hover:to-pink-500 rounded-2xl p-8 text-center 
                  transition-all duration-500 transform hover:scale-105 hover:shadow-2xl 
                  border-2 border-white/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-500/20 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-6xl mb-4 relative z-10">💬</div>
                <h3 className="font-black text-white text-2xl mb-3 relative z-10">Talk Now</h3>
                <p className="text-purple-100/90 text-lg relative z-10">
                  WhatsApp → 5 min call · Deck + term sheet ready
                </p>
                <p className="mt-4 text-sm text-gray-300 relative z-10 font-mono">
                  Team: EF co-founder + ex-Condusef + Polygon ID
                </p>
              </a>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-400 bg-black/30 rounded-xl p-4 font-mono">
                P.S. You just joined the top 0.01% of visitors who found this 🥔
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
