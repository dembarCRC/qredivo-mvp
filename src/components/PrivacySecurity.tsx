'use client';

export default function PrivacySecurity() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-12">Tu privacidad es sagrada</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-8 rounded-2xl">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="text-2xl font-bold mb-4">Zero-Knowledge Proofs</h3>
            <p className="text-gray-300">
              Demuestras que pagaste sin revelar cuánto, dónde, o cuándo. Tecnología criptográfica de última generación.
            </p>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-2xl">
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-2xl font-bold mb-4">Tú decides qué compartir</h3>
            <p className="text-gray-300">
              Cada prueba la compartes tú. Nadie—ni nosotros, ni bancos, ni gobierno—puede acceder sin tu permiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
