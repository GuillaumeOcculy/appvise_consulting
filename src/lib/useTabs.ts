'use client'

import { useRef, useState } from 'react'

// Onglets accessibles au clavier (flèches, Début, Fin) : la tabulation n'entre que sur
// l'onglet actif, les flèches passent de l'un à l'autre. Partagé par les deux blocs à
// onglets de /site-sur-mesure. Poser `ref`, `tabIndex`, `onKeyDown` et `onClick` sur chaque bouton.
export function useTabs(count: number) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = count - 1
    let next = active
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return { active, setActive, tabRefs, onKeyDown }
}
