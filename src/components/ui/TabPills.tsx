'use client'

import type { useTabs } from '@/lib/useTabs'

// Rangée d'onglets en pastilles, avec la barre qui avance quand ils défilent seuls (useTabs).
// Partagée par les blocs « sites » et « gestion ». Le panneau porte `${baseId}-panel` et
// `aria-labelledby={`${baseId}-tab-${id}`}`.
export default function TabPills({
  items,
  tabs,
  baseId,
  label,
}: {
  items: readonly { id: string; tab: string }[]
  tabs: Omit<ReturnType<typeof useTabs>, 'rootProps'>
  baseId: string
  label: string
}) {
  const { active, setActive, registerTab, onKeyDown, playing, cycling, autoplay } = tabs

  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap justify-center lg:justify-start gap-2">
      {items.map((item, i) => {
        const selected = i === active
        return (
          <button
            key={item.id}
            ref={(el) => registerTab(i, el)}
            type="button"
            role="tab"
            id={`${baseId}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`${baseId}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className={`relative overflow-hidden min-h-11 px-4 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
              selected
                ? 'bg-dark text-white'
                : 'border border-border-strong text-fg/80 hover:text-fg hover:border-fg/50'
            }`}
          >
            {item.tab}
            {selected && cycling && (
              <span
                key={active}
                aria-hidden
                className="tab-progress"
                style={{ animationDuration: `${autoplay}ms`, animationPlayState: playing ? 'running' : 'paused' }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
