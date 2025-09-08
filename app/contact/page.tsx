import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactHeroSection } from "@/components/contact-hero-section"
import { ContactInfoSection } from "@/components/contact-info-section"
import { ContactFormSection } from "@/components/contact-form-section"
import { ContactMapSection } from "@/components/contact-map-section"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <Header />
      <main>
        <ContactHeroSection />
        <ContactInfoSection />
        <ContactFormSection />
        <ContactMapSection />
      </main>
      <Footer />
    </div>
  )
}
