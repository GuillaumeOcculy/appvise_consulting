// Aperçus de style : l'accueil montré dans chacun des styles proposés, pour
// recueillir des avis avant de trancher. Ce sont des pages cachées : aucun lien
// n'y mène depuis le site, elles sont absentes du sitemap et exclues des moteurs
// de recherche. Une barre (StyleBar) permet de passer de l'une à l'autre.
//
//   A · Papier         tout clair ; l'appel final et le pied de page restent sombres
//   B · Jour et nuit   le style en ligne : haut sombre, corps clair
//   C · Nuit éclairée  fond sombre conservé, les cartes passent en clair
//   Ancien style       le site tout sombre d'avant (référence pour un retour arrière)
//
// Les styles eux-mêmes sont dans globals.css (« Tones » et « Aperçus de style »).
export const stylePreviews = [
  { id: 'papier', short: 'A', rest: ' · Papier', href: '/style-papier' },
  { id: 'jour-et-nuit', short: 'B', rest: ' · Jour et nuit', href: '/style-jour-et-nuit' },
  { id: 'nuit-eclairee', short: 'C', rest: ' · Nuit éclairée', href: '/style-nuit-eclairee' },
  { id: 'sombre', short: 'Ancien', rest: ' style', href: '/style-sombre' },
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
