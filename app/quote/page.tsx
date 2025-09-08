import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuoteHeroSection } from "@/components/quote-hero-section"
import { QuoteFormSection } from "@/components/quote-form-section"
import { QuoteProcessSection } from "@/components/quote-process-section"

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <Header />
      <main>
        <QuoteHeroSection />
        <QuoteFormSection />
        <QuoteProcessSection />
      </main>
      <Footer />
    </div>
  )
}
