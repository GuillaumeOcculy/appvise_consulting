import type { Metadata } from 'next'
import { Spectral } from 'next/font/google'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'
import LettreHero from '@/components/styles/LettreHero'
import '@/styles/styles-clairs.css'

// Page cachée : l'accueil dans le style 4 · Lettre, avec son propre haut de page.
// Voir src/lib/style-previews.ts et src/styles/styles-clairs.css.
export const metadata: Metadata = {
  title: 'Style 4 · Lettre',
  robots: { index: false, follow: false },
}

const spectral = Spectral({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-lettre' })

export default function StyleLettrePage() {
  return (
    <>
      <div className={`style-clair style-lettre ${spectral.variable}`}>
        <HomeSections hero={<LettreHero />} />
      </div>
      <StyleBar current="lettre" />
    </>
  )
}
