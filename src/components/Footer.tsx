'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">Beat the Vulture</h3>
            <p className="text-sm">
              Convirtiendo recibos en crédito real. México primero, luego el mundo.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Producto</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#como-funciona" className="hover:text-white transition">Cómo funciona</a></li>
              <li><a href="#privacidad" className="hover:text-white transition">Privacidad & Seguridad</a></li>
              <li><a href="/enterprise" className="hover:text-white transition opacity-50">Empresas / Bancos</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Contacto</h3>
            <p className="text-sm">dembar@gmail.com</p>
            <p className="text-sm">+506 7288 5566</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>© 2025 Beat the Vulture. Made with 💚 for the unbanked.</p>
        </div>
      </div>
    </footer>
  );
}
