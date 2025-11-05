"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const reviewsData: Record<number, any> = {
  1: [
    {
      id: 1,
      name: "Roberto Martínez",
      role: "Agricultor, Michoacán",
      rating: 5,
      comment:
        "Excelente curso. Aprendí técnicas que me han aumentado mi producción de aguacate en un 30%. El instructor explica con claridad y los materiales están muy bien organizados.",
      avatar: "RM",
    },
    {
      id: 2,
      name: "Patricia Ruiz",
      role: "Dueña de huerto, Jalisco",
      rating: 5,
      comment:
        "Lo mejor del curso fue el acceso al grupo de WhatsApp. Resuelven todas mis dudas rápidamente. Ya recomendé el curso a 3 amigos.",
      avatar: "PR",
    },
    {
      id: 3,
      name: "Diego López",
      role: "Técnico Agrónomo, Nayarit",
      rating: 4,
      comment:
        "Muy completo. Hubiera preferido más sesiones prácticas de campo, pero en general fue muy valioso. Vale totalmente la pena.",
      avatar: "DL",
    },
  ],
  2: [
    {
      id: 1,
      name: "Laura Sánchez",
      role: "Emprendedora, CDMX",
      rating: 5,
      comment:
        "Comencé a vender mis bioinsumos después de este curso. Tengo 15 clientes regulares. Muy recomendado para emprendedores.",
      avatar: "LS",
    },
    {
      id: 2,
      name: "Miguel Flores",
      role: "Productor orgánico, Guanajuato",
      rating: 5,
      comment:
        "La información sobre lombricomposta fue revolucionaria para mí. Mis costos bajaron significativamente y mejoré la calidad del suelo.",
      avatar: "MF",
    },
    {
      id: 3,
      name: "Sofía García",
      role: "Estudiante de Agronomía, Veracruz",
      rating: 5,
      comment:
        "Perfecto para aprender desde cero. Las recetas son claras y el material es muy práctico. Ya estoy implementando todo en mi pequeño proyecto.",
      avatar: "SG",
    },
  ],
}

export function CourseReviews({ courseId }: { courseId: number }) {
  const reviews = reviewsData[courseId]

  if (!reviews) return null

  return (
    <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16 mt-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lo que dicen nuestros estudiantes</h2>
          <p className="text-lg text-gray-600">Reseñas verificadas de alumnos que ya tomaron este curso</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review: any) => (
            <Card key={review.id} className="border-emerald-200 hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-6 text-sm leading-relaxed">"{review.comment}"</p>

                {/* Student info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
