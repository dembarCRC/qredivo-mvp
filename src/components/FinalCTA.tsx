'use client';
import { useTranslation } from '@/components/LanguageProvider';
import { useEffect, useState } from 'react';

export default function FinalCTA() {
  const { t } = useTranslation();
  const [count, setCount] = useState(147);
  
  useEffect(() => {
    const increment = Math.floor(Math.random() * 3) + 1;
    const timer = setInterval(() => {
      setCount(prev => prev + increment);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <section className="py-20 bg-emerald-600 text-white text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-5xl font-black mb-4">{t('cta.title')}</h2>
        <p className="text-2xl mb-4">{t('cta.subtitle')}</p>
        <p className="text-lg mb-4 opacity-90">
          Las primeras 10,000 personas en la lista reciben acceso prioritario + 6 meses gratis de Premium
        </p>
        
        {/* Live Counter */}
        <div className="mb-8">
          <p className="text-white font-bold text-xl">
            🔥 Ya son +{count} personas esperando
          </p>
        </div>
        
        {/* Tally Form Embed */}
        <div className="max-w-2xl mx-auto mb-8 bg-white rounded-2xl p-6">
          <iframe 
            data-tally-src="https://tally.so/embed/YOUR_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            loading="lazy"
            width="100%"
            height="200"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Beat the Vulture Waitlist"
          />
          <script 
            dangerouslySetInnerHTML={{
              __html: `var d=document,w="https://tally.so/widgets/embed.js",v=function(){"undefined"!=typeof Tally?Tally.loadEmbeds():d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((function(e){e.src=e.dataset.tallySrc}))};if("undefined"!=typeof Tally)v();else if(d.querySelector('script[src="'+w+'"]')==null){var s=d.createElement("script");s.src=w,s.onload=v,s.onerror=v,d.body.appendChild(s);}`
            }}
          />
        </div>
        
        <p className="text-sm mt-6 opacity-75">
          🔒 Tu información está segura. Cero spam. Solo actualizaciones importantes.
        </p>
      </div>
    </section>
  );
}
