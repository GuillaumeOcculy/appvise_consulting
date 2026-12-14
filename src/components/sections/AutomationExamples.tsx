import { Repeat, Bot } from 'lucide-react'
import CheckItem from '@/components/ui/CheckItem'

// Exemples de ce qui s'automatise, pas des résultats clients : la liste réelle
// d'un client sort de son diagnostic. Ne pas y ajouter de chiffres.
const columns = [
  {
    icon: Repeat,
    label: 'Sans IA',
    title: 'Des règles simples, exécutées à chaque fois.',
    items: [
      'Relancer un devis ou une facture resté sans réponse',
      'Proposer un créneau, confirmer le rendez-vous, envoyer le rappel',
      'Recopier une demande du formulaire vers votre logiciel',
      'Vous prévenir quand quelque chose attend votre décision',
    ],
  },
  {
    icon: Bot,
    label: 'Avec un agent IA',
    title: 'Quand il faut lire, trier ou rédiger.',
    items: [
      'Préparer la réponse à vos e-mails courants, que vous relisez avant envoi',
      'Trier des CV ou des demandes selon vos critères',
      'Rédiger une annonce ou un compte rendu à partir de vos notes',
      'Vérifier qu\'un dossier est complet avant qu\'il vous arrive',
    ],
  },
]

export default function AutomationExamples() {
  return (
    <section id="exemples" aria-labelledby="examples-heading" className="tone-white text-fg py-16 lg:py-24 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary text-[11px] font-semibold uppercase tracking-[0.2em]">
            Ce que j&apos;automatise
          </p>
          <h2 id="examples-heading" className="font-heading font-semibold text-2xl md:text-4xl mt-3 tracking-[-0.02em]">
            Ce qui se répète peut tourner sans vous.
          </h2>
          <p className="text-text-muted text-lg mt-4 leading-relaxed max-w-2xl mx-auto">
            La plupart du temps, il n&apos;y a pas besoin d&apos;intelligence artificielle. Il faut un process clair et des outils qui se parlent. L&apos;IA vient en renfort, là où il faut comprendre un texte ou en écrire un.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {columns.map((col) => (
            <div key={col.label} className="bg-surface border border-border rounded-2xl p-7 lg:p-8">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 mb-4">
                <col.icon size={20} className="text-primary" />
              </span>
              <p className="text-primary text-[11px] font-semibold uppercase tracking-[0.2em]">
                {col.label}
              </p>
              <h3 className="font-heading font-semibold text-xl mt-3">{col.title}</h3>
              <div className="mt-6 space-y-3">
                {col.items.map((item) => (
                  <CheckItem key={item}>
                    <span className="text-fg/85 text-[15px] leading-relaxed">{item}</span>
                  </CheckItem>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center mt-10">
          <p className="text-text-muted text-sm">
            Des exemples. Votre liste à vous sort du diagnostic.
          </p>
          <p className="text-fg/85 text-lg leading-relaxed mt-6">
            Sans IA ou avec, je fais les deux. Et si rien ne mérite d&apos;être automatisé chez vous, <span className="text-primary">je vous le dis.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
