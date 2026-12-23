import Button from '@/components/ui/Button'
import { heroEnter } from '@/lib/motion'

// Style 1 · Registre (aperçu caché, voir src/lib/style-previews.ts).
// Le haut de page est une page de registre : à gauche le titre et l'action,
// à droite les tâches de la semaine, rayées une à une quand elles passent en
// automatique. Les lignes sont des exemples tirés de « Ce que j'automatise ».
const lignes = [
  { tache: 'Relancer les devis restés sans réponse', ensuite: 'Tourne seul' },
  { tache: <>Proposer un créneau, confirmer le <span className="whitespace-nowrap">rendez-vous</span></>, ensuite: 'Tourne seul' },
  { tache: 'Recopier la demande du formulaire dans le logiciel', ensuite: 'Tourne seul' },
  { tache: 'Trier les demandes, préparer les réponses', ensuite: 'Agent IA' },
]

export default function RegistreHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="registre-hero text-fg pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 lg:pl-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-14 lg:gap-16 items-start">
        <div>
          <h1 id="hero-heading" className={`${heroEnter.title} font-heading font-semibold text-[34px] md:text-[46px] lg:text-[54px] leading-[1.04] tracking-[-0.03em]`}>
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

        <figure className={`${heroEnter.closing} registre-page`}>
          <table className="registre-table w-full text-left">
            <caption className="sr-only">Exemple de registre : les tâches de la semaine et ce qu&apos;elles deviennent</caption>
            <thead>
              <tr>
                <th scope="col">Chaque semaine, à la main</th>
                <th scope="col" className="text-right">Ensuite</th>
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, i) => (
                <tr key={i} style={{ '--row': i } as React.CSSProperties}>
                  <td>
                    <span className="registre-strike">{ligne.tache}</span>
                  </td>
                  <td className="text-right">
                    <span className="registre-stamp">{ligne.ensuite}</span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Ce qui vous reste</th>
                <td className="text-right">Votre métier</td>
              </tr>
            </tfoot>
          </table>
          <figcaption className="registre-foot">
            <span>Exemple. Votre liste à vous sort du diagnostic.</span>
            <span className="registre-quote">
              «&nbsp;J&apos;utilise le site tous les jours.&nbsp;» Laurent Bazile, géomètre-expert
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
