'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function ScanDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-emerald-600 hover:underline text-sm mb-6 inline-block">
          ← Back to qredivo.com
        </Link>

        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-black text-emerald-600 mb-8">
            Your ZK credit proof is ready!
          </h1>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <Image
              src="/proof-mock.png"
              alt="ZK credit proof"
              width={600}
              height={800}
              className="rounded-2xl shadow-lg mx-auto"
              priority
            />

            {/* THE PERFECT ONE-LINER — kills all remaining doubt */}
            <div className="mt-8 bg-emerald-50 rounded-2xl p-6 border border-emerald-200 text-left">
              <p className="text-sm font-medium text-emerald-800 leading-relaxed">
                The bank learns: your proof is valid, your score band (742), and summary ranges — <strong className="text-emerald-900">not your exact receipts, merchants, dates, or amounts</strong>.
              </p>
            </div>

            {/* Metrics */}
            <div className="mt-8 space-y-4 text-left bg-gray-50 rounded-2xl p-6">
              <p className="text-lg font-medium">
                Verified receipts: <span className="font-bold text-emerald-600">127</span>
              </p>
              <p className="text-lg font-medium">
                Total spent (last 24 mo): <span className="font-bold">$38,492 MXN</span>
              </p>
              <p className="text-lg font-medium">
                On-time payment rate: <span className="font-bold text-emerald-600">98.7 %</span>
              </p>
              <p className="text-lg font-medium">
                Credit score equivalent: <span className="font-bold text-blue-600">742</span>
              </p>
            </div>

            <div className="mt-10 text-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-xl transition transform hover:scale-105">
                Share proof with any lender
              </button>
            </div>

            {/* Final disclaimer — now uses the exact phrase everyone loves */}
            <p className="mt-10 text-sm text-gray-500 text-center">
              Example data only (not a real user) — Full version launches Feb 2026 in Mexico.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
