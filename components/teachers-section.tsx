"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "Luis Alejandro Salazar",
    title: "Ingeniero Agrónomo",
    specialty: "Fitotecnia",
    bio: "Especialista en producción de cultivos con más de 10 años de experiencia en mango, aguacate, berries y sistemas sostenibles.",
    courses: 12,
    students: 450,
    image: "/male-agronomist-expert-professional.jpg",
  },
  {
    id: 2,
    name: "María García López",
    title: "Ingeniera Agrícola",
    specialty: "Hidroponía",
    bio: "Experta en sistemas de cultivo sin suelo y nutrición de plantas. Pionera en implementación de tecnologías de fertiriego.",
    courses: 8,
    students: 320,
    image: "/female-agronomist-agriculture-expert.jpg",
  },
  {
    id: 3,
    name: "Roberto Fernández",
    title: "Dr. en Ciencias Agrarias",
    specialty: "Manejo Integral",
    bio: "Doctor en ciencias agrarias con especialización en protección de cultivos y manejo integrado de plagas.",
    courses: 15,
    students: 580,
    image: "/male-scientist-researcher-agriculture.jpg",
  },
];

export function TeachersSection() {
  return (
    <section
      id="profesores"
      className="w-full py-20 md:py-28 relative overflow-hidden"
    >
      {/* Fondo sutil con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.04]"
          style={{
            backgroundImage:
              "url('/water-management-agriculture-treatment.jpg')",
          }}
        />
        {/* Gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/30 to-white" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center items-center gap-2">
            <Award className="h-6 w-6 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
              Nuestro Equipo
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Expertos Comprometidos con tu Éxito
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aprende de profesionales certificados con años de experiencia en el
            sector agrícola
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <Card
              key={teacher.id}
              className="overflow-hidden hover:shadow-xl transition-all border-0 shadow-md bg-white group"
            >
              <div className="relative h-72 overflow-hidden bg-emerald-100">
                <img
                  src={teacher.image || "/placeholder.svg"}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    {teacher.name}
                  </h3>
                  <p className="text-sm text-emerald-600 font-semibold">
                    {teacher.title}
                  </p>
                  <Badge className="bg-emerald-100 text-emerald-800">
                    {teacher.specialty}
                  </Badge>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {teacher.bio}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-emerald-600">
                      {teacher.courses}
                    </p>
                    <p className="text-xs text-gray-600">Cursos</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-emerald-600">
                      {teacher.students}
                    </p>
                    <p className="text-xs text-gray-600">Estudiantes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
