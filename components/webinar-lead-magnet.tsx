"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Zap, Mail } from "lucide-react"

export function WebinarLeadMagnet() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="w-full py-20 md:py-28 relative overflow-hidden">
      {/* Imagen de fondo de agricultura */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/vermicomposting-earthworms-organic.jpg')",
            transform: "scale(1.1)",
          }}
        />
        {/* Overlay con gradiente para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/85 via-emerald-600/80 to-teal-700/85" />
        {/* Overlay adicional para suavizar */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-300 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <Card className="max-w-2xl mx-auto border-0 bg-white/95 backdrop-blur shadow-2xl">
          <CardContent className="pt-12 space-y-8">
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <Zap className="h-8 w-8 text-emerald-600" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Webinar Gratuito: El Futuro de la Agricultura
              </h2>
              <p className="text-lg text-gray-600">
                Descubre las tendencias 2024 en agricultura sostenible. Registro inmediato, sin compromiso.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="Tu correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 bg-gray-50 border-gray-200 text-base"
                  />
                </div>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 font-semibold">
                  {submitted ? "¡Confirmado!" : "Registrarme Gratis"}
                </Button>
              </div>
              {submitted && (
                <p className="text-sm text-emerald-600 font-medium text-center">
                  Revisa tu correo para detalles del webinar
                </p>
              )}
            </form>

            <div className="text-center text-sm text-gray-500">
              Fecha: 20 de Diciembre | Duración: 90 minutos | Instructor: Dr. Luis Alejandro Salazar
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
