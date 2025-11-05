"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Calendar } from "lucide-react"

const webinars = [
  {
    id: 1,
    title: "Introducción al Cultivo de Pitahaya: Recomendaciones y Buenas Prácticas",
    thumbnail: "/pitahaya-cultivation-tropical-fruit.jpg",
    videoUrl: "https://www.youtube.com/watch?v=nc9VzhaDOE0",
    duration: "45 min",
    date: "Nov 2024",
    instructor: "Dr. Luis Alejandro Salazar",
  },
  {
    id: 2,
    title: "Inductores de Resistencia en Plantas | Protección Natural contra Plagas y Enfermedades",
    thumbnail: "/plant-resistance-natural-pest-control.jpg",
    videoUrl: "https://www.youtube.com/watch?v=0cDyFFjpcfo",
    duration: "60 min",
    date: "Nov 2024",
    instructor: "Ing. María García",
  },
  {
    id: 3,
    title: "El Futuro del Agua en el Campo: Tratamiento de Aguas Residuales para la Agricultura",
    thumbnail: "/water-management-agriculture-treatment.jpg",
    videoUrl: "https://www.youtube.com/watch?v=XhMeErS8Svo",
    duration: "55 min",
    date: "Dic 2024",
    instructor: "Ing. Roberto Fernández",
  },
]

export function WebinarsSection() {
  return (
    <section id="webinars" className="w-full py-20 md:py-28 relative overflow-hidden">
      {/* Fondo con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.06]"
          style={{
            backgroundImage: "url('/pitahaya-cultivation-tropical-fruit.jpg')",
          }}
        />
        {/* Gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-teal-50/50" />
        {/* Patrón de hojas decorativo animado */}
        <div className="absolute top-20 right-10 w-32 h-32 opacity-10">
          <div className="animate-float-leaf">
            <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-400">
              <path d="M50 20 Q30 40 20 60 Q30 70 50 80 Q70 70 80 60 Q70 40 50 20" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-20 left-10 w-24 h-24 opacity-10">
          <div className="animate-float-leaf" style={{ animationDelay: "1s" }}>
            <svg viewBox="0 0 100 100" className="w-full h-full text-teal-400">
              <path d="M50 20 Q30 40 20 60 Q30 70 50 80 Q70 70 80 60 Q70 40 50 20" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 opacity-[0.08]">
          <div className="animate-sway">
            <svg viewBox="0 0 100 100" className="w-full h-full text-green-400">
              <path d="M50 10 L60 40 L50 80 L40 40 Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center items-center gap-2">
            <Play className="h-6 w-6 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">Webinars en Vivo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Sesiones Educativas Exclusivas</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aprende directamente de expertos en sesiones interactivas y resuelve tus dudas en tiempo real
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {webinars.map((webinar) => (
            <Card key={webinar.id} className="overflow-hidden hover:shadow-xl transition-all group cursor-pointer border-0 shadow-md">
              <div className="relative overflow-hidden bg-gray-200 h-56">
                <img
                  src={webinar.thumbnail || "/placeholder.svg"}
                  alt={webinar.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-emerald-600/90 rounded-full p-4 shadow-lg">
                    <Play className="h-10 w-10 text-white fill-white" />
                  </div>
                </div>
                <Badge className="absolute top-4 right-4 bg-emerald-600 text-white font-semibold">{webinar.duration}</Badge>
              </div>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 leading-tight group-hover:text-emerald-600 transition line-clamp-2">
                    {webinar.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {webinar.date}
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Instructor:</span> {webinar.instructor}
                </p>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition">
                  COMPRAR
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
