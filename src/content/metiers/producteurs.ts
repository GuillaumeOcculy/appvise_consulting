import type { MetierContent } from './types'

// /producteurs : éleveurs, maraîchers, vergers, apiculteurs, vignerons, brasseurs. Le client réserve
// un colis, un panier ou un carton ; la ferme retrouve les commandes par client et ce qui reste.
//
// Captures du 23/12/2026 : des écrans conçus pendant la prospection. Ce ne sont pas des clients : ne
// jamais écrire qu'un de ces sites est en ligne ni qu'une de ces gestions est en service.
// Jamais la proposition retenue. La règle et la liste sont dans docs/captures-maquettes.md : la
// compléter à chaque nouvelle capture.

const ORDER = 'Commande en ligne'
const BOOKING = 'Réservation en ligne'

export const producteurs: MetierContent = {
  path: '/producteurs',
  folder: 'producteurs',

  meta: {
    title: 'Vente directe en ligne pour fermes et domaines | Appvise Consulting',
    description:
      'Vos clients réservent leur colis, leur panier ou leur carton en ligne. Vous savez qui vient, et ce qui reste à vendre. Pour éleveurs, producteurs, vignerons et brasseurs.',
  },

  hero: {
    eyebrow: 'Éleveurs, maraîchers, apiculteurs, vignerons, brasseurs',
    title: 'Vendez en direct sans y passer vos soirées.',
    accent: 'Vos clients réservent en ligne, la liste se tient toute seule.',
    text: 'Je crée le site où l’on réserve chez vous un colis, un panier ou un carton. Derrière, une gestion simple compte ce qui reste et prévient tout le monde quand c’est prêt. Les commandes du marché et du téléphone se notent au même endroit.',
  },

  showcase: {
    label: 'Choisir une production pour voir des exemples de sites',
    trades: [
      {
        id: 'eleveur',
        tab: 'Éleveur',
        sites: [
          {
            id: 'elevage',
            title: 'Une vente, des colis comptés',
            what: 'Le client prend l’agneau entier ou la moitié, puis son samedi de retrait. Il voit combien il reste de colis.',
            alt: 'Site d’un éleveur\u00a0: un agneau dans un pré, le choix entre agneau entier et demi-agneau, et quatre samedis avec le nombre de colis restants',
            address: ORDER,
          },
          {
            id: 'plat',
            title: 'Le plat du mois donne envie',
            what: 'Un rôti en octobre, un ragoût en novembre. On réserve le morceau, et on ajoute des saucisses au passage.',
            alt: 'Site d’un éleveur\u00a0: un rôti de porc en photo, son prix, les jours de retrait et trois morceaux à ajouter au colis',
            address: ORDER,
          },
          {
            id: 'volailles',
            title: 'La volaille, choisie pour un repas',
            what: 'Ce dimanche, à Noël ou en semaine\u00a0: le site propose la bonne bête, avec son poids et son prix au kilo.',
            alt: 'Site d’un éleveur de volailles\u00a0: un poulet, une pintade et des œufs à commander pour dimanche, pour Noël ou en semaine',
            address: ORDER,
          },
        ],
      },
      {
        id: 'producteur',
        tab: 'Producteur',
        sites: [
          {
            id: 'panier',
            title: 'Le panier de la semaine, prêt vendredi',
            what: 'Les légumes du moment, leur prix, le jour de retrait. Vous retirez du site ce qui n’est plus au jardin.',
            alt: 'Site d’un maraîcher\u00a0: un panier de légumes, trois jours de retrait et cinq produits avec leur prix',
            address: ORDER,
          },
          {
            id: 'verger',
            title: 'Tout le verger, fruit par fruit',
            what: 'Les fruits, le jus, les confitures. Commandé avant jeudi, prêt samedi. Et la cueillette libre le week-end.',
            alt: 'Site d’un verger\u00a0: huit produits en photo, des pommes aux noix, avec leur prix, et la cueillette du week-end',
            address: ORDER,
          },
          {
            id: 'coffret',
            title: 'Un coffret à offrir, déjà composé',
            what: 'Quatre tailles, un petit mot, et l’envoi chez la personne à qui l’on pense.',
            alt: 'Site d’un apiculteur\u00a0: un coffret cadeau de miels et de confitures, en quatre tailles avec leur prix',
            address: ORDER,
          },
        ],
      },
      {
        id: 'vigneron',
        tab: 'Vigneron, brasseur',
        sites: [
          {
            id: 'domaine',
            title: 'Le vin qui va avec le plat',
            what: 'Chaque bouteille dit avec quoi elle se boit. Le client remplit son carton de six, et on le lui livre.',
            alt: 'Site d’un vigneron\u00a0: quatre vins, du blanc sec aux bulles, avec le plat qui va avec, le prix et un bouton pour en prendre six',
            address: ORDER,
          },
          {
            id: 'visite',
            title: 'Samedi, 11\u00a0h\u00a0: la visite de la cave',
            what: 'Les places qui restent, samedi par samedi, dégustation comprise. Quand le groupe arrive, vous savez déjà combien ils sont.',
            alt: 'Site d’un vigneron\u00a0: la visite de la cave du samedi, quatre dates avec les places restantes et le prix pour deux personnes',
            address: BOOKING,
          },
          {
            id: 'tireuse',
            title: 'La tireuse et les fûts, pour le bon week-end',
            what: 'Anniversaire ou fête de village\u00a0: le client dit combien ils seront, et voit les week-ends où il reste une tireuse.',
            alt: 'Site d’une brasserie\u00a0: quatre types de fête, cinq week-ends avec les tireuses libres et le prix de la location',
            address: BOOKING,
          },
        ],
      },
    ],
  },

  daily: {
    title: 'Vous êtes au champ, au chai ou en livraison. Les commandes arrivent quand même.',
    text: 'Par message, sur le marché, au téléphone, dans la cour. Et il faut se souvenir de tout jusqu’au jour du retrait.',
    situations: [
      {
        title: 'Tous les colis doivent être vendus avant la découpe.',
        body: 'Le soir, vous appelez vos clients un par un pour placer les derniers. Certains disent oui, puis ne viennent pas.',
        cost: 'Ce qui n’est pas parti finit dans votre congélateur.',
      },
      {
        title: '«\u00a0Il vous en reste\u00a0?\u00a0»',
        body: 'Trente paniers promis, vingt-six prêts. La bonne réponse est dans le cahier, à la maison.',
        cost: 'Vendredi, quatre clients repartent les mains vides.',
      },
      {
        title: 'Le même message part quarante fois.',
        body: '«\u00a0C’est prêt, vous pouvez venir samedi.\u00a0» Puis chacun demande l’heure, le chemin, et si l’on peut payer par carte.',
        cost: 'Dehors, la journée est finie. Sur le téléphone, elle recommence.',
      },
      {
        title: 'Un groupe s’annonce le jour de la vente.',
        body: 'Combien seront-ils, faut-il prévoir la dégustation\u00a0? Vous le découvrez quand les voitures entrent dans la cour.',
        cost: 'Faire visiter ou tenir la vente, il faut choisir. Et quelqu’un attend.',
      },
    ],
    closing: {
      before: 'Élever, cultiver, vinifier\u00a0: la journée est déjà pleine.',
      accent: 'Tenir la liste des clients est un autre métier.',
      after: 'Il peut se faire sans vous.',
    },
  },

  sides: {
    title: 'Vous ouvrez la vente. Elle se remplit pendant que vous êtes dehors.',
    text: 'Vous dites ce que vous avez et pour quelle date. Vos clients réservent, et le compte se tient tout seul.',
    clients: {
      title: 'Réserver avant que tout soit parti.',
      items: [
        {
          what: 'Les ventes ouvertes, avec la date de retrait et ce qui reste.',
          gain: 'Le client sait s’il faut se décider ce soir.',
        },
        {
          what: 'Un colis, un panier ou un carton, déjà prêt ou composé pièce par pièce.',
          gain: 'Chacun prend ce qu’il mangera vraiment.',
        },
        {
          what: 'Le lieu de retrait\u00a0: à la ferme, au marché, ou livré.',
          gain: 'Vous n’expliquez plus le chemin ni les horaires au téléphone.',
        },
        {
          what: 'Une visite, une cueillette ou une dégustation, avec le nombre de places.',
          gain: 'Le groupe de vingt ne tombe plus sur le samedi de la vente.',
        },
        {
          what: 'Un acompte à la réservation, si vous le souhaitez.',
          gain: 'Un colis déjà réglé en partie, on vient le chercher.',
        },
      ],
    },
    you: {
      title: 'Savoir qui vient, et ce qui reste à vendre.',
      items: [
        {
          what: 'Les commandes par client, avec le contenu, le poids et le prix.',
          gain: 'Le jour du retrait, vous cherchez un nom, pas une page de cahier.',
        },
        {
          what: 'Le stock baisse à chaque réservation.',
          gain: 'Quand il n’y en a plus, le site le dit à votre place, avant que le client se déplace.',
        },
        {
          what: 'La liste à cueillir, à peser ou à sortir du chai, jour par jour.',
          gain: 'Vous partez au jardin avec les bonnes quantités.',
        },
        {
          what: '«\u00a0C’est prêt\u00a0», l’heure, le rappel\u00a0: les messages partent à votre place.',
          gain: 'Tout le monde est prévenu en une fois, et vos soirées sont à vous.',
        },
        {
          what: 'Une liste d’attente quand tout est pris.',
          gain: 'Si quelqu’un renonce, son colis est proposé au suivant, sans un coup de fil.',
        },
      ],
    },
    closing: {
      before: 'On peut commencer par une seule vente, avec les clients que vous avez déjà. Et si tout part sans effort,',
      accent: 'je vous le dis.',
    },
  },

  gestion: {
    title: 'La veille, vous savez déjà ce qui part et ce qui reste.',
    text: 'Chaque réservation du site arrive ici, avec celles que vous prenez au marché ou au téléphone. Voici un exemple par production.',
    label: 'Choisir une production pour voir sa gestion',
    screens: [
      {
        id: 'elevage',
        tab: 'Éleveur',
        address: 'Gestion · Samedi 5\u00a0juin',
        title: 'Qui vient chercher son colis, et à quelle heure.',
        what: '19 colis à remettre samedi, heure par heure, et les créneaux encore libres. À côté, ce qu’il reste à peser et ce qui s’est réglé tout seul depuis hier.',
        alt: 'Gestion d’un éleveur\u00a0: les retraits du samedi 5\u00a0juin heure par heure, avec le nom, le colis et le prix de chaque client, et les colis à peser',
      },
      {
        id: 'recolte',
        tab: 'Producteur',
        address: 'Gestion · Préparation',
        title: 'Ce qu’il faut cueillir pour vendredi.',
        what: '42 salades, 18\u00a0kg de tomates, 23 bottes de carottes\u00a0: les commandes du jour sont déjà additionnées. Vous imprimez la liste, et vous partez au jardin.',
        alt: 'Gestion d’un maraîcher\u00a0: les quantités à cueillir pour vendredi, les commandes à préparer et celles à remettre, et les groupes attendus au jardin',
      },
      {
        id: 'chai',
        tab: 'Vigneron',
        address: 'Gestion · Le chai',
        title: 'Combien de bouteilles sortir, et combien il en restera.',
        what: 'Six commandes, dix vins\u00a0: vous savez quoi sortir en une seule fois. Et vous voyez, avant de promettre, s’il en restera assez.',
        alt: 'Gestion d’un vigneron\u00a0: dix vins avec le nombre de bouteilles à sortir, pour quels clients, ce qu’il y a en cave et ce qu’il restera',
      },
    ],
  },

  proof: {
    title: 'Deux métiers loin des champs, et le même travail en moins.',
    text: 'Ni l’un ni l’autre ne vend de colis ou de vin. Mais chez eux aussi, ce qui se reprenait à la main se prépare maintenant tout seul.',
  },

  method: {
    title: 'Jusqu’à votre première vente en ligne, en 4 étapes',
    steps: [
      {
        title: 'L’appel',
        body: 'Vous me racontez votre dernière vente\u00a0: comment vous l’avez annoncée, qui a réservé, et où vous l’avez noté. Vous recevez un écrit sous 48\u00a0h.',
      },
      {
        title: 'La proposition',
        body: 'Ce que vos clients pourront réserver, ce qui se comptera tout seul, le prix et le délai. Tout est écrit avant de commencer.',
      },
      {
        title: 'La réalisation',
        body: 'Je construis avec vos produits, vos dates et vos photos, même prises au téléphone. Vous validez à chaque étape.',
      },
      {
        title: 'La mise en service',
        body: 'On ouvre une première vente ensemble et je reste disponible. Vous ne réglez le solde que lorsque l’outil fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
      },
    ],
  },

  faq: [
    {
      q: 'Mes clients sont des habitués qui préfèrent appeler.',
      a: 'Ils continuent d’appeler. Vous notez leur colis pendant la conversation, et il rejoint la liste\u00a0: même compte, même message quand c’est prêt. Personne n’est obligé de changer.',
    },
    {
      q: 'Je ne connais pas le poids exact d’un colis à l’avance. Comment faire\u00a0?',
      a: 'Le client voit une fourchette de prix, pour un agneau entier ou pour la moitié. Vous pesez après la découpe, vous notez le poids, et le prix exact s’affiche. Il règle au retrait, moins l’acompte s’il en a versé un.',
    },
    {
      q: 'Et si tout n’est pas réservé avant la date\u00a0?',
      a: 'Vous voyez chaque jour combien de colis il reste. Un message peut partir aux clients des ventes précédentes, et c’est vous qui choisissez à qui. Vous pouvez aussi décaler la vente\u00a0: tout le monde est prévenu en une fois.',
    },
    {
      q: 'Ma récolte change avec la météo. Le site suivra\u00a0?',
      a: 'Oui. Vous retirez un produit ou vous baissez une quantité depuis votre téléphone, au jardin ou au marché. Si une commande est touchée, elle passe dans «\u00a0À vérifier\u00a0», et c’est vous qui décidez quoi proposer à la place.',
    },
    {
      q: 'Je vends aussi au marché et au caveau. Comment garder un seul stock\u00a0?',
      a: 'Vous notez ces ventes au même endroit, au fur et à mesure ou en une fois le soir. Le site n’affiche que ce qui reste vraiment. Vous pouvez aussi garder une part de côté pour le marché, sans la montrer.',
    },
    {
      q: 'Je vends du vin ou de la bière. Le site en tient compte\u00a0?',
      a: 'Oui. Il affiche la mention sur l’abus d’alcool et demande au client de confirmer qu’il est majeur. Pour la licence et l’expédition, on regarde pendant l’appel ce que vous avez déjà en place.',
    },
    {
      q: 'Le réseau passe mal chez moi.',
      a: 'Vos clients, eux, commandent de chez eux. Pour vous, la liste du jour s’imprime avant de partir. On regarde pendant l’appel où vous captez et à quel moment vous avez besoin de l’outil, et je le construis en fonction.',
    },
    {
      q: 'Dois-je refaire tout mon site\u00a0?',
      a: 'Non. Si vous avez un site, ou seulement une page sur un réseau social, on peut ajouter une page de vente à côté, avec un lien à envoyer à vos clients et un QR code pour le stand du marché. Le reste se décide après l’appel, pas avant.',
    },
    {
      q: 'Combien cela coûte-t-il\u00a0?',
      a: 'Le prix dépend de ce que l’on met en place\u00a0: une page pour vos ventes, un site complet, la gestion, ou les trois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
    },
    {
      q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
      a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
    },
    {
      q: 'Et si ce n’est pas utile chez moi\u00a0?',
      a: 'Je vous le dis. Si vous faites deux ventes par an avec les mêmes familles, quelques messages suffisent. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux garder comme aujourd’hui.',
    },
  ],

  final: {
    title: 'Racontez-moi votre dernière vente.',
    text: '30\u00a0minutes en visio, avec votre liste de clients, votre bon de commande ou une page de votre cahier, tels qu’ils sont. Vous recevez sous 48\u00a0h un écrit\u00a0: ce que vos clients peuvent réserver en ligne, ce qui peut se compter tout seul, et ce qu’il vaut mieux garder comme aujourd’hui. Gratuit, sans engagement.',
    note: 'Le bon moment, c’est avant d’ouvrir la prochaine vente. Pas la semaine des retraits.',
  },
}
