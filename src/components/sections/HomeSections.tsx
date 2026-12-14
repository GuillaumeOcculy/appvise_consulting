import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import AutomationExamples from '@/components/sections/AutomationExamples'
import CaseStudyCards from '@/components/sections/CaseStudyCards'
import Testimonials from '@/components/sections/Testimonials'
import MethodTimeline from '@/components/sections/MethodTimeline'
import GuaranteeBlock from '@/components/sections/GuaranteeBlock'
import CTASection from '@/components/sections/CTASection'
import AboutSection from '@/components/sections/AboutSection'

// Les sections de l'accueil, dans l'ordre. Utilisées par l'accueil (/) et par
// les aperçus de style, qui montrent la même page dans un autre style
// (src/lib/style-previews.ts). L'appel final doit rester le dernier bloc :
// le style A le repère ainsi pour le garder sombre.
// Ordre : problème → ce qui s'automatise → méthode → garantie (seul endroit où elle est
// détaillée, avec bouton) → preuves (avis, missions + bouton) → à propos (qui je suis,
// ce que je ne ferai pas, expérience passée) → appel. 9 sections : ne pas rallonger.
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
      <AboutSection />
      <CTASection />
    </>
  )
}
