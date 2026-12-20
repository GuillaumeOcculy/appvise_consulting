import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="text-fg pt-36 pb-24 lg:pt-52 lg:pb-32">
      <div className="max-w-3xl mx-auto text-center px-4">
        <p className={`${heroEnter.eyebrow} text-primary text-[11px] font-semibold uppercase tracking-[0.2em] mb-6`}>
          Automatisation de vos process, avec&nbsp;ou&nbsp;sans&nbsp;IA
        </p>
        <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.05] tracking-[-0.03em] text-balance`}>
          Vos relances, vos devis, vos rendez-vous : <span className="text-primary">ils&nbsp;tournent sans&nbsp;vous.</span>
        </h1>
        <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-2xl mx-auto`}>
          Je repère dans votre semaine ce qui se répète, et je le fais tourner sans vous. Souvent, une automatisation simple suffit. Quand il faut lire, trier ou rédiger, j&apos;ajoute un agent IA. Vous récupérez vos soirées, et la capacité de prendre plus de clients sans embaucher.
        </p>
        <div className={`${heroEnter.actions} flex flex-col items-center gap-1 mt-10`}>
          <Button variant="primary" href="/rendez-vous">
            Réserver mon diagnostic gratuit
          </Button>
          <Link
            href="/quiz"
            className="inline-block py-3 text-sm text-text-muted underline underline-offset-4 decoration-fg/30 hover:text-fg hover:decoration-primary transition-colors"
          >
            Pas encore prêt ? Faites le quiz (2&nbsp;min)
          </Link>
        </div>
        {/* La personne avec qui le visiteur passera les 30 minutes, à côté du bouton. */}
        <div className={`${heroEnter.note} flex items-center justify-center gap-3 mt-6 text-left`}>
          <Image
            src="/images/profile_picture.png"
            alt=""
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover shrink-0 ring-1 ring-border-strong"
          />
          <p className="text-text-muted text-sm max-w-sm">
            <span className="text-fg font-medium">30 minutes en visio avec moi, Guillaume Occuly.</span>{' '}
            Diagnostic écrit sous 48&nbsp;h, que vous travailliez avec moi ou non.
          </p>
        </div>
        {/* Retour client (accord de Laurent Bazile pour être cité, cas détaillé sur /geometres). */}
        <figure className={`${heroEnter.closing} inline-block bg-surface-2 border border-border-strong rounded-2xl px-6 py-4 mt-12`}>
          <blockquote className="text-fg text-base md:text-lg font-medium">
            «&nbsp;J&apos;utilise le site <span className="text-primary">tous les jours.</span>&nbsp;»
          </blockquote>
          <figcaption className="text-text-muted text-sm mt-1">
            Laurent Bazile, géomètre-expert. Ses demandes sont triées et ses rendez-vous se calent seuls.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
