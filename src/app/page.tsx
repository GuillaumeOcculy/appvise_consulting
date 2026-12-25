import { HeroTableau } from '@/components/accueil-clair/Heroes'
import AccueilClairSections from '@/components/accueil-clair/Sections'
import { createMetadata } from '@/lib/metadata'
import '@/styles/accueil-clair.css'

export const metadata = {
  ...createMetadata({
    title: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et dirigeants',
    description: 'J\'automatise ce qui se répète dans votre activité, avec ou sans IA. Un seul interlocuteur, du diagnostic gratuit à la livraison, et un seul critère de succès : que vous utilisiez encore l\'outil dans 6 mois.',
    path: '',
  }),
  title: { absolute: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et dirigeants' },
}

// L'accueil, dans le style 6 choisi le 23/12/2026 : le tableau en haut, la
// semaine avant / après plus bas (src/components/accueil-clair).
export default function HomePage() {
  return (
    <div className="accueil-clair ac-recommande">
      <HeroTableau tone="light" />
      <AccueilClairSections demo />
    </div>
  )
}
