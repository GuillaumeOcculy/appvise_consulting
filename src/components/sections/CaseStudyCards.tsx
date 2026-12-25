const missions = [
  {
    label: 'Géomètre-expert · Cabinet Laurent Bazile',
    title: 'Il ne parle plus qu’aux clients qui ont vraiment besoin de lui.',
    body: 'Avant, une partie de ses appels ne menait à rien\u00a0: ces personnes n’étaient pas pour lui. Aujourd’hui, un questionnaire prépare chaque demande sur son site, et les rendez-vous se calent seuls.',
    stat: {
      value: 'Tous les jours',
      caption: 'il se sert de son site pour son activité',
    },
  },
  {
    label: 'Confiserie · Savoirs Sucrés',
    title: 'Le coût réel de chaque produit, sans tableur.',
    body: 'Avant, le prix de revient se calculait à la main, produit par produit. Aujourd’hui, un outil sur mesure le calcule pour ses 10\u00a0références.',
    stat: {
      value: '15 à 30\u00a0min',
      caption: 'de calcul en moins, par produit',
    },
  },
]

// Grille seule, réutilisée en tête de /cas-clients.
export function MissionCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {missions.map((m) => (
        <div
          key={m.label}
          className="flex flex-col bg-surface border border-border rounded-2xl p-7 lg:p-8"
        >
          <span className="text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em]">
            {m.label}
          </span>
          <h3 className="font-heading font-semibold text-xl mt-3">{m.title}</h3>
          <p className="text-text-muted text-[15px] leading-relaxed mt-3 mb-6">{m.body}</p>
          {m.stat && (
            <div className="mt-auto pt-6 border-t border-border">
              <p className="font-heading font-semibold text-primary text-2xl md:text-3xl tracking-[-0.02em]">
                {m.stat.value}
              </p>
              <p className="text-text-muted text-[13px] mt-1">{m.stat.caption}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function CaseStudyCards() {
  return (
    <section id="cas-clients" aria-labelledby="cases-heading" className="tone-white text-fg py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <h2 id="cases-heading" className="font-heading font-semibold text-2xl md:text-4xl text-center mb-12">
          Quelques missions concrètes.
        </h2>
        <MissionCards />
      </div>
    </section>
  )
}
