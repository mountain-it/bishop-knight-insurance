import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LeadershipHeroSection } from "@/components/leadership-hero-section"
import { ExecutiveTeamSection } from "@/components/executive-team-section"
import { LeadershipValuesSection } from "@/components/leadership-values-section"
import { LeadershipCtaSection } from "@/components/leadership-cta-section"

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <Header />
      <main>
        <LeadershipHeroSection />
        <ExecutiveTeamSection />
        <LeadershipValuesSection />
        <LeadershipCtaSection />
      </main>
      <Footer />
    </div>
  )
}
