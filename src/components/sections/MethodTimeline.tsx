'use client'

import { useEffect, useRef } from 'react'

type Step = { title: string; description: string }

const defaultSteps: Step[] = [
  { title: 'Diagnostic', description: 'On identifie ensemble ce qui se répète dans votre semaine. Vous recevez le diagnostic par écrit sous 48 h.' },
  { title: 'Proposition', description: 'Je vous dis ce qui s\'automatise simplement, ce qui demande de l\'IA, et ce qu\'il vaut mieux laisser tel quel.' },
  { title: 'Réalisation', description: 'Je construis, vous validez à chaque étape.' },
  { title: 'Paiement', description: 'Vous ne réglez le solde que lorsque l\'outil fait ce qu\'on a défini. Six mois après, on fait le point ensemble.' },
]

// Le fil allume les 4 étapes dans l'ordre (styles : .method-steps dans globals.css).
// Chaque pastille s'allume 40 ms avant que son trait n'arrive, et les traits
// raccourcissent (300 → 260 → 220 ms) : le fil accélère au lieu de battre la mesure.
const thread = [
  '[--dot-delay:0ms] [--line-delay:100ms] [--line-dur:300ms]',
  '[--dot-delay:360ms] [--line-delay:440ms] [--line-dur:260ms]',
  '[--dot-delay:660ms] [--line-delay:740ms] [--line-dur:220ms]',
  '[--dot-delay:920ms]',
]

// `steps` et `title` : une page métier peut dire la même méthode avec ses mots.
// Toujours 4 étapes : le fil ci-dessus est réglé pour 4.
export default function MethodTimeline({
  steps = defaultSteps,
  title = 'Ma méthode en 4 étapes',
}: {
  steps?: Step[]
  title?: string
}) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    // Déjà à l'écran (ou dépassée) au chargement : on garde l'état final, rien ne s'éteint sous les yeux.
    if (list.getBoundingClientRect().top < window.innerHeight) return

    list.dataset.state = 'armed'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        list.dataset.state = 'play'
        observer.disconnect()
      },
      // Se déclenche quand le haut de la liste atteint le dernier quart de l'écran.
      { rootMargin: '0px 0px -25% 0px' }
    )
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <section aria-labelledby="method-heading" className="tone-paper text-fg py-16 lg:py-24">
      <div className="max-w-2xl mx-auto px-4">
        <h2 id="method-heading" className="font-heading font-semibold text-2xl md:text-4xl text-center mb-12">
          {title}
        </h2>
        <ol ref={listRef} role="list" className="method-steps relative">
          {steps.map((step, i) => (
            <li key={step.title} role="listitem" aria-label={`Étape ${i + 1} sur 4`} className={`relative flex gap-6 pb-10 last:pb-0 ${thread[i]}`}>
              {i < steps.length - 1 && (
                <div className="step-line absolute left-5 top-10 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary" />
              )}
              <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full border border-border-strong text-white font-heading font-semibold text-sm shrink-0">
                {/* Pastille éteinte = simple contour ; le remplissage corail recouvre le contour une fois allumée. */}
                <span aria-hidden className="step-fill absolute -inset-px rounded-full bg-primary" />
                <span className="step-num relative">{i + 1}</span>
              </div>
              <div className="pt-1.5">
                <h3 className="font-heading font-semibold text-lg">{step.title}</h3>
                <p className="text-text-muted mt-1">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
