import type { Metadata } from 'next'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'

// Page cachée : l'accueil dans l'ancien style tout sombre (avant « Jour et nuit »).
// Elle sert de référence si l'on veut revenir en arrière. Aucun lien n'y mène,
// elle est absente du sitemap et exclue des moteurs de recherche.
// Elle fait partie des aperçus de style (src/lib/style-previews.ts).
//
// Pour remettre tout le site dans ce style : ajouter la classe `style-sombre`
// sur <body> dans src/app/layout.tsx (voir « Tones » dans globals.css).
export const metadata: Metadata = {
  title: 'Ancien style (sombre)',
  robots: { index: false, follow: false },
}

export default function StyleSombrePage() {
  return (
    <>
      <div className="style-sombre">
        <HomeSections />
      </div>
      <StyleBar current="sombre" />
    </>
  )
}
