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
// Décembre 2026, cinq propositions claires (groupe « clair »), chacune avec son
// propre haut de page (src/components/styles) et sa feuille (src/styles/styles-clairs.css) :
//
//   1 · Registre    papier ligné, marge rouge, colonnes de comptable
//   2 · Semainier   la semaine en colonnes d'un agenda de bureau, un signet corail
//   3 · Pochette    un grand aplat cobalt et la photo, comme une pochette de disque
//   4 · Lettre      une lettre à en-tête posée sur le bureau
//   5 · Calque      un plan de géomètre : calque quadrillé, cotes, cartouche
//
// Les styles A, B, C et l'ancien sont dans globals.css (« Tones » et « Aperçus de style »).
// Les vignettes (public/images/styles) sont des captures de l'accueil : à refaire
// si l'accueil change.
export const STYLES_INDEX_PATH = '/styles'

// group « clair2 » : la deuxième série claire (textes réécrits, src/components/accueil-clair,
// src/styles/accueil-clair.css) ; « clair » : la première série de décembre 2026 ;
// « avant » : les aperçus précédents, gardés pour comparer.
export const stylePreviews = [
  {
    id: 'semaine',
    group: 'clair2',
    short: '1',
    rest: ' · Semaine',
    href: '/style-semaine',
    description: 'Votre semaine en colonnes, les tâches répétées passent en automatique. Appel final sombre.',
    cta: 'Voir le style 1',
    image: '/images/styles/style-semaine.webp',
  },
  {
    id: 'tableau',
    group: 'clair2',
    short: '2',
    rest: ' · Tableau',
    href: '/style-tableau',
    description: 'Titre centré, et en grand dessous le tableau sombre des tâches qui se barrent une à une.',
    cta: 'Voir le style 2',
    image: '/images/styles/style-tableau.webp',
  },
  {
    id: 'avant-apres',
    group: 'clair2',
    short: '3',
    rest: ' · Avant/après',
    href: '/style-avant-apres',
    description: 'La même semaine, à la main puis automatisée : le visiteur bascule de l\'une à l\'autre.',
    cta: 'Voir le style 3',
    image: '/images/styles/style-avant-apres.webp',
  },
  {
    id: 'fil',
    group: 'clair2',
    short: '4',
    rest: ' · Fil',
    href: '/style-fil',
    description: 'Le fil de ce qui a tourné sans vous cette semaine. Tout sur Paper, encadrés blancs.',
    cta: 'Voir le style 4',
    image: '/images/styles/style-fil.webp',
  },
  {
    id: 'signature',
    group: 'clair2',
    short: '5',
    rest: ' · Signature',
    href: '/style-signature',
    description: 'Le tableau posé sur le dégradé signature de la charte, repris pour l\'appel final.',
    cta: 'Voir le style 5',
    image: '/images/styles/style-signature.webp',
  },
  {
    id: 'recommande',
    group: 'clair2',
    short: '6',
    rest: ' · Recommandé',
    href: '/style-recommande',
    description: 'Ma recommandation : le tableau du style 2, en clair, en haut ; la semaine avant / après du style 3 plus bas.',
    cta: 'Voir le style 6',
    image: '/images/styles/style-recommande.webp',
  },
  {
    id: 'registre',
    group: 'clair',
    short: '1',
    rest: ' · Registre',
    href: '/style-registre',
    description: 'Comme un registre de comptable : papier ligné, marge rouge, colonnes.',
    cta: 'Voir le style 1',
    image: '/images/styles/style-registre.webp',
  },
  {
    id: 'semainier',
    group: 'clair',
    short: '2',
    rest: ' · Semainier',
    href: '/style-semainier',
    description: 'Comme un agenda de bureau : votre semaine en colonnes, un signet corail.',
    cta: 'Voir le style 2',
    image: '/images/styles/style-semainier.webp',
  },
  {
    id: 'pochette',
    group: 'clair',
    short: '3',
    rest: ' · Pochette',
    href: '/style-pochette',
    description: 'Comme une pochette de disque : un grand aplat bleu, votre photo, des titres serrés.',
    cta: 'Voir le style 3',
    image: '/images/styles/style-pochette.webp',
  },
  {
    id: 'lettre',
    group: 'clair',
    short: '4',
    rest: ' · Lettre',
    href: '/style-lettre',
    description: 'Comme une lettre à en-tête : une feuille blanche posée sur le bureau.',
    cta: 'Voir le style 4',
    image: '/images/styles/style-lettre.webp',
  },
  {
    id: 'calque',
    group: 'clair',
    short: '5',
    rest: ' · Calque',
    href: '/style-calque',
    description: 'Comme un plan de géomètre : papier calque quadrillé, cotes et cartouche.',
    cta: 'Voir le style 5',
    image: '/images/styles/style-calque.webp',
  },
  {
    group: 'avant',
    id: 'papier',
    short: 'A',
    rest: ' · Papier',
    href: '/style-papier',
    description: 'Tout clair, du haut en bas de la page.',
    cta: 'Voir le style A',
    image: '/images/styles/style-papier.webp',
  },
  {
    group: 'avant',
    id: 'jour-et-nuit',
    short: 'B',
    rest: ' · Jour et nuit',
    href: '/style-jour-et-nuit',
    description: 'Haut de page sombre, contenu sur fond clair.',
    cta: 'Voir le style B',
    image: '/images/styles/style-jour-et-nuit.webp',
  },
  {
    group: 'avant',
    id: 'nuit-eclairee',
    short: 'C',
    rest: ' · Nuit éclairée',
    href: '/style-nuit-eclairee',
    description: 'Fond sombre, encadrés clairs.',
    cta: 'Voir le style C',
    image: '/images/styles/style-nuit-eclairee.webp',
  },
  {
    group: 'avant',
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

// Le style A et les cinq styles clairs ont une barre de navigation claire : le logo y passe en encre.
export function hasLightNav(pathname: string): boolean {
  return pathname === '/style-papier' || stylePreviews.some((style) => (style.group === 'clair' || style.group === 'clair2') && style.href === pathname)
}
