import type { Metadata } from 'next'
import StyleBar from '@/components/layout/StyleBar'
import { HeroSemaine } from '@/components/accueil-clair/Heroes'
import AccueilClairSections from '@/components/accueil-clair/Sections'
import '@/styles/accueil-clair.css'

// Page cachée : l'accueil réécrit dans le style 1 · Semaine (série 2 des aperçus clairs).
// Voir src/lib/style-previews.ts et src/styles/accueil-clair.css.
export const metadata: Metadata = {
  title: 'Style 1 · Semaine',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <div className="accueil-clair ac-semaine">
        <HeroSemaine />
        <AccueilClairSections />
      </div>
      <StyleBar current="semaine" />
    </>
  )
}
