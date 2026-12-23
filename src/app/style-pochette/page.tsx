import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'
import PochetteHero from '@/components/styles/PochetteHero'
import '@/styles/styles-clairs.css'

// Page cachée : l'accueil dans le style 3 · Pochette, avec son propre haut de page.
// Voir src/lib/style-previews.ts et src/styles/styles-clairs.css.
export const metadata: Metadata = {
  title: 'Style 3 · Pochette',
  robots: { index: false, follow: false },
}

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-pochette' })

export default function StylePochettePage() {
  return (
    <>
      <div className={`style-clair style-pochette ${archivo.variable}`}>
        <HomeSections hero={<PochetteHero />} />
      </div>
      <StyleBar current="pochette" />
    </>
  )
}
