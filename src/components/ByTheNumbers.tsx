'use client';

export default function ByTheNumbers() {
  return (
    <section className="py-20 bg-emerald-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-12">Los números que importan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-5xl font-black mb-2">3.6B</div>
            <div className="text-xl">Recibos CFDI al año en México</div>
          </div>
          <div>
            <div className="text-5xl font-black mb-2">45M</div>
            <div className="text-xl">Adultos sin historial crediticio</div>
          </div>
          <div>
            <div className="text-5xl font-black mb-2">100%</div>
            <div className="text-xl">100% Gratuito y Privado para siempre</div>
          </div>
        </div>
      </div>
    </section>
  );
}
