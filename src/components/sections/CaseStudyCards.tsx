const missions = [
  {
    label: 'Géomètre-expert · Cabinet Laurent Bazile',
    title: 'Ne parler qu\'aux clients qui ont vraiment besoin de lui.',
    body: 'Un site vitrine professionnel, un questionnaire qui qualifie chaque demande en amont, des rendez-vous qui se calent seuls. Fini les appels avec des prospects hors cible.',
    stat: {
      value: 'Tous les jours',
      caption: 'il s\'en sert pour son activité',
    },
  },
  {
    label: 'Confiserie · Savoirs Sucrés',
    title: 'Connaître le coût réel de chaque produit.',
    body: 'Un outil sur-mesure calcule le prix de revient de ses 10 références. Fini le tableur à la main.',
    stat: {
      value: '15–30 min / produit',
      caption: 'de calcul manuel en moins',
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
          <p className="text-text-muted text-[15px] leading-relaxed mt-3">{m.body}</p>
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
