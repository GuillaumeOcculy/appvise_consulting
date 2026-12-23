import { createMetadata } from '@/lib/metadata'
import { ZCAL_URL, ZCAL_EMBED_URL, ZCAL_ORIGIN, CONTACT_EMAIL } from '@/lib/constants'
import { BOOKING_AUDIENCES, type BookingAudience } from '@/lib/booking'
import EmbedWrapper from '@/components/ui/EmbedWrapper'
import TrackRendezVous from './TrackRendezVous'

export const metadata = createMetadata({
  title: 'Réserver un diagnostic gratuit',
  description: '30 minutes en visio pour repérer ce qui peut tourner sans vous et par quoi commencer. Diagnostic écrit sous 48 h. Gratuit, sans engagement.',
  path: '/rendez-vous',
})

// Le texte suit la page d'où vient le visiteur (?pour=avocats, ?pour=geometres) :
// un avocat réserve un appel de cadrage pour son site, pas un diagnostic d'automatisation.
type Variant = {
  title: string
  intro: string
  note: string
  call: string
}

const variants: Record<BookingAudience | 'default', Variant> = {
  default: {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me décrivez votre semaine. Je vous dis ce qui peut tourner sans vous, ce qui ne vaut pas la peine d\'être automatisé, et par quoi commencer. Vous recevez le tout par écrit sous 48 h.',
    note: 'Pas de démonstration commerciale. Si rien ne mérite d\'être automatisé chez vous, je vous le dis.',
    call: 'Vous me décrivez votre semaine, je pose des questions. Le diagnostic écrit arrive sous 48 h.',
  },
  avocats: {
    title: 'Votre appel de cadrage en 30 minutes',
    intro: 'On passe en revue vos spécialités, votre barreau et vos objectifs. Vous recevez ensuite un devis précis : le prix annoncé est le prix payé.',
    note: 'Gratuit et sans engagement. Vous repartez au minimum avec une vision claire de ce qu\'un site peut apporter à votre cabinet.',
    call: 'On cadre votre projet : spécialités, barreau, objectifs. Le devis précis suit l\'appel.',
  },
  geometres: {
    title: 'Votre appel découverte en 30 minutes',
    intro: 'On regarde ensemble vos prestations, votre zone d\'intervention et votre visibilité actuelle. Vous recevez ensuite un devis précis.',
    note: 'Gratuit et sans engagement. Tout se fait à distance, en visio.',
    call: 'On clarifie vos prestations, votre zone et vos objectifs. Le devis précis suit l\'appel.',
  },
  'experts-comptables': {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me décrivez ce qui se répète dans votre cabinet\u00a0: relances de pièces, dossiers d\'entrée, rappels d\'échéance. Je vous dis ce qui peut tourner sans vos collaborateurs, ce qui ne vaut pas la peine d\'être automatisé, et par quoi commencer. Vous recevez le tout par écrit sous 48 h.',
    note: 'Pas de démonstration commerciale. Si rien ne mérite d\'être automatisé dans votre cabinet, je vous le dis.',
    call: 'Vous me décrivez le quotidien du cabinet, je pose des questions. Le diagnostic écrit arrive sous 48 h.',
  },
  'site-sur-mesure': {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me montrez comment vos clients commandent ou réservent aujourd\'hui, et ce que vous recopiez ensuite. Je vous dis ce qui peut se faire en ligne, ce qui peut se faire tout seul, et ce qu\'il vaut mieux laisser tel quel. Vous recevez le tout par écrit sous 48 h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Vous me montrez comment une commande arrive chez vous, je pose des questions. L\'écrit arrive sous 48 h.',
  },
  'metiers-de-bouche': {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me montrez comment une commande arrive chez vous\u00a0: au téléphone, au comptoir, par message. Et ce que vous recopiez avant de préparer. Je vous dis ce qui peut se commander en ligne, ce qui peut se faire tout seul, et ce qu\'il vaut mieux garder au cahier. Vous recevez le tout par écrit sous 48\u00a0h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Votre carte, votre bon de commande, votre cahier\u00a0: montrez-moi ce que vous avez. L\'écrit arrive sous 48\u00a0h.',
  },
  producteurs: {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me racontez votre dernière vente\u00a0: comment vous l\'avez annoncée, qui a réservé, et où vous l\'avez noté. Je vous dis ce que vos clients peuvent réserver en ligne, ce qui peut se compter tout seul, et ce qu\'il vaut mieux garder comme aujourd\'hui. Vous recevez le tout par écrit sous 48\u00a0h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Votre liste de clients, votre bon de commande, une page de votre cahier\u00a0: montrez-moi ce que vous avez. L\'écrit arrive sous 48\u00a0h.',
  },
  loisirs: {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me montrez votre planning, votre carnet ou vos messages, et une journée chargée de l\'été dernier. Je vous dis ce que vos clients peuvent réserver seuls, ce qui peut se faire sans vous, et ce qu\'il vaut mieux garder au téléphone. Vous recevez le tout par écrit sous 48\u00a0h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Votre planning, vos tarifs, vos règles d\'annulation\u00a0: montrez-moi ce que vous avez. L\'écrit arrive sous 48\u00a0h.',
  },
  'ecoles-et-pensions': {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me montrez votre fiche d\'inscription, les papiers que vous demandez et votre planning. Je vous dis ce qui peut se remplir en ligne, ce qui peut se relancer sans vous, et ce qu\'il vaut mieux garder comme aujourd\'hui. Vous recevez le tout par écrit sous 48\u00a0h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Votre fiche d\'inscription, votre planning, vos tarifs\u00a0: montrez-moi ce que vous avez. L\'écrit arrive sous 48\u00a0h.',
  },
  artisans: {
    title: 'Votre diagnostic gratuit en 30 minutes',
    intro: 'Vous me montrez les dernières demandes reçues, et la façon dont vous en tirez un devis. Je vous dis quelles questions poser en ligne, ce qui peut se chiffrer tout seul, et ce qu\'il vaut mieux garder entre vos mains. Vous recevez le tout par écrit sous 48\u00a0h.',
    note: 'Pas de démonstration commerciale. Si cela ne vaut pas la peine chez vous, je vous le dis.',
    call: 'Un message reçu, une photo de chantier, un devis\u00a0: montrez-moi ce que vous avez. L\'écrit arrive sous 48\u00a0h.',
  },
}

