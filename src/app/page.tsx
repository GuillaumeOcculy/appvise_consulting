import HomeSections from '@/components/sections/HomeSections'
import { createMetadata } from '@/lib/metadata'

export const metadata = {
  ...createMetadata({
    title: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et TPE',
    description: 'J\'automatise ce qui se répète dans votre activité, avec ou sans IA. Un seul interlocuteur, du diagnostic gratuit à la livraison, et un seul critère de succès : que vous utilisiez encore l\'outil dans 6 mois.',
    path: '',
  }),
  title: { absolute: 'Appvise Consulting — Intégrateur IA & automatisation pour indépendants et TPE' },
}

export default function HomePage() {
  return <HomeSections />
}
