import Image from 'next/image'
import { Repeat, Bot, FileCheck, Lock, UserCheck } from 'lucide-react'
import Button from '@/components/ui/Button'
import CheckItem from '@/components/ui/CheckItem'
import MethodTimeline from '@/components/sections/MethodTimeline'
import GuaranteeBlock from '@/components/sections/GuaranteeBlock'
import { createMetadata } from '@/lib/metadata'
import { heroEnter } from '@/lib/motion'

// /rendez-vous adapte son texte à la page d'origine.
const BOOKING_HREF = '/rendez-vous?pour=experts-comptables'

const TITLE =
  'Automatisation pour cabinet d’expertise comptable\u00a0: relances de pièces, dossiers d’entrée | Appvise Consulting'

export const metadata = {
  ...createMetadata({
    title: TITLE,
    description:
      'Relances de pièces, dossiers d’entrée, rappels d’échéance, rendez-vous de bilan\u00a0: j’automatise ce qui se répète dans votre cabinet, avec ou sans IA, à partir de vos outils actuels. Diagnostic gratuit de 30 minutes, écrit sous 48\u00a0h.',
    path: '/expertise-comptable',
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

const problems = [
  {
    title: 'Les pièces n’arrivent jamais seules.',
    body: 'Chaque mois, les mêmes clients et les mêmes relances. Un e-mail, un appel, puis un autre e-mail. Vos collaborateurs réclament au lieu de produire.',
  },
  {
    title: 'Chaque nouveau client, c’est un dossier à monter.',
    body: 'Lettre de mission, pièces d’identité, Kbis, bénéficiaires effectifs, mandats. Une série d’e-mails pour ouvrir un dossier, et personne ne sait vraiment ce qui manque encore.',
  },
  {
    title: 'Une échéance manquée, c’est au cabinet de l’expliquer.',
    body: 'Une pièce reçue trop tard, une échéance rappelée la veille, un bilan à boucler dans l’urgence. À la main, cela finit toujours par arriver. Et c’est vous que le client appelle.',
  },
]

// Exemples de ce qui s'automatise, pas des résultats clients : la liste réelle
// d'un cabinet sort de son diagnostic. `what` = ce que l'outil fait, `gain` = ce que
// cela change pour le cabinet. Ne pas y ajouter de chiffres.
const examples = [
  {
    icon: Repeat,
    label: 'Sans IA',
    title: 'Des règles simples, exécutées à chaque fois.',
    items: [
      {
        what: 'Les pièces manquantes sont relancées selon votre calendrier, et la relance s’arrête dès que la pièce arrive.',
        gain: 'Plus personne ne tient à la main la liste de qui a envoyé quoi.',
      },
      {
        what: 'Le dossier d’entrée se monte seul\u00a0: pièces demandées, manquants suivis, collaborateur prévenu quand tout est là.',
        gain: 'Le dossier arrive complet sur le bureau du collaborateur, pas par morceaux.',
      },
      {
        what: 'Le client reçoit un rappel quelques jours avant chaque échéance.',
        gain: 'Moins de pièces reçues la veille, moins de soirées passées à rattraper le retard des autres.',
      },
      {
        what: 'Le rendez-vous de bilan se propose et se rappelle tout seul.',
        gain: 'Le créneau se cale sans échange d’e-mails.',
      },
    ],
  },
  {
    icon: Bot,
    label: 'Avec un agent IA',
    title: 'Quand il faut lire un document ou rédiger une réponse.',
    items: [
      {
        what: 'Chaque pièce reçue est contrôlée\u00a0: type de document, lisibilité, date, nom.',
        gain: 'La mauvaise pièce est redemandée dès réception, pas découverte au moment de la saisie.',
      },
      {
        what: 'La réponse aux questions courantes de vos clients est préparée, puis relue par un collaborateur avant envoi.',
        gain: 'Le client a sa réponse plus vite, et le collaborateur n’écrit plus toujours la même.',
      },
      {
        what: 'Chaque échange ou rendez-vous est résumé dans le dossier du client.',
        gain: 'Le dossier reste à jour, même quand le collaborateur s’absente ou change.',
      },
      {
        what: 'Les demandes entrantes sont triées et orientées vers le bon collaborateur.',
        gain: 'Chaque demande arrive à la bonne personne, sans passer par l’associé.',
      },
    ],
  },
]

const confidentiality = [
  {
    icon: FileCheck,
    title: 'Vous savez où va chaque donnée',
    body: 'Chaque outil utilisé, ce qu’il reçoit et le pays où il est hébergé figurent dans le périmètre écrit. Rien n’est ajouté ensuite sans votre accord.',
  },
  {
    icon: Lock,
    title: 'Pas d’IA sans votre accord',
    body: 'Aucune donnée de vos clients n’est envoyée à un modèle d’IA sans que vous l’ayez validé par écrit. Beaucoup d’automatisations s’en passent très bien.',
  },
  {
    icon: UserCheck,
    title: 'Un collaborateur garde la main',
    body: 'L’automatisation relance, classe et prépare. Elle ne passe aucune écriture, ne déclare rien et n’envoie aucun conseil sans relecture.',
  },
]

// Avis réels, déjà publiés sur l'accueil (Laurent Bazile : accord pour être cité ;
// Thierry : avis Malt). Ne pas en ajouter sans l'accord écrit du client.
const quotes = [
  {
    quote: 'J’utilise le site tous les jours.',
    name: 'Laurent Bazile',
    role: 'Géomètre-expert, Cabinet Laurent Bazile',
  },
  {
    quote:
      'Pour moi qui ne suis pas un adepte des applications, c’est un bon interlocuteur. À l’écoute, disponible, efficace.',
    name: 'Thierry',
    role: 'Dirigeant, Savoirs Sucrés (avis Malt)',
  },
]

const faq = [
  {
    q: 'Est-ce que cela fonctionne avec notre logiciel de production ?',
    a: 'Cela dépend de ce que votre logiciel permet\u00a0: connexion par API, export de fichiers ou simple e-mail. Je le vérifie pendant le diagnostic et je vous l’écris. Si une automatisation ne peut pas se faire proprement avec vos outils, je ne vous la propose pas.',
  },
  {
    q: 'Faut-il changer nos outils ?',
    a: 'Non. Je pars de ce que vous utilisez déjà\u00a0: votre logiciel de production, votre espace client, votre messagerie. L’automatisation vient se brancher autour, elle ne remplace rien.',
  },
  {
    q: 'Que deviennent les données de nos clients ?',
    a: 'Elles restent dans les outils que vous avez validés. Le périmètre écrit liste chaque outil, ce qu’il reçoit et le pays où il est hébergé. Aucune donnée de vos clients n’est envoyée à un modèle d’IA sans votre accord écrit.',
  },
  {
    q: 'L’IA peut-elle se tromper sur une pièce ?',
    a: 'Oui, comme un collaborateur pressé. C’est pourquoi elle ne décide de rien\u00a0: en cas de doute, la pièce est transmise à un collaborateur, avec la raison du doute. Les règles de contrôle sont écrites avec vous et testées sur vos cas avant la mise en service.',
  },
  {
    q: 'Combien de temps cela demande-t-il à mon équipe ?',
    a: 'Le diagnostic dure 30 minutes. Ensuite, je construis à partir de vos modèles d’e-mails et de vos règles, et vous validez à chaque étape. Le calendrier s’adapte au vôtre\u00a0: rien ne vous est demandé en pleine période fiscale si vous préférez l’éviter.',
  },
  {
    q: 'Combien cela coûte-t-il ?',
    a: 'Le prix dépend de ce que l’on automatise. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
  },
  {
    q: 'Et si rien ne mérite d’être automatisé chez nous ?',
    a: 'Je vous le dis. Le diagnostic écrit indique ce qui s’automatise simplement, ce qui demande de l’IA, et ce qu’il vaut mieux laisser tel quel.',
  },
]

export default function ExpertiseComptablePage() {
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

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="text-fg pt-36 pb-20 lg:pt-52 lg:pb-24"
      >
        <div className="max-w-3xl mx-auto text-center px-4">
          {/* Entrée en vague, même rythme que l'accueil (heroEnter dans src/lib/motion.ts). */}
          <Eyebrow className={heroEnter.eyebrow}>
            Automatisation pour cabinets d&apos;expertise comptable
          </Eyebrow>
          <h1
            id="hero-heading"
            className={`${heroEnter.title} font-heading font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.05] tracking-[-0.03em] mt-6`}
          >
            Vos collaborateurs produisent.{' '}
            <span className="text-primary">Les relances partent sans eux.</span>
          </h1>
          <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-2xl mx-auto`}>
            Pièces manquantes, dossiers d&apos;entrée, rappels d&apos;échéance,
            rendez-vous de bilan&nbsp;: j&apos;automatise ce qui se répète dans
            votre cabinet, avec ou sans IA, à partir des outils que vous utilisez
            déjà.
          </p>
          <div className={`${heroEnter.actions} flex flex-col sm:flex-row gap-4 justify-center mt-10`}>
            <Button variant="primary" href={BOOKING_HREF}>
              Réserver mon diagnostic gratuit
            </Button>
            <Button variant="secondary" href="#exemples">
              Voir ce qui s&apos;automatise
            </Button>
          </div>
          <p className={`${heroEnter.note} text-text-faint text-sm mt-5 max-w-xl mx-auto`}>
            30 minutes en visio. Vous recevez un diagnostic écrit sous 48&nbsp;h,
            que vous travailliez avec moi ou non.
          </p>
          {/* Phrase vraie de Guillaume, pas un témoignage : il est client d'un cabinet. */}
          <p
            className={`${heroEnter.closing} inline-block bg-surface-2 border border-border-strong rounded-2xl px-6 py-4 mt-12 text-fg text-base md:text-lg font-medium max-w-xl`}
          >
            Je suis moi-même client d&apos;un cabinet d&apos;expertise comptable.
            Vos relances de pièces, je les connais&nbsp;:{' '}
            <span className="text-primary">c&apos;est moi qui les reçois.</span>
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-4 mt-14">
          <ul className={`${heroEnter.note} flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-text-muted`}>
            {[
              'Plus de 10 ans de développement',
              'Double certifié n8n',
              'Périmètre et prix fixés par écrit',
              'Solde à la livraison vérifiée',
            ].map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-text-faint">
                    &middot;
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PROBLÈME ─────────────────────────────────────── */}
      <section aria-labelledby="problem-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="problem-heading" className="font-heading font-semibold text-2xl md:text-4xl">
              Le problème, ce n&apos;est pas la comptabilité. C&apos;est tout ce
              qu&apos;il faut réclamer autour.
            </h2>
            <p className="text-text-muted text-lg mt-4">
              Aucune de ces tâches ne demande un expert-comptable. Toutes prennent
              du temps à ceux qui en manquent le plus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {problems.map((block) => (
              <div key={block.title} className="bg-surface border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg text-fg">{block.title}</h3>
                <p className="text-text-muted text-[15px] leading-relaxed mt-3">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto text-center mt-12 space-y-4">
            <p className="text-fg/85 text-lg leading-relaxed">
              Vous avez déjà des outils&nbsp;: un logiciel de production, un espace
              client, parfois une plateforme de collecte. Ils rangent ce qui
              arrive. Ce qui manque, il faut souvent encore le réclamer à la main.
              Ce qui passe d&apos;un outil à l&apos;autre, il faut souvent encore
              le recopier.
            </p>
            <p className="text-fg/85 text-lg leading-relaxed">
              Un bon collaborateur est difficile à recruter, et plus encore à
              garder. Chaque heure qu&apos;il passe à réclamer une pièce est une
              heure qu&apos;il ne passe pas sur un dossier.
            </p>
            <p className="text-fg/85 text-lg leading-relaxed">
              <span className="text-primary">C&apos;est là que le temps se perd.</span>{' '}
              Et ce n&apos;est la faute de personne dans votre équipe.
            </p>
          </div>
        </div>
      </section>

      {/* ── CE QUI S'AUTOMATISE ──────────────────────────── */}
      <section
        id="exemples"
        aria-labelledby="examples-heading"
        className="tone-white text-fg py-16 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Eyebrow>Ce que j&apos;automatise</Eyebrow>
            <h2
              id="examples-heading"
              className="font-heading font-semibold text-2xl md:text-4xl mt-4 tracking-[-0.02em]"
            >
              Ce qui se répète dans un cabinet peut tourner sans vos
              collaborateurs.
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">
              La plupart du temps, il n&apos;y a pas besoin d&apos;intelligence
              artificielle. Il faut un process clair et des outils qui se parlent.
              L&apos;IA vient en renfort, là où il faut lire un document ou
              rédiger une réponse.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {examples.map((col) => (
              <div key={col.label} className="bg-surface border border-border rounded-2xl p-7 lg:p-8">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 mb-4">
                  <col.icon size={20} className="text-primary" />
                </span>
                <p className="text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em]">
                  {col.label}
                </p>
                <h3 className="font-heading font-semibold text-xl mt-3">{col.title}</h3>
                <div className="mt-6 space-y-5">
                  {col.items.map((item) => (
                    <CheckItem key={item.what}>
                      <span className="block text-fg text-[15px] leading-relaxed">{item.what}</span>
                      <span className="block text-text-muted text-[15px] leading-relaxed mt-1">{item.gain}</span>
                    </CheckItem>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto text-center mt-10">
            <p className="text-text-muted text-sm">
              Des exemples. La liste de votre cabinet sort du diagnostic.
            </p>
            <p className="text-fg/85 text-lg leading-relaxed mt-6">
              L&apos;IA ne passe aucune écriture et ne signe rien.{' '}
              <span className="text-primary">Elle prépare, un collaborateur valide.</span>
            </p>
            <p className="text-fg/85 text-lg leading-relaxed mt-4">
              Tout cela se met en place avant la période fiscale, pas pendant.
              Chaque saison passée sans, ce sont les mêmes relances à refaire à
              la main.
            </p>
          </div>

          <div className="text-center mt-10">
            <Button variant="primary" href={BOOKING_HREF}>
              Réserver mon diagnostic gratuit
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECRET PROFESSIONNEL (différenciateur) ───────── */}
      <section aria-labelledby="confidentiality-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Eyebrow>Secret professionnel</Eyebrow>
            <h2
              id="confidentiality-heading"
              className="font-heading font-semibold text-2xl md:text-4xl mt-4"
            >
              Les données de vos clients restent sous votre contrôle.
            </h2>
            <p className="text-fg/80 text-lg mt-4">
              Vous êtes tenu au secret professionnel. Une automatisation qui
              l&apos;ignore ne vaut rien. Trois règles s&apos;appliquent à chaque
              projet, écrites dans le périmètre avant de commencer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {confidentiality.map((card) => (
              <div
                key={card.title}
                className="bg-surface border border-border rounded-2xl p-8 text-center"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 mx-auto mb-5">
                  <card.icon size={24} className="text-primary" />
                </span>
                <h3 className="font-heading font-semibold text-lg text-fg">{card.title}</h3>
                <p className="text-text-muted text-[15px] leading-relaxed mt-3">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PREUVE ───────────────────────────────────────── */}
      <section aria-labelledby="proof-heading" className="tone-white text-fg py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Eyebrow>Déjà réalisé</Eyebrow>
            <h2 id="proof-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
              Contrôler des pièces à grande échelle, je l&apos;ai déjà fait.
            </h2>
          </div>

          <div className="bg-surface border border-border shadow-[var(--shadow-panel)] rounded-[24px] p-8 lg:p-12 mt-12 relative">
            <p className="font-heading font-semibold text-xl md:text-2xl leading-snug text-fg">
              Pour SideCare, scale-up de la complémentaire santé, j&apos;ai
              construit la vérification automatique des documents&nbsp;: cartes
              d&apos;identité, passeports, bulletins de salaire et Kbis, contrôlés
              par OCR et IA pour des milliers d&apos;entreprises.
            </p>
            <p className="text-fg/80 text-lg leading-relaxed mt-6">
              C&apos;est le même travail que le contrôle d&apos;un dossier
              d&apos;entrée&nbsp;: reconnaître le document, vérifier qu&apos;il
              est lisible, complet et au bon nom, puis signaler ce qui manque.
            </p>
            <span aria-hidden className="accent-dot absolute bottom-6 right-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {quotes.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col h-full bg-surface border border-border rounded-2xl p-6 lg:p-7"
              >
                <blockquote className="text-[15px] leading-relaxed text-fg/85 pb-5">
                  «&nbsp;{item.quote}&nbsp;»
                </blockquote>
                <figcaption className="mt-auto flex flex-col border-t border-border pt-5">
                  <span className="font-heading font-semibold text-sm text-fg">{item.name}</span>
                  <span className="text-text-muted text-xs mt-0.5">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÉTHODE + GARANTIE (blocs de l'accueil) ──────── */}
      <MethodTimeline />
      <GuaranteeBlock href={BOOKING_HREF} />

      {/* ── À PROPOS ─────────────────────────────────────── */}
      <section aria-labelledby="about-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Image
            src="/images/profile_picture.png"
            alt="Guillaume Occuly"
            width={160}
            height={160}
            className="w-40 h-40 rounded-full mx-auto object-cover"
          />
          <div className="mt-6">
            <Eyebrow>Votre interlocuteur</Eyebrow>
          </div>
          <h2 id="about-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
            Vous parlez à celui qui construit.
          </h2>
          <p className="text-fg/80 mt-4 text-lg leading-relaxed max-w-2xl mx-auto">
            Je suis Guillaume Occuly, développeur depuis plus de 10 ans, ingénieur
            IA et double certifié n8n. J&apos;ai déjà eu un cabinet d&apos;expertise
            comptable pour client, et je suis moi-même client d&apos;un autre
            pour ma propre société&nbsp;: je connais la relation des deux côtés.
            Vous échangez directement avec la personne qui
            construit vos automatisations, pas avec un commercial qui transmet à
            un prestataire.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section aria-labelledby="faq-heading" className="tone-white text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4">
          <h2
            id="faq-heading"
            className="font-heading font-semibold text-2xl md:text-4xl text-center mb-12"
          >
            Questions fréquentes
          </h2>
          <div className="space-y-3">
            {faq.map((item) => (
              <details
                key={item.q}
                className="group bg-surface border border-border rounded-2xl px-6 py-5 open:border-border-strong"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-heading font-semibold text-lg text-fg marker:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-primary text-2xl leading-none shrink-0 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-text-muted text-[15px] leading-relaxed mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────── */}
      <section aria-labelledby="cta-heading" className="text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 id="cta-heading" className="font-heading font-semibold text-2xl md:text-4xl">
            Parlons de votre cabinet.
          </h2>
          <p className="text-text-muted mt-4 text-lg max-w-2xl mx-auto">
            30 minutes pour passer en revue ce qui se répète chez vous. Vous
            recevez le diagnostic par écrit sous 48&nbsp;h&nbsp;: ce qui
            s&apos;automatise simplement, ce qui demande de l&apos;IA, et ce
            qu&apos;il vaut mieux laisser tel quel. Gratuit, sans engagement.
          </p>
          <div className="flex justify-center mt-10">
            <Button variant="primary" href={BOOKING_HREF}>
              Réserver mon diagnostic gratuit
            </Button>
          </div>
          <p className="text-text-faint text-sm mt-6 max-w-xl mx-auto">
            Une relance automatique se met en place avant la période fiscale, pas
            pendant.
          </p>
        </div>
      </section>
    </>
  )
}
