import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import AutomationExamples from '@/components/sections/AutomationExamples'
import TrustBar from '@/components/sections/TrustBar'
import CaseStudyCards from '@/components/sections/CaseStudyCards'
import ClientLogos from '@/components/sections/ClientLogos'
import Testimonials from '@/components/sections/Testimonials'
import InlineCTA from '@/components/sections/InlineCTA'
import HonestySection from '@/components/sections/HonestySection'
import MethodTimeline from '@/components/sections/MethodTimeline'
import GuaranteeBlock from '@/components/sections/GuaranteeBlock'
import CTASection from '@/components/sections/CTASection'
import AboutSection from '@/components/sections/AboutSection'

// Les sections de l'accueil, dans l'ordre. Utilisées par l'accueil (/) et par
// /style-sombre, qui montre la même page dans l'ancien style tout sombre.
// Ordre : problème → ce qui s'automatise → méthode → garantie (avec bouton) → preuves
// (avis, missions, bouton) → crédibilité (références, badges) → objections → à propos → appel.
export default function HomeSections() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <AutomationExamples />
      <MethodTimeline />
      <GuaranteeBlock />
      <Testimonials />
      <CaseStudyCards />
      <InlineCTA />
      <ClientLogos />
      <TrustBar />
      <HonestySection />
      <AboutSection />
      <CTASection />
    </>
  )
}
