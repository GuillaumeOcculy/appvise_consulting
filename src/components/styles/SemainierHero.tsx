import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

// Style 2 · Semainier (aperçu caché, voir src/lib/style-previews.ts).
// Le haut de page est une semaine d'agenda de bureau : les mêmes tâches
// reviennent chaque jour, puis passent en « automatique ». Semaine d'exemple,
// tâches tirées de « Ce que j'automatise ».
const jours = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven']
const heures = ['9 h', '10 h', '11 h', '12 h']

// [jour (0-4), heure (0-3), libellé]
const taches: [number, number, string][] = [
  [0, 0, 'Relancer les devis'],
  [2, 0, 'Relancer les devis'],
  [4, 0, 'Relancer les devis'],
  [1, 1, 'Confirmer les rendez-vous'],
  [3, 1, 'Confirmer les rendez-vous'],
  [0, 2, 'Recopier les demandes'],
  [1, 2, 'Recopier les demandes'],
  [3, 2, 'Recopier les demandes'],
  [2, 3, 'Trier les e-mails'],
  [4, 3, 'Trier les e-mails'],
]

// « rendez-vous » et « e-mails » ne se coupent pas au trait d'union dans les petites cases.
function nowrapCompounds(text: string) {
  return text.split(/(rendez-vous|e-mails)/).map((part, i) =>
    i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part,
  )
}

export default function SemainierHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="semainier-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-14 lg:gap-14 items-center">
        <div>
          <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[34px] md:text-[46px] lg:text-[54px] leading-[1.04] tracking-[-0.025em]`}>
            Vos relances, vos devis, vos <span className="whitespace-nowrap">rendez-vous&nbsp;:</span> <span className="text-primary">tout se gère sans vous.</span>
          </h1>
          <p className={`${heroEnter.body} text-text-muted text-lg mt-6 max-w-xl`}>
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

        <figure className={`${heroEnter.closing} semainier-agenda`}>
          <span aria-hidden="true" className="semainier-signet" />
          <div className="semainier-grid" role="img" aria-label="Exemple de semaine : les relances, les confirmations de rendez-vous, les demandes à recopier et le tri des e-mails reviennent plusieurs fois, puis passent en automatique.">
            <span aria-hidden="true" />
            {jours.map((jour, d) => (
              <span key={jour} aria-hidden="true" className={`semainier-day ${d > 2 ? 'max-sm:hidden' : ''}`}>{jour}</span>
            ))}
            {heures.map((heure, h) => (
              <div key={heure} aria-hidden="true" className="contents">
                <span className="semainier-hour">{heure}</span>
                {jours.map((jour, d) => {
                  const tache = taches.find(([td, th]) => td === d && th === h)
                  return (
                    <span key={jour} className={`semainier-cell ${d > 2 ? 'max-sm:hidden' : ''}`}>
                      {tache && (
                        <span className="semainier-task" style={{ '--n': taches.indexOf(tache) } as React.CSSProperties}>
                          <span className="semainier-task-label">{nowrapCompounds(tache[2])}</span>
                          <span className="semainier-task-auto">Automatique</span>
                        </span>
                      )}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
          <figcaption className="semainier-foot">
            <span>Semaine d&apos;exemple. Ce qui revient chaque semaine part en automatique.</span>
            <span className="semainier-quote">«&nbsp;J&apos;utilise le site tous les jours.&nbsp;» Laurent Bazile, géomètre-expert</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
