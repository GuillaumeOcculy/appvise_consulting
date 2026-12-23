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
  description: 'Mes réalisations : automatisation, développement sur-mesure et intégration IA pour indépendants et TPE, et références techniques grands comptes.',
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
        <a href="/" className="text-primary hover:underline text-sm">
          &larr; Retour à l&apos;accueil
        </a>

        <div className="text-center mt-8">
          <h1 className="font-heading font-semibold text-3xl md:text-4xl">
            Cas clients
          </h1>
          <p className="text-text-muted text-lg mt-4 max-w-2xl mx-auto">
            Automatisation, développement sur-mesure et IA : chaque mission est différente, chaque résultat est concret.
          </p>
        </div>
        </div>
      </header>

      <div className="tone-paper text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <div className="max-w-6xl mx-auto px-4">
        {/* Les missions pour indépendants et TPE d'abord : c'est le lecteur de ce site. */}
        <section aria-labelledby="tpe-heading">
          <h2 id="tpe-heading" className="font-heading font-semibold text-xl md:text-2xl mb-6">
            Indépendants et TPE
          </h2>
          <MissionCards />
        </section>

        <section aria-labelledby="refs-heading" className="mt-16 lg:mt-20">
          <h2 id="refs-heading" className="font-heading font-semibold text-xl md:text-2xl">
            Références techniques
          </h2>
          <p className="text-text-muted mt-2 mb-6 max-w-2xl">
            Avant d&apos;automatiser pour des indépendants, j&apos;ai développé pour des startups et des grands comptes.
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
              Expérience salariée · Intégration IA en entreprise
            </span>
            <img
              src="/logos/sidecare.svg"
              alt="SideCare"
              className="h-7 w-auto object-contain opacity-70 [filter:var(--logo-filter)] self-start sm:self-auto"
            />
          </div>
          <h2 id="experience-ia-heading" className="font-heading font-semibold text-2xl md:text-3xl mt-4 tracking-[-0.02em]">
            SideCare : l&apos;IA intégrée à l&apos;échelle d&apos;une scale-up santé/RH.
          </h2>
          <p className="text-text-muted mt-3 leading-relaxed max-w-3xl">
            Ingénieur IA et développeur Ruby on Rails chez SideCare, je déploie l&apos;IA dans les produits
            et les équipes d&apos;une scale-up de la complémentaire santé.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mt-8">
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Plateforme multi-chatbots IA santé</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Des milliers de collaborateurs accompagnés par des assistants IA spécialisés (nutrition, sommeil,
                fitness, santé mentale), conformes RGPD et sécurisés. Architecture multi-bots via Mistral AI.
              </p>
            </div>
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Vérification documentaire par IA</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Contrôle documentaire (CNI, passeports, bulletins de salaire, KBIS…) automatisé pour des milliers
                d&apos;entreprises : moteur OCR + Mistral AI, temps de traitement réduit de façon majeure.
              </p>
            </div>
            <div className="bg-surface-2 border border-border rounded-xl p-5">
              <h3 className="font-heading font-semibold text-base">Formation des équipes à l&apos;IA</h3>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                Montée en compétence des équipes marketing et produit sur les outils IA, dont Claude Code.
              </p>
            </div>
          </div>
          <p className="text-fg/80 mt-8 border-t border-border pt-6 leading-relaxed">
            Ce que j&apos;intègre à l&apos;échelle d&apos;une scale-up, je l&apos;adapte pour les
            <span className="text-primary"> indépendants et les TPE</span> via Appvise Consulting.
          </p>
        </section>

        <div className="mt-16 bg-surface border border-border rounded-2xl p-8 text-center">
          <h2 className="font-heading font-semibold text-xl">Un problème similaire au vôtre ?</h2>
          <p className="text-text-muted mt-2">
            Réservez un diagnostic gratuit de 30 minutes. Vous le recevez par écrit sous 48&nbsp;h.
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
