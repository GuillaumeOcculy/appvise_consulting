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
import { createMetadata } from '@/lib/metadata'

export const metadata = {
  ...createMetadata({
    title: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et TPE',
    description: 'J\'automatise ce qui se répète dans votre activité, avec ou sans IA. Un seul interlocuteur, du diagnostic gratuit à la livraison, et un seul critère de succès : que vous utilisiez encore l\'outil dans 6 mois.',
    path: '',
  }),
  title: { absolute: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et TPE' },
}

// Ordre : problème → ce qui s'automatise → méthode → garantie (avec bouton) → preuves
// (avis, missions, bouton) → crédibilité (références, badges) → objections → à propos → appel.
export default function HomePage() {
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
