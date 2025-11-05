"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "Productor de Aguacate",
    image: "/male-farmer-portrait.jpg",
    text: "Los cursos de AgroTlali me ayudaron a aumentar mi producción en un 40%. La metodología práctica es exactamente lo que necesitaba.",
    rating: 5,
  },
  {
    name: "Sofía García",
    role: "Emprendedora Agrícola",
    image: "/female-farmer-portrait.jpg",
    text: "Excelente plataforma. He tomado 3 cursos y cada uno me ha dejado nuevas herramientas para mi negocio. Muy recomendado.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full py-20 md:py-28 relative overflow-hidden">
      {/* Fondo sutil con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: "url('/pitahaya-cultivation-tropical-fruit.jpg')",
          }}
        />
        {/* Gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/30 to-white" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Lo que Dicen Nuestros Alumnos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Historias reales de profesionales que transformaron sus carreras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="border-0 shadow-md hover:shadow-xl transition-all bg-white"
            >
              <CardContent className="pt-8 space-y-4">
                {/* Calificación */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonio */}
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Autor */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-emerald-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ver más testimonios */}
        <div className="text-center">
          <Button
            variant="outline"
            className="border-emerald-300 text-emerald-600 hover:bg-emerald-50 bg-transparent"
          >
            Ver Todas las Reseñas
          </Button>
        </div>
      </div>
    </section>
  );
}
