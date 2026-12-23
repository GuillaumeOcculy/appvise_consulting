'use client'

import { useId } from 'react'
import { BrowserFrame, PhoneFrame } from '@/components/ui/DeviceFrames'
import { useTabs } from '@/lib/useTabs'

// Section « Derrière le site » de /site-sur-mesure : la gestion, montrée en grand sur
// ordinateur (c'est là qu'on fait l'administratif), avec le même écran sur téléphone.
// Un onglet par activité, pour que chacun reconnaisse la sienne.
//
// D'où viennent les captures (20 et 21 décembre 2026) :
// - « Pâtisserie » : la gestion conçue pour Harold (pains au beurre en précommande).
//   Guillaume a demandé de la montrer, sans donner l'adresse du site. Écran choisi
//   sans chiffre d'affaires.
// - les quatre autres : des écrans conçus pendant la prospection. Le nom et le logo de
//   l'entreprise ont été remplacés par « Votre maison », « Votre club », « Votre pension »,
//   « Votre atelier » avant la capture, y compris sur les photos de produits : ce ne sont pas des clients, ne pas remettre leur nom.
// Toutes les données affichées sont inventées, et la note sous le bloc le dit.
// Ne jamais écrire qu'un de ces écrans est « en service » tant que ce n'est pas vrai.

type Screen = {
  id: string
  tab: string
  address: string
  title: string
  what: string
  alt: string
  // Hauteur de la capture téléphone, pour une largeur de 600.
  phoneHeight?: number
}

const screens: Screen[] = [
  {
    id: 'precommande',
    tab: 'Pâtisserie',
    address: 'Gestion · À préparer',
    title: 'Ce qu’il faut préparer, date par date.',
    what: 'À partir des commandes reçues, l’écran dit combien de pains faire, saveur par saveur. Les étiquettes s’impriment d’un geste.',
    alt: 'Écran « À préparer » : 8 pains à faire jeudi, détaillés par saveur, puis les commandes du jour',
    phoneHeight: 945,
  },
  {
    id: 'charcuterie',
    tab: 'Charcuterie',
    address: 'Gestion · Une seule saisie',
    title: 'Vous écrivez une fois, les trois papiers se remplissent.',
    what: 'La commande habituelle du client est déjà remplie, il reste à changer une quantité. Le bon de commande, le bon de livraison et la facture suivent.',
    alt: 'Écran « Une seule saisie » : la commande d’un client à gauche, et à droite le bon de commande, le bon de livraison et la facture déjà remplis',
  },
  {
    id: 'plongee',
    tab: 'Club de plongée',
    address: 'Gestion · Accueil',
    title: 'La journée du club sur un seul écran.',
    what: 'Les départs, qui est déjà là pour le bateau de 8 h, les papiers à vérifier, et les quelques décisions qui attendent quelqu’un.',
    alt: 'Écran d’accueil d’un club de plongée : la liste « À faire aujourd’hui », les trois départs du jour et les plongeurs du bateau de 8 h',
  },
  {
    id: 'pension',
    tab: 'Pension pour chats',
    address: 'Gestion · Aujourd’hui',
    title: 'Les soins, les arrivées, les départs.',
    what: 'Ce qu’il y a à faire aujourd’hui, chat par chat, les dossiers à compléter, et les places libres sur les quatorze jours à venir.',
    alt: 'Écran du jour d’une pension pour chats : les soins à donner, les arrivées et les départs avec le solde à encaisser, les places libres',
  },
  {
    id: 'atelier',
    tab: 'Atelier',
    address: 'Gestion · Aujourd’hui',
    title: 'Ce qui s’est fait tout seul, et ce qui vous attend.',
    what: 'Les bulletins d’inscription lus, les appels notés, les réponses déjà écrites. Il reste quelques points qui demandent votre accord.',
    alt: 'Écran du jour d’un atelier : la liste de ce qui s’est fait tout seul depuis la veille, les points à traiter et le prochain stage',
  },
]

export default function GestionShowcase() {
  // Les exemples défilent seuls toutes les 6 s tant qu'on ne choisit pas (useTabs).
  const { active, setActive, tabRefs, onKeyDown, rootProps, playing, cycling, autoplay } = useTabs(screens.length, 6000)
  const baseId = useId()
  const screen = screens[active]

  return (
    <div className="w-full" {...rootProps}>
      <div
        role="tablist"
        aria-label="Choisir une activité pour voir sa gestion"
        className="flex flex-wrap justify-center lg:justify-start gap-2"
      >
        {screens.map((s, i) => {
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
        aria-labelledby={`${baseId}-tab-${screen.id}`}
        className="mt-6"
      >
        {/* `key` rejoue l'entrée à chaque changement d'onglet. Sur téléphone, la capture
            d'ordinateur est agrandie et coupée à droite pour rester lisible. */}
        <div key={screen.id} className="relative pb-10 pr-3 sm:pb-12 sm:pr-8">
          <BrowserFrame
            src={`/images/sites/gestion-${screen.id}-ordinateur.webp`}
            alt={screen.alt}
            address={screen.address}
            width={2240}
            height={1400}
            sizes="(min-width: 1152px) 1090px, (min-width: 640px) 94vw, 150vw"
            className="hero-enter [--enter-dur:320ms] [--enter-rise:8px]"
            imageClassName="w-[165%] max-w-none sm:w-full"
          />
          <PhoneFrame
            src={`/images/sites/gestion-${screen.id}-telephone.webp`}
            alt="Le même écran sur téléphone"
            height={screen.phoneHeight}
            sizes="(min-width: 640px) 208px, 120px"
            className="hero-enter [--enter-dur:320ms] [--enter-rise:14px] [--enter-delay:120ms] absolute bottom-0 right-0 w-[30%] min-w-[112px] sm:w-[19%] sm:max-w-[208px]"
          />
        </div>

        <div className="mt-5 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          <p className="font-heading font-semibold text-lg text-fg">{screen.title}</p>
          <p className="text-text-muted text-[15px] leading-relaxed mt-1.5">{screen.what}</p>
        </div>
      </div>

      <p className="text-text-muted text-xs mt-6 text-center lg:text-left">
        Écrans de gestion conçus pour cinq activités. Les noms et les chiffres affichés sont des exemples.
      </p>
    </div>
  )
}
