/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getCaseStudies } from '@/lib/case-studies'
import { createMetadata } from '@/lib/metadata'
import { REDIRECTED_CASE_SLUGS } from '@/lib/constants'
import { MissionCards } from '@/components/sections/CaseStudyCards'
import Button from '@/components/ui/Button'

export const metadata = createMetadata({
  title: 'Cas clients',
  description: 'Ce que j’ai construit, et ce que cela a changé\u00a0: un géomètre-expert, une confiserie, puis Effy, Altares, Wifirst et d’autres. Le problème, la solution, le résultat.',
  path: '/cas-clients',
})

export default function CaseStudiesPage() {
  // On ne liste que les cas publiables : les 3 cas redirigés (301) sont exclus du listing.
  const redirected = new Set<string>(REDIRECTED_CASE_SLUGS)
  const caseStudies = getCaseStudies().filter(cs => !redirected.has(cs.slug))

  return (
    <>
      {/* En-tête sur le fond signature, puis le contenu sur une feuille claire (tons : globals.css). */}
      <header className="text-fg pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="max-w-6xl mx-auto px-4">
        <Link href="/" className="text-primary hover:underline text-sm">
          &larr; Retour à l&apos;accueil
        </Link>

        <div className="text-center mt-8">
          <h1 className="font-heading font-semibold text-3xl md:text-4xl">
            Ce que j’ai construit, et ce que cela a changé.
          </h1>
          <p className="text-text-muted text-lg mt-4 max-w-2xl mx-auto">
            D’abord deux dirigeants qui ont confié à un outil ce qu’ils faisaient à la main. Puis les entreprises pour lesquelles j’ai développé avant.
          </p>
        </div>
        </div>
      </header>

      <div className="tone-paper text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <div className="max-w-6xl mx-auto px-4">
        {/* Les missions pour indépendants et dirigeants d'abord : c'est le lecteur de ce site. */}
        <section aria-labelledby="missions-heading">
          <h2 id="missions-heading" className="font-heading font-semibold text-xl md:text-2xl mb-6">
            Pour des indépendants et des dirigeants
          </h2>
          <MissionCards />
        </section>

        <section aria-labelledby="refs-heading" className="mt-16 lg:mt-20">
          <h2 id="refs-heading" className="font-heading font-semibold text-xl md:text-2xl">
            Pour de grandes marques et des startups
          </h2>
          <p className="text-text-muted mt-2 mb-6 max-w-2xl">
            Des outils dont beaucoup de monde se sert. J’apporte le même soin aux vôtres.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/cas-clients/${cs.slug}`}
                className="group relative block bg-surface border border-border rounded-2xl p-6 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-2 transition-all duration-200 focus:outline-2 focus:outline-primary focus:outline-offset-2"
                aria-label={`Voir l'étude de cas ${cs.title}`}
              >
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full font-medium">
                  {cs.sector}
                </span>
                {cs.logo && (
                  <img
                    src={cs.logo}
                    alt={cs.title}
                    className={`absolute top-6 right-6 w-auto object-contain ${cs.slug === 'wifirst' ? 'h-[4.5rem] max-w-[88px]' : 'h-6 max-w-[88px]'} ${cs.logoRaw ? '' : '[filter:var(--logo-filter)]'}`}
                  />
                )}
                <h3 className="font-heading font-semibold text-2xl mt-4">
                  <span className="text-primary">{cs.statValue}</span> {cs.statLabel}
                </h3>
                <p className="text-text-muted text-sm mt-2">{cs.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-text-muted transition-colors group-hover:text-primary">
                  Lire le cas
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Expérience salariée — distincte des missions client Appvise (SideCare = CDI en scale-up, pas un client). */}
        <section aria-labelledby="experience-ia-heading" className="mt-16 lg:mt-20 bg-surface border border-border rounded-2xl p-7 lg:p-10">
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-text-muted text-[11px] font-semibold uppercase tracking-[0.2em]">
              Expérience salariée · L’IA en entreprise
            </span>
            <img
              src="/logos/sidecare.svg"
              alt="SideCare"
              className="h-7 w-auto object-contain opacity-70 [filter:var(--logo-filter)] self-start sm:self-auto"
            />
          </div>
          <h2 id="experience-ia-heading" className="font-heading font-semibold text-2xl md:text-3xl mt-4 tracking-[-0.02em]">
            SideCare{'\u00a0'}: l’IA au travail, dans une complémentaire santé.
          </h2>
          <p className="text-text-muted mt-3 leading-relaxed max-w-3xl">
            Je suis ingénieur IA et développeur chez SideCare. J’installe l’IA dans les outils de
            l’entreprise, et j’apprends aux équipes à s’en servir.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mt-8">
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Des assistants pour les salariés</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Des milliers de salariés sont accompagnés sur le sommeil, la nutrition, le sport ou la santé
                mentale. Leurs données sont protégées, dans le respect du RGPD.
              </p>
            </div>
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Des documents vérifiés tout seuls</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Cartes d’identité, bulletins de salaire, KBIS{'\u00a0'}: l’IA lit et contrôle les pièces de milliers
                d’entreprises. Un dossier se traite beaucoup plus vite.
              </p>
            </div>
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Des équipes qui savent s’en servir</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Je forme le marketing et le produit aux outils d’IA, pour leur travail de tous les jours.
              </p>
            </div>
          </div>
          <p className="text-fg/80 mt-8 border-t border-border pt-6 leading-relaxed">
            Ce que j’apprends là-bas sert aussi aux
            <span className="text-primary"> indépendants et aux dirigeants</span> que j’accompagne avec Appvise Consulting.
          </p>
        </section>

        <div className="mt-16 bg-surface border border-border rounded-2xl p-8 text-center">
          <h2 className="font-heading font-semibold text-xl">Et chez vous, qu’est-ce qui revient chaque semaine{'\u00a0'}?</h2>
          <p className="text-text-muted mt-2">
            On le regarde ensemble, 30&nbsp;minutes en visio. Vous recevez un écrit sous 48&nbsp;h, que l’on travaille ensemble ou non.
          </p>
          <div className="mt-6">
            <Button variant="primary" href="/rendez-vous">
              Réserver mon diagnostic gratuit
            </Button>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}
