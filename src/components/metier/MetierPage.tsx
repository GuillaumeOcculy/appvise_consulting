import Image from 'next/image'
import Button from '@/components/ui/Button'
import CheckItem from '@/components/ui/CheckItem'
import MetierShowcase from '@/components/sections/MetierShowcase'
import GestionShowcase from '@/components/sections/GestionShowcase'
import MethodTimeline from '@/components/sections/MethodTimeline'
import GuaranteeBlock from '@/components/sections/GuaranteeBlock'
import type { MetierContent } from '@/content/metiers/types'
import { bookingHref } from '@/lib/booking'
import { heroEnter } from '@/lib/motion'

// Mise en page commune aux pages métier, sur le modèle de /site-sur-mesure. Les mots propres à
// chaque métier sont dans src/content/metiers ; ne reste ici que ce qui se dit partout pareil :
// les preuves, la garantie et qui je suis.

// Preuves réelles, déjà publiées sur le site : citations au mot près (Thierry : avis Malt ; Laurent
// Bazile : accord pour être cité, cas détaillé sur /site-sur-mesure). Ne pas en ajouter sans l'accord
// écrit du client. Les écrans montrés en exemple ne sont pas des preuves : ne pas les citer ici.
const proofs = [
  {
    name: 'Savoirs Sucrés',
    kind: 'Confiserie',
    what: 'Un outil sur mesure calcule le prix de revient de ses 10 références. Le tableur rempli à la main n’est plus nécessaire.',
    quote: 'Pour moi qui ne suis pas un adepte des applications, c’est un bon interlocuteur. À l’écoute, disponible, efficace.',
    author: 'Thierry',
    role: 'dirigeant de Savoirs Sucrés (avis\u00a0Malt)',
  },
  {
    name: 'Cabinet Laurent Bazile',
    kind: 'Géomètre-expert en Guadeloupe',
    what: 'Le site, la prise de rendez-vous en ligne avec paiement, et le questionnaire qui prépare chaque demande avant le premier appel.',
    quote: 'Le processus a été clair et rassurant dès le départ, et j’utilise le site tous les jours.',
    author: 'Laurent Bazile',
    role: 'géomètre-expert',
  },
]

