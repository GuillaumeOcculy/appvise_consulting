import { tasks } from './content'

// Les dessins du haut de page (aperçus clairs, série 2). Données d'exemple,
// marquées comme telles à l'écran. Styles : src/styles/accueil-clair.css (.ac-week, .ac-ledger).

const jours = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven']
const heures = ['9 h', '10 h', '11 h', '12 h']

// [jour 0-4, créneau 0-3, tâche]
const semaine: [number, number, string][] = [
  [0, 0, tasks.relance],
  [2, 0, tasks.relance],
  [4, 0, tasks.relance],
  [1, 1, tasks.rdv],
  [3, 1, tasks.rdv],
  [0, 2, tasks.recopie],
  [1, 2, tasks.recopie],
  [3, 2, tasks.recopie],
  [2, 3, tasks.emails],
  [4, 3, tasks.emails],
]

// « rendez-vous » et « e-mails » ne se coupent pas au trait d'union.
function noBreak(text: string) {
  return text.split(/(rendez-vous|e-mails)/).map((part, i) =>
    i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part,
  )
}

/** La semaine en colonnes. mode : « animate » passe une fois en automatique au
 *  chargement ; « avant » / « apres » sont pilotés par BeforeAfter. */
export function WeekDiagram({ mode = 'animate', caption = true }: { mode?: 'animate' | 'avant' | 'apres'; caption?: boolean }) {
  return (
    <figure className={`ac-week ac-week--${mode}`}>
      <div
        className="ac-week-grid"
        role="img"
        aria-label={
          mode === 'avant'
            ? 'Exemple de semaine à la main : les relances, les confirmations de rendez-vous, les demandes à recopier et les e-mails courants reviennent plusieurs fois.'
            : 'Exemple de semaine : les relances, les confirmations de rendez-vous, les demandes à recopier et les e-mails courants passent en automatique.'
        }
      >
        <span aria-hidden="true" className="ac-week-corner" />
        {jours.map((jour, d) => (
          <span key={jour} aria-hidden="true" className={`ac-week-day ${d > 2 ? 'max-sm:hidden' : ''}`}>{jour}</span>
        ))}
        {heures.map((heure, h) => (
          <div key={heure} aria-hidden="true" className="contents">
            <span className="ac-week-hour">{heure}</span>
            {jours.map((jour, d) => {
              const i = semaine.findIndex(([td, th]) => td === d && th === h)
              return (
                <span key={jour} className={`ac-week-cell ${d > 2 ? 'max-sm:hidden' : ''}`}>
                  {i >= 0 && (
                    <span className="ac-week-task" style={{ '--n': i } as React.CSSProperties}>
                      <span className="ac-week-label">{noBreak(semaine[i][2])}</span>
                      <span className="ac-week-auto">Automatique</span>
                    </span>
                  )}
                </span>
              )
            })}
          </div>
        ))}
      </div>
      {caption && <figcaption className="ac-diagram-note">Semaine d&apos;exemple</figcaption>}
    </figure>
  )
}

const lignes = [
  { tache: 'Relancer les devis restés sans réponse', ensuite: 'Tourne seul' },
  { tache: <>Proposer un créneau, confirmer le <span className="whitespace-nowrap">rendez-vous</span></>, ensuite: 'Tourne seul' },
  { tache: 'Recopier la demande du formulaire dans le logiciel', ensuite: 'Tourne seul' },
  { tache: <>Trier les demandes, préparer les réponses aux <span className="whitespace-nowrap">e-mails</span></>, ensuite: 'Agent IA' },
]

/** Le tableau : les tâches de la semaine se barrent et reçoivent leur tampon. */
export function LedgerDiagram({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <figure className={`ac-ledger ac-ledger--${tone}`}>
      <table className="ac-ledger-table">
        <caption className="sr-only">Exemple : les tâches faites chaque semaine à la main et ce qu&apos;elles deviennent</caption>
        <thead>
          <tr>
            <th scope="col">Chaque semaine, à la main</th>
            <th scope="col">Désormais</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne, i) => (
            <tr key={i} style={{ '--row': i } as React.CSSProperties}>
              <td><span className="ac-ledger-strike">{ligne.tache}</span></td>
              <td><span className="ac-ledger-stamp ac-tag">{ligne.ensuite}</span></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Ce qui vous reste</th>
            <td>Votre métier</td>
          </tr>
        </tfoot>
      </table>
      <figcaption className="ac-diagram-note">Exemple. Votre liste à vous sort du diagnostic.</figcaption>
    </figure>
  )
}

type CheckRow = { label: string; meta?: string; value: string }

/** Le même tableau que LedgerDiagram, pour les pages métier : à gauche ce qui
 *  est vérifié ou demandé, à droite la réponse qui s'affiche ligne après ligne
 *  (même animation que l'accueil), puis le résultat en bas. */
export function CheckLedger({
  caption,
  headers,
  rows,
  foot,
  note,
}: {
  caption: string
  headers: [string, string]
  rows: CheckRow[]
  foot: [string, string]
  note: string
}) {
  return (
    <figure className="ac-ledger ac-ledger--light ac-ledger--check">
      <table className="ac-ledger-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{headers[0]}</th>
            <th scope="col">{headers[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} style={{ '--row': i } as React.CSSProperties}>
              <td>
                <span className="ac-check-label">{row.label}</span>
                {row.meta && <span className="ac-check-meta">{row.meta}</span>}
              </td>
              <td><span className="ac-ledger-stamp ac-tag">{row.value}</span></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">{foot[0]}</th>
            <td>{foot[1]}</td>
          </tr>
        </tfoot>
      </table>
      <figcaption className="ac-diagram-note">{note}</figcaption>
    </figure>
  )
}
