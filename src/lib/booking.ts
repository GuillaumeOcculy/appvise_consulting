// Pages métier : l'appel réservé depuis ces pages est un appel de cadrage pour un site,
// pas un diagnostic d'automatisation. /rendez-vous adapte son texte selon `pour`.
export const BOOKING_AUDIENCES = ['avocats', 'geometres'] as const
export type BookingAudience = (typeof BOOKING_AUDIENCES)[number]

export function isLandingPage(pathname: string | null): boolean {
  return pathname === '/avocats' || pathname === '/geometres'
}

export function bookingHref(pathname: string | null): string {
  if (pathname === '/avocats') return '/rendez-vous?pour=avocats'
  if (pathname === '/geometres') return '/rendez-vous?pour=geometres'
  return '/rendez-vous'
}
