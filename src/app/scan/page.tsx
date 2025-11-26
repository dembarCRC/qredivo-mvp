'use client';
import Image from 'next/image';
import { useEffect } from 'react';

export default function ScanDemo() {
  // Fake little loading animation so it feels real
  useEffect(() => {
    const timer = setTimeout(() => {}, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-black text-emerald-600 mb-8">
          Your ZK proof is ready!
        </h1>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Replace with your own screenshot of a real proof */}
          <Image
            src="/proof-mock.png"           // ← put a real-looking screenshot here
            alt="ZK credit proof"
            width={600}
            height={800}
            className="rounded-2xl shadow-lg mx-auto"
          />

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

          <div className="mt-10">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-xl transition transform hover:scale-105">
              Share proof with any bank (zero data shared)
            </button>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            This is a live demo · Real version launches Feb 2026 in Mexico
          </p>
        </div>
      </div>
    </div>
  );
}
