'use client';
import { useTranslation } from '@/components/LanguageProvider';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Hero() {
  const { t } = useTranslation();
  const [count, setCount] = useState(147); // Starting seed number
  
  useEffect(() => {
    // Simulate growing count (you'll replace this with real API later)
    const increment = Math.floor(Math.random() * 3) + 1;
    const timer = setInterval(() => {
      setCount(prev => prev + increment);
    }, 30000); // Update every 30 seconds
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <section className="pt-20 pb-10 px-6 text-center bg-gradient-to-b from-emerald-50 to-white">
      <div className="mb-8">
        <Image 
          src="/vulture.png" 
          alt="Beat the Vulture" 
          width={256} 
          height={256}
          className="mx-auto animate-bounce-slow"
          style={{ animation: 'bounce-slow 3s ease-in-out infinite' }}
        />
      </div>
      
      <div className="max-w-4xl mx-auto">
        <div className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
          45 millones de mexicanos sin crédito
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-emerald-600 leading-tight mb-6">
          {t('hero.title')}
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-700 mb-4">
          {t('hero.subtitle')}
        </p>
        
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Construye crédito real desde tu vida diaria. 100% privado. 100% tuyo.
        </p>
        
        {/* Live Counter */}
        <div className="mb-6">
          <p className="text-emerald-600 font-bold text-lg">
            🔥 Ya son +{count} personas en la lista
          </p>
        </div>
        
        {/* Tally Form Embed - Replace YOUR_FORM_ID with your actual Tally form ID */}
        <div className="max-w-2xl mx-auto mb-8">
          <iframe 
            data-tally-src="https://tally.so/embed/YOUR_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            loading="lazy"
            width="100%"
            height="200"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Beat the Vulture Waitlist"
            className="rounded-2xl"
          />
          <script 
            dangerouslySetInnerHTML={{
              __html: `var d=document,w="https://tally.so/widgets/embed.js",v=function(){"undefined"!=typeof Tally?Tally.loadEmbeds():d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((function(e){e.src=e.dataset.tallySrc}))};if("undefined"!=typeof Tally)v();else if(d.querySelector('script[src="'+w+'"]')==null){var s=d.createElement("script");s.src=w,s.onload=v,s.onerror=v,d.body.appendChild(s);}`
            }}
          />
        </div>
        
        <div className="text-sm text-gray-500">
          🚀 {t('cta.subtitle')} • ✨ 100% gratis para siempre
        </div>
      </div>
      
      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}
