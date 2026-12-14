import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { stylePreviews } from '@/lib/style-previews'

// Page cachée : l'index des aperçus de style. C'est le lien à envoyer pour
// recueillir des avis : une vignette et un bouton par style. Aucun lien n'y
// mène depuis le site, elle est absente du sitemap et exclue des moteurs de
// recherche. Voir src/lib/style-previews.ts.
export const metadata: Metadata = {
  title: 'Aperçu des styles',
  robots: { index: false, follow: false },
}

export default function StylesIndexPage() {
  return (
    <>
      {/* En-tête sur le fond signature, puis le contenu sur une feuille claire (tons : globals.css). */}
      <header className="text-fg pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-primary text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
            Aperçu des styles
          </p>
          <h1 className="font-heading font-semibold text-3xl md:text-4xl">
            Quel style vous donne le plus envie de prendre rendez-vous&nbsp;?
          </h1>
          <p className="text-text-muted text-lg mt-4 max-w-2xl mx-auto">
            La page et les textes sont les mêmes. Seules les couleurs changent. Ouvrez chaque style, puis passez de l&apos;un à l&apos;autre avec la barre en bas de l&apos;écran.
          </p>
        </div>
      </header>

      <div className="tone-paper text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <ul className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {stylePreviews.map((style) => (
            <li key={style.id} className="bg-surface border border-border rounded-2xl overflow-hidden flex flex-col">
              {/* La vignette ouvre le style elle aussi ; le bouton reste le lien annoncé. */}
              <Link href={style.href} tabIndex={-1} aria-hidden="true" className="block border-b border-border">
                <Image
                  src={style.image}
                  alt=""
                  width={1200}
                  height={750}
                  sizes="(min-width: 1024px) 488px, (min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto"
                />
              </Link>
              <div className="flex flex-col flex-1 p-6">
                <h2 className="font-heading font-semibold text-xl">
                  {style.short}
                  {style.rest}
                </h2>
                <p className="text-text-muted mt-1">{style.description}</p>
                <div className="mt-auto pt-6">
                  <Button variant={style.id === 'sombre' ? 'secondary' : 'primary'} size="sm" href={style.href}>
                    {style.cta}
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
