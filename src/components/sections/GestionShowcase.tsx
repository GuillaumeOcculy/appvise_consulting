'use client'

import { useId } from 'react'
import { BrowserFrame, PhoneFrame } from '@/components/ui/DeviceFrames'
import TabPills from '@/components/ui/TabPills'
import { useTabs } from '@/lib/useTabs'

// Section « Derrière le site » de /site-sur-mesure et des pages métier : la gestion, montrée en
// grand sur ordinateur (c'est là qu'on fait l'administratif), avec le même écran sur téléphone.
// Un onglet par activité, pour que chacun reconnaisse la sienne. Sans propriété, le bloc montre
// les cinq activités de /site-sur-mesure ; une page métier passe ses propres écrans.
//
// D'où viennent les captures de /site-sur-mesure (21 et 23 décembre 2026) :
// - « Pâtisserie » : la gestion conçue pour un pâtissier (pains au beurre en précommande).
//   Guillaume a demandé de la montrer, sans donner l'adresse du site. Écran choisi
//   sans chiffre d'affaires.
// - les quatre autres : des écrans conçus pendant la prospection. Ce ne sont pas des clients.
//   Jamais la proposition retenue : une autre, avec une autre couleur, un autre grand titre,
//   d'autres photos, d'autres noms, d'autres dates et d'autres prix. La règle et la liste sont
//   dans docs/captures-maquettes.md : la compléter à chaque nouvelle capture.
// Toutes les données affichées sont inventées, et la note sous le bloc le dit.
// Ne jamais écrire qu'un de ces écrans est « en service » tant que ce n'est pas vrai.

export type GestionScreen = {
  id: string
  tab: string
  address: string
  title: string
  what: string
  alt: string
  // Hauteur de la capture téléphone, pour une largeur de 600.
  phoneHeight?: number
}

const defaultScreens: GestionScreen[] = [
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
    id: 'labo',
    tab: 'Traiteur',
    address: 'Gestion · Aujourd’hui',
    title: 'Touchez un plat, vous voyez qui l’attend.',
    what: 'Les quantités du jour s’additionnent à chaque commande. Et chaque plat dit pour qui il est, et pour quelle heure.',
    alt: 'Écran « À préparer » d’un traiteur : les entrées, les plats et les accompagnements du jour avec leurs quantités, et à droite les cinq commandes qui attendent le rôti de veau',
  },
  {
    id: 'sorties',
    tab: 'Club de plongée',
    address: 'Gestion · La semaine',
    title: 'La semaine en mer, sortie par sortie.',
    what: 'Les places prises, la houle, et la sortie qu’il faut maintenir ou annuler. Et pour le prochain départ, qui est déjà là.',
    alt: 'Écran « La semaine » d’un club de plongée : les sorties des sept jours avec le nombre de plongeurs et la houle, la liste « À faire aujourd’hui » et les plongeurs présents à 9 h',
  },
  {
    id: 'dossiers',
    tab: 'Pension pour chats',
    address: 'Gestion · Dossiers',
    title: 'Un dossier par chat, jusqu’au retour à la maison.',
    what: 'Le papier qui manque se voit tout de suite, avec les jours qu’il reste pour l’envoyer. Puis l’arrivée, le séjour et le départ.',
    alt: 'Écran « Un dossier par chat » d’une pension : cinq colonnes, des dossiers où il manque un papier jusqu’aux chats qui rentrent chez eux aujourd’hui',
  },
  {
    id: 'places',
    tab: 'Atelier',
    address: 'Gestion · Places',
    title: 'Les places qui restent, sans recompter.',
    what: 'Chaque carré est une place : payée, à suivre ou libre. Quand quelqu’un annule, vous proposez sa place à la personne suivante, d’un seul geste.',
    alt: 'Écran « Places » d’un atelier : les cours du jour avec un carré par place, les choses à faire, puis les stages et leurs places libres',
  },
]

export default function GestionShowcase({
  screens = defaultScreens,
  folder,
  label = 'Choisir une activité pour voir sa gestion',
  note = 'Écrans de gestion conçus pour cinq activités. Les noms et les chiffres affichés sont des exemples.',
}: {
  screens?: GestionScreen[]
  // Dossier des captures, sous `public/images/sites/`.
  folder?: string
  label?: string
  // `null` quand la page le dit déjà ailleurs (pages métier : sous les sites, en haut).
  note?: string | null
}) {
  // Les exemples défilent seuls toutes les 6 s tant qu'on ne choisit pas (useTabs).
  const { rootProps, ...tabs } = useTabs(screens.length, 6000)
  const baseId = useId()
  const screen = screens[tabs.active]
  const images = `/images/sites/${folder ? `${folder}/` : ''}gestion-${screen.id}`

  return (
    <div className="w-full" {...rootProps}>
      <TabPills items={screens} tabs={tabs} baseId={baseId} label={label} />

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
            src={`${images}-ordinateur.webp`}
            alt={screen.alt}
            address={screen.address}
            width={2240}
            height={1400}
            sizes="(min-width: 1152px) 1090px, (min-width: 640px) 94vw, 150vw"
            className="hero-enter [--enter-dur:320ms] [--enter-rise:8px]"
            imageClassName="w-[165%] max-w-none sm:w-full"
          />
          <PhoneFrame
            src={`${images}-telephone.webp`}
            alt="Le même écran sur téléphone"
            height={screen.phoneHeight}
            sizes="(min-width: 640px) 208px, 120px"
            className="hero-enter [--enter-dur:320ms] [--enter-rise:14px] [--enter-delay:120ms] absolute bottom-0 right-0 w-[30%] min-w-[112px] sm:w-[19%] sm:max-w-[208px]"
          />
        </div>

        {/* Toutes les légendes occupent la même case et une seule se voit : la hauteur est celle de la
            plus longue, et la suite de la page ne bouge pas quand les exemples défilent. */}
        <div className="mt-5 grid max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          {screens.map((s) => (
            <div key={s.id} className={`[grid-area:1/1] ${s.id === screen.id ? '' : 'invisible'}`}>
              <p className="font-heading font-semibold text-lg text-fg">{s.title}</p>
              <p className="text-text-muted text-[15px] leading-relaxed mt-1.5">{s.what}</p>
            </div>
          ))}
        </div>
      </div>

      {note && <p className="text-text-muted text-xs mt-6 text-center lg:text-left">{note}</p>}
    </div>
  )
}
