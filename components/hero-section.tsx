"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sprout } from "lucide-react";
import { TypingText } from "@/components/typing-text";

export function HeroSection() {
  const typingPhrases = [
    "Capacitación Práctica, Resultados Reales",
    "Cultiva tu Futuro Agrícola",
    "Expertos de Campo al Alcance",
    "Desde la Sostenibilidad a la Innovación",
    "Domina las Herramientas del Futuro",
  ];

  return (
    <section className="relative w-full overflow-hidden py-24 md:py-40">
      {/* Imagen de fondo de agricultura */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/avocado-tree-plantation-harvest.jpg')",
            transform: "scale(1.1)",
          }}
        />
        {/* Overlay con gradiente para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-emerald-800/70 to-teal-900/80" />
        {/* Overlay adicional para suavizar */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>

      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-400 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-400 rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-green-400 rounded-full mix-blend-overlay filter blur-3xl opacity-25 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge superior */}
          <div className="flex justify-center gap-2 items-center">
            <Sprout className="h-6 w-6 text-emerald-300 drop-shadow-lg" />
            <span className="text-sm font-semibold text-emerald-100 uppercase tracking-wider drop-shadow-md bg-emerald-900/40 px-4 py-2 rounded-full backdrop-blur-sm border border-emerald-300/30">
              Educación Agrícola de Calidad
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-relaxed min-h-[280px] md:min-h-[320px] drop-shadow-2xl">
            La Nueva Generación
            <br />
            del Campo
            <br />
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent block pt-2 drop-shadow-2xl font-extrabold">
              <TypingText
                phrases={typingPhrases}
                className="inline-block min-h-[80px] md:min-h-[100px]"
                typingSpeed={60}
                deletingSpeed={35}
                delayBetweenPhrases={2500}
              />
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-emerald-50 leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
            Aprende directamente de expertos agrícolas con experiencia de campo.
            Desde agricultura sostenible hasta tecnologías innovadoras, domina
            las herramientas que necesitas para transformar tu carrera.
          </p>

          {/* CTA Principal destacada */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 gap-2 text-base font-semibold shadow-lg hover:shadow-xl transition"
            >
              Ver Próximos Cursos <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 px-10 text-base font-semibold bg-white"
            >
              Descargar Brochure
            </Button>
          </div>

          {/* Estadísticas de confianza */}
          <div className="grid grid-cols-3 gap-6 md:gap-8 pt-12 mt-16 border-t border-emerald-300/50">
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                5000+
              </p>
              <p className="text-sm md:text-base text-emerald-100 font-medium drop-shadow-md">
                Alumnos Certificados
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                150+
              </p>
              <p className="text-sm md:text-base text-emerald-100 font-medium drop-shadow-md">
                Cursos Activos
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                50+
              </p>
              <p className="text-sm md:text-base text-emerald-100 font-medium drop-shadow-md">
                Expertos de Campo
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
