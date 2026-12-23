import type React from 'react'
import { StepsReveal } from './interactive'

export type MethodStep = { title: string; body: string; aside?: string }

// Les quatre étapes de l'accueil (style 6), pour toutes les pages : quand la
// liste arrive à l'écran, un trait corail relie les numéros un à un et le texte
// de chaque étape apparaît. `ground` : le fond de la section, pour l'anneau
// autour des numéros. Styles : .ac-steps dans src/styles/accueil-clair.css.
export default function MethodSteps({
  steps,
  ground = 'paper',
}: {
  steps: MethodStep[]
  ground?: 'paper' | 'white'
}) {
  return (
    <div className="ac-scope" style={{ '--ac-alt': ground === 'white' ? '#FFFFFF' : '#F4F2EE' } as React.CSSProperties}>
      <StepsReveal>
        {steps.map((step, i) => (
          <li key={step.title} className="ac-step" style={{ '--i': i } as React.CSSProperties}>
            <span className="ac-step-num" aria-hidden="true">{i + 1}</span>
            <h3 className="font-heading font-semibold text-lg mt-5">{step.title}</h3>
            {step.aside && <p className="ac-step-aside">{step.aside}</p>}
            <p className="text-text-muted mt-2">{step.body}</p>
          </li>
        ))}
      </StepsReveal>
    </div>
  )
}
