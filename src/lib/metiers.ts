// Pages écrites pour un groupe de métiers (contenu : src/content/metiers, une page par fichier),
// et la page commune à tous les métiers.
//
// Sur ces pages, le pied de page et les données lues par les moteurs de recherche changent de
// phrase : le vocabulaire du reste du site (IA, automatisation, TPE) n'y a pas sa place
// (demande de Guillaume, 23/12/2026).
const METIER_PAGES: readonly string[] = [
  '/metiers-de-bouche',
  '/producteurs',
  '/loisirs',
  '/ecoles-et-pensions',
  '/artisans',
  '/site-sur-mesure',
]

export const METIER_TAGLINE = 'Des sites où l’on commande et réserve, avec la gestion derrière.'

export function isMetierPage(pathname: string | null): boolean {
  return pathname !== null && METIER_PAGES.includes(pathname)
}
