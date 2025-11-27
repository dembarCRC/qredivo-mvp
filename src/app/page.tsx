'use client';

import LanguageProvider from '@/components/LanguageProvider';
import Hero from '@/components/Hero';
import ProblemSolution from '@/components/ProblemSolution';
import ByTheNumbers from '@/components/ByTheNumbers';
import HowItWorks from '@/components/HowItWorks';
import FinalCTA from '@/components/FinalCTA';        // PERFECT SPOT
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
        <FinalCTA />           {/* STRONG CTA when user just said “ahora entiendo” */}
        <WhyNow />             {/* Then reinforce urgency */}
        <PrivacySecurity />
        <SocialProof />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
