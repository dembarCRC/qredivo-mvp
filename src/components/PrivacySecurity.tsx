'use client';

export default function PrivacySecurity() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-12">
          Tu privacidad es sagrada
        </h2>

        {/* The single source-of-truth sentence — used on /scan and enterprise too */}
        <div className="text-center mb-12">
          <p className="text-xl md:text-2xl font-bold text-emerald-400 max-w-4xl mx-auto leading-relaxed">
            El banco (o cualquier prestamista) solo ve: prueba válida + tu banda de score + rangos generales<br />
            <span className="text-white">
              Nunca los recibos exactos, comercios, fechas o montos.
            </span>
          </p>
        </div>

        <div className="grid md:grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* 1 */}
          <div className="bg-gray-800 p-8 rounded-2xl text-center">
            <div className="text-5xl mb-6">Lock</div>
            <h3 className="text-2xl font-bold mb-4">Zero-Knowledge Proofs</h3>
            <p className="text-gray-300 leading-relaxed">
              Tecnología criptográfica usada por Ethereum, Polygon ID y Worldcoin.<br />
              Tú pruebas que pagaste sin revelar ningún detalle.
            </p>
          </div>

          {/* 2 */}
          <div className="bg-gray-800 p-8 rounded-2xl text-center">
            <div className="text-5xl mb-6">Phone</div>
            <h3 className="text-2xl font-bold mb-4">Datos nunca salen de tu celular</h3>
            <p className="text-gray-300 leading-relaxed">
              Los recibos se procesan localmente.<br />
              Ni Qredivo ni nadie más los ve ni los almacena.
            </p>
          </div>

          {/* 3 */}
          <div className="bg-gray-800 p-8 rounded-2xl text-center">
            <div className="text-5xl mb-6">Hand</div>
            <h3 className="text-2xl font-bold mb-4">Tú tienes el control total</h3>
            <p className="text-gray-300 leading-relaxed">
              Cada prueba la generas y compartes tú manualmente.<br />
              Puedes borrarla cuando quieras.
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-12">
          Mismo estándar que usan los proyectos ZK más serios del mundo.
        </p>
      </div>
    </section>
  );
}
