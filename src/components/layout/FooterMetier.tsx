'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { bookingHref } from '@/lib/booking'
import { METIER_TAGLINE, isMetierPage } from '@/lib/metiers'

// Les deux endroits du pied de page qui changent pour un visiteur venu d'une page métier
// (src/lib/metiers.ts). Partout ailleurs, le pied de page reste le même.

// La phrase sous le logo. Elle suit le visiteur sur la réservation ouverte depuis une page métier
// (/rendez-vous?pour=…). `Suspense` : une page statique ne connaît pas la fin de l'adresse avant
// d'être ouverte ; en attendant, la phrase dépend de la page seule.
export function FooterTagline() {
  return (
    <Suspense fallback={<Tagline pour={null} />}>
      <TaglineFromQuery />
    </Suspense>
  )
}

function TaglineFromQuery() {
  return <Tagline pour={useSearchParams().get('pour')} />
}

function Tagline({ pour }: { pour: string | null }) {
  const pathname = usePathname()
  const fromMetier = isMetierPage(pathname) || (pathname === '/rendez-vous' && isMetierPage(`/${pour}`))
  return fromMetier ? METIER_TAGLINE : 'Intégrateur IA & automatisation pour indépendants et dirigeants.'
}

// « Appel gratuit » : depuis une page métier, la réservation sait de quelle page on vient.
export function FooterBookingLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <Link href={isMetierPage(pathname) ? bookingHref(pathname) : '/rendez-vous'} className={className}>
      {children}
    </Link>
  )
}
