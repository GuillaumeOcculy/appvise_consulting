import Link from 'next/link'
import { LayoutGrid } from 'lucide-react'
import { STYLES_INDEX_PATH, stylePreviews, type StylePreviewId } from '@/lib/style-previews'

// Barre des aperçus de style, affichée seulement sur les pages cachées
// (voir src/lib/style-previews.ts). Elle garde la position de défilement d'un
// style à l'autre, pour comparer la même section ; le premier bouton ramène à
// l'index (/styles). Sur mobile, seul le style affiché porte son nom en entier ;
// elle se place au-dessus de la barre d'actions.
// Elle ne montre que les styles du même groupe (les cinq clairs, ou les aperçus d'avant).
export default function StyleBar({ current }: { current: StylePreviewId }) {
  const group = stylePreviews.find((style) => style.id === current)?.group
  return (
    <nav
      aria-label="Aperçu des styles"
      className="tone-dark fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-[45] flex items-center gap-1 rounded-full bg-ink p-1.5 ring-1 ring-border-strong shadow-[var(--shadow-md)] max-w-[calc(100vw-16px)] overflow-x-auto"
    >
      <Link
        href={STYLES_INDEX_PATH}
        aria-label="Tous les styles"
        className="shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-[13px] leading-none font-semibold whitespace-nowrap text-text-muted hover:text-fg transition-colors duration-150"
      >
        <LayoutGrid size={14} aria-hidden="true" />
        <span className="hidden sm:inline">Tous les styles</span>
      </Link>
      <span aria-hidden="true" className="shrink-0 w-px h-4 bg-border-strong" />
      {stylePreviews.filter((style) => style.group === group).map((style) => {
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
