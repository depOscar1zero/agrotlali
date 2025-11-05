"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock } from "lucide-react"

const courseData: Record<number, any> = {
  1: {
    price: 650,
    duration: "8 semanas",
    level: "Intermedio",
    students: 234,
    dates: [
      { id: 1, date: "15 Enero", spots: 12 },
      { id: 2, date: "5 Febrero", spots: 8 },
      { id: 3, date: "20 Febrero", spots: 15 },
    ],
  },
  2: {
    price: 399,
    duration: "6 semanas",
    level: "Básico",
    students: 189,
    dates: [
      { id: 1, date: "10 Enero", spots: 5 },
      { id: 2, date: "25 Enero", spots: 10 },
      { id: 3, date: "15 Febrero", spots: 20 },
    ],
  },
}

export function CourseSidebar({ courseId }: { courseId: number }) {
  const course = courseData[courseId]
  const [selectedDate, setSelectedDate] = useState(course?.dates[0]?.id || 1)

  if (!course) return null

  return (
    <div className="sticky top-24 space-y-4">
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-emerald-400 to-teal-600 h-48 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-4xl mb-2">🎬</div>
            <p className="font-semibold">Video del Curso</p>
            <p className="text-sm opacity-90">1:30 minutos</p>
          </div>
        </div>
      </Card>

      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
        <CardContent className="pt-6">
          <p className="text-gray-600 text-sm mb-1">Precio del curso</p>
          <p className="text-4xl font-bold text-emerald-600">${course.price}</p>
          <p className="text-gray-500 text-xs mt-2">MXN (pesos mexicanos)</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Fechas Disponibles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {course.dates.map((dateOption: any) => (
            <button
              key={dateOption.id}
              onClick={() => setSelectedDate(dateOption.id)}
              className={`w-full p-3 rounded-lg border-2 transition text-left ${
                selectedDate === dateOption.id
                  ? "border-emerald-600 bg-emerald-50"
                  : "border-gray-200 hover:border-emerald-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900">{dateOption.date}</span>
                <Badge className={dateOption.spots <= 8 ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                  {dateOption.spots} lugares
                </Badge>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6 space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="h-5 w-5 text-emerald-600" />
            <span className="text-sm">{course.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Users className="h-5 w-5 text-emerald-600" />
            <span className="text-sm">{course.students} estudiantes</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Badge className="bg-blue-100 text-blue-800">{course.level}</Badge>
          </div>
        </CardContent>
      </Card>

      <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-lg font-bold">
        Inscribirme Ahora
      </Button>

      <Button
        variant="outline"
        className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
      >
        Descargar Temario (PDF)
      </Button>
    </div>
  )
}
