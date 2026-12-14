/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import { Youtube } from 'lucide-react'
import { YOUTUBE_URL } from '@/lib/constants'

// Qui je suis, ce que je ne ferai pas, et d'où vient mon expérience : un seul
// bloc de crédibilité avant l'appel final (il remplace les anciens blocs
// « Une base technique solide », badges et « Ce que je ne ferai pas »).

// Ce que je ne ferai pas. Ne pas y redire la garantie (déjà dans GuaranteeBlock).
const refusals = [
  'Vous vendre de l\'IA là où une règle simple suffit.',
  'Vous parler en jargon : on parle de vos relances et de vos clients, pas de technologies.',
]

// Logos de l'expérience passée (pas des missions d'automatisation).
// `h` est réglé logo par logo pour un poids optique égal.
type Client = { name: string; src: string; h: string }

const clients: Client[] = [
  { name: 'Effy', src: '/logos/effy.svg', h: 'h-7 lg:h-8' },
  { name: 'Altares D&B', src: '/logos/altares.svg', h: 'h-5 lg:h-6' },
  { name: 'Wifirst', src: '/logos/wifirst.svg', h: 'h-20 lg:h-24' },
  { name: 'SideCare', src: '/logos/sidecare.svg', h: 'h-11 lg:h-12' },
  { name: 'Solocal', src: '/logos/solocal.svg', h: 'h-6 lg:h-7' },
  { name: 'Weezevent', src: '/logos/weezevent.svg', h: 'h-7 lg:h-8' },
  { name: 'Hubflo', src: '/logos/hubflo.svg', h: 'h-7 lg:h-8' },
  { name: 'EasyCrowd', src: '/logos/easycrowd.svg', h: 'h-6 lg:h-7' },
  { name: 'Prium Solutions', src: '/logos/prium.png', h: 'h-6 lg:h-7' },
]

function LogoItem({ name, src, h, hidden = false }: Client & { hidden?: boolean }) {
  return (
    <li className="flex shrink-0 items-center justify-center px-8 lg:px-12" aria-hidden={hidden || undefined}>
      <img
        src={src}
        alt={hidden ? '' : name}
        loading="lazy"
        className={`${h} w-auto max-w-[170px] object-contain opacity-60 transition-opacity duration-200 hover:opacity-100 [filter:var(--logo-filter)]`}
      />
    </li>
  )
}

export default function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="tone-paper text-fg py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          <Image
            src="/images/profile_picture.png"
            alt="Guillaume Occuly"
            width={176}
            height={176}
            className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover shrink-0"
          />
          <div className="max-w-[62ch]">
            <h2 id="about-heading" className="font-heading font-semibold text-2xl md:text-4xl tracking-[-0.02em] text-center md:text-left">
              Guillaume Occuly
            </h2>
            <p className="text-fg/85 mt-4 text-lg leading-relaxed">
              Développeur web depuis plus de 10 ans, doublement certifié sur n8n, l&apos;outil d&apos;automatisation que j&apos;utilise, j&apos;automatise les process des indépendants et des TPE. Ce qui peut l&apos;être, je l&apos;automatise. Ce qui ne peut pas, je le développe sur mesure.
            </p>
            <p className="text-text-muted mt-4 leading-relaxed">
              Avant, j&apos;ai construit des outils utilisés par des millions de personnes, pour des entreprises comme Effy, Solocal ou Wifirst. Ce qui compte pour vous : ce que je livre est fait pour tenir dans la durée.
            </p>

            <h3 className="font-heading font-semibold text-lg mt-8">Ce que je ne ferai pas</h3>
            <ul role="list" className="mt-3 space-y-2">
              {refusals.map((item) => (
                <li key={item} className="flex gap-3 text-fg/85 leading-relaxed text-left">
                  <span aria-hidden className="mt-[0.6em] w-1.5 h-1.5 bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            {YOUTUBE_URL && (
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-fg underline underline-offset-4 decoration-fg/30 hover:decoration-primary"
              >
                <Youtube size={18} className="text-primary" />
                Ma chaîne YouTube
              </a>
            )}
          </div>
        </div>
      </div>

      <p className="text-center text-text-muted text-sm mt-16 px-4">
        J&apos;ai développé pour eux avant de me consacrer aux indépendants.
      </p>
      <div className="marquee-group marquee-mask mt-6 overflow-hidden">
        <ul className="animate-marquee flex w-max items-center">
          {clients.map((c) => (
            <LogoItem key={c.name} {...c} />
          ))}
          {clients.map((c) => (
            <LogoItem key={`dup-${c.name}`} {...c} hidden />
          ))}
        </ul>
      </div>
    </section>
  )
}
