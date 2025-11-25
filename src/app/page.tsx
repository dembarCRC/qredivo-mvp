'use client';

import LanguageProvider from '@/components/LanguageProvider';
import Hero from '@/components/Hero';
import ProblemSolution from '@/components/ProblemSolution';
import ByTheNumbers from '@/components/ByTheNumbers';
import HowItWorks from '@/components/HowItWorks';
import WhyNow from '@/components/WhyNow';
import PrivacySecurity from '@/components/PrivacySecurity';
import SocialProof from '@/components/SocialProof';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Hero />
        <ProblemSolution />
        <ByTheNumbers />
        <HowItWorks />
        <WhyNow />
        <PrivacySecurity />
        <SocialProof />
        <FinalCTA />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
