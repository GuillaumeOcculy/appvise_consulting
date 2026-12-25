import type { MetierContent } from './types'

// /metiers-de-bouche : traiteurs, charcutiers, bouchers, pâtissiers, chocolatiers, cake designers,
// fromagers, poissonniers. Le client commande et choisit son jour de retrait ; la maison retrouve
// la liste à préparer, jour par jour.
//
// Captures du 23/12/2026 : des écrans conçus pendant la prospection. Ce ne sont pas des clients : ne
// jamais écrire qu'un de ces sites est en ligne ni qu'une de ces gestions est en service.
// Jamais la proposition retenue : une autre, avec une autre couleur, un autre grand titre, d'autres
// noms, d'autres produits et d'autres prix, et des photos libres de droits. La règle et la liste sont
// dans docs/captures-maquettes.md : la compléter à chaque nouvelle capture.

const ORDER = 'Commande en ligne'
const REQUEST = 'Demande en ligne'

export const metiersDeBouche: MetierContent = {
  path: '/metiers-de-bouche',
  folder: 'metiers-de-bouche',

  meta: {
    title: 'Commande en ligne pour les métiers de bouche | Appvise Consulting',
    description:
      'Vos clients commandent en ligne et choisissent leur jour de retrait. Vous ouvrez la liste à préparer, jour par jour. Pour traiteurs, bouchers, pâtissiers, fromagers et poissonniers.',
  },

  hero: {
    eyebrow: 'Traiteurs, bouchers, pâtissiers, fromagers, poissonniers',
    title: 'Vos clients commandent en ligne pendant que vous préparez.',
    accent: 'Vous ne recopiez plus le cahier.',
    text: 'Je crée le site où l’on commande et où l’on choisit son jour, même quand la boutique est fermée. Derrière, une gestion simple additionne tout et prépare la liste du matin. Et ceux qui aiment téléphoner continuent d’appeler.',
  },

  showcase: {
    label: 'Choisir un métier pour voir des exemples de sites',
    trades: [
      {
        id: 'traiteur',
        tab: 'Traiteur, charcutier',
        sites: [
          {
            id: 'repas',
            title: 'Le repas se compose, le prix suit',
            what: 'Le client change l’entrée, le plat ou le légume, et dit combien ils seront. Il voit le total avant de vous écrire.',
            alt: 'Site d’un traiteur\u00a0: une verrine de crevettes, un rôti de veau et des pommes de terre à faire défiler, avec le total pour 55 personnes',
            address: REQUEST,
          },
          {
            id: 'comptoir',
            title: 'Commandé le soir, prêt le lendemain',
            what: 'Terrine, jambon, saucisson\u00a0: le client touche un produit et règle le poids. Vous coupez et vous emballez avant qu’il arrive.',
            alt: 'Site d’un charcutier\u00a0: une terrine, un jambon cru et un saucisson sec en photo, avec le prix au kilo et un bouton «\u00a0Ajouter\u00a0»',
            address: ORDER,
          },
          {
            id: 'tablee',
            title: 'Un plateau pour huit, sans ce qu’on n’aime pas',
            what: 'Le client enlève une case, change le nombre de convives, et les quantités se recalculent.',
            alt: 'Site d’un traiteur\u00a0: un plateau pour huit personnes en six cases, de la charcuterie au fromage, avec son prix et un bouton pour le réserver',
            address: ORDER,
          },
        ],
      },
      {
        id: 'boucher',
        tab: 'Boucher',
        sites: [
          {
            id: 'cuisson',
            title: 'On choisit par la cuisson',
            what: 'Griller, rôtir ou mijoter\u00a0: le client part de ce qu’il veut cuisiner, et trouve le bon morceau.',
            alt: 'Site d’un boucher\u00a0: trois photos, à griller, à rôtir et à mijoter, avec un bouton «\u00a0Choisir\u00a0»',
            address: ORDER,
          },
          {
            id: 'dimanche',
            title: 'Le rôti du dimanche, en deux gestes',
            what: 'Volaille ou bœuf, puis le morceau, avec le prix au kilo. Et d’autres idées juste en dessous.',
            alt: 'Site d’un boucher\u00a0: un poulet rôti d’un côté, un rôti de bœuf de l’autre, et le prix au kilo de chaque morceau',
            address: ORDER,
          },
          {
            id: 'nappe',
            title: 'Vos plats cuisinés, un par jour',
            what: 'Le client prend le couscous du jeudi, ou toute la semaine d’un coup.',
            alt: 'Site d’un boucher-traiteur\u00a0: sept plats cuisinés, un par jour, et un bouton pour prendre toute la semaine',
            address: ORDER,
          },
        ],
      },
      {
        id: 'patissier',
        tab: 'Pâtissier, chocolatier',
        sites: [
          {
            id: 'agenda',
            title: 'Le client commence par son jour',
            what: 'Il touche une date, et il voit les gâteaux possibles et l’heure du retrait. Les jours fermés ne se choisissent pas.',
            alt: 'Site d’un pâtissier\u00a0: le calendrier de juin avec les jours de retrait, et les gâteaux à commander pour le samedi 12',
            address: ORDER,
          },
          {
            id: 'offrir',
            title: 'Un cadeau, commandé en trois étapes',
            what: 'La boîte, les parfums, le jour. Macarons, chocolats, ou moitié-moitié.',
            alt: 'Site d’un pâtissier-chocolatier\u00a0: quatre boîtes à offrir, tout macarons, tout chocolat, moitié-moitié ou pour une équipe',
            address: ORDER,
          },
          {
            id: 'gouts',
            title: 'Pour qui hésite devant la vitrine',
            what: 'Intense, tout doux ou fruité\u00a0: le client donne un goût, et la boîte se remplit. Il change ensuite ce qu’il veut.',
            alt: 'Site d’un chocolatier\u00a0: trois goûts au choix, intense, tout doux ou fruité, pour remplir une boîte à offrir',
            address: ORDER,
          },
        ],
      },
      {
        id: 'cake-designer',
        tab: 'Cake designer',
        sites: [
          {
            id: 'nuance',
            title: 'La couleur d’abord',
            what: 'Le client choisit une couleur, et le site lui montre un gâteau qui va avec. Puis il demande si sa date est libre.',
            alt: 'Site d’un cake designer\u00a0: un gâteau aux figues sur fond lavande, sept couleurs au choix et la date de la fête',
            address: REQUEST,
          },
          {
            id: 'coeurs',
            title: 'Vos photos, ses coups de cœur',
            what: 'Le client garde les gâteaux qu’il aime. Vous recevez sa sélection avec sa demande, et vous savez ce qu’il a en tête.',
            alt: 'Site d’un cake designer\u00a0: des gâteaux en photo, un cœur à toucher sur chacun, et deux coups de cœur déjà gardés',
            address: REQUEST,
          },
          {
            id: 'posee',
            title: 'Le gâteau, posé sur sa table',
            what: 'Le client prend sa table en photo et y place le gâteau. Il voit l’effet et le prix avant de vous le demander.',
            alt: 'Site d’un cake designer\u00a0: un gâteau à trois étages posé sur la photo d’une table, six modèles au choix et le prix pour 24 parts',
            address: REQUEST,
          },
        ],
      },
      {
        id: 'fromager',
        tab: 'Fromager, poissonnier',
        sites: [
          {
            id: 'plateaux',
            title: 'Trois plateaux, déjà pesés',
            what: 'On dit combien on sera, le prix suit. Tout est coupé le matin même.',
            alt: 'Site d’un fromager\u00a0: trois plateaux en photo, avec leur prix pour huit personnes',
            address: ORDER,
          },
          {
            id: 'crabe',
            title: 'Le plateau de fruits de mer',
            what: 'Crabe, langoustines, huîtres ou un peu de tout, avec un prix par personne. Tout est ouvert le matin du retrait.',
            alt: 'Site d’un poissonnier\u00a0: quatre plateaux au choix, crabe, langoustines, huîtres ou un peu de tout, avec le prix par personne',
            address: ORDER,
          },
          {
            id: 'soiree',
            title: 'Le bon poids de fromage pour six',
            what: 'Raclette, jambon cru, rosette\u00a0: plus besoin de demander au comptoir combien il en faut par personne.',
            alt: 'Site d’un fromager\u00a0: une raclette pour six, avec le poids de fromage, de jambon cru et de rosette',
            address: ORDER,
          },
          {
            id: 'banc',
            title: 'Le poisson du jour, au kilo',
            what: 'Réservé avant midi, il est vidé, écaillé et prêt à 17\u00a0heures.',
            alt: 'Site d’un poissonnier\u00a0: le banc du jour en photo, des langoustines aux huîtres, avec le prix au kilo et la commande en cours',
            address: ORDER,
          },
        ],
      },
    ],
  },

  daily: {
    title: 'On vous commande surtout les jours où vous n’avez pas le temps de répondre.',
    text: 'Le samedi matin, la veille de Noël, la semaine de Pâques, la saison des mariages. Et vous avez les mains prises.',
    situations: [
      {
        title: 'Le téléphone sonne en plein service.',
        body: 'Un client est au comptoir, un autre dicte sa commande au bout du fil.',
        cost: 'L’un des deux attend, et la commande finit sur un coin de papier.',
      },
      {
        title: 'Les commandes de Noël sont sur trois cahiers.',
        body: 'Celui du comptoir, celui du labo, celui du téléphone. Le 22 au soir, il faut tout additionner.',
        cost: 'Une ligne oubliée, et le 24 au matin, quelqu’un repart sans sa bûche.',
      },
      {
        title: 'Il manque toujours un détail.',
        body: 'Le nombre de convives, le parfum du gâteau, les huîtres ouvertes ou non. Vous rappelez, et personne ne répond.',
        cost: 'Il faut choisir à la place du client, en espérant tomber juste.',
      },
      {
        title: 'Le plateau est prêt, et personne ne vient.',
        body: 'Le client a oublié, ou il croyait que c’était dimanche.',
        cost: 'Ce qui est coupé ou monté ne retourne pas en vitrine. La marchandise est perdue, et les heures avec.',
      },
    ],
    closing: {
      before: 'Ce n’est pas un manque d’organisation.',
      accent: 'Votre métier, c’est de préparer, pas de recopier.',
      after: 'Cette partie peut se faire sans vous.',
    },
  },

  sides: {
    title: 'Une vitrine ouverte même quand le rideau est baissé. Un\u00a0cahier qui se tient tout seul.',
    text: 'Le client regarde, choisit, et dit pour quel jour. Sa commande arrive directement dans votre liste à préparer.',
    clients: {
      title: 'Commander comme au comptoir.',
      items: [
        {
          what: 'Vos produits en photo, au kilo, à la part ou à la pièce, avec les prix.',
          gain: 'Le client arrive décidé, et la file du samedi avance.',
        },
        {
          what: 'Pour quatre ou pour douze, le site propose la bonne quantité.',
          gain: 'Personne n’a besoin de vous appeler pour savoir combien de fromage il faut pour huit.',
        },
        {
          what: 'Le jour et l’heure de retrait, parmi ceux que vous ouvrez.',
          gain: 'Quand votre samedi est plein, il n’est plus proposé. Vous n’avez pas à dire non.',
        },
        {
          what: 'Un gâteau ou un buffet que l’on décrit étape par étape.',
          gain: 'Les parts, le parfum, la date, la photo\u00a0: tout arrive en une fois, et vous n’avez personne à rappeler.',
        },
        {
          what: 'Un acompte ou le paiement en ligne, si vous le souhaitez.',
          gain: 'Une commande déjà réglée s’oublie moins.',
        },
      ],
    },
    you: {
      title: 'Voir ce qu’il faut préparer, sans rien additionner.',
      items: [
        {
          what: 'Le site, le téléphone, le comptoir\u00a0: toutes les commandes au même endroit.',
          gain: 'Celle du téléphone se note une fois et rejoint les autres. On ne se demande plus dans quel cahier elle est.',
        },
        {
          what: 'Les quantités s’additionnent seules, produit par produit et jour par jour.',
          gain: 'Vous savez combien de bûches lancer, quoi couper, quoi commander. Le 22 au soir, le compte est déjà fait.',
        },
        {
          what: 'Les retraits, heure par heure, avec le nom et le contenu.',
          gain: 'Même la personne venue en renfort le samedi retrouve la bonne commande.',
        },
        {
          what: 'La confirmation et le rappel de la veille partent à votre place.',
          gain: 'Celui qui croyait que c’était dimanche est prévenu à temps. Et vous relisez avant l’envoi, si vous préférez.',
        },
        {
          what: 'La date limite et le maximum par jour, fête par fête.',
          gain: 'Vous fermez Noël quand vous le décidez, sans avoir à l’expliquer au téléphone.',
        },
      ],
    },
    closing: {
      before:
        'On peut commencer par un seul produit\u00a0: les bûches, les plateaux de fruits de mer, les gâteaux sur commande. Et si le cahier vous suffit,',
      accent: 'je vous le dis.',
    },
  },

  gestion: {
    title: 'Le matin, la liste à préparer est déjà faite.',
    text: 'Chaque commande du site arrive ici, rangée par jour et par heure de retrait. Vous ouvrez l’écran au labo ou au comptoir, ou vous imprimez la feuille. Voici un exemple par métier.',
    label: 'Choisir un métier pour voir sa gestion',
    screens: [
      {
        id: 'labo',
        tab: 'Traiteur',
        address: 'Gestion · Aujourd’hui',
        title: 'Ce qu’il faut préparer, plat par plat.',
        what: '18 parts de rôti de veau, 36 de pommes de terre\u00a0: les totaux du jour sont déjà faits. Vous touchez un plat, et vous voyez qui l’attend et à quelle heure.',
        alt: 'Gestion d’un traiteur\u00a0: les entrées, les plats et les accompagnements du jour avec leurs quantités, et les cinq commandes qui attendent le rôti de veau',
      },
      {
        id: 'pesees',
        tab: 'Boucher',
        address: 'Gestion · Aujourd’hui',
        title: 'Ce qu’il faut couper, morceau par morceau.',
        what: 'Quatre clients veulent de l’entrecôte, chacun à son épaisseur et à son heure. Vous pesez, le prix se corrige, l’étiquette est prête.',
        alt: 'Gestion d’un boucher\u00a0: l’entrecôte, le rôti de bœuf, le gigot et les tournedos à préparer, avec le poids demandé par chaque client et un bouton «\u00a0Peser\u00a0»',
      },
      {
        id: 'cahier',
        tab: 'Pâtissier',
        address: 'Gestion · La semaine',
        title: 'Combien de gâteaux, jour par jour.',
        what: 'Ce qu’il faut faire vendredi, samedi et dimanche, de l’éclair au fraisier. Vous cochez quand c’est cuit. À côté, les commandes qui attendent votre accord.',
        alt: 'Gestion d’un pâtissier\u00a0: le tableau des gâteaux à faire du vendredi au dimanche, avec les quantités, et les commandes à confirmer',
      },
      {
        id: 'taches',
        tab: 'Cake designer',
        address: 'Gestion · La semaine',
        title: 'Chaque étape, au bon jour avant la fête.',
        what: 'Les achats le lundi, la cuisson le mercredi, le montage le jeudi, la livraison le samedi. Et en haut, à qui répondre et quel solde recevoir.',
        alt: 'Gestion d’un cake designer\u00a0: la semaine du 7 juin avec les achats, la cuisson, le montage, une dégustation et une livraison, puis les deux prochains gâteaux',
      },
      {
        id: 'coupe',
        tab: 'Fromager',
        address: 'Gestion · Aujourd’hui',
        title: 'Ce qu’il faut couper ce matin, fromage par fromage.',
        what: 'Le poids total, puis le morceau de chaque client. Vous le touchez quand il est coupé. Ce qu’il faudra pour demain est déjà écrit à côté.',
        alt: 'Gestion d’un fromager\u00a0: les fromages à couper avec le poids total et le morceau de chaque client, pour aujourd’hui et pour demain',
      },
      {
        id: 'retraits',
        tab: 'Poissonnier',
        address: 'Gestion · Retraits',
        title: 'Les retraits, et les places qui restent.',
        what: 'Quinze commandes au plus le vendredi, vingt le samedi\u00a0: c’est vous qui fixez. Quand un jour est plein, le site ne le propose plus.',
        alt: 'Gestion d’un poissonnier\u00a0: trois semaines de retraits avec les places prises chaque jour, et le détail des commandes du vendredi 11 juin',
      },
    ],
  },

  proof: {
    title: 'Une confiserie n’a plus besoin de son tableur. Un\u00a0géomètre-expert reçoit des demandes déjà préparées.',
    text: 'Un géomètre-expert ne vend pas de bûches. Mais le chemin est le même que pour vos commandes\u00a0: le client répond en ligne, et le travail commence avec une demande complète.',
  },

  method: {
    title: 'De votre cahier à la première commande en ligne, en 4 étapes',
    steps: [
      {
        title: 'L’appel',
        body: 'Vous me montrez votre carte, votre cahier ou votre bon de commande de Noël, et le chemin d’une commande chez vous. Vous recevez un écrit sous 48\u00a0h.',
      },
      {
        title: 'La proposition',
        body: 'Ce que vos clients pourront commander, ce qui se fera tout seul derrière, le prix et le délai. Tout est écrit avant de commencer.',
      },
      {
        title: 'La réalisation',
        body: 'Je construis à partir de vos produits, de vos prix et de vos photos. Vous validez à chaque étape.',
      },
      {
        title: 'La mise en service',
        body: 'Je vous montre l’outil et je reste disponible. Vous ne réglez le solde que lorsqu’il fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
      },
    ],
  },

  faq: [
    {
      q: 'Mes clients préfèrent téléphoner. Est-ce un problème\u00a0?',
      a: 'Non, ils continuent d’appeler. Vous notez la commande une fois, pendant l’appel, et elle rejoint celles du site\u00a0: même liste à préparer, même rappel la veille.',
    },
    {
      q: 'Un buffet ou un gâteau sur mesure, cela ne se commande pas en un clic.',
      a: 'C’est vrai. Le client donne la date, le nombre de convives, ce dont il a envie, et une photo s’il en a une. Vous recevez une demande complète, vous fixez le prix, et c’est vous qui acceptez ou non.',
    },
    {
      q: 'Je vends au poids. Comment le client peut-il payer\u00a0?',
      a: 'Il commande un poids ou un nombre de parts, et il voit un prix estimé. Vous pesez en préparant, et le prix exact s’affiche. Il règle au retrait, ou il verse un acompte en ligne. C’est vous qui choisissez, et vous pouvez changer d’avis ensuite.',
    },
    {
      q: 'Et si je reçois trop de commandes pour le même jour\u00a0?',
      a: 'Vous fixez un maximum par jour et une date limite. Quand le 24\u00a0décembre est plein, il n’est plus proposé. Vous pouvez aussi fermer une date ou un produit à tout moment, depuis votre téléphone.',
    },
    {
      q: 'Mes produits changent toutes les semaines. Qui met le site à jour\u00a0?',
      a: 'Vous, en quelques gestes\u00a0: vous cochez ce que vous avez, le reste disparaît du site. Le plat du mercredi, l’arrivage du matin, la galette en janvier se changent depuis un téléphone, sans passer par moi.',
    },
    {
      q: 'Je vends aussi sur les marchés. Est-ce possible\u00a0?',
      a: 'Oui. Le client choisit où il vient chercher sa commande\u00a0: à la boutique, ou au marché du jour. Vous avez une liste par lieu, avec ce qu’il faut charger le matin.',
    },
    {
      q: 'Dois-je refaire tout mon site\u00a0?',
      a: 'Non. Souvent, une page de commande posée à côté de votre site suffit, avec un lien à partager et un QR code à coller en vitrine. Si votre site ne vous sert plus, on peut aussi le refaire. On en décide après l’appel, pas avant.',
    },
    {
      q: 'Combien cela coûte-t-il\u00a0?',
      a: 'Le prix dépend de ce que l’on met en place\u00a0: une page pour les bûches et les plateaux, un site complet, la gestion, ou les trois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
    },
    {
      q: 'Je ne suis pas à l’aise avec l’informatique.',
      a: 'L’outil est fait pour être lu debout, au labo, au comptoir ou sur le marché. Si vous préférez le papier, la liste s’imprime. Je vous montre tout au moment de la mise en service, avec de courtes vidéos pour y revenir.',
    },
    {
      q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
      a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
    },
    {
      q: 'Et si ce n’est pas utile chez moi\u00a0?',
      a: 'Je vous le dis. Si vous ne prenez que quelques commandes par semaine, un cahier suffit. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux garder comme aujourd’hui.',
    },
  ],

  final: {
    title: 'Montrez-moi votre cahier de commandes.',
    text: '30\u00a0minutes en visio, avec votre carte, votre bon de commande de Noël ou une page de votre cahier, tels qu’ils sont. Vous recevez sous 48\u00a0h un écrit\u00a0: ce que vos clients peuvent commander en ligne, ce qui peut se faire tout seul, et ce qu’il vaut mieux garder comme aujourd’hui. Gratuit, sans engagement.',
    note: 'Un outil de commande s’installe avant une fête, pas pendant. La prochaine se prépare maintenant.',
  },
}
