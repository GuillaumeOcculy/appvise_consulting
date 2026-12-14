import type { Metadata } from 'next'
import HomeSections from '@/components/sections/HomeSections'
import StyleBar from '@/components/layout/StyleBar'

// Page cachée : l'accueil dans le style A « Papier » (tout clair, l'appel final
// et le pied de page restent sombres). Voir src/lib/style-previews.ts.
export const metadata: Metadata = {
  title: 'Style A · Papier',
  robots: { index: false, follow: false },
}

export default function StylePapierPage() {
  return (
    <>
      <div className="style-papier">
        <HomeSections />
      </div>
      <StyleBar current="papier" />
    </>
  )
}
