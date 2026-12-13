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
    <div className="text-white py-24 lg:py-32">
      <TrackQuiz />
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-heading font-semibold text-3xl md:text-4xl">
          Combien d&apos;heures perdez-vous chaque semaine ?
        </h1>
        <p className="text-text-muted text-lg mt-4">
          9 questions, 2 minutes. Vous recevez par e-mail une estimation du temps et de l&apos;argent que vous perdez chaque semaine sur des tâches qui pourraient tourner sans vous.
        </p>

        <div className="mt-10 bg-paper rounded-2xl p-4 sm:p-6 shadow-[0_24px_64px_rgba(2,2,7,0.55)]">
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
  )
}
