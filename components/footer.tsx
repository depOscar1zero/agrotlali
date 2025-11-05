import { Sprout } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full relative overflow-hidden">
      {/* Fondo con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: "url('/hydroponics-nft-system-greenhouse.jpg')",
          }}
        />
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-gray-900/95" />
      </div>
      
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10 text-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600">
                <Sprout className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-white">AgroTlali</span>
            </div>
            <p className="text-sm leading-relaxed">
              Plataforma educativa líder en agricultura sostenible e innovación agrícola.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Plataforma</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Cursos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Webinars
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Certificados
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Términos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">© 2025 AgroTlali. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
