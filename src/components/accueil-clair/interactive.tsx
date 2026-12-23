'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { WeekDiagram } from './diagrams'

// Parties interactives des aperçus clairs (série 2) : la bascule avant/après
// et le fil d'activité. Styles : src/styles/accueil-clair.css.

const reducedQuery = '(prefers-reduced-motion: reduce)'
function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => true, // côté serveur : pas d'animation
  )
}

/** La même semaine, à la main puis automatisée. Elle bascule seule une fois,
 *  peu après être entrée à l'écran, puis le visiteur passe de l'une à l'autre. */
export function BeforeAfter() {
  const [state, setState] = useState<'avant' | 'apres'>('avant')
  const [touched, setTouched] = useState(false)
  const [seen, setSeen] = useState(false)
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (touched || !seen) return
    const id = window.setTimeout(() => setState('apres'), reduced ? 0 : 1400)
    return () => window.clearTimeout(id)
  }, [touched, seen, reduced])

  const choose = (next: 'avant' | 'apres') => {
    setTouched(true)
    setState(next)
  }

  return (
    <div className="ac-ba" ref={ref}>
      <div className="ac-ba-switch" role="group" aria-label="Afficher la semaine">
        <button type="button" aria-pressed={state === 'avant'} onClick={() => choose('avant')}>
          À la main
        </button>
        <button type="button" aria-pressed={state === 'apres'} onClick={() => choose('apres')}>
          Avec l&apos;automatisation
        </button>
      </div>
      <WeekDiagram mode={state} caption={false} />
      <p className="ac-diagram-note" aria-live="polite">
        {state === 'avant'
          ? 'Semaine d\'exemple : les mêmes tâches reviennent, toutes à faire vous-même.'
          : 'La même semaine : ces tâches tournent sans vous.'}
      </p>
    </div>
  )
}

/** Les quatre étapes : quand la liste entre à l'écran, un trait corail avance
 *  d'une étape à l'autre, chaque numéro s'allume au passage et son texte apparaît.
 *  Sans JavaScript ou en mouvement réduit, la liste s'affiche telle quelle. */
export function StepsReveal({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  const [seen, setSeen] = useState(false)
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced])

  const state = reduced ? 'static' : seen ? 'go' : 'wait'
  return (
    <ol ref={ref} className="ac-steps mt-12" data-steps={state}>
      {children}
    </ol>
  )
}

const evenements = [
  { quand: 'Lun. 9 h 02', quoi: 'Devis relancé', detail: 'resté sans réponse depuis une semaine', ia: false },
  { quand: 'Lun. 11 h 40', quoi: 'Demande recopiée dans votre logiciel', detail: 'reçue par le formulaire du site', ia: false },
  { quand: 'Mar. 8 h 15', quoi: 'Réponse préparée', detail: 'à relire avant envoi', ia: true },
  { quand: 'Mar. 10 h 30', quoi: 'Rendez-vous confirmé', detail: 'rappel envoyé la veille', ia: false },
  { quand: 'Mer. 14 h 05', quoi: 'Dossier incomplet repéré', detail: 'pièce manquante demandée au client', ia: true },
  { quand: 'Jeu. 9 h 00', quoi: 'Facture relancée', detail: 'deuxième rappel', ia: false },
  { quand: 'Ven. 16 h 20', quoi: 'Demandes triées', detail: 'selon vos critères', ia: true },
]

/** Ce qui a tourné sans vous cette semaine : cinq lignes, une nouvelle arrive
 *  en haut toutes les 2,6 s (la plus ancienne sort en bas, la hauteur ne bouge pas). */
export function ActivityFeed() {
  const reduced = usePrefersReducedMotion()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setTick((t) => t + 1), 2600)
    return () => window.clearInterval(id)
  }, [reduced])

  const shown = Array.from({ length: 5 }, (_, k) => {
    const n = tick + 4 - k
    return { ...evenements[n % evenements.length], key: n }
  })

  return (
    <figure className="ac-feed">
      <div className="ac-feed-bar">
        <span className="ac-feed-title">Ce qui a tourné sans vous</span>
        <span className="ac-feed-live"><span aria-hidden="true" />Cette semaine</span>
      </div>
      <ol className="ac-feed-list" aria-label="Exemple de tâches faites automatiquement">
        {shown.map((e) => (
          <li key={e.key} className="ac-feed-item">
            <span className="ac-feed-when">{e.quand}</span>
            <span className="ac-feed-what">
              {e.quoi}
              <span className="ac-feed-detail">{e.detail}</span>
            </span>
            <span className={`ac-tag ${e.ia ? 'ac-feed-tag--ia' : ''}`}>{e.ia ? 'Agent IA' : 'Automatique'}</span>
          </li>
        ))}
      </ol>
      <figcaption className="ac-diagram-note">Exemple de semaine. Vous ne voyez que le résultat.</figcaption>
    </figure>
  )
}
