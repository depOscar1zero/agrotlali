import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { UpcomingCoursesSection } from "@/components/upcoming-courses-section"
import { TrustSection } from "@/components/trust-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { WebinarLeadMagnet } from "@/components/webinar-lead-magnet"
import { WebinarsSection } from "@/components/webinars-section"
import { TeachersSection } from "@/components/teachers-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full relative min-h-screen">
      {/* Fondo general sutil con patrón agrícola */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.02]"
          style={{
            backgroundImage: "url('/avocado-tree-plantation-harvest.jpg')",
          }}
        />
        {/* Gradiente muy sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/30 via-white to-teal-50/30" />
      </div>
      
      <Header />
      <HeroSection />
      <UpcomingCoursesSection />
      <TrustSection />
      <TestimonialsSection />
      <WebinarLeadMagnet />
      <WebinarsSection />
      <TeachersSection />
      <CTASection />
      <Footer />
    </main>
  )
}
