'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function ScanDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-6">
      {/* Back link — tiny but important for UX */}
      <div className="max-w-2xl mx-auto text-center">
        <Link href="/" className="text-emerald-600 hover:underline text-sm mb-6 inline-block">
          ← Back to qredivo.com
        </Link>
      </div>

      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-black text-emerald-600 mb-8">
          Your ZK proof is ready!
        </h1>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Your existing proof screenshot */}
          <Image
            src="/proof-mock.png"
            alt="ZK credit proof"
            width={600}
            height={800}
            className="rounded-2xl shadow-lg mx-auto"
            priority
          />

          {/* NEW: What exactly is being proven */}
          <div className="mt-8 bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
            <p className="text-lg font-bold text-emerald-700 mb-3">
              This proof shows the bank:
            </p>
            <ul className="text-left text-gray-700 space-y-2 text-sm">
              <li>• You have consistent spending patterns (127 receipts verified)</li>
              <li>• High repayment behavior (98.7 % on-time rate)</li>
              <li>• Credit-score-like band (742 equivalent)</li>
              <li>• <strong>Without revealing any exact transaction details</strong></li>
            </ul>
          </div>

          {/* Metrics — unchanged, perfect */}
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

          {/* Share button + micro-clarification */}
          <div className="mt-10">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-xl transition transform hover:scale-105">
              Share proof with any bank
            </button>
            <p className="mt-4 text-sm text-gray-600 max-w-md mx-auto">
              Bank only learns: proof is valid, score band, and ranges — <strong>never exact receipts or personal data</strong>.
            </p>
          </div>

          {/* Enhanced disclaimer — zero doubt */}
          <p className="mt-10 text-sm text-gray-500">
            Demo using sample data (not real user) — Full version launches Feb 2026 in Mexico.
          </p>
        </div>
      </div>
    </div>
  );
}
