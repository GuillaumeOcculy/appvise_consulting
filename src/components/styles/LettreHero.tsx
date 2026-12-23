import Image from 'next/image'
import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

// Style 4 · Lettre (aperçu caché, voir src/lib/style-previews.ts).
// Le haut de page est une lettre à en-tête : les conditions de l'appel en
// haut à droite, le titre en objet, la signature, et l'avis client en P.-S.
export default function LettreHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="lettre-hero text-fg pt-28 pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-10">
        <dl className={`${heroEnter.eyebrow} lettre-terms`}>
          <div><dt>Diagnostic</dt><dd>gratuit</dd></div>
          <div><dt>Durée</dt><dd>30&nbsp;min en visio</dd></div>
          <div><dt>Compte rendu</dt><dd>écrit sous 48&nbsp;h</dd></div>
        </dl>

        <p className={`${heroEnter.eyebrow} lettre-objet`} aria-hidden="true">Objet</p>
        <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[34px] md:text-[46px] lg:text-[54px] leading-[1.06] tracking-[-0.02em]`}>
          Vos relances, vos devis, vos <span className="whitespace-nowrap">rendez-vous&nbsp;:</span> <span className="text-primary">tout se gère sans vous.</span>
        </h1>

        <p className={`${heroEnter.body} text-text-muted text-lg mt-8`}>
          Je repère dans votre semaine ce qui se répète, et je le fais tourner sans vous. Souvent, une automatisation simple suffit. Quand il faut lire, trier ou rédiger, j&apos;ajoute un agent IA. Vous récupérez vos soirées, et la capacité de prendre plus de clients sans embaucher.
        </p>

        <div className={`${heroEnter.actions} lettre-sign`}>
          <Image src="/images/profile_picture.png" alt="" width={112} height={112} className="lettre-sign-photo" />
          <p>
            <span className="lettre-sign-name">Guillaume Occuly</span>
            <span className="lettre-sign-role">Appvise Consulting</span>
          </p>
        </div>

        <div className={`${heroEnter.actions} flex flex-col sm:flex-row sm:flex-wrap gap-4 mt-10`}>
          <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
            Réserver mon diagnostic gratuit
          </Button>
          <Button variant="secondary" href="/quiz" className="whitespace-nowrap">
            Faire le quiz (2 min)
          </Button>
        </div>
        <p className={`${heroEnter.note} text-text-faint text-sm mt-5`}>
          Vous recevez le diagnostic écrit que vous travailliez avec moi ou non.
        </p>

        <figure className={`${heroEnter.closing} lettre-ps`}>
          <span className="lettre-ps-mark">P.-S.</span>
          <blockquote>«&nbsp;J&apos;utilise le site tous les jours.&nbsp;»</blockquote>
          <figcaption>Laurent Bazile, géomètre-expert</figcaption>
        </figure>
      </div>
    </section>
  )
}
