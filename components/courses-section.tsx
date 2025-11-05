"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Clock } from "lucide-react";

const courses = [
  {
    id: 1,
    category: "Agricultura",
    title: "Manejo técnico y fitosanitario de aguacate",
    description:
      "Aprende las mejores prácticas en el cultivo y protección de aguacate con técnicas modernas.",
    students: 234,
    duration: "8 semanas",
    level: "Intermedio",
    price: "$499",
    image: "/avocado-tree-plantation-harvest.jpg",
  },
  {
    id: 2,
    category: "Agricultura",
    title: "Elaboración de bioinsumos agrícolas",
    description:
      "Técnicas sostenibles para crear biofertilizantes y bioinsecticidas caseros.",
    students: 189,
    duration: "6 semanas",
    level: "Básico",
    price: "$399",
    image: "/vermicomposting-earthworms-organic.jpg",
  },
  {
    id: 3,
    category: "Agricultura",
    title: "Diseño de soluciones nutritivas",
    description:
      "Domina la hidroponia y fertiriego con diseños personalizados para cada cultivo.",
    students: 156,
    duration: "10 semanas",
    level: "Avanzado",
    price: "$599",
    image: "/hydroponics-nft-system-greenhouse.jpg",
  },
  {
    id: 4,
    category: "Pecuario",
    title: "Transformación de la leche",
    description:
      "Producción de derivados lácteos con estándares de calidad comercial.",
    students: 98,
    duration: "7 semanas",
    level: "Intermedio",
    price: "$449",
    image: "/poultry-farm-agriculture.jpg",
  },
  {
    id: 5,
    category: "Agricultura",
    title: "Manejo integrado de frambuesa",
    description:
      "Cultivo especializado de frambuesa con enfoque en calidad y rendimiento.",
    students: 142,
    duration: "8 semanas",
    level: "Intermedio",
    price: "$499",
    image: "/pitahaya-dragon-fruit-plantation.jpg",
  },
  {
    id: 6,
    category: "Agricultura",
    title: "Control de plagas y enfermedades",
    description:
      "Estrategias MIP para proteger cultivos de forma eficiente y sostenible.",
    students: 267,
    duration: "6 semanas",
    level: "Básico",
    price: "$349",
    image: "/plant-resistance-natural-pest-control.jpg",
  },
];

export function CoursesSection() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const categories = ["Todos", "Agricultura", "Pecuario"];

  const filteredCourses =
    selectedCategory === "Todos"
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Básico":
        return "bg-green-100 text-green-800";
      case "Intermedio":
        return "bg-blue-100 text-blue-800";
      case "Avanzado":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section
      id="cursos"
      className="w-full py-20 md:py-28 relative overflow-hidden"
    >
      {/* Fondo sutil con imagen de agricultura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: "url('/hydroponics-nft-system-greenhouse.jpg')",
          }}
        />
        {/* Patrón de fondo adicional */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-transparent to-teal-50/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center items-center gap-2">
            <BookOpen className="h-6 w-6 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
              Catálogo de Cursos
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Cursos Especializados en Agricultura
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Desarrolla tus habilidades con nuestros programas diseñados por
            expertos del sector
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden hover:shadow-xl transition-all hover:border-emerald-200 cursor-pointer group border-0 shadow-md"
            >
              {/* Imagen destacada del curso */}
              <div className="relative overflow-hidden bg-gray-200 h-48">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-emerald-600 text-white">
                    {course.category}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <CardHeader className="pt-6">
                <CardTitle className="text-xl group-hover:text-emerald-600 transition line-clamp-2">
                  {course.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm line-clamp-2">{course.description}</p>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    {course.students} estudiantes
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <Badge className={getLevelColor(course.level)}>
                    {course.level}
                  </Badge>
                  <span className="text-2xl font-bold text-emerald-600">
                    {course.price}
                  </span>
                </div>

                <Button
                  onClick={() =>
                    (window.location.href = `/course/${course.id}`)
                  }
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition"
                >
                  COMPRAR
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
