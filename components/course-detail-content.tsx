"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown } from "lucide-react"

const courseData: Record<number, any> = {
  1: {
    title: "Manejo técnico y fitosanitario de aguacate",
    description:
      "Aprende las mejores prácticas en el cultivo y protección de aguacate con técnicas modernas y sostenibles. Este curso intensivo te preparará para optimizar tu producción.",
    instructor: {
      name: "Dr. Carlos Mendoza",
      specialties: ["Fitosanitaria", "Cultivo de Aguacate", "Sostenibilidad"],
    },
    syllabus: [
      {
        module: "Módulo 1: Fundamentos del Aguacate",
        topics: ["Historia y tipos de aguacate", "Requerimientos agroecológicos", "Selección de variedades"],
      },
      {
        module: "Módulo 2: Propagación y Establecimiento",
        topics: ["Técnicas de injerto", "Preparación del terreno", "Densidad de plantación óptima"],
      },
      {
        module: "Módulo 3: Manejo Agronómico",
        topics: ["Sistemas de riego", "Manejo de suelo", "Nutrición de plantas"],
      },
      {
        module: "Módulo 4: Sanidad Vegetal",
        topics: ["Plagas principales", "Enfermedades comunes", "Control integrado"],
      },
      {
        module: "Módulo 5: Cosecha y Poscosecha",
        topics: ["Criterios de madurez", "Técnicas de recolección", "Almacenamiento y distribución"],
      },
    ],
    includes: [
      "Acceso a plataforma virtual de por vida",
      "Material didáctico completo (PDF + videos)",
      "Certificado oficial de AgroTlali",
      "Acceso a grupo exclusivo de WhatsApp",
      "Sesiones en vivo mensuales con el instructor",
      "Soporte técnico por email",
    ],
  },
  2: {
    title: "Elaboración de bioinsumos agrícolas",
    description:
      "Técnicas sostenibles para crear biofertilizantes y bioinsecticidas caseros. Aprende a producir tus propios insumos de calidad comercial.",
    instructor: {
      name: "Ing. María González",
      specialties: ["Bioinsumos", "Agricultura Orgánica", "Sostenibilidad"],
    },
    syllabus: [
      {
        module: "Módulo 1: Introducción a los Bioinsumos",
        topics: ["Conceptos fundamentales", "Ventajas vs insumos químicos", "Marco regulatorio"],
      },
      {
        module: "Módulo 2: Biofertilizantes",
        topics: ["Compostaje avanzado", "Lombricomposta", "Microorganismos benéficos"],
      },
      {
        module: "Módulo 3: Bioinsecticidas Naturales",
        topics: ["Preparados a base de plantas", "Hongos entomopatógenos", "Bacterias benéficas"],
      },
      {
        module: "Módulo 4: Producción a Escala",
        topics: ["Equipos necesarios", "Costos de producción", "Comercialización"],
      },
    ],
    includes: [
      "Acceso a plataforma virtual de por vida",
      "Recetas y fórmulas exclusivas",
      "Certificado oficial de AgroTlali",
      "Grupo exclusivo de WhatsApp",
      "Consultoría personalizada (1 sesión)",
      "Actualizaciones continuas del material",
    ],
  },
}

export function CourseDetailContent({ courseId }: { courseId: number }) {
  const course = courseData[courseId]
  const [expandedModule, setExpandedModule] = useState<string | null>(null)

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Curso no encontrado</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
        <p className="text-lg text-gray-600">{course.description}</p>
      </div>

      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
        <CardContent className="pt-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2">Tu Instructor</h3>
          <p className="text-emerald-700 font-semibold">{course.instructor.name}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {course.instructor.specialties.map((spec: string) => (
              <Badge key={spec} className="bg-emerald-600 text-white">
                {spec}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">¿Qué incluye este curso?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.includes.map((item: string, idx: number) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-600 mt-2 flex-shrink-0" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Temario Completo</h2>
        <div className="space-y-3">
          {course.syllabus.map((module: any, idx: number) => (
            <button
              key={idx}
              onClick={() => setExpandedModule(expandedModule === module.module ? null : module.module)}
              className="w-full text-left"
            >
              <Card
                className={`cursor-pointer transition-all ${
                  expandedModule === module.module ? "border-emerald-600 bg-emerald-50" : "hover:border-emerald-200"
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{module.module}</h3>
                    <ChevronDown
                      className={`h-5 w-5 text-gray-600 transition-transform ${
                        expandedModule === module.module ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {expandedModule === module.module && (
                    <div className="mt-4 space-y-2 pt-4 border-t border-gray-200">
                      {module.topics.map((topic: string, topicIdx: number) => (
                        <div key={topicIdx} className="flex items-start gap-2 text-gray-700 text-sm">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
