import type { Metadata } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'
import SemainierHero from '@/components/styles/SemainierHero'
import '@/styles/styles-clairs.css'

// Page cachée : l'accueil dans le style 2 · Semainier, avec son propre haut de page.
// Voir src/lib/style-previews.ts et src/styles/styles-clairs.css.
export const metadata: Metadata = {
  title: 'Style 2 · Semainier',
  robots: { index: false, follow: false },
}

const barlow = Barlow({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-semainier' })
const barlowCondensed = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-semainier-label' })

export default function StyleSemainierPage() {
  return (
    <>
      <div className={`style-clair style-semainier ${barlow.variable} ${barlowCondensed.variable}`}>
        <HomeSections hero={<SemainierHero />} />
      </div>
      <StyleBar current="semainier" />
    </>
  )
}
