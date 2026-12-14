import Link from 'next/link'
import { stylePreviews, type StylePreviewId } from '@/lib/style-previews'

// Barre des aperçus de style, affichée seulement sur les pages cachées
// (voir src/lib/style-previews.ts). Elle garde la position de défilement d'un
// style à l'autre, pour comparer la même section. Sur mobile, seul le style
// affiché porte son nom en entier ; elle se place au-dessus de la barre d'actions.
export default function StyleBar({ current }: { current: StylePreviewId }) {
  return (
    <nav
      aria-label="Aperçu des styles"
      className="tone-dark fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-[45] flex items-center gap-1 rounded-full bg-ink p-1.5 ring-1 ring-border-strong shadow-[var(--shadow-md)] max-w-[calc(100vw-16px)] overflow-x-auto"
    >
      {stylePreviews.map((style) => {
        const active = style.id === current
        return (
          <Link
            key={style.id}
            href={style.href}
            replace
            scroll={false}
            aria-current={active ? 'page' : undefined}
            className={`shrink-0 rounded-full px-3.5 py-2.5 text-[13px] leading-none font-semibold whitespace-nowrap transition-colors duration-150 ${
              active ? 'bg-paper text-ink' : 'text-text-muted hover:text-fg'
            }`}
          >
            {style.short}
            <span className={active ? undefined : 'hidden sm:inline'}>{style.rest}</span>
          </Link>
        )
      })}
    </nav>
  )
}
