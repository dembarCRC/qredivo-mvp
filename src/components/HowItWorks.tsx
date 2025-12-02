'use client';
import { useTranslation } from '@/components/LanguageProvider';

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-neutral-900">
          {t('how.title') || "How it works"}
        </h2>
        <p className="text-center text-gray-500 mb-16 text-xl font-medium">
          6 seconds end-to-end. Zero intermediaries.
        </p>

        <div className="grid md:grid-cols-3 gap-12 relative mb-16">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-emerald-100 via-emerald-500 to-emerald-100 rounded-full z-0"></div>

          {/* Step 1: Scan */}
          <div className="text-center relative z-10 group">
            <div className="bg-white p-2 w-28 h-28 rounded-3xl mx-auto mb-8 shadow-xl border-2 border-emerald-50 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
              <div className="bg-emerald-100 w-full h-full rounded-2xl flex items-center justify-center text-emerald-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><path d="M3 14h7v7H3z"></path></svg>
              </div>
              <div className="absolute -top-4 -right-4 bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-black border-4 border-white">1</div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Scan any Receipt</h3>
            <p className="text-gray-600 leading-relaxed px-4">
              OXXO, Uber, CFE, or Pix. <br />
              If it has a government QR, it works.
            </p>
          </div>

          {/* Step 2: Mint */}
          <div className="text-center relative z-10 group">
            <div className="bg-white p-2 w-28 h-28 rounded-3xl mx-auto mb-8 shadow-xl border-2 border-emerald-50 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
              <div className="bg-emerald-100 w-full h-full rounded-2xl flex items-center justify-center text-emerald-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
              </div>
              <div className="absolute -top-4 -right-4 bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-black border-4 border-white">2</div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Mint ZK Proof</h3>
            <p className="text-gray-600 leading-relaxed px-4">
              <span className="font-bold text-gray-900">&lt;2 seconds</span> to extract data.<br />
              Your data stays on your device.
            </p>
          </div>

          {/* Step 3: Share */}
          <div className="text-center relative z-10 group">
            <div className="bg-white p-2 w-28 h-28 rounded-3xl mx-auto mb-8 shadow-xl border-2 border-emerald-50 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
              <div className="bg-emerald-100 w-full h-full rounded-2xl flex items-center justify-center text-emerald-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
              </div>
              <div className="absolute -top-4 -right-4 bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-black border-4 border-white">3</div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Get Credit</h3>
            <p className="text-gray-600 leading-relaxed px-4">
              Disclose proofs to lenders.<br />
              Beat the vulture.
            </p>
          </div>
        </div>

        {/* --- NEW IDENTITY BINDING SECTION --- */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <h3 className="text-lg font-bold text-blue-900">Anti-Fraud: Identity Binding</h3>
          </div>
          <p className="text-blue-800 text-lg leading-relaxed">
            User must register <strong>RFC + Phone</strong> in app. 
            Receipts only count if the <strong>UUID matches the registered user</strong>.
            <br className="hidden md:block"/>
            <span className="text-sm opacity-80 mt-2 block">
              (This prevents "floor receipts" or scanning others' purchases. Cash users link via OXXO loyalty.)
            </span>
          </p>
        </div>

        {/* Source footnote */}
        <p className="text-center text-xs text-gray-400 mt-12 font-mono">
          [1] Article 30, Federal Fiscal Code (CFF) — 5-year mandatory retention of CFDI XMLs
        </p>
      </div>
    </section>
  );
}
