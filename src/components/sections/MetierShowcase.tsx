'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { BrowserFrame, PhoneFrame } from '@/components/ui/DeviceFrames'
import TabPills from '@/components/ui/TabPills'
import type { MetierTrade } from '@/content/metiers/types'
import { useTabs } from '@/lib/useTabs'

// Haut d'une page métier : un onglet par métier, et dans chaque onglet au moins trois sites, sur
// ordinateur et sur téléphone. Un seul se voit en grand, les autres attendent en vignette : la page
// reste courte sur téléphone.
//
// Ce sont des exemples, pas des clients : la phrase sous le bloc le dit, une seule fois dans la
// page. Ne pas la retirer, et ne jamais écrire qu'un de ces sites est en ligne.
export default function MetierShowcase({
  trades,
  folder,
  label,
}: {
  trades: MetierTrade[]
  // Dossier des captures, sous `public/images/sites/`.
  folder: string
  label: string
}) {
  // Les métiers défilent seuls toutes les 6 s tant qu'on ne choisit ni métier ni exemple (useTabs).
  const { rootProps, ...tabs } = useTabs(trades.length, 6000)
  // L'exemple choisi dans chaque métier : on le retrouve en revenant sur l'onglet.
  const [picked, setPicked] = useState<Record<string, number>>({})
  const baseId = useId()

  const trade = trades[tabs.active]
  const index = picked[trade.id] ?? 0
  const site = trade.sites[index]
  const first = tabs.active === 0 && index === 0
  const image = (id: string, device: 'ordinateur' | 'telephone') => `/images/sites/${folder}/${id}-${device}.webp`

  const pick = (i: number) => {
    tabs.setActive(tabs.active)
    setPicked({ ...picked, [trade.id]: i })
  }

  return (
    <div className="w-full" {...rootProps}>
      <TabPills items={trades} tabs={tabs} baseId={baseId} label={label} />

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${trade.id}`}
        className="mt-5 text-left"
      >
        {/* `key` rejoue l'entrée à chaque changement. Le téléphone dépasse en bas à droite. */}
        <div key={site.id} className="relative pb-10 pr-3 sm:pr-6">
          <BrowserFrame
            src={image(site.id, 'ordinateur')}
            alt={site.alt}
            address={site.address}
            sizes="(min-width: 1024px) 600px, 92vw"
            priority={first}
            className="hero-enter [--enter-dur:320ms] [--enter-rise:8px]"
          />
          <PhoneFrame
            src={image(site.id, 'telephone')}
            alt="Le même site sur téléphone"
            sizes="176px"
            priority={first}
            className="hero-enter [--enter-dur:320ms] [--enter-rise:14px] [--enter-delay:120ms] absolute bottom-0 right-0 w-[30%] min-w-[104px] max-w-[176px]"
          />
        </div>

        <div role="group" aria-label={`Exemples pour ${trade.tab}`} className="mt-4 flex gap-2 sm:gap-3">
          {trade.sites.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === index}
              aria-label={s.title}
              onClick={() => pick(i)}
              className={`flex-1 max-w-[76px] sm:max-w-[112px] overflow-hidden rounded-sm border-2 cursor-pointer transition-[border-color,opacity] duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
                i === index ? 'border-fg' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Image
                src={image(s.id, 'ordinateur')}
                alt=""
                width={1280}
                height={800}
                sizes="112px"
                className="block w-full h-auto"
              />
            </button>
          ))}
        </div>

        {/* Toutes les légendes occupent la même case et une seule se voit : la hauteur est celle de la
            plus longue, et la suite de la page ne bouge pas quand les exemples changent. */}
        <div className="mt-4 grid max-w-xl">
          {trades.flatMap((t) => t.sites).map((s) => (
            <div key={s.id} className={`[grid-area:1/1] ${s.id === site.id ? '' : 'invisible'}`}>
              <p className="text-fg text-[15px] font-medium">{s.title}</p>
              <p className="text-text-muted text-[15px] leading-relaxed mt-1">{s.what}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-text-muted text-xs mt-4 text-left">
        Écrans conçus pour montrer le principe. Les noms et les chiffres sont des exemples.
      </p>
    </div>
  )
}
