import Link from 'next/link'
import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'
import { hero } from './content'
import { LedgerDiagram, WeekDiagram } from './diagrams'
import { ActivityFeed, BeforeAfter } from './interactive'

// Les cinq hauts de page de la série 2 (aperçus clairs). Même texte, même
// action ; la composition et le dessin changent. Styles : src/styles/accueil-clair.css.

function HeroCopy({ center = false }: { center?: boolean }) {
  const titleSize = 'text-[34px] md:text-[46px] lg:text-[54px] leading-[1.04]'
  return (
    <div className={center ? 'text-center max-w-3xl mx-auto' : undefined}>
      <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold ${titleSize} tracking-[-0.03em]`}>
        {hero.titleStart} <span className="text-primary whitespace-nowrap">{hero.titleEmphasis}</span>
      </h1>
      <p className={`${heroEnter.body} text-text-muted text-lg mt-6 ${center ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>
        {hero.body}
      </p>
      <div className={`${heroEnter.actions} flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-3 mt-9 ${center ? 'sm:justify-center' : ''}`}>
        <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
          {hero.primary}
        </Button>
        <Link href="/quiz" className="ac-quiz-link">
          {hero.quiz}
        </Link>
      </div>
      <p className={`${heroEnter.note} text-text-faint text-sm mt-5 ${center ? 'max-w-xl mx-auto' : 'max-w-md'}`}>
        {hero.note}
      </p>
    </div>
  )
}

function Quote({ className = '' }: { className?: string }) {
  return (
    <figure className={`ac-hero-quote ${className}`}>
      <blockquote>«&nbsp;{hero.quote}&nbsp;»</blockquote>
      <figcaption>{hero.quoteBy}</figcaption>
    </figure>
  )
}

/** 1 · Semaine : le texte à gauche, la semaine à droite. */
export function HeroSemaine() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="ac-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 items-center">
        <div>
          <HeroCopy />
          <Quote className={`${heroEnter.closing} mt-10`} />
        </div>
        <div className={heroEnter.closing}>
          <WeekDiagram />
        </div>
      </div>
    </section>
  )
}

/** 2 · Tableau : le texte centré, le tableau en grand dessous, sur fond sombre. */
export function HeroTableau({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="ac-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4">
        <HeroCopy center />
        <div className={`${heroEnter.closing} mt-16 lg:mt-20 max-w-4xl mx-auto`}>
          <LedgerDiagram tone={tone} />
          <Quote className="mt-8 text-center" />
        </div>
      </div>
    </section>
  )
}

/** 3 · Avant / après : grand titre sur toute la largeur, puis la même semaine,
 *  à la main puis automatisée. */
export function HeroAvantApres() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="ac-hero text-fg pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4">
        <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[36px] md:text-[54px] lg:text-[66px] leading-[1.02] tracking-[-0.03em] max-w-5xl`}>
          {hero.titleStart} <span className="text-primary whitespace-nowrap">{hero.titleEmphasis}</span>
        </h1>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-16 gap-y-8 mt-8 items-end">
          <div>
            <p className={`${heroEnter.body} text-text-muted text-lg max-w-xl`}>{hero.body}</p>
            <div className={`${heroEnter.actions} flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-3 mt-8`}>
              <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">{hero.primary}</Button>
              <Link href="/quiz" className="ac-quiz-link">{hero.quiz}</Link>
            </div>
          </div>
          <div className={`${heroEnter.note} lg:justify-self-end lg:max-w-sm`}>
            <Quote />
            <p className="text-text-faint text-sm mt-5">{hero.note}</p>
          </div>
        </div>
        <div className={`${heroEnter.closing} mt-14 lg:mt-16`}>
          <BeforeAfter />
        </div>
      </div>
    </section>
  )
}

/** 4 · Fil : le texte à gauche, ce qui a tourné cette semaine à droite. */
export function HeroFil() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="ac-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14 items-center">
        <div>
          <HeroCopy />
          <Quote className={`${heroEnter.closing} mt-10`} />
        </div>
        <div className={heroEnter.closing}>
          <ActivityFeed />
        </div>
      </div>
    </section>
  )
}

/** 5 · Signature : le tableau blanc posé sur le dégradé signature de la charte. */
export function HeroSignature() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="ac-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14 items-center">
        <div>
          <HeroCopy />
          <Quote className={`${heroEnter.closing} mt-10`} />
        </div>
        <div className={`${heroEnter.closing} ac-signature-panel`}>
          <LedgerDiagram tone="light" />
        </div>
      </div>
    </section>
  )
}
