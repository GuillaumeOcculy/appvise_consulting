import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

// Style 5 · Calque (aperçu caché, voir src/lib/style-previews.ts).
// Le haut de page est un plan de géomètre : calque quadrillé, cotes sous les
// actions (30 min, 2 min), le circuit d'une demande dessiné à l'encre cobalt
// et un cartouche. Le circuit reprend le cas réel de Laurent Bazile.
const circuit = [
  { label: 'Demande reçue', note: 'par le site' },
  { label: 'Qualifiée', note: 'questionnaire en amont' },
  { label: 'Rendez-vous calé', note: 'seul, dans l\'agenda' },
  { label: 'Appel utile', note: 'avec un client qui en a besoin' },
]

export default function CalqueHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="calque-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-14 lg:gap-16 items-start">
        <div>
          <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[34px] md:text-[46px] lg:text-[54px] leading-[1.04] tracking-[-0.025em]`}>
            Vos relances, vos devis, vos <span className="whitespace-nowrap">rendez-vous&nbsp;:</span> <span className="text-primary">tout se gère sans vous.</span>
          </h1>
          <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-xl`}>
            Je repère dans votre semaine ce qui se répète, et je le fais tourner sans vous. Souvent, une automatisation simple suffit. Quand il faut lire, trier ou rédiger, j&apos;ajoute un agent IA. Vous récupérez vos soirées, et la capacité de prendre plus de clients sans embaucher.
          </p>
          <div className={`${heroEnter.actions} calque-actions`}>
            <div className="calque-action">
              <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
                Réserver mon diagnostic gratuit
              </Button>
              <span className="calque-cote" aria-hidden="true"><span>30 min</span></span>
            </div>
            <div className="calque-action">
              <Button variant="secondary" href="/quiz" className="whitespace-nowrap">
                Faire le quiz (2 min)
              </Button>
              <span className="calque-cote" aria-hidden="true"><span>2 min</span></span>
            </div>
          </div>
          <p className={`${heroEnter.note} text-text-faint text-sm mt-6 max-w-md`}>
            30 minutes en visio. Vous recevez un diagnostic écrit sous 48&nbsp;h, que vous travailliez avec moi ou non.
          </p>
        </div>

        <figure className={`${heroEnter.closing} calque-plan`}>
          <ol className="calque-circuit" aria-label="Exemple : le circuit d'une demande, une fois automatisé">
            {circuit.map((etape, i) => (
              <li key={etape.label} style={{ '--n': i } as React.CSSProperties}>
                <span className="calque-node" aria-hidden="true" />
                <span className="calque-step">{etape.label}</span>
                <span className="calque-note">{etape.note}</span>
              </li>
            ))}
          </ol>
          <figcaption className="calque-cartouche">
            <dl>
              <div className="calque-cartouche-wide"><dt>Plan</dt><dd>Le circuit d&apos;une demande, une fois automatisé</dd></div>
              <div><dt>Cas réel</dt><dd>Laurent Bazile, géomètre-expert</dd></div>
              <div><dt>Résultat</dt><dd>«&nbsp;J&apos;utilise le site tous les jours.&nbsp;»</dd></div>
              <div><dt>Établi par</dt><dd>Guillaume Occuly</dd></div>
              <div><dt>Diagnostic</dt><dd>écrit sous 48&nbsp;h</dd></div>
            </dl>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