function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em] ${className}`}>
      {children}
    </p>
  )
}

export default function MetierPage({ content }: { content: MetierContent }) {
  const { hero, showcase, daily, sides, gestion, proof, method, faq, final } = content
  // /rendez-vous adapte son texte à la page d'origine.
  const booking = bookingHref(content.path)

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

      {/* ── HERO : la promesse à gauche, les sites à droite, métier par métier ── */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="text-fg pt-28 pb-16 lg:pt-36 lg:pb-24"
      >
        <div className="max-w-6xl mx-auto px-4 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:items-start">
          <div className="text-center lg:text-left">
            <Eyebrow className={`${heroEnter.eyebrow} leading-relaxed`}>{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-heading"
              className={`${heroEnter.title} font-heading font-semibold text-[32px] md:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-0.03em] mt-6`}
            >
              {hero.title}{' '}
              <span className="block text-primary">{hero.accent}</span>
            </h1>
            <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-xl mx-auto lg:mx-0`}>
              {hero.text}
            </p>
            <div className={`${heroEnter.actions} mt-10`}>
              <Button variant="primary" href={booking}>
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
            <MetierShowcase trades={showcase.trades} folder={content.folder} label={showcase.label} />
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
              <h2 id="problem-heading" className="font-heading font-semibold text-2xl md:text-4xl">
                {daily.title}
              </h2>
              <p className="text-text-muted text-lg mt-4 leading-relaxed">{daily.text}</p>
            </div>

            <ul role="list" className="reveal-group border-t border-border-strong lg:col-start-2 lg:row-start-1 lg:row-span-2">
              {daily.situations.map((item) => (
                <li key={item.title} className="border-b border-border py-5">
                  <h3 className="font-heading font-semibold text-lg text-fg">{item.title}</h3>
                  <p className="text-text-muted text-[15px] leading-relaxed mt-1.5">{item.body}</p>
                  {/* Plus foncé que la scène : c'est la ligne qui dit pourquoi changer. */}
                  <p className="text-fg text-[15px] leading-relaxed mt-1.5">{item.cost}</p>
                </li>
              ))}
            </ul>
            <p className="text-fg/85 text-lg leading-relaxed lg:col-start-1 lg:row-start-2">
              {daily.closing.before}{' '}
              <span className="text-primary">{daily.closing.accent}</span>{' '}
              {daily.closing.after}
            </p>
          </div>
        </div>
      </section>

      {/* ── POUR VOS CLIENTS / POUR VOUS ─────────────────── */}
      <section
        id="solution"
        aria-labelledby="solution-heading"
        className="tone-white text-fg py-16 lg:py-24 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 id="solution-heading" className="font-heading font-semibold text-2xl md:text-4xl">
              {sides.title}
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">{sides.text}</p>
          </div>

          <div className="reveal-group grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {[
              { label: 'Pour vos clients', ...sides.clients },
              { label: 'Pour vous', ...sides.you },
            ].map((side) => (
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
              {sides.closing.before}{' '}
              <span className="text-primary">{sides.closing.accent}</span>
            </p>
            <div className="shrink-0">
              <Button variant="primary" href={booking}>
                Réserver mon diagnostic gratuit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── DERRIÈRE LE SITE : la gestion, un onglet par métier ── */}
      <section aria-labelledby="demo-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
            <Eyebrow>Derrière le site</Eyebrow>
            <h2 id="demo-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
              {gestion.title}
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">{gestion.text}</p>
          </div>
          <div className="mt-10">
            <GestionShowcase screens={gestion.screens} folder={content.folder} label={gestion.label} note={null} />
          </div>
        </div>
      </section>

      {/* ── PREUVES ──────────────────────────────────────── */}
      <section aria-labelledby="proof-heading" className="tone-white text-fg py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <Eyebrow>Déjà construit</Eyebrow>
            <h2 id="proof-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-4">
              {proof.title}
            </h2>
            <p className="text-text-muted text-lg mt-4 leading-relaxed">{proof.text}</p>
          </div>

          <div className="reveal-group grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {proofs.map((item) => (
              <figure key={item.name} className="flex flex-col bg-surface border border-border rounded-2xl p-7 lg:p-8">
                <Eyebrow>{item.kind}</Eyebrow>
                <h3 className="font-heading font-semibold text-xl mt-3">{item.name}</h3>
                <p className="text-text-muted text-[15px] leading-relaxed mt-3">{item.what}</p>
                <blockquote className="mt-6 border-t border-border pt-6 text-fg/90 text-lg leading-relaxed">
                  «&nbsp;{item.quote}&nbsp;»
                </blockquote>
                <figcaption className="mt-auto pt-4 text-sm text-text-muted">
                  <span className="text-fg font-semibold">{item.author}</span>, {item.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÉTHODE + GARANTIE (blocs de l'accueil) ──────── */}
      <MethodTimeline title={method.title} steps={method.steps} />
      <GuaranteeBlock href={booking} />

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

      {/* ── QUESTIONS ────────────────────────────────────── */}
      <section aria-labelledby="faq-heading" className="tone-paper text-fg py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4">
          <h2 id="faq-heading" className="font-heading font-semibold text-2xl md:text-4xl mb-10">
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
            {final.title}
          </h2>
          <p className="text-text-muted mt-4 text-lg max-w-2xl mx-auto">{final.text}</p>
          <div className="flex justify-center mt-10">
            <Button variant="primary" href={booking}>
              Réserver mon diagnostic gratuit
            </Button>
          </div>
          <p className="text-text-muted text-sm mt-6 max-w-xl mx-auto">{final.note}</p>
        </div>
      </section>
    </>
  )
}
