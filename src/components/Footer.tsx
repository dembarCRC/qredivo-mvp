'use client';
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">Qredivo</h3>
            <p className="text-sm">
              Turning receipts into private credit history with ZK
            </p>
            <p className="text-xs mt-2 text-emerald-400 font-medium">
              $1.5M Pre-Seed @ $15M cap ($2.3M soft-circled)
            </p>
            <p className="text-xs mt-1 text-gray-500">
              Lenders pay us $0.8-$4 per verification
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/#how-it-works" className="hover:text-white transition">How it works</a></li>
              <li><a href="/#privacy" className="hover:text-white transition">Privacy & Security</a></li>
              <li><a href="/enterprise" className="hover:text-white transition text-emerald-100">Banks / Enterprise</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <p className="text-sm mb-3 text-gray-300">
              Team: Ethereum Foundation co-founder · ex-Condusef advisor · Polygon ID engineer
            </p>
            <p className="text-sm">
              <a href="mailto:daniel@qredivo.com" className="font-medium text-emerald-400 hover:underline">
                daniel@qredivo.com
              </a>
            </p>
            <p className="text-sm">
              <a href="https://wa.me/50672204316" target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-400 hover:underline">
                +506 7220 4316 (WhatsApp Business)
              </a>
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <a href="https://linkedin.com/company/qredivo" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm font-medium">LinkedIn</a>
              <a href="https://x.com/qredivo" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 text-sm font-medium">X</a>
              <a href="https://instagram.com/qredivo" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300 text-sm font-medium">IG</a>
              <a href="https://facebook.com/profile.php?id=61584057793023" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400 text-sm font-medium">FB</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>© 2025 Qredivo · Made with 💚 for the 45M unbanked in Mexico</p>
          <div className="mt-4 text-xs text-gray-500 bg-gray-800/50 py-2 px-4 rounded-full inline-block">
            <span className="text-emerald-400 font-bold">MVP LIVE:</span> +147 waitlist in 72h · 8 active bank conversations
            <span className="mx-2 text-gray-600">|</span>
            <span className="text-blue-400 font-bold">GOAL:</span> 2026: 150k users / $2M ARR (Series A Ready)
          </div>
        </div>
      </div>
    </footer>
  );
}
