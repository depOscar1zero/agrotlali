"use client"

import { useState } from "react"
import { Menu, X, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-200/50 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/70 shadow-sm">
      {/* Fondo sutil con patrón de hojas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/plant-resistance-natural-pest-control.jpg')",
            transform: "scale(1.2)",
          }}
        />
      </div>
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 relative z-10">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600">
            <Sprout className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-emerald-900">AgroTlali</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#cursos" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
            Cursos
          </a>
          <a href="#webinars" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
            Webinars
          </a>
          <a href="#profesores" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
            Profesores
          </a>
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Contactar</Button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white border-b md:hidden">
            <div className="flex flex-col gap-4 p-4">
              <a href="#cursos" className="text-sm font-medium text-gray-700">
                Cursos
              </a>
              <a href="#webinars" className="text-sm font-medium text-gray-700">
                Webinars
              </a>
              <a href="#profesores" className="text-sm font-medium text-gray-700">
                Profesores
              </a>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">Contactar</Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
