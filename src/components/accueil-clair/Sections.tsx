import type React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, Check, Star, X, Youtube } from 'lucide-react'
import Button from '@/components/ui/Button'
import { YOUTUBE_URL } from '@/lib/constants'
import { BeforeAfter, StepsReveal } from './interactive'
import { about, automations, finalCta, guarantee, method, problem, proofs } from './content'

// Le corps de l'accueil réécrit (série 2 des aperçus clairs), après le haut de
// page propre à chaque style. Sept blocs ; l'appel final reste le dernier.
// Chaque bloc porte .ac-band (fond A) ou .ac-band.ac-alt (fond B) : les styles
// changent ces fonds, les encadrés et l'appel final (src/styles/accueil-clair.css).

const container = 'max-w-6xl mx-auto px-4'
const h2 = 'font-heading font-semibold text-[28px] md:text-[38px] leading-[1.1] tracking-[-0.025em]'

function ProblemBlock() {
  return (
    <section aria-labelledby="ac-problem" className="ac-band text-fg py-20 lg:py-28">
      <div className={container}>
        <h2 id="ac-problem" className={`${h2} max-w-3xl`}>{problem.title}</h2>
        <ul className="grid md:grid-cols-3 gap-x-10 gap-y-8 mt-12">
          {problem.items.map((item) => (
            <li key={item.title} className="ac-problem-item">
              <h3 className="font-heading font-semibold text-lg">{item.title}</h3>
              <p className="text-text-muted mt-2">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="text-fg text-lg mt-12 max-w-2xl">{problem.close}</p>
      </div>
    </section>
  )
}

function AutomationsBlock({ demo = false }: { demo?: boolean }) {
  return (
    <section id="exemples" aria-labelledby="ac-auto" className="ac-band ac-alt text-fg py-20 lg:py-28 scroll-mt-24">
      <div className={container}>
        <div className="max-w-2xl">
          <h2 id="ac-auto" className={h2}>{automations.title}</h2>
          <p className="text-text-muted text-lg mt-4">{automations.intro}</p>
        </div>
        {demo && (
          <div className="mt-12">
            <BeforeAfter />
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {automations.columns.map((col) => (
            <div key={col.label} className="ac-card p-7 lg:p-8">
              <p className="ac-eyebrow">{col.label}</p>
              <h3 className="font-heading font-semibold text-xl mt-4">{col.title}</h3>
              <ul className="mt-6 space-y-4">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-3 text-text-muted">
                    <Check size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-text-muted mt-8 max-w-2xl">{automations.note}</p>
      </div>
    </section>
  )
}

function ProofsBlock() {
  return (
    <section id="cas-clients" aria-labelledby="ac-proofs" className="ac-band text-fg py-20 lg:py-28">
      <div className={container}>
        <h2 id="ac-proofs" className={h2}>{proofs.title}</h2>
        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {proofs.cases.map((c) => (
            <article key={c.label} className="ac-card p-7 lg:p-8 flex flex-col">
              <p className="text-text-faint text-sm">{c.label}</p>
              <h3 className="font-heading font-semibold text-xl mt-2">{c.title}</h3>
              <p className="text-text-muted mt-3">{c.body}</p>
              <div className="mt-auto pt-8 flex items-end justify-between gap-4 flex-wrap">
                <p>
                  <span className="block font-heading font-semibold text-primary text-3xl tracking-[-0.02em]">{c.value}</span>
                  <span className="text-text-muted text-sm">{c.caption}</span>
                </p>
                {c.href && (
                  <Link href={c.href} className="ac-text-link">
                    {c.link} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-2 text-text-muted text-sm">
          <BadgeCheck size={16} className="text-primary" aria-hidden="true" />
          {proofs.reviewsTitle}
        </div>
        <ul className="grid md:grid-cols-3 gap-5 mt-4">
          {proofs.reviews.map((r) => (
            <li key={r.name}>
              <figure className="ac-card p-6 h-full flex flex-col">
                <div className="flex gap-0.5 text-primary" aria-label="5 étoiles sur 5">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill="currentColor" aria-hidden="true" />)}
                </div>
                <blockquote className="text-fg mt-4">«&nbsp;{r.quote}&nbsp;»</blockquote>
                <figcaption className="mt-auto pt-5 text-sm">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-text-muted">, {r.company}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link href="/cas-clients" className="ac-text-link mt-8">
          {proofs.all} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

function MethodBlock() {
  return (
    <section aria-labelledby="ac-method" className="ac-band ac-alt text-fg py-20 lg:py-28">
      <div className={container}>
        <h2 id="ac-method" className={h2}>{method.title}</h2>
        <StepsReveal>
          {method.steps.map((step, i) => (
            <li key={step.title} className="ac-step" style={{ '--i': i } as React.CSSProperties}>
              <span className="ac-step-num" aria-hidden="true">{i + 1}</span>
              <h3 className="font-heading font-semibold text-lg mt-5">{step.title}</h3>
              <p className="text-text-muted mt-2">{step.body}</p>
            </li>
          ))}
        </StepsReveal>
      </div>
    </section>
  )
}

function GuaranteeSection() {
  return (
    <section aria-labelledby="ac-guarantee" className="ac-band text-fg py-20 lg:py-28">
      <div className={container}>
        <div className="ac-guarantee grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-16 p-8 md:p-12 lg:p-14">
          <div>
            <h2 id="ac-guarantee" className={h2}>{guarantee.title}</h2>
            <p className="text-text-muted text-lg mt-5">{guarantee.body}</p>
            <p className="text-fg mt-6 font-medium">{guarantee.close}</p>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <ul className="space-y-4">
              {guarantee.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
                Réserver mon diagnostic gratuit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutBlock() {
  return (
    <section aria-labelledby="ac-about" className="ac-band ac-alt text-fg py-20 lg:py-28">
      <div className={container}>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-20">
          <div>
            <h2 id="ac-about" className={h2}>{about.title}</h2>
            <div className="flex items-center gap-4 mt-8">
              <Image src="/images/profile_picture.png" alt={about.name} width={128} height={128} className="w-16 h-16 rounded-full object-cover" />
              <p className="flex flex-col">
                <span className="font-heading font-semibold text-lg">{about.name}</span>
                <span className="text-text-muted text-sm">{about.role}</span>
              </p>
            </div>
            {about.body.map((p) => (
              <p key={p} className="text-text-muted mt-5">{p}</p>
            ))}
            {YOUTUBE_URL && (
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="ac-text-link mt-6">
                <Youtube size={18} aria-hidden="true" /> {about.youtube}
              </a>
            )}
          </div>
          <div>
            <div className="ac-card p-7 lg:p-8">
              <h3 className="font-heading font-semibold text-lg">{about.refusalsTitle}</h3>
              <ul className="mt-5 space-y-4">
                {about.refusals.map((r) => (
                  <li key={r} className="flex gap-3 text-text-muted">
                    <X size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-text-faint text-sm mt-10">{about.logosTitle}</p>
            <ul className="grid grid-cols-3 gap-x-6 gap-y-4 mt-4 items-center">
              {about.logos.map((logo) => (
                <li key={logo.name} className="h-14 flex items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} loading="lazy" className={`ac-logo ${logo.h} w-auto max-w-full`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section aria-labelledby="ac-final" className="ac-final text-fg py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 id="ac-final" className={h2}>{finalCta.title}</h2>
        <p className="text-text-muted text-lg mt-5">{finalCta.body}</p>
        <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-x-6 gap-y-3 mt-9">
          <Button variant="primary" href="/rendez-vous" className="whitespace-nowrap">
            Réserver mon diagnostic gratuit
          </Button>
          <Link href="/quiz" className="ac-quiz-link">Pas encore prêt ? Faites le quiz (2 min)</Link>
        </div>
        <p className="text-text-faint text-sm mt-8">P.-S. {finalCta.ps}</p>
      </div>
    </section>
  )
}

/** demo : la semaine avant / après dans « Ce qui peut tourner sans vous » (style 6). */
export default function AccueilClairSections({ demo = false }: { demo?: boolean }) {
  return (
    <>
      <ProblemBlock />
      <AutomationsBlock demo={demo} />
      <ProofsBlock />
      <MethodBlock />
      <GuaranteeSection />
      <AboutBlock />
      <FinalCta />
    </>
  )
}
