"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export function CTASection() {
  return (
    <section className="w-full py-20 md:py-28 relative overflow-hidden">
      {/* Imagen de fondo de agricultura */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/pitahaya-dragon-fruit-plantation.jpg')",
            transform: "scale(1.1)",
          }}
        />
        {/* Overlay con gradiente para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-700/90 via-emerald-600/85 to-teal-700/90" />
        {/* Overlay adicional para suavizar */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      {/* Elemento decorativo */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-300 rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Transforma tu Carrera en la Agricultura
          </h2>
          <p className="text-xl text-emerald-50 leading-relaxed">
            Únete a miles de profesionales que ya están mejorando sus
            habilidades con AgroTlali
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-white">
              <Check className="h-5 w-5 flex-shrink-0" />
              <span>Acceso a más de 150 cursos especializados</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <Check className="h-5 w-5 flex-shrink-0" />
              <span>Certificados reconocidos en la industria</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <Check className="h-5 w-5 flex-shrink-0" />
              <span>Soporte de expertos y comunidad activa</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              size="lg"
              className="bg-white text-emerald-600 hover:bg-gray-100 px-8 gap-2 text-base font-semibold"
            >
              Comenzar Ahora <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/20 px-8 text-base font-semibold bg-transparent"
            >
              Contáctanos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
