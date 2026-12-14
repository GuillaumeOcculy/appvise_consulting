import Link from 'next/link'
import { createMetadata } from '@/lib/metadata'
import { TALLY_QUIZ_EMBED_URL, CONTACT_EMAIL } from '@/lib/constants'
import EmbedWrapper from '@/components/ui/EmbedWrapper'
import TrackQuiz from './TrackQuiz'

export const metadata = createMetadata({
  title: 'Quiz : combien d\'heures perdez-vous chaque semaine ?',
  description: '9 questions pour estimer le temps et l\'argent que vous perdez chaque semaine sur des tâches automatisables. Gratuit, 2 minutes, résultat par e-mail.',
  path: '/quiz',
})

export default function QuizPage() {
  return (
    <>
      <TrackQuiz />
      {/* En-tête sur le fond signature, puis le contenu sur une feuille claire (tons : globals.css). */}
      <header className="text-fg pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-heading font-semibold text-3xl md:text-4xl">
          Combien d&apos;heures perdez-vous chaque semaine ?
        </h1>
        <p className="text-text-muted text-lg mt-4">
          9 questions, 2 minutes. Vous recevez par e-mail une estimation du temps et de l&apos;argent que vous perdez chaque semaine sur des tâches qui pourraient tourner sans vous.
        </p>
        </div>
      </header>

      <div className="tone-white text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <div className="max-w-3xl mx-auto px-4">
        <div className="bg-paper rounded-2xl p-4 sm:p-6 shadow-[var(--shadow-panel)]">
          <EmbedWrapper
            src={TALLY_QUIZ_EMBED_URL}
            title="Quiz : combien d'heures perdez-vous chaque semaine ?"
            height={650}
            fallbackMessage="Le quiz est temporairement indisponible."
            fallbackContact={CONTACT_EMAIL}
          />
        </div>

        <p className="text-text-muted mt-8">
          Vous préférez en parler directement ?{' '}
          <Link href="/rendez-vous" className="text-primary hover:underline">
            Réservez un diagnostic gratuit de 30 minutes
          </Link>
          , remis par écrit sous 48&nbsp;h.
        </p>
        </div>
      </div>
    </>
  )
}
