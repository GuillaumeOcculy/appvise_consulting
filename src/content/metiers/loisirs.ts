import type { MetierContent } from './types'

// /loisirs : clubs, sorties en mer et en nature, parcs, loueurs de vélos, de vans et de bateaux. Le
// client voit les dates et les places libres, réserve et verse l'acompte ; l'équipe retrouve les
// départs du jour, les inscrits et le matériel. La location de matériel de fête est sur /artisans.
//
// Captures du 23/12/2026 : des écrans conçus pendant la prospection. Ce ne sont pas des clients : ne
// jamais écrire qu'un de ces sites est en ligne ni qu'une de ces gestions est en service.
// Jamais la proposition retenue. La règle et la liste sont dans docs/captures-maquettes.md : la
// compléter à chaque nouvelle capture.

const BOOKING = 'Réservation en ligne'

export const loisirs: MetierContent = {
  path: '/loisirs',
  folder: 'loisirs',

  meta: {
    title: 'Réservation en ligne pour clubs, sorties et locations | Appvise Consulting',
    description:
      'Vos clients voient les dates et les places libres, réservent et versent l’acompte. Vous retrouvez les départs du jour, les inscrits et le matériel. Pour clubs, sorties en nature, parcs et loueurs.',
  },

  hero: {
    eyebrow: 'Clubs, bases nautiques, parcs, loueurs de vélos',
    title: 'Vos clients voient ce qui est libre samedi, et réservent.',
    accent: 'Vous ne quittez plus le quai, le mur ou l’atelier pour décrocher.',
    text: 'Je crée le site où l’on choisit sa date et où l’on verse l’acompte, même tard le soir. Derrière, une gestion simple tient les départs, les inscrits et le matériel, et prévient tout le monde quand la météo change.',
  },

  showcase: {
    label: 'Choisir une activité pour voir des exemples de sites',
    trades: [
      {
        id: 'club',
        tab: 'Club',
        sites: [
          {
            id: 'escalade',
            title: 'On commence par son niveau',
            what: 'Première fois ou déjà en tête de cordée\u00a0: chacun touche ce qu’il sait faire, et voit la séance qui lui va.',
            alt: 'Site d’une salle d’escalade\u00a0: cinq niveaux en photo, d’«\u00a0Essayer\u00a0» à «\u00a0Dehors\u00a0», et une séance découverte à réserver',
            address: BOOKING,
          },
          {
            id: 'bateau',
            title: 'Sa place sur le bateau, comme au théâtre',
            what: 'Le client choisit sa plongée, son départ, puis sa place. Il note sa taille et sa pointure, et vous préparez le matériel la veille.',
            alt: 'Site d’un club de plongée\u00a0: quatorze jours, six départs et le plan du bateau avec les places libres et les places prises',
            address: BOOKING,
          },
          {
            id: 'voile',
            title: 'Un bateau, une durée, une date',
            what: 'Trois heures en mer, une journée ou cinq matinées. Le prix par personne et le prochain départ se voient tout de suite.',
            alt: 'Site d’une école de voile\u00a0: un voilier en mer, cinq formules au choix, le prix par personne et le prochain départ avec les places libres',
            address: BOOKING,
          },
        ],
      },
      {
        id: 'sortie',
        tab: 'Sorties',
        sites: [
          {
            id: 'canoe',
            title: 'Une journée en famille, sans vous appeler',
            what: 'Deux adultes, deux enfants, leur âge\u00a0: le site dit quel jour c’est possible, et combien cela fait pour quatre.',
            alt: 'Site d’une base de canoë\u00a0: un canoë sur une eau calme bordée de sapins, le nombre d’adultes et d’enfants, les prochaines dates avec les places et le prix pour quatre',
            address: BOOKING,
          },
          {
            id: 'catamaran',
            title: 'Ce qui est pris, ce qui reste',
            what: 'Un rond par place, posé sur la photo du bateau. On choisit les siennes, et le total suit.',
            alt: 'Site d’une sortie en catamaran\u00a0: douze ronds sur la photo du bateau, deux places choisies, cinq déjà prises et cinq encore libres',
            address: BOOKING,
          },
          {
            id: 'parc',
            title: 'Une classe, un anniversaire ou un groupe',
            what: 'Chacun a son prix, ses règles et son bouton. La demande vous arrive avec la date et le nombre d’enfants.',
            alt: 'Site d’un parc animalier\u00a0: un âne, une chèvre et un agneau, avec le prix pour une classe, un anniversaire ou un groupe',
            address: BOOKING,
          },
        ],
      },
      {
        id: 'location',
        tab: 'Location',
        sites: [
          {
            id: 'velo',
            title: 'Un vélo à la taille de chacun',
            what: 'Tout-terrain, électrique ou enfant, avec le prix à la journée. Le client réserve son jour, et vous réglez la selle avant qu’il arrive.',
            alt: 'Site d’un loueur de vélos\u00a0: cinq types de vélos avec le prix à la journée, et une semaine de juillet pour choisir son jour',
            address: BOOKING,
          },
          {
            id: 'van',
            title: 'Trois vans, et celui qui part samedi',
            what: 'Le nombre de places, le prix de la semaine, la prochaine date libre. On choisit son van comme on choisit une clé.',
            alt: 'Site d’un loueur de vans\u00a0: trois vans avec leur nombre de places, un départ le samedi 12\u00a0juin et le prix de la semaine',
            address: BOOKING,
          },
          {
            id: 'skipper',
            title: 'Avec ou sans skipper\u00a0?',
            what: 'La question est posée dès la première page. Le client répond, et voit le bon prix pour ses dates.',
            alt: 'Site d’un loueur de voiliers\u00a0: deux photos, sans skipper ou avec un skipper, la région, la date et le prix de la semaine',
            address: BOOKING,
          },
        ],
      },
    ],
  },

  daily: {
    title: 'La haute saison, c’est quand vous êtes dehors. Et c’est là que tout le monde appelle.',
    text: 'Vous êtes à la barre, au pied du mur ou sous un vélo. Le téléphone, lui, sonne à l’accueil.',
    situations: [
      {
        title: '«\u00a0Il reste de la place samedi\u00a0?\u00a0»',
        body: 'La question de tout l’été. Pour répondre, il faut le planning, et il est resté à l’accueil.',
        cost: 'Le temps de rappeler, la famille a peut-être réservé ailleurs. Et une place vide au départ ne se rattrape pas.',
      },
      {
        title: 'Le vent se lève, il faut prévenir douze personnes.',
        body: 'Trouver les numéros, appeler, proposer une autre date, noter les réponses.',
        cost: 'Le dernier ne décroche pas. À huit heures, il est sur le quai avec ses enfants.',
      },
      {
        title: 'Trois inscrits ne sont pas venus.',
        body: 'Ils n’avaient rien versé. La veille, vous aviez dit non à une autre famille.',
        cost: 'Les places sont perdues, et le moniteur est là quand même.',
      },
      {
        title: 'Le même vélo est promis deux fois.',
        body: 'Une fois sur le carnet, une fois par message. Vous le voyez quand les deux clients sont devant la boutique.',
        cost: 'Il faut dire non à l’un des deux, le premier jour de ses vacances.',
      },
    ],
    closing: {
      before: 'On ne peut pas être sur l’eau et au bureau.',
      accent: 'Le planning peut répondre à votre place.',
      after: 'Vous gardez le dernier mot, surtout sur la météo.',
    },
  },

  sides: {
    title: 'Les places se réservent sans vous. Vous vous occupez de ceux qui sont là.',
    text: 'Le client choisit une date, dit combien ils seront et verse l’acompte. La place est prise, et elle disparaît du site.',
    clients: {
      title: 'Réserver quand l’envie est là.',
      items: [
        {
          what: 'Les dates, les départs et les places qui restent, toujours à jour.',
          gain: 'On sait tout de suite si c’est possible samedi, sans attendre votre appel.',
        },
        {
          what: 'Le nombre de personnes, leur âge, leur niveau, leur taille.',
          gain: 'Vous préparez le bon matériel et le bon groupe dès la veille.',
        },
        {
          what: 'L’acompte en ligne, du montant que vous fixez.',
          gain: 'Ceux qui ont versé quelque chose viennent, ou préviennent.',
        },
        {
          what: 'La décharge, le certificat ou l’accord des parents, envoyés avant de venir.',
          gain: 'Le départ ne commence plus par des papiers à remplir sur le capot.',
        },
        {
          what: 'Un bon cadeau, à utiliser à la date que l’on veut.',
          gain: 'On peut offrir une sortie le 24\u00a0décembre au soir, sans vous déranger.',
        },
      ],
    },
    you: {
      title: 'Voir la journée d’un coup d’œil.',
      items: [
        {
          what: 'Les départs du jour, avec les inscrits, les soldes et les besoins de chacun.',
          gain: 'Vous pointez les arrivées depuis le quai ou l’accueil.',
        },
        {
          what: 'Une sortie à annuler\u00a0: un seul geste.',
          gain: 'Chacun reçoit le message et d’autres dates. Personne ne se déplace pour rien.',
        },
        {
          what: 'Le rappel de la veille\u00a0: l’heure, le lieu, quoi apporter.',
          gain: 'Le groupe est à l’heure, avec les bonnes chaussures.',
        },
        {
          what: 'Un calendrier pour chaque vélo, chaque van, chaque combinaison.',
          gain: 'Ce qui est loué, en retard ou en réparation ne se réserve pas deux fois.',
        },
        {
          what: 'Les réservations du téléphone et du comptoir, dans le même planning.',
          gain: 'Il n’y a plus qu’un seul compte des places.',
        },
      ],
    },
    closing: {
      before: 'On peut commencer par une seule activité, la plus demandée de l’été. Et si votre carnet suffit,',
      accent: 'je vous le dis.',
    },
  },

  gestion: {
    title: 'Les départs, les inscrits et la météo, sur un seul écran.',
    text: 'Les réservations du site et celles du téléphone arrivent au même endroit. Vous regardez l’écran en ouvrant, puis vous partez avec votre groupe. Voici trois exemples.',
    label: 'Choisir une activité pour voir sa gestion',
    screens: [
      {
        id: 'club',
        tab: 'Club',
        address: 'Gestion · Le vent',
        title: 'Le vent décide. Le planning suit.',
        what: 'Chaque cours de la semaine, avec le vent annoncé. Quand il est trop faible ou trop fort, deux nouvelles dates sont prêtes à proposer.',
        alt: 'Gestion d’un club nautique\u00a0: les cours de la semaine avec le vent prévu pour chacun, et les séances à décaler avec deux dates proposées',
      },
      {
        id: 'calendrier',
        tab: 'Sorties',
        address: 'Gestion · Planning',
        title: 'Le mois entier, et les passagers du jour.',
        what: 'Ce qui est complet, ce qui est privatisé, ce qui peut encore se vendre. À droite, les passagers à pointer, avec leur solde et leurs repas.',
        alt: 'Gestion d’un bateau de sorties\u00a0: le mois de mars avec les places libres de chaque jour, et les passagers du mardi 2\u00a0mars avec leur solde',
      },
      {
        id: 'velos',
        tab: 'Location',
        address: 'Gestion · Au téléphone',
        title: 'Quelqu’un appelle, la réponse est à l’écran.',
        what: 'Les vélos libres par type et par taille, jour par jour. Vous touchez une case, vous notez le nom, c’est réservé.',
        alt: 'Gestion d’un loueur de vélos\u00a0: le nombre de vélos libres par type et par taille pour le samedi 10\u00a0juillet, et un vélo attendu deux fois à vérifier',
      },
    ],
  },

  proof: {
    title: 'Une date réservée et payée en ligne\u00a0: c’est déjà construit.',
    text: 'Ni bateau ni vélo ici. Mais chez le géomètre-expert, on choisit une date et on règle en ligne.',
  },

  method: {
    title: 'Prêt pour la saison, en 4 étapes',
    steps: [
      {
        title: 'L’appel',
        body: 'Vous me montrez votre planning, votre carnet ou votre tableau, et une journée chargée de l’été dernier. Vous recevez un écrit sous 48\u00a0h.',
      },
      {
        title: 'La proposition',
        body: 'Ce que l’on pourra réserver, vos règles d’annulation, ce qui se fera tout seul, le prix et le délai. Tout est écrit avant de commencer.',
      },
      {
        title: 'La réalisation',
        body: 'Je construis avec vos activités, vos départs, votre matériel et vos photos. Vous validez à chaque étape.',
      },
      {
        title: 'La mise en service',
        body: 'On l’essaie sur vos premières réservations et je reste disponible. Vous ne réglez le solde que lorsque l’outil fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
      },
    ],
  },

  faq: [
    {
      q: 'Que se passe-t-il quand la météo annule une sortie\u00a0?',
      a: 'Vous l’annulez en un geste. Chaque inscrit reçoit un message avec d’autres dates, ou le remboursement de son acompte, selon vos règles. Les réponses reviennent dans le planning, et vous n’appelez que ceux qui n’ont pas répondu.',
    },
    {
      q: 'Je suis déjà sur une plateforme de réservation. Faut-il l’arrêter\u00a0?',
      a: 'Non, pas forcément. Une plateforme vous amène des clients, souvent contre une commission. Votre site sert à ceux qui vous connaissent déjà. On regarde pendant l’appel si les deux plannings peuvent se parler, pour ne pas vendre deux fois la même place.',
    },
    {
      q: 'Il me faut un minimum de personnes pour partir. Comment faire\u00a0?',
      a: 'Vous fixez le minimum et le maximum. Tant que le compte n’y est pas, le client sait que la sortie reste à confirmer. Si elle ne part pas, une autre date lui est proposée.',
    },
    {
      q: 'Et la caution, l’état des lieux, les retours en retard\u00a0?',
      a: 'La fiche de chaque location garde la caution, l’heure de retour et vos remarques, avec des photos si vous le voulez. Un retour en retard passe dans «\u00a0À vérifier\u00a0», et le client suivant n’est pas oublié.',
    },
    {
      q: 'Mes clients réservent au dernier moment.',
      a: 'C’est fait pour. Le site montre les places d’aujourd’hui et de demain, et c’est vous qui fixez l’heure limite\u00a0: la veille au soir, ou une heure avant le départ.',
    },
    {
      q: 'Je ferme six mois par an. Que devient le site\u00a0?',
      a: 'Il reste ouvert pour les bons cadeaux et la saison suivante. Vous choisissez les dates d’ouverture, et rien ne se réserve en dehors.',
    },
    {
      q: 'Dois-je refaire tout mon site\u00a0?',
      a: 'Non. Un bouton «\u00a0Réserver\u00a0» posé sur votre site actuel suffit souvent, avec un QR code sur le quai ou à l’accueil. Si votre site ne vous sert plus, on peut aussi le refaire. On en décide après l’appel, pas avant.',
    },
    {
      q: 'Je ne suis pas à l’aise avec l’informatique.',
      a: 'L’outil est fait pour être lu dehors, sur un téléphone. Peu de texte, de gros boutons, et la liste du jour en premier. Je vous montre tout au moment de la mise en service, avec de courtes vidéos pour y revenir.',
    },
    {
      q: 'Combien cela coûte-t-il\u00a0?',
      a: 'Le prix dépend de ce que l’on met en place\u00a0: la réservation d’une activité, un site complet, le suivi du matériel, ou tout à la fois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
    },
    {
      q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
      a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
    },
    {
      q: 'Et si ce n’est pas utile chez moi\u00a0?',
      a: 'Je vous le dis. Avec un seul départ par jour et des groupes que vous connaissez, un carnet fait très bien l’affaire. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux garder comme aujourd’hui.',
    },
  ],

  final: {
    title: 'Montrez-moi un samedi de juillet.',
    text: '30\u00a0minutes en visio, avec votre planning, votre carnet ou vos messages de l’été dernier, tels qu’ils sont. Vous recevez sous 48\u00a0h un écrit\u00a0: ce que vos clients peuvent réserver seuls, ce qui peut se faire sans vous, et ce qu’il vaut mieux garder au téléphone. Gratuit, sans engagement.',
    note: 'La saison calme est le bon moment. Quand les appels reprendront, le site répondra déjà.',
  },
}
