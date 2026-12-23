import Image from 'next/image'
import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

// Style 3 · Pochette (aperçu caché, voir src/lib/style-previews.ts).
// Le haut de page est une pochette de disque : un grand aplat cobalt, la photo
// cadrée serré dans un coin, des titres en capitales serrées. Le titre et
// l'action restent sur le fond clair, à gauche.
export default function PochetteHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="pochette-hero text-fg">
      <div className="pochette-wrap">
        <div className="pochette-copy">
          <h1 id="hero-heading" className={`${heroEnter.title} pochette-title`}>
            Vos relances, vos devis, vos <span className="whitespace-nowrap">rendez-vous&nbsp;:</span> <span className="text-primary">tout se gère sans vous.</span>
          </h1>
          <p className={`${heroEnter.body} text-text-muted text-lg mt-7 max-w-xl`}>
            Je repère dans votre semaine ce qui se répète, et je le fais tourner sans vous. Souvent, une automatisation simple suffit. Quand il faut lire, trier ou rédiger, j&apos;ajoute un agent IA. Vous récupérez vos soirées, et la capacité de prendre plus de clients sans embaucher.
          </p>
          <div className={`${heroEnter.actions} flex flex-col sm:flex-row sm:flex-wrap gap-4 mt-9`}>
            <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
              Réserver mon diagnostic gratuit
            </Button>
            <Button variant="secondary" href="/quiz" className="whitespace-nowrap">
              Faire le quiz (2 min)
            </Button>
          </div>
          <p className={`${heroEnter.note} text-text-faint text-sm mt-5 max-w-md`}>
            30 minutes en visio. Vous recevez un diagnostic écrit sous 48&nbsp;h, que vous travailliez avec moi ou non.
          </p>
        </div>

        <figure className={`${heroEnter.closing} pochette-band`}>
          <p aria-hidden="true" className="pochette-label">
            Diagnostic gratuit<span> · </span>30&nbsp;min<span> · </span>écrit sous 48&nbsp;h
          </p>
          <div className="pochette-photo">
            <Image
              src="/images/profile_picture.png"
              alt="Guillaume Occuly"
              width={800}
              height={800}
              priority
              sizes="(min-width: 1024px) 460px, 70vw"
            />
          </div>
          <figcaption className="pochette-caption">
            <span className="pochette-name">Guillaume Occuly</span>
            <span className="pochette-quote">«&nbsp;J&apos;utilise le site tous les jours.&nbsp;»</span>
            <span className="pochette-by">Laurent Bazile, géomètre-expert</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
