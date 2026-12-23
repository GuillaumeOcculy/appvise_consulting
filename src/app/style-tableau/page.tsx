import type { Metadata } from 'next'
import StyleBar from '@/components/layout/StyleBar'
import { HeroTableau } from '@/components/accueil-clair/Heroes'
import AccueilClairSections from '@/components/accueil-clair/Sections'
import '@/styles/accueil-clair.css'

// Page cachée : l'accueil réécrit dans le style 2 · Tableau (série 2 des aperçus clairs).
// Voir src/lib/style-previews.ts et src/styles/accueil-clair.css.
export const metadata: Metadata = {
  title: 'Style 2 · Tableau',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <div className="accueil-clair ac-tableau">
        <HeroTableau />
        <AccueilClairSections />
      </div>
      <StyleBar current="tableau" />
    </>
  )
}
