import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import CheckItem from '@/components/ui/CheckItem'
import SiteShowcase from '@/components/sections/SiteShowcase'
import GestionShowcase from '@/components/sections/GestionShowcase'
import MethodTimeline from '@/components/sections/MethodTimeline'
import GuaranteeBlock from '@/components/sections/GuaranteeBlock'
import { createMetadata } from '@/lib/metadata'
import { heroEnter } from '@/lib/motion'

// Page commune à tous les métiers : un site où l'on commande, réserve ou prend rendez-vous, et
// une gestion qui s'occupe du reste. Les avocats et cinq familles de métiers ont leur propre page
// (voir `activities`). /geometres et /expertise-comptable mènent ici (MERGED_PAGES,
// src/lib/constants.ts).
//
// Le mot « petites entreprises » n'apparaît nulle part, ni dans l'adresse ni dans le texte :
// ceux qui lisent la page ne se décrivent pas ainsi (demande de Guillaume, 20/12/2026).
//
// Règles de texte pour ce public (décision de Guillaume, dossier prospection) :
// - des mots simples : « Fait tout seul », « À vérifier ». Pas de « workflow »,
//   d'« agent » ni de « robot ». L'IA n'est citée que dans la FAQ.
// - aucune promesse chiffrée (pas d'« heures gagnées »), aucun prix affiché.
// - ne jamais laisser entendre que c'est leur faute : ces tâches ne sont pas leur métier.
// - preuves réelles uniquement, déjà publiées sur le site (voir `proof` plus bas).

// /rendez-vous adapte son texte à la page d'origine.
const BOOKING_HREF = '/rendez-vous?pour=site-sur-mesure'

const TITLE =
  'Site sur mesure avec commande et réservation en ligne | Appvise Consulting'

export const metadata = {
  ...createMetadata({
    title: TITLE,
    description:
      'Vos clients commandent, réservent ou demandent un devis en ligne. Derrière, une gestion simple prépare votre journée\u00a0: liste du jour, confirmations, rappels, relances. Diagnostic gratuit de 30\u00a0minutes, écrit sous 48\u00a0h.',
    path: '/site-sur-mesure',
  }),
  title: { absolute: TITLE },
}

