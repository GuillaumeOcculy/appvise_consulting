'use client'

import { useEffect, useRef, useState } from 'react'

// Onglets accessibles au clavier (flèches, Début, Fin) : la tabulation n'entre que sur
// l'onglet actif, les flèches passent de l'un à l'autre. Partagé par les blocs à onglets de
// /site-sur-mesure et des pages métier ; les boutons sont dans TabPills.
//
// `autoplay` (en ms) : les onglets défilent seuls tant que le bloc est à l'écran
// (`rootRef` sur son conteneur). Le défilement s'arrête au survol et pour de bon dès
// que le visiteur choisit un onglet ; jamais en mouvement réduit. `playing` dit si la
// barre de progression de l'onglet actif doit avancer.
export function useTabs(count: number, autoplay = 0) {
  const [active, setActiveState] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [reduced, setReduced] = useState(true)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!autoplay) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    const id = window.setTimeout(update, 0)
    query.addEventListener('change', update)
    const el = rootRef.current
    const observer = el
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
      : null
    if (el && observer) observer.observe(el)
    return () => {
      window.clearTimeout(id)
      query.removeEventListener('change', update)
      observer?.disconnect()
    }
  }, [autoplay])

  const playing = autoplay > 0 && !stopped && visible && !hovered && !reduced

  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setActiveState((a) => (a + 1) % count), autoplay)
    return () => window.clearTimeout(id)
  }, [playing, active, autoplay, count])

  const setActive = (next: number) => {
    setStopped(true)
    setActiveState(next)
  }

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

  const registerTab = (i: number, el: HTMLButtonElement | null) => {
    tabRefs.current[i] = el
  }

  const rootProps = {
    ref: rootRef,
    onPointerEnter: () => setHovered(true),
    onPointerLeave: () => setHovered(false),
  }

  // `cycling` : le défilement n'a pas été arrêté (la barre se montre, en pause au survol).
  const cycling = autoplay > 0 && !stopped && !reduced

  return { active, setActive, registerTab, onKeyDown, rootProps, playing, cycling, autoplay }
}
