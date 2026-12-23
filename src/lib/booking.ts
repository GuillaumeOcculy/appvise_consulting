// Pages métier : /rendez-vous adapte son texte selon `pour`. Depuis /avocats et /geometres,
// l'appel est un cadrage pour un site. Depuis /expertise-comptable, c'est le diagnostic
// d'automatisation, décrit avec les mots du cabinet (ces deux dernières pages mènent maintenant à
// /site-sur-mesure, voir MERGED_PAGES). Depuis /site-sur-mesure et les pages de
// src/content/metiers, on regarde comment les clients commandent ou réservent, et ce qui se
// recopie ensuite.
//
// Nouvelle page : une ligne ici, et son texte dans src/app/rendez-vous/page.tsx. Le bouton du
// haut, la barre du bas sur téléphone et la mesure des clics suivent.
const LANDING_PAGES = {
  '/avocats': 'avocats',
  '/geometres': 'geometres',
  '/expertise-comptable': 'experts-comptables',
  '/site-sur-mesure': 'site-sur-mesure',
  '/metiers-de-bouche': 'metiers-de-bouche',
  '/producteurs': 'producteurs',
  '/loisirs': 'loisirs',
  '/ecoles-et-pensions': 'ecoles-et-pensions',
  '/artisans': 'artisans',
} as const

export type BookingAudience = (typeof LANDING_PAGES)[keyof typeof LANDING_PAGES]
export const BOOKING_AUDIENCES: readonly BookingAudience[] = Object.values(LANDING_PAGES)

function audienceOf(pathname: string | null): BookingAudience | undefined {
  return (LANDING_PAGES as Record<string, BookingAudience>)[pathname ?? '']
}

export function isLandingPage(pathname: string | null): boolean {
  return audienceOf(pathname) !== undefined
}

export function bookingHref(pathname: string | null): string {
  const audience = audienceOf(pathname)
  return audience ? `/rendez-vous?pour=${audience}` : '/rendez-vous'
}
