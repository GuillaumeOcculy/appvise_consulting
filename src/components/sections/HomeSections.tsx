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
// les aperçus de style, qui montrent la même page dans un autre style
// (src/lib/style-previews.ts). L'appel final doit rester le dernier bloc :
// le style A le repère ainsi pour le garder sombre.
// Ordre : problème → ce qui s'automatise → méthode → garantie (avec bouton) → preuves
// (avis, missions, bouton) → crédibilité (références, badges) → objections → à propos → appel.
// `hero` : un aperçu de style peut remplacer le haut de page par le sien
// (les cinq styles clairs, src/components/styles). L'accueil garde HeroSection.
export default function HomeSections({ hero }: { hero?: React.ReactNode }) {
  return (
    <>
      {hero ?? <HeroSection />}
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
