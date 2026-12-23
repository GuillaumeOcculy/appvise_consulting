'use client'

import { useId } from 'react'
import { ExternalLink } from 'lucide-react'
import { BrowserFrame, PhoneFrame } from '@/components/ui/DeviceFrames'
import { useTabs } from '@/lib/useTabs'

// Haut de /site-sur-mesure : quatre sites, un par geste du client (se faire
// livrer, commander, réserver, prendre rendez-vous), montrés sur ordinateur et sur téléphone.
//
// Captures prises les 20 et 21 décembre 2026. Règles :
// - n'ajouter un site qu'avec l'accord du client pour être cité (A Tavola : prévu au
//   devis ; Cabinet Laurent Bazile : déjà cité sur /geometres ; Maison Ayaba :
//   « En ligne », sans autre précision).
// - `status` et `href` seulement pour un site public. Pour les autres, on ne donne pas
//   l'adresse et on ne dit rien de plus (demande de Guillaume) : ne pas écrire « en ligne ».
// - A Tavola : c'est la nouvelle version du site, « Les envies ». Une pizza n'a pas encore
//   sa photo (Alla Bolognese) : la garder hors du cadre si on refait la capture.
// - « Commander » : un site conçu pendant la prospection, ajouté à la demande de Guillaume
//   (21/12/2026). Ce n'est pas un client : son nom et sa marque sont remplacés par « Votre
//   maison », y compris sur les étiquettes. Pas de mention sous le site (demande de Guillaume),
//   mais ne jamais écrire que c'est un client ou que le site est en ligne.
// Pour refaire une capture : 1440×900 (ordinateur) et iPhone 14 (téléphone), puis
// `public/images/sites/<nom>-ordinateur.webp` et `<nom>-telephone.webp`.

type Site = {
  id: string
  tab: string
  name: string
  kind: string
  what: string
  // Renseigné seulement pour un site public : on ne dit rien d'un site dont l'adresse n'est pas donnée.
  status?: string
  // Texte de la barre d'adresse dessinée. Le domaine réel seulement si le site est public.
  address: string
  href?: string
  image: string
}

const sites: Site[] = [
  {
    id: 'livraison',
    tab: 'Livraison',
    name: 'A Tavola',
    kind: 'pizzeria à Abidjan',
    what: 'Le client compose sa commande depuis son téléphone, sans application à installer. Rien ne part en cuisine sans l’accord de la gérante.',
    address: 'Commande en ligne',
    image: 'atavola-envies',
  },
  {
    id: 'commander',
    tab: 'Commander',
    name: 'Votre maison',
    kind: 'charcuterie vendue aux épiceries',
    what: 'L’épicier touche un paquet, et il s’ajoute à sa demande. S’il est déjà client, il reprend sa dernière commande. Le site se lit en quatre langues.',
    address: 'Commande en ligne',
    image: 'charcuterie',
  },
  {
    id: 'reserver',
    tab: 'Réserver',
    name: 'Maison Ayaba',
    kind: 'appartements à Cotonou',
    what: 'Le visiteur compare les appartements et les prix, puis réserve ou pose sa question sur WhatsApp, avec un message déjà rédigé.',
    status: 'En ligne',
    address: 'maison-ayaba.com',
    href: 'https://maison-ayaba.com',
    image: 'ayaba',
  },
  {
    id: 'rendez-vous',
    tab: 'Prendre rendez-vous',
    name: 'Cabinet Laurent Bazile',
    kind: 'géomètre-expert en Guadeloupe',
    what: 'Le client décrit son besoin, choisit son créneau et règle en ligne. Le cabinet reçoit une demande déjà préparée.',
    status: 'En ligne',
    address: 'clbge.com',
    href: 'https://clbge.com',
    image: 'clbge',
  },
]

export default function SiteShowcase() {
  // Les exemples défilent seuls toutes les 6 s tant qu'on ne choisit pas (useTabs).
  const { active, setActive, tabRefs, onKeyDown, rootProps, playing, cycling, autoplay } = useTabs(sites.length, 6000)
  const baseId = useId()
  const site = sites[active]

  return (
    <div className="w-full" {...rootProps}>
      <div
        role="tablist"
        aria-label="Quatre sites, selon ce que fait le client"
        className="flex flex-wrap justify-center lg:justify-start gap-2"
      >
        {sites.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${s.id}`}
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
              {s.tab}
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

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${site.id}`}
        className="mt-5 text-left"
      >
        {/* `key` rejoue l'entrée à chaque changement d'onglet. Le téléphone dépasse en bas à droite. */}
        <div key={site.id} className="relative pb-10 pr-3 sm:pr-6">
          <BrowserFrame
            src={`/images/sites/${site.image}-ordinateur.webp`}
            alt={`Le site de ${site.name}, ${site.kind}, sur ordinateur`}
            address={site.address}
            sizes="(min-width: 1024px) 600px, 92vw"
            priority={active === 0}
            className="hero-enter [--enter-dur:320ms] [--enter-rise:8px]"
          />
          <PhoneFrame
            src={`/images/sites/${site.image}-telephone.webp`}
            alt="Le même site sur téléphone"
            sizes="176px"
            priority={active === 0}
            className="hero-enter [--enter-dur:320ms] [--enter-rise:14px] [--enter-delay:120ms] absolute bottom-0 right-0 w-[30%] min-w-[104px] max-w-[176px]"
          />
        </div>

        <div className="mt-4 max-w-xl">
          <p className="text-fg text-[15px] font-medium">
            {site.name}
            <span className="text-text-muted font-normal">, {site.kind}</span>
          </p>
          <p className="text-text-muted text-[15px] leading-relaxed mt-1">{site.what}</p>
          {site.status && (
            <p className="text-text-muted text-sm mt-2">
              {site.status}
              {site.href && (
                <>
                  {' · '}
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 text-fg font-medium underline underline-offset-4 decoration-primary hover:text-primary"
                  >
                    Voir le site
                    <ExternalLink size={14} aria-hidden />
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
