import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="text-white pt-36 pb-24 lg:pt-52 lg:pb-32">
      <div className="max-w-3xl mx-auto text-center px-4">
        <p className={`${heroEnter.eyebrow} text-primary text-[13px] font-semibold uppercase tracking-[0.2em] mb-6`}>
          Automatisation de vos process, avec ou sans IA
        </p>
        <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.05] tracking-[-0.03em]`}>
          Vos relances, vos devis, vos rendez-vous : <span className="text-primary">tout se gère sans vous.</span>
        </h1>
        <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-2xl mx-auto`}>
          Je repère dans votre semaine ce qui se répète, et je le fais tourner sans vous. Souvent, une automatisation simple suffit. Quand il faut lire, trier ou rédiger, j&apos;ajoute un agent IA. Vous récupérez vos soirées, et la capacité de prendre plus de clients sans embaucher.
        </p>
        <div className={`${heroEnter.actions} flex flex-col sm:flex-row gap-4 justify-center mt-10`}>
          <Button variant="primary" href="/rendez-vous">
            Réserver mon diagnostic gratuit
          </Button>
          <Button variant="secondary" href="/quiz">
            Faire le quiz (2 min)
          </Button>
        </div>
        <p className={`${heroEnter.note} text-text-faint text-sm mt-5 max-w-xl mx-auto`}>
          30 minutes en visio. Vous recevez un diagnostic écrit sous 48&nbsp;h, que vous travailliez avec moi ou non.
        </p>
        {/* Retour client (accord de Laurent Bazile pour être cité, cas détaillé sur /geometres). */}
        <figure className={`${heroEnter.closing} inline-block bg-surface-2 border border-border-strong rounded-2xl px-6 py-4 mt-12`}>
          <blockquote className="text-white text-base md:text-lg font-medium">
            «&nbsp;J&apos;utilise le site <span className="text-primary">tous les jours.</span>&nbsp;»
          </blockquote>
          <figcaption className="text-text-muted text-sm mt-1">
            Laurent Bazile, géomètre-expert
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