export default async function RendezVousPage({
  searchParams,
}: {
  searchParams: Promise<{ pour?: string | string[] }>
}) {
  const { pour } = await searchParams
  const audience = BOOKING_AUDIENCES.find((a) => a === pour)
  const v = variants[audience ?? 'default']

  const steps = [
    {
      title: 'Choisissez votre créneau',
      description: 'Sélectionnez le moment qui vous convient dans le calendrier ci-dessus.',
    },
    {
      title: 'Recevez la confirmation',
      description: 'Vous recevez un e-mail de confirmation avec le lien de visioconférence.',
    },
    {
      title: 'On échange 30 minutes',
      description: v.call,
    },
  ]

  return (
    <>
      <TrackRendezVous />
      {/* En-tête sur le fond signature, puis le contenu sur une feuille claire (tons : globals.css). */}
      <header className="text-fg pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="max-w-3xl mx-auto px-4">
        <h1 className="font-heading font-semibold text-3xl md:text-4xl">
          {v.title}
        </h1>
        <p className="text-text-muted text-lg mt-4">
          {v.intro}
        </p>
        <p className="text-fg/85 mt-3">
          {v.note}
        </p>
        </div>
      </header>

      <div className="tone-white text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <div className="max-w-3xl mx-auto px-4">
        {/* Le calendrier d'abord : c'est l'action de la page. Le déroulé vient après. */}
        <div>
          <h2 className="font-heading font-semibold text-xl mb-4">Choisissez votre créneau</h2>
          {/* Largeur plafonnée pour que l'iframe reste sous 600 px : Zcal affiche alors sa version compacte,
              la seule dont la hauteur suit le contenu à chaque étape (date, heure, formulaire). Au-delà de 600 px,
              sa carte s'impose 1 000 px de haut et laisse un blanc sous le calendrier. */}
          <div className="max-w-[623px] bg-paper rounded-2xl p-2 sm:p-3 shadow-[var(--shadow-panel)] overflow-hidden">
            <EmbedWrapper
              src={ZCAL_EMBED_URL}
              title="Calendrier de réservation d'appel gratuit"
              height={841}
              autoResizeOrigin={ZCAL_ORIGIN}
              fallbackMessage="Le calendrier est temporairement indisponible."
              fallbackContact={CONTACT_EMAIL}
            />
          </div>
          {/* Filet de sécurité : si l'iframe est bloquée (extension, réseau), la réservation reste possible. */}
          {ZCAL_URL && (
            <p className="text-text-faint text-sm mt-3">
              Le calendrier ne s&apos;affiche pas ?{' '}
              <a
                href={ZCAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Ouvrir la page de réservation
              </a>
            </p>
          )}
        </div>

        <h2 className="font-heading font-semibold text-xl mt-12 mb-4">Comment ça se passe</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-surface border border-border rounded-xl p-6">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark text-white font-heading font-semibold">
                {index + 1}
              </span>
              <h3 className="font-heading font-semibold text-base mt-4">{step.title}</h3>
              <p className="text-text-muted text-sm mt-2">{step.description}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </>
  )
}
