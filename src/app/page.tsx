'use client';

import { LanguageProvider } from '@/components/LanguageProvider';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-black">
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
    </LanguageProvider>
  );
}