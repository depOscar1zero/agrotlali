"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, CheckCircle, Leaf } from "lucide-react";

export function TrustSection() {
  const features = [
    {
      icon: Award,
      title: "Reconocimiento Oficial",
      description:
        "Certificados validados y reconocidos por instituciones agrícolas nacionales",
    },
    {
      icon: Users,
      title: "Expertos de Campo",
      description:
        "Profesionales con más de 10 años de experiencia directa en agricultura",
    },
    {
      icon: CheckCircle,
      title: "Metodología Práctica",
      description:
        "Aprender haciendo. Ejercicios reales y casos de estudio del sector",
    },
    {
      icon: Leaf,
      title: "Sostenibilidad",
      description: "Enfoque en agricultura moderna y amigable con el ambiente",
    },
  ];

  return (
    <section className="w-full py-20 md:py-28 relative overflow-hidden">
      {/* Fondo sutil con patrón de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.03]"
          style={{
            backgroundImage:
              "url('/plant-resistance-natural-pest-control.jpg')",
          }}
        />
        {/* Gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/40 via-white to-teal-50/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            ¿Por qué AgroTlali?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nos distinguimos por nuestro compromiso con la excelencia educativa
            y resultados concretos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                className="border-0 shadow-md hover:shadow-xl transition-all bg-white"
              >
                <CardContent className="pt-8 space-y-4 text-center">
                  <div className="flex justify-center">
                    <div className="p-4 bg-emerald-100 rounded-full">
                      <Icon className="h-8 w-8 text-emerald-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
