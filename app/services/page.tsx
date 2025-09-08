import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesHeroSection } from "@/components/services-hero-section"
import { ServicesGridSection } from "@/components/services-grid-section"
import { ServicesBenefitsSection } from "@/components/services-benefits-section"
import { ServicesProcessSection } from "@/components/services-process-section"
import { ServicesCtaSection } from "@/components/services-cta-section"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <Header />
      <main>
        <ServicesHeroSection />
        <ServicesGridSection />
        <ServicesBenefitsSection />
        <ServicesProcessSection />
        <ServicesCtaSection />
      </main>
      <Footer />
    </div>
  )
}
