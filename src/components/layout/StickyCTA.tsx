'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Button from '@/components/ui/Button'
import { bookingHref, isLandingPage } from '@/lib/booking'

export default function StickyCTA() {
  const pathname = usePathname()
  // L'état est rattaché à la page qui l'a produit : en changeant de page, la barre
  // se referme d'elle-même tant que le hero de la nouvelle page n'a pas été dépassé.
  const [state, setState] = useState<{ path: string | null; pastHero: boolean }>({ path: null, pastHero: false })
  const visible = state.path === pathname && state.pastHero
  // Sur les pages métier, pas de quiz d'automatisation : un seul bouton, l'appel.
  const landing = isLandingPage(pathname)

  // Relancé à chaque changement de page : le hero observé est celui de la page courante.
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setState({ path: pathname, pastHero: !entry.isIntersecting }),
      { threshold: 0 }
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav
      className={`fixed bottom-0 inset-x-0 z-40 lg:hidden transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-label="Actions rapides"
    >
      <div className="site-bar backdrop-blur-md border-t border-border p-3">
        <div className="flex gap-2">
          {/* Le diagnostic mène ; le quiz reste un second choix, plus étroit et plus discret. */}
          <Button variant="primary" size="sm" href={bookingHref(pathname)} className="flex-[2]">
            Diagnostic gratuit
          </Button>
          {!landing && (
            <Button variant="secondary" size="sm" href="/quiz" className="flex-1 !px-3">
              Quiz 2 min
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
