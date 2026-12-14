// Aperçus de style : l'accueil montré dans chacun des styles proposés, pour
// recueillir des avis avant de trancher. Ce sont des pages cachées : aucun lien
// n'y mène depuis le site, elles sont absentes du sitemap et exclues des moteurs
// de recherche. /styles en est l'index (une vignette et un bouton par style) ;
// une barre (StyleBar) permet ensuite de passer d'un style à l'autre.
//
//   A · Papier         tout clair ; l'appel final et le pied de page restent sombres
//   B · Jour et nuit   le style en ligne : haut sombre, corps clair
//   C · Nuit éclairée  fond sombre conservé, les cartes passent en clair
//   Ancien style       le site tout sombre d'avant (référence pour un retour arrière)
//
// Les styles eux-mêmes sont dans globals.css (« Tones » et « Aperçus de style »).
// Les vignettes (public/images/styles) sont des captures de l'accueil : à refaire
// si l'accueil change.
export const STYLES_INDEX_PATH = '/styles'

export const stylePreviews = [
  {
    id: 'papier',
    short: 'A',
    rest: ' · Papier',
    href: '/style-papier',
    description: 'Tout clair, du haut en bas de la page.',
    cta: 'Voir le style A',
    image: '/images/styles/style-papier.webp',
  },
  {
    id: 'jour-et-nuit',
    short: 'B',
    rest: ' · Jour et nuit',
    href: '/style-jour-et-nuit',
    description: 'Haut de page sombre, contenu sur fond clair.',
    cta: 'Voir le style B',
    image: '/images/styles/style-jour-et-nuit.webp',
  },
  {
    id: 'nuit-eclairee',
    short: 'C',
    rest: ' · Nuit éclairée',
    href: '/style-nuit-eclairee',
    description: 'Fond sombre, encadrés clairs.',
    cta: 'Voir le style C',
    image: '/images/styles/style-nuit-eclairee.webp',
  },
  {
    id: 'sombre',
    short: 'Ancien',
    rest: ' style',
    href: '/style-sombre',
    description: 'Tout sombre. Le site d\'avant, pour comparer.',
    cta: 'Voir l\'ancien style',
    image: '/images/styles/style-sombre.webp',
  },
] as const

export type StylePreviewId = (typeof stylePreviews)[number]['id']

// L'accueil, ou l'un de ses aperçus : même page, même hero en haut.
export function isHomePage(pathname: string): boolean {
  return pathname === '/' || stylePreviews.some((style) => style.href === pathname)
}

// Seul le style A a une barre de navigation claire : le logo y passe en encre.
export function hasLightNav(pathname: string): boolean {
  return pathname === '/style-papier'
}
