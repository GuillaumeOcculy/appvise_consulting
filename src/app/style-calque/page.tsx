import type { Metadata } from 'next'
import { archivoCalque as archivo, redHatMono as mono } from '@/fonts/previews'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'
import CalqueHero from '@/components/styles/CalqueHero'
import '@/styles/styles-clairs.css'

// Page cachée : l'accueil dans le style 5 · Calque, avec son propre haut de page.
// Voir src/lib/style-previews.ts et src/styles/styles-clairs.css.
export const metadata: Metadata = {
  title: 'Style 5 · Calque',
  robots: { index: false, follow: false },
}


export default function StyleCalquePage() {
  return (
    <>
      <div className={`style-clair style-calque ${archivo.variable} ${mono.variable}`}>
        <HomeSections hero={<CalqueHero />} />
      </div>
      <StyleBar current="calque" />
    </>
  )
}
