import type { Metadata } from 'next'
import { Archivo, Red_Hat_Mono } from 'next/font/google'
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

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-calque' })
const mono = Red_Hat_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-calque-mono' })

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
