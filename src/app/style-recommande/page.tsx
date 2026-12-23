import type { Metadata } from 'next'
import StyleBar from '@/components/layout/StyleBar'
import { HeroTableau } from '@/components/accueil-clair/Heroes'
import AccueilClairSections from '@/components/accueil-clair/Sections'
import '@/styles/accueil-clair.css'

// Page cachée : l'accueil réécrit dans le style 6, série 2 des aperçus clairs : le haut du 2, l'avant/après du 3 plus bas.
// Voir src/lib/style-previews.ts et src/styles/accueil-clair.css.
export const metadata: Metadata = {
  title: 'Style 6 · Recommandé',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <div className="accueil-clair ac-recommande">
        <HeroTableau tone="light" />
        <AccueilClairSections demo />
      </div>
      <StyleBar current="recommande" />
    </>
  )
}
