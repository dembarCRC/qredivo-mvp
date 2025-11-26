'use client';

import LanguageProvider from '@/components/LanguageProvider';
import Hero from '@/components/Hero';
import ProblemSolution from '@/components/ProblemSolution';
import ByTheNumbers from '@/components/ByTheNumbers';
import HowItWorks from '@/components/HowItWorks';
import WhyNow from '@/components/WhyNow';
import PrivacySecurity from '@/components/PrivacySecurity';
import SocialProof from '@/components/SocialProof';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Hero />
        <ProblemSolution />
        <ByTheNumbers />
        <HowItWorks />

        {/* NUEVO CTA POTENTE justo después de explicar cómo funciona */}
        <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-emerald-600 mb-6">
              ¡Regístrate y vence al buitre hoy!
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">
              Sé de los primeros 10 000 en México · Acceso prioritario + 6 meses Premium gratis
            </p>

            <div className="max-w-2xl mx-auto">
              <iframe
                data-tally-src="https://tally.so/embed/ODDp2M?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                loading="lazy"
                width="100%"
                height="240"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="Qredivo Waitlist"
                className="rounded-2xl shadow-2xl"
              />
              <script
                dangerouslySetInnerHTML={{
                  __html: `var d=document,w="https://tally.so/widgets/embed.js",v=function(){if(typeof Tally!=='undefined')Tally.loadEmbeds();else d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach(e=>e.src=e.dataset.tallySrc)};if(typeof Tally!=='undefined')?v():((d.querySelector('script[src="'+w+'"]')||d.createElement("script")).src=w,d.body.appendChild(d.querySelector('script[src="'+w+'"]')||d.createElement("script")),setTimeout(v,500));`
                }}
              />
            </div>

            <p className="mt-10 text-lg text-gray-600 font-medium">
              100% Gratuito de usar · Tus datos siempre privados · Nunca vendemos nada
            </p>
          </div>
        </section>

        <WhyNow />
        <PrivacySecurity />
        <SocialProof />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
