"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  AlertCircle,
} from "lucide-react";

const upcomingCourses = [
  {
    id: 1,
    title: "Curso de Avicultura",
    image: "/poultry-farm-agriculture.jpg",
    nextDate: "01 de Diciembre",
    urgency: "¡Últimos 2 lugares!",
    instructor: "Ing. Roberto Fernández",
    spots: 2,
    price: "$499",
  },
  {
    id: 2,
    title: "Cultivo de Pitahaya",
    image: "/pitahaya-dragon-fruit-plantation.jpg",
    nextDate: "05 de Diciembre",
    urgency: "4 lugares disponibles",
    instructor: "Dr. Luis Alejandro Salazar",
    spots: 4,
    price: "$449",
  },
  {
    id: 3,
    title: "Lombricomposta Avanzada",
    image: "/vermicomposting-earthworms-organic.jpg",
    nextDate: "10 de Diciembre",
    urgency: "8 lugares disponibles",
    instructor: "Ing. María García",
    spots: 8,
    price: "$399",
  },
  {
    id: 4,
    title: "Hidroponía NFT",
    image: "/hydroponics-nft-system-greenhouse.jpg",
    nextDate: "12 de Diciembre",
    urgency: "Abierto",
    instructor: "Dra. Ana Martínez",
    spots: 15,
    price: "$549",
  },
  {
    id: 5,
    title: "Manejo de Aguacate",
    image: "/avocado-tree-plantation-harvest.jpg",
    nextDate: "15 de Diciembre",
    urgency: "Abierto",
    instructor: "Dr. Luis Alejandro Salazar",
    spots: 20,
    price: "$479",
  },
];

export function UpcomingCoursesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <section
      id="proximos-cursos"
      className="w-full py-20 md:py-28 relative overflow-hidden"
    >
      {/* Fondo con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.08]"
          style={{
            backgroundImage: "url('/vermicomposting-earthworms-organic.jpg')",
          }}
        />
        {/* Gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Próximos Cursos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fechas confirmadas. Encuentra el curso perfecto para tu horario y
            nivel
          </p>
        </div>

        <div className="relative">
          {/* Botones de navegación */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur hover:bg-white p-2 rounded-full shadow-lg transition"
            >
              <ChevronLeft className="h-6 w-6 text-emerald-600" />
            </button>
          )}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur hover:bg-white p-2 rounded-full shadow-lg transition"
            >
              <ChevronRight className="h-6 w-6 text-emerald-600" />
            </button>
          )}

          {/* Carrusel */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 px-12 md:px-0"
            style={{ scrollBehavior: "smooth" }}
          >
            {upcomingCourses.map((course) => (
              <Card
                key={course.id}
                className="flex-shrink-0 w-full md:w-96 overflow-hidden hover:shadow-xl transition-all cursor-pointer group border-emerald-100"
              >
                {/* Imagen del curso */}
                <div className="relative overflow-hidden bg-gray-200 h-56">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {course.spots <= 2 && (
                    <div className="absolute top-4 right-4 flex gap-1 items-center bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      <AlertCircle className="h-4 w-4" />
                      {course.urgency}
                    </div>
                  )}
                </div>

                <CardContent className="pt-6 space-y-4">
                  {/* Título */}
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition">
                    {course.title}
                  </h3>

                  {/* Próxima fecha */}
                  <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                    <Clock className="h-5 w-5" />
                    {course.nextDate}
                  </div>

                  {/* Instructor */}
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Con:</span>{" "}
                    {course.instructor}
                  </p>

                  {/* Lugares disponibles */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    {course.spots} lugares disponibles
                  </div>

                  {/* Botones de acción */}
                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <span className="text-2xl font-bold text-emerald-600">
                      {course.price}
                    </span>
                    <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition">
                      COMPRAR
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
