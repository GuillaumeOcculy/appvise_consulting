// Pages métier : /rendez-vous adapte son texte selon `pour`. Depuis /avocats et /geometres,
// l'appel est un cadrage pour un site. Depuis /expertise-comptable, c'est le diagnostic
// d'automatisation, décrit avec les mots du cabinet. Depuis /site-sur-mesure, on regarde
// comment les clients commandent ou réservent, et ce qui se recopie ensuite.
export const BOOKING_AUDIENCES = ['avocats', 'geometres', 'experts-comptables', 'site-sur-mesure'] as const
export type BookingAudience = (typeof BOOKING_AUDIENCES)[number]

export function isLandingPage(pathname: string | null): boolean {
  return (
    pathname === '/avocats' ||
    pathname === '/geometres' ||
    pathname === '/expertise-comptable' ||
    pathname === '/site-sur-mesure'
  )
}

export function bookingHref(pathname: string | null): string {
  if (pathname === '/avocats') return '/rendez-vous?pour=avocats'
  if (pathname === '/geometres') return '/rendez-vous?pour=geometres'
  if (pathname === '/expertise-comptable') return '/rendez-vous?pour=experts-comptables'
  if (pathname === '/site-sur-mesure') return '/rendez-vous?pour=site-sur-mesure'
  return '/rendez-vous'
}
