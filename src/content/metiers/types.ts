import type { GestionScreen } from '@/components/sections/GestionShowcase'

// Contenu d'une page métier. La mise en page est commune (src/components/metier/MetierPage.tsx) ;
// chaque page a son fichier, avec ses propres mots.
//
// Règles de texte (demande de Guillaume, 23/12/2026) :
// - des phrases courtes, « vous », les mots du métier, pas de tiret cadratin ;
// - jamais « IA », « automatisation », « workflow », « agent » ni « robot », même dans les questions ;
// - aucun prix de prestation, aucune promesse chiffrée, aucun faux avis ;
// - ne jamais laisser entendre que c'est leur faute : ces tâches ne sont pas leur métier ;
// - la page se comprend seule, sans avoir vu une vidéo ni reçu un mail ;
// - un problème, ce qu'il coûte, puis la solution (demande du 24/12/2026) : un visiteur qui ne voit
//   pas ce que sa façon de faire lui coûte ne voit pas pourquoi en changer ;
// - on critique la méthode (le cahier, les messages), jamais la personne. Ce qu'on suppose se dit
//   avec « peut-être » : on n'affirme pas que le visiteur perd des clients ;
// - si on peut échanger deux pages sans que cela se voie, elles sont ratées.

// Un site montré en exemple. Les captures sont dans `public/images/sites/<folder>/` :
// `<id>-ordinateur.webp` (1280×800) et `<id>-telephone.webp` (600×1022).
export type MetierSite = {
  id: string
  title: string
  what: string
  alt: string
  // Texte de la barre d'adresse dessinée. Jamais une adresse réelle : ces sites sont des exemples.
  address: string
}

// Un onglet par métier, au moins trois exemples dans chacun.
export type MetierTrade = { id: string; tab: string; sites: MetierSite[] }

type Item = { what: string; gain: string }

export type MetierContent = {
  // Adresse de la page. La déclarer aussi dans src/lib/booking.ts, src/lib/metiers.ts,
  // src/app/sitemap.ts et le pied de page.
  path: string
  // Dossier des captures, sous `public/images/sites/`.
  folder: string
  meta: { title: string; description: string }
  hero: { eyebrow: string; title: string; accent: string; text: string }
  showcase: { label: string; trades: MetierTrade[] }
  daily: {
    title: string
    text: string
    // `body` raconte la scène, `cost` dit ce qu'elle coûte : au client, à la journée, à la marchandise.
    situations: { title: string; body: string; cost: string }[]
    closing: { before: string; accent: string; after: string }
  }
  sides: {
    title: string
    text: string
    clients: { title: string; items: Item[] }
    you: { title: string; items: Item[] }
    closing: { before: string; accent: string }
  }
  gestion: { title: string; text: string; label: string; screens: GestionScreen[] }
  proof: { title: string; text: string }
  method: { title: string; steps: { title: string; body: string }[] }
  faq: { q: string; a: string }[]
  final: { title: string; text: string; note: string }
}
