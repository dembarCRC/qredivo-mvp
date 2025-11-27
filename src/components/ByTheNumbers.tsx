'use client';

export default function ByTheNumbers() {
  return (
    <section className="py-20 bg-emerald-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-12">Los números que importan</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* 3.6B CFDI */}
          <div>
            <div className="text-5xl font-black mb-2">3.6B</div>
            <div className="text-xl leading-relaxed">
              Recibos CFDI al año en México
              <sup className="text-emerald-200 text-sm ml-1">[1]</sup>
            </div>
          </div>

          {/* 45M unbanked */}
          <div>
            <div className="text-5xl font-black mb-2">~45M</div>
            <div className="text-xl leading-relaxed">
              Adultos con historial crediticio delgado o nulo
              <sup className="text-emerald-200 text-sm ml-1">[2]</sup>
            </div>
          </div>

          {/* Free & private */}
          <div>
            <div className="text-5xl font-black mb-2">100%</div>
            <div className="text-xl leading-relaxed">
              Gratuito de usar y privado para siempre
            </div>
          </div>
        </div>

        {/* Tiny source footnote — clean and non-intrusive */}
        <div className="mt-12 text-sm text-emerald-100 max-w-4xl mx-auto leading-relaxed">
          <p>
            [1] Estimación SAT/Avalara 2025 · [2] BBVA Research ENIF 2025
          </p>
        </div>
      </div>
    </section>
  );
}