function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em] ${className}`}>
      {children}
    </p>
  )
}

// Même déroulé que les pages métier : une scène, puis `cost`, ce qu'elle coûte. On critique la
// méthode, jamais la personne ni son site (demande de Guillaume, 24/12/2026).
const situations = [
  {
    title: 'Pour commander, il faut vous appeler.',
    body: 'Ou vous écrire, ou remplir un bon et vous le renvoyer. Souvent au moment où vous avez les mains prises.',
    cost: 'Celui qui y pense à 22\u00a0h remet à demain. Et demain, il a peut-être oublié.',
  },
  {
    title: 'Chaque commande est recopiée.',
    body: 'Du message au cahier, du cahier au tableau. Puis il faut tout additionner pour savoir quoi préparer.',
    cost: 'Une ligne sautée, et il manque une commande le jour où l’on vient la chercher.',
  },
  {
    title: 'Les rappels, vous les faites de tête.',
    body: 'Confirmer, redemander un acompte, prévenir que c’est prêt.',
    cost: 'Un seul oubli, et tout est prêt pour quelqu’un qui ne vient pas.',
  },
  {
    title: '«\u00a0C’est combien\u00a0? Et c’est libre quand\u00a0?\u00a0»',
    body: 'Les mêmes questions reviennent, par message et au téléphone. Et il n’y a que vous pour répondre.',
    cost: 'Tant que la réponse n’est pas partie, personne ne peut réserver.',
  },
]

// `what` = ce que l'outil fait, `gain` = ce que cela change. Pas de chiffres.
const sides = [
  {
    label: 'Pour vos clients',
    title: 'Un site qui donne envie, et où l’on commande.',
    items: [
      {
        what: 'Vos produits, vos sorties ou vos prestations en photo, avec les prix.',
        gain: 'Vos clients choisissent sans avoir à vous appeler.',
      },
      {
        what: 'Les jours, les places ou les dates encore libres.',
        gain: 'Vous ne répétez plus «\u00a0désolé, c’est complet\u00a0».',
      },
      {
        what: 'La commande, la réservation ou la demande de devis en quelques gestes, depuis un téléphone.',
        gain: 'Celui qui a envie le soir à 22\u00a0h commande le soir à 22\u00a0h.',
      },
      {
        what: 'L’acompte ou le paiement en ligne, si vous le souhaitez.',
        gain: 'Une réservation payée se décommande moins.',
      },
      {
        what: 'Avec ou sans nouveau site\u00a0: une page à part, un lien à partager, un QR code en boutique.',
        gain: 'Si votre site vous convient, il reste en place.',
      },
    ],
  },
  {
    label: 'Pour vous',
    title: 'Une gestion qui prépare votre journée.',
    items: [
      {
        what: 'Tout arrive au même endroit, y compris ce que vous prenez au téléphone.',
        gain: 'Plus de cahier, de messages et de tableau à recouper.',
      },
      {
        what: 'La liste du jour se fait seule\u00a0: quoi préparer, pour qui, pour quelle heure.',
        gain: 'Vous ne recopiez plus et vous n’additionnez plus.',
      },
      {
        what: 'Les confirmations, les rappels et les relances d’acompte partent à votre place.',
        gain: 'Vous pouvez les relire avant, ou les laisser partir.',
      },
      {
        what: 'Les étiquettes, les fiches et les listes sont prêtes à imprimer.',
        gain: 'Le matin, il reste à préparer, pas à écrire.',
      },
      {
        what: 'Deux mots à l’écran\u00a0: «\u00a0Fait tout seul\u00a0» et «\u00a0À vérifier\u00a0».',
        gain: 'Vous gardez la main\u00a0: vous pouvez relire, corriger, annuler ou arrêter.',
      },
    ],
  },
]

// `page` : le métier a sa propre page, et elle est en ligne.
const activities: {
  who: string
  clients: string
  you: string
  page?: { href: string; label: string }
}[] = [
  {
    who: 'Commerces, traiteurs, pâtissiers, chocolatiers, charcutiers',
    clients: 'Ils choisissent leurs produits et leur jour de retrait.',
    you: 'Vous ouvrez la liste à préparer, jour par jour.',
    page: { href: '/metiers-de-bouche', label: 'La page des métiers de bouche' },
  },
  {
    who: 'Éleveurs, producteurs, vignerons',
    clients: 'Ils réservent leur colis ou composent leur carton dès que vous ouvrez une vente.',
    you: 'Vous avez la liste par client, et chacun est prévenu quand sa commande est prête.',
    page: { href: '/producteurs', label: 'La page des producteurs' },
  },
  {
    who: 'Clubs, sorties, locations',
    clients: 'Ils voient les places et les dates libres, réservent et versent l’acompte.',
    you: 'Vous retrouvez les inscrits, les départs et les retours du jour.',
    page: { href: '/loisirs', label: 'La page des clubs et des loueurs' },
  },
  {
    who: 'Pensions, écoles, centres équestres',
    clients: 'Ils s’inscrivent en ligne et joignent leurs documents.',
    you: 'Vous suivez les dossiers, les pièces qui manquent et les paiements.',
    page: { href: '/ecoles-et-pensions', label: 'La page des écoles et des pensions' },
  },
  {
    who: 'Artisans, créateurs, location de matériel',
    clients: 'Ils décrivent leur demande étape par étape, au lieu d’un simple «\u00a0contactez-nous\u00a0».',
    you: 'Vous suivez chaque devis, chaque relance et chaque fabrication au même endroit.',
    page: { href: '/artisans', label: 'La page des artisans et des créateurs' },
  },
  {
    who: 'Experts-comptables, géomètres, avocats',
    clients: 'Ils prennent rendez-vous, répondent à vos questions et joignent leurs pièces.',
    you: 'Vous ouvrez un dossier déjà préparé. Quand une pièce manque, la relance part toute seule.',
    page: { href: '/avocats', label: 'La page des avocats' },
  },
]

// Preuves réelles, déjà publiées sur le site (Laurent Bazile : accord pour être cité,
// cas détaillé ici, l'accueil y renvoie ; Thierry : avis Malt). Ne pas en ajouter sans l'accord
// écrit du client. Les maquettes de prospection ne sont pas des preuves : ne pas les citer.
const proof = {
  deliverables: [
    'Le site, avec une page par prestation',
    'La prise de rendez-vous en ligne, avec paiement',
    'Le questionnaire qui prépare chaque demande avant le premier appel',
    'Des tutoriels vidéo pour prendre l’outil en main',
  ],
  quote:
    'J’ai pu disposer rapidement d’un site professionnel pour présenter mon activité et permettre à mes clients de me contacter facilement. Sans cet accompagnement, la création du site aurait été plus complexe et plus longue. Le processus a été clair et rassurant dès le départ, et j’utilise le site tous les jours.',
}

const methodSteps = [
  {
    title: 'L’appel',
    description:
      'Vous me montrez comment une commande arrive chez vous aujourd’hui, et ce que vous recopiez ensuite. Vous recevez un écrit sous 48\u00a0h.',
  },
  {
    title: 'La proposition',
    description:
      'Ce qui change pour vos clients, ce qui se fait tout seul chez vous, le prix et le délai. Tout est écrit avant de commencer.',
  },
  {
    title: 'La réalisation',
    description:
      'Je construis à partir de votre carte, de vos tarifs et de vos photos. Vous validez à chaque étape.',
  },
  {
    title: 'La mise en service',
    description:
      'Je vous montre l’outil et je reste disponible. Vous ne réglez le solde que lorsqu’il fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
  },
]

const faq = [
  {
    q: 'J’ai reçu une vidéo de votre part. Qu’est-ce que c’est\u00a0?',
    a: 'C’est une maquette, préparée à partir de ce que vous publiez\u00a0: votre carte, vos tarifs, votre planning. Rien n’est en ligne et rien ne vous engage. Elle sert à vous montrer l’idée chez vous, plutôt qu’en général. Si elle vous parle, l’appel de 30\u00a0minutes permet de voir ce qui tiendrait vraiment dans votre quotidien.',
  },
  {
    q: 'Combien cela coûte-t-il\u00a0?',
    a: 'Le prix dépend de ce que l’on met en place\u00a0: une page de commande, un site complet, la gestion, ou les trois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
  },
  {
    q: 'Dois-je refaire tout mon site\u00a0?',
    a: 'Non. Souvent, une page de commande ou de réservation posée à côté de votre site suffit, avec un lien ou un QR code à donner à vos clients. Si votre site ne vous sert plus, on peut aussi le refaire. On en décide après l’appel, pas avant.',
  },
  {
    q: 'Mes clients préfèrent téléphoner. Est-ce un problème\u00a0?',
    a: 'Non, ils continuent d’appeler. Vous saisissez la commande une fois pendant l’appel, et elle rejoint les autres\u00a0: même liste du jour, mêmes confirmations, mêmes rappels.',
  },
  {
    q: 'Je ne suis pas à l’aise avec l’informatique.',
    a: 'L’outil est fait pour être lu sur un téléphone, en cuisine, à l’atelier ou sur le quai. Deux mots suffisent pour s’y retrouver\u00a0: «\u00a0Fait tout seul\u00a0» et «\u00a0À vérifier\u00a0». Je vous montre tout au moment de la mise en service, avec de courtes vidéos pour y revenir.',
  },
  {
    q: 'Le paiement en ligne est-il obligatoire\u00a0?',
    a: 'Non. Vous pouvez demander un acompte ou le paiement en ligne, ou garder le règlement sur place. C’est vous qui choisissez, et vous pouvez changer d’avis ensuite.',
  },
  {
    q: 'Est-ce de l’intelligence artificielle\u00a0?',
    a: 'Le plus souvent, non. Des règles simples suffisent\u00a0: une commande arrive, la liste se met à jour, la confirmation part. Quand il faut lire un bon rempli à la main ou un message, un outil d’IA peut préparer le travail. Dans ce cas, c’est toujours vous qui validez.',
  },
  {
    q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
    a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
  },
  {
    q: 'Et si ce n’est pas utile chez moi\u00a0?',
    a: 'Je vous le dis. Si une tâche ne revient que deux ou trois fois par mois, elle reste à la main\u00a0: la confier à un outil vous coûterait plus qu’elle ne vous prend. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux laisser tel quel.',
  },
]

export default function SiteSurMesurePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd)
            .replace(/</g, '\\u003c')
            .replace(/>/g, '\\u003e')
            .replace(/&/g, '\\u0026'),
        }}
      />

      {/* ── HERO : la promesse à gauche, quatre sites à droite ── */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="text-fg pt-28 pb-16 lg:pt-36 lg:pb-24"
      >
        <div className="max-w-6xl mx-auto px-4 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:items-start">
          <div className="text-center lg:text-left">
            <Eyebrow className={heroEnter.eyebrow}>
              Site et gestion sur mesure
            </Eyebrow>
            <h1
              id="hero-heading"
              className={`${heroEnter.title} font-heading font-semibold text-[32px] md:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-0.03em] mt-6`}
            >
              Vos clients commandent ou réservent en ligne.{' '}
              <span className="block text-primary">Vous ne recopiez plus rien.</span>
            </h1>
            <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-xl mx-auto lg:mx-0`}>
              Je crée le site où vos clients commandent, réservent ou demandent
              un devis en quelques gestes. Derrière, une gestion simple range
              chaque demande, prépare la liste du jour et envoie les
              confirmations et les rappels à votre place.
            </p>
            <div className={`${heroEnter.actions} mt-10`}>
              <Button variant="primary" href={BOOKING_HREF}>
                Réserver mon diagnostic gratuit
              </Button>
            </div>
            <p className={`${heroEnter.note} text-text-muted text-sm mt-5 max-w-md mx-auto lg:mx-0`}>
              30 minutes en visio. Vous recevez un écrit sous 48&nbsp;h, que
              l’on travaille ensemble ou non.
            </p>
            {/* La personne avec qui le visiteur passera les 30 minutes. */}
            <div className={`${heroEnter.note} flex items-center justify-center lg:justify-start gap-3 mt-8 text-left`}>
              <Image
                src="/images/profile_picture.png"
                alt=""
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover"
              />
              <p className="text-sm text-text-muted leading-snug">
                <span className="block text-fg font-medium">Guillaume Occuly</span>
                Développeur depuis plus de 10 ans
              </p>
            </div>
          </div>

          {/* Aligné en haut, pas centré : les onglets ne bougent pas d'un site à l'autre. */}
          <div className={`${heroEnter.closing} lg:pt-10`}>
            <SiteShowcase />
          </div>
        </div>
      </section>

      {/* ── LE QUOTIDIEN ─────────────────────────────────── */}
      <section aria-labelledby="problem-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          {/* Sur téléphone : titre, liste, puis la phrase de fin. Sur ordinateur, la phrase de fin
              passe sous le titre, à gauche de la liste. */}
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr]">
            <div>
              <h2
                id="problem-heading"
                className="font-heading font-semibold text-2xl md:text-4xl"
              >
                Vous faites bien votre métier. C’est tout le reste qui
                déborde.
              </h2>
              <p className="text-text-muted text-lg mt-4 leading-relaxed">
                Prendre les commandes, les recopier, confirmer, rappeler,
                relancer. C’est souvent ce qui remplit vos soirées.
              </p>
            </div>

            <ul role="list" className="reveal-group border-t border-border-strong lg:col-start-2 lg:row-start-1 lg:row-span-2">
              {situations.map((item) => (
                <li key={item.title} className="border-b border-border py-5">
                  <h3 className="font-heading font-semibold text-lg text-fg">{item.title}</h3>
                  <p className="text-text-muted text-[15px] leading-relaxed mt-1.5">{item.body}</p>
                  <p className="text-fg text-[15px] leading-relaxed mt-1.5">{item.cost}</p>
                </li>
              ))}
            </ul>
            <p className="text-fg/85 text-lg leading-relaxed lg:col-start-1 lg:row-start-2">
              Ce n’est pas un manque d’organisation.{' '}
              <span className="text-primary">
                Ces tâches n’ont jamais été votre métier.
              </span>{' '}
              Elles peuvent se faire sans vous.
            </p>
          </div>
        </div>
      </section>

      {/* ── DEUX SOUCIS, DEUX CÔTÉS ──────────────────────── */}
      <section
        id="solution"
        aria-labelledby="solution-heading"
        className="tone-white text-fg py-16 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2
              id="solution-heading"
              className="font-heading font-semibold text-2xl md:text-4xl"
            >
              Deux soucis, réglés ensemble&nbsp;: vendre plus facilement, perdre
              moins de temps.
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">
              Un site seul vous amène des demandes à recopier. Une gestion seule
              ne vous amène personne. Les deux se parlent&nbsp;: ce que le client
              choisit arrive directement dans votre liste.
            </p>
          </div>

          <div className="reveal-group grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {sides.map((side) => (
              <div key={side.label} className="bg-surface border border-border rounded-2xl p-7 lg:p-8">
                <Eyebrow>{side.label}</Eyebrow>
                <h3 className="font-heading font-semibold text-xl mt-3">{side.title}</h3>
                <div className="mt-6 space-y-5">
                  {side.items.map((item) => (
                    <CheckItem key={item.what}>
                      <span className="block text-fg text-[15px] leading-relaxed">{item.what}</span>
                      <span className="block text-text-muted text-[15px] leading-relaxed mt-1">{item.gain}</span>
                    </CheckItem>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mt-10">
            <p className="text-fg/85 text-lg leading-relaxed max-w-2xl">
              On peut commencer par un seul des deux. Et si une tâche ne revient
              que deux fois par mois, elle reste à la main&nbsp;:{' '}
              <span className="text-primary">je vous le dis.</span>
            </p>
            <div className="shrink-0">
              <Button variant="primary" href={BOOKING_HREF}>
                Réserver mon diagnostic gratuit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── DERRIÈRE LE SITE : la gestion, en grand ── */}
      <section aria-labelledby="demo-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
            <Eyebrow>Derrière le site</Eyebrow>
            <h2 id="demo-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
              Une commande arrive. Voici ce que vous retrouvez.
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">
              Ce que le client choisit sur le site arrive directement dans
              votre gestion, sur votre ordinateur comme sur votre téléphone. Le
              matin, vous ouvrez un écran qui vous dit quoi faire. Vous
              n’avez rien recopié.
            </p>
          </div>
          <div className="mt-10">
            <GestionShowcase />
          </div>
        </div>
      </section>

      {/* ── SELON VOTRE ACTIVITÉ ─────────────────────────── */}
      <section aria-labelledby="activities-heading" className="tone-white text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2
              id="activities-heading"
              className="font-heading font-semibold text-2xl md:text-4xl"
            >
              Commande, réservation,{' '}
              <span className="whitespace-nowrap">rendez-vous</span>{' '}
              ou devis&nbsp;: le principe est le même.
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">
              Seuls les mots changent d’un métier à l’autre. L’outil
              reprend les vôtres&nbsp;: vos produits, vos créneaux, vos documents.
            </p>
          </div>

          <div className="mt-12 border-t border-border-strong">
            <div
              aria-hidden
              className="hidden md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_minmax(0,6fr)] gap-8 py-3 border-b border-border text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              <span>Votre activité</span>
              <span>Vos clients</span>
              <span>Vous</span>
            </div>
            <ul role="list" className="reveal-group">
              {activities.map((row) => (
                <li
                  key={row.who}
                  className="grid gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_minmax(0,6fr)] md:gap-8 py-6 border-b border-border"
                >
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-fg">{row.who}</h3>
                    {row.page && (
                      <Link href={row.page.href} className="inline-block text-primary hover:underline text-sm mt-2">
                        {row.page.label}
                      </Link>
                    )}
                  </div>
                  <p className="text-text-muted text-[15px] leading-relaxed">
                    <span className="md:hidden block text-fg text-[11px] font-semibold uppercase tracking-[0.2em] mb-1">
                      Vos clients
                    </span>
                    {row.clients}
                  </p>
                  <p className="text-text-muted text-[15px] leading-relaxed">
                    <span className="md:hidden block text-fg text-[11px] font-semibold uppercase tracking-[0.2em] mb-1">
                      Vous
                    </span>
                    {row.you}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-fg/85 text-lg leading-relaxed max-w-2xl mt-10">
            Votre activité n’est pas dans la liste&nbsp;? Si vos clients
            doivent vous appeler pour commander ou prendre rendez-vous, cette
            page est pour vous.
          </p>
        </div>
      </section>

      {/* ── PREUVE ───────────────────────────────────────── */}
      <section
        id="cas-client"
        aria-labelledby="proof-heading"
        className="tone-paper text-fg py-16 lg:py-24 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <Eyebrow>Déjà en service</Eyebrow>
            <h2 id="proof-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
              Un professionnel s’en sert tous les jours.
            </h2>
          </div>

          <div className="reveal bg-surface border border-border shadow-[var(--shadow-panel)] rounded-[24px] p-8 lg:p-12 mt-12 relative">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="font-heading font-semibold text-xl md:text-2xl leading-snug text-fg">
                  Pour le cabinet de Laurent Bazile, géomètre-expert en
                  Guadeloupe, j’ai construit le site et tout ce qui se
                  passe après la demande.
                </p>
                <div className="mt-6 space-y-3 text-fg/85 text-[15px]">
                  {proof.deliverables.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </div>
                <p className="text-text-muted text-[15px] leading-relaxed mt-6">
                  Ce n’est ni une pâtisserie ni un club de plongée. C’est
                  le même travail&nbsp;: le client fait sa demande en ligne, le
                  professionnel la retrouve prête.
                </p>
              </div>
              <figure className="flex flex-col justify-center">
                <blockquote className="text-fg/90 text-lg leading-relaxed">
                  «&nbsp;{proof.quote}&nbsp;»
                </blockquote>
                <figcaption className="mt-5 text-sm text-text-muted">
                  <span className="block text-fg font-semibold">Laurent Bazile</span>
                  Géomètre-expert, Cabinet Laurent Bazile
                </figcaption>
              </figure>
            </div>
            <span aria-hidden className="accent-dot absolute bottom-6 right-6" />
          </div>

          <figure className="reveal bg-surface border border-border rounded-2xl p-6 lg:p-8 mt-6 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:items-center">
            <p className="text-fg text-[15px] leading-relaxed">
              <span className="block font-heading font-semibold text-lg mb-2">
                Savoirs Sucrés, confiserie
              </span>
              Un outil sur mesure calcule le prix de revient de ses 10 références.
              Le tableur rempli à la main n’est plus nécessaire.
            </p>
            <div>
              <blockquote className="text-fg/85 text-[15px] leading-relaxed">
                «&nbsp;Pour moi qui ne suis pas un adepte des applications,
                c’est un bon interlocuteur. À l’écoute, disponible,
                efficace.&nbsp;»
              </blockquote>
              <figcaption className="mt-3 text-sm text-text-muted">
                <span className="text-fg font-semibold">Thierry</span>, dirigeant
                de Savoirs Sucrés (avis Malt)
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* ── MÉTHODE + GARANTIE (blocs de l'accueil) ──────── */}
      <MethodTimeline title="Comment cela se passe, en 4 étapes" steps={methodSteps} />
      <GuaranteeBlock href={BOOKING_HREF} />

      {/* ── À PROPOS ─────────────────────────────────────── */}
      <section aria-labelledby="about-heading" className="tone-white text-fg py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 grid gap-8 md:grid-cols-[160px_minmax(0,1fr)] md:gap-12 md:items-center">
          <Image
            src="/images/profile_picture.png"
            alt="Guillaume Occuly"
            width={160}
            height={160}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover"
          />
          <div>
            <h2 id="about-heading" className="font-heading font-semibold text-2xl md:text-4xl">
              Vous parlez à celui qui construit.
            </h2>
            <p className="text-fg/80 mt-4 text-lg leading-relaxed">
              Je suis Guillaume Occuly, développeur depuis plus de 10 ans. Vous
              échangez directement avec la personne qui construit votre site et
              votre gestion, pas avec un commercial qui transmet à un
              prestataire. Et je reste votre interlocuteur une fois l’outil en
              service.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section aria-labelledby="faq-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4">
          <h2
            id="faq-heading"
            className="font-heading font-semibold text-2xl md:text-4xl mb-10"
          >
            Les questions que l’on me pose
          </h2>
          <div className="space-y-3">
            {faq.map((item) => (
              <details
                key={item.q}
                className="group bg-surface border border-border rounded-2xl px-6 py-3 open:border-border-strong open:pb-5"
              >
                <summary className="flex items-center justify-between gap-4 min-h-11 cursor-pointer list-none font-heading font-semibold text-lg text-fg marker:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-primary text-2xl leading-none shrink-0 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-text-muted text-[15px] leading-relaxed mt-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPEL FINAL ──────────────────────────────────── */}
      <section aria-labelledby="cta-heading" className="text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 id="cta-heading" className="font-heading font-semibold text-2xl md:text-4xl">
            Montrez-moi comment vos clients commandent aujourd’hui.
          </h2>
          <p className="text-text-muted mt-4 text-lg max-w-2xl mx-auto">
            30 minutes en visio, avec votre carte, votre bon de commande ou votre
            planning, tels qu’ils sont. Vous recevez sous 48&nbsp;h un
            écrit&nbsp;: ce qui peut se faire en ligne, ce qui peut se faire tout
            seul, et ce qu’il vaut mieux laisser tel quel. Gratuit, sans
            engagement.
          </p>
          <div className="flex justify-center mt-10">
            <Button variant="primary" href={BOOKING_HREF}>
              Réserver mon diagnostic gratuit
            </Button>
          </div>
          <p className="text-text-muted text-sm mt-6 max-w-xl mx-auto">
            Un outil de commande se met en place avant votre prochaine période
            chargée, pas pendant.
          </p>
        </div>
      </section>
    </>
  )
}
