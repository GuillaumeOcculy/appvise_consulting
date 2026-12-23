import type { Metadata } from 'next'
import { Libre_Franklin } from 'next/font/google'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'
import RegistreHero from '@/components/styles/RegistreHero'
import '@/styles/styles-clairs.css'

// Page cachée : l'accueil dans le style 1 · Registre, avec son propre haut de page.
// Voir src/lib/style-previews.ts et src/styles/styles-clairs.css.
export const metadata: Metadata = {
  title: 'Style 1 · Registre',
  robots: { index: false, follow: false },
}

const franklin = Libre_Franklin({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-registre' })

export default function StyleRegistrePage() {
  return (
    <>
      <div className={`style-clair style-registre ${franklin.variable}`}>
        <HomeSections hero={<RegistreHero />} />
      </div>
      <StyleBar current="registre" />
    </>
  )
}
