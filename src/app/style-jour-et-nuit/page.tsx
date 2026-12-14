import type { Metadata } from 'next'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'

// Page cachée : l'accueil dans le style B « Jour et nuit », celui du site en
// ligne, avec la barre des aperçus en plus. Voir src/lib/style-previews.ts.
export const metadata: Metadata = {
  title: 'Style B · Jour et nuit',
  robots: { index: false, follow: false },
}

export default function StyleJourEtNuitPage() {
  return (
    <>
      <HomeSections />
      <StyleBar current="jour-et-nuit" />
    </>
  )
}
