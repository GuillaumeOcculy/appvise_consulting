import type { Metadata } from 'next'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'

// Page cachée : l'accueil dans le style C « Nuit éclairée » (fond sombre
// conservé, les cartes passent en clair). Voir src/lib/style-previews.ts.
export const metadata: Metadata = {
  title: 'Style C · Nuit éclairée',
  robots: { index: false, follow: false },
}

export default function StyleNuitEclaireePage() {
  return (
    <>
      <div className="style-nuit-eclairee">
        <HomeSections />
      </div>
      <StyleBar current="nuit-eclairee" />
    </>
  )
}
