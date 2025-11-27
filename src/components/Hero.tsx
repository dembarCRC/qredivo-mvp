'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [count, setCount] = useState(147);
  const [lang, setLang] = useState<'en' | 'es'>('en');

  // Detect language once
  useEffect(() => {
    const browserLang = navigator.language || navigator.languages[0] || 'en';
    setLang(browserLang.startsWith('es') ? 'es' : 'en');
  }, []);

  // Real count from Tally (public endpoint)
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch('https://tally.so/widgets/count/ODDp2M');
        const data = await res.json();
        if (data?.total) setCount(data.total);
      } catch (e) {
        // Silently keep current count if offline
      }
    };

    fetchCount();
    const interval = setInterval(fetchCount, 60000); // every minute
    return () => clearInterval(interval);
  }, []);

  // Easter egg for investors
  useEffect(() => {
    const handleVultureClick = (e: KeyboardEvent) => {
      if (e.altKey) {
        window.open('https://1drv.ms/p/c/526101ef0fd80b4a/Ec7oGbuav-5HjuQzuOu-YjUBp_ioXGHIGVdwxb5maxgkSg?e=cqsLWn', '_blank');
      }
    };
    window.addEventListener('keydown', handleVultureClick);
    return () => window.removeEventListener('keydown', handleVultureClick);
  }, []);

  const content = {
    en: {
      title: "QREDIVO: Beat the vulture!",
      tagline: "Global Tax Infrastructure Leverage",
      bullets: [
        "Turning everyday tax receipts worldwide into private credit history",
        "Mexico Feb 2026",
        "$12M Seed @ $90M pre",
        `MVP live!  +${count.toLocaleString()} waitlist in 72h`,
      ],
    },
    es: {
      title: "QREDIVO: Vence al buitre",
      tagline: "Aprovechamiento global de infraestructura fiscal",
      bullets: [
        "Convirtiendo recibos fiscales diarios en historial crediticio privado",
        "Lanzamiento México Feb 2026",
        "$12M Seed @ $90M pre",
        `MVP vivo · +${count.toLocaleString()} en lista en 72h`,
      ],
    },
  };

  const { title, tagline, bullets } = content[lang];

  return (
    <section className="pt-16 pb-20 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
      {/* Vulture - clickable easter egg */}
      <div className="mb-10 cursor-pointer" onClick={() => {/* visual feedback only */}}>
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
        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          <span className="text-neutral-900">QREDIVO:</span>{' '}
          <span className="text-red-600">
            {title.split(': ')[1]}
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 font-medium">
          {tagline}
        </p>

        {/* Bullets - exactly like your screenshots */}
        <div className="space-y-4 text-left md:text-center max-w-3xl mx-auto text-lg md:text-xl">
          {bullets.map((bullet, i) => (
            <p
              key={i}
              className={`${
                i === 3
                  ? 'text-emerald-600 font-bold text-2xl md:text-3xl'
                  : 'text-gray-800'
              }`}
            >
              • {bullet}
            </p>
          ))}
        </div>

        {/* Domain link */}
        <p className="mt-10">
          <a
            href="https://qredivo.com"
            className="text-3xl md:text-4xl font-bold text-blue-600 underline hover:text-blue-800 transition"
          >
            qredivo.com
          </a>
        </p>

        {/* Your existing Tally embed stays exactly below this component */}
        {/* (don’t remove it - just paste this Hero above it) */}
<p className="mt-12 text-xs text-gray-400">
  Sources: SAT CFDI volume (2025), BBVA Research ENIF 2024, Banxico remittances
</p>
        {/* Tiny investor note */}
        <p className="mt-20 text-xs text-gray-400">
          Investors: hold Option/Alt + click the vulture for deck + term sheet
        </p>
      </div>
    </section>
  );
}
