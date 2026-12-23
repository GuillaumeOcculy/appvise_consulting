import MethodSteps, { type MethodStep } from '@/components/accueil-clair/MethodSteps'
import '@/styles/accueil-clair.css'

const defaultSteps: MethodStep[] = [
  { title: 'Diagnostic', body: 'On identifie ensemble ce qui se répète dans votre semaine. Vous recevez le diagnostic par écrit sous 48 h.' },
  { title: 'Proposition', body: 'Je vous dis ce qui s\'automatise simplement, ce qui demande de l\'IA, et ce qu\'il vaut mieux laisser tel quel.' },
  { title: 'Réalisation', body: 'Je construis, vous validez à chaque étape.' },
  { title: 'Paiement', body: 'Vous ne réglez le solde que lorsque l\'outil fait ce qu\'on a défini. Six mois après, on fait le point ensemble.' },
]

// La méthode en 4 étapes, avec l'animation de l'accueil (MethodSteps).
// `steps` et `title` : une page métier peut dire la même méthode avec ses mots.
export default function MethodTimeline({
  steps = defaultSteps,
  title = 'Ma méthode en 4 étapes',
}: {
  steps?: MethodStep[] | { title: string; description: string }[]
  title?: string
}) {
  const normalized: MethodStep[] = steps.map((s) => ('body' in s ? s : { title: s.title, body: s.description }))
  return (
    <section aria-labelledby="method-heading" className="tone-paper text-fg py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 id="method-heading" className="font-heading font-semibold text-2xl md:text-4xl text-center">
          {title}
        </h2>
        <MethodSteps steps={normalized} ground="paper" />
      </div>
    </section>
  )
}
