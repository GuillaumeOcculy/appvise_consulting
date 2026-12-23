import Image from 'next/image'

// Cadres dessinés autour d'une capture d'écran : une fenêtre de navigateur et un téléphone.
// Utilisés sur /site-sur-mesure et sur les pages métier (sites en haut, gestion plus bas).
// Les captures sont dans `public/images/sites/` : 16:10 pour l'ordinateur, portrait pour le téléphone.
// Le cadre est à l'encre sur toutes les pages : sa barre d'adresse prend le ton sombre, pour que
// l'adresse et les trois points restent lisibles sur le fond clair du site.

export function BrowserFrame({
  src,
  alt,
  address,
  width = 1280,
  height = 800,
  sizes,
  priority = false,
  className = '',
  imageClassName = 'w-full',
}: {
  src: string
  alt: string
  // Texte de la barre d'adresse. Un vrai domaine seulement si le site est public.
  address: string
  width?: number
  height?: number
  sizes: string
  priority?: boolean
  className?: string
  // Largeur de la capture dans le cadre. Plus de 100 % : elle est coupée à droite.
  imageClassName?: string
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border-strong bg-ink shadow-[var(--shadow-panel)] ${className}`}
    >
      <div className="tone-dark flex items-center gap-3 px-3 py-2 border-b border-border">
        <span aria-hidden className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-fg/25" />
          <span className="w-2 h-2 rounded-full bg-fg/25" />
          <span className="w-2 h-2 rounded-full bg-fg/25" />
        </span>
        <span className="flex-1 max-w-[240px] truncate rounded-md bg-fg/10 px-2.5 py-1 text-[11px] text-fg/80">
          {address}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={`block h-auto ${imageClassName}`}
      />
    </div>
  )
}

export function PhoneFrame({
  src,
  alt,
  width = 600,
  height = 1022,
  sizes,
  priority = false,
  className = '',
}: {
  src: string
  alt: string
  width?: number
  height?: number
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <div
      className={`rounded-[18px] sm:rounded-[24px] bg-ink p-1 sm:p-1.5 border border-border-strong shadow-[var(--shadow-panel)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="block w-full h-auto rounded-[14px] sm:rounded-[18px]"
      />
    </div>
  )
}
