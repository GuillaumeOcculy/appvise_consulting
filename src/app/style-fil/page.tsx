import type { Metadata } from 'next'
import StyleBar from '@/components/layout/StyleBar'
import { HeroFil } from '@/components/accueil-clair/Heroes'
import AccueilClairSections from '@/components/accueil-clair/Sections'
import '@/styles/accueil-clair.css'

// Page cachée : l'accueil réécrit dans le style 4 · Fil (série 2 des aperçus clairs).
// Voir src/lib/style-previews.ts et src/styles/accueil-clair.css.
export const metadata: Metadata = {
  title: 'Style 4 · Fil',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <div className="accueil-clair ac-fil">
        <HeroFil />
        <AccueilClairSections />
      </div>
      <StyleBar current="fil" />
    </>
  )
}
