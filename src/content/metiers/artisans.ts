import type { MetierContent } from './types'

// /artisans : artisans, créateurs et loueurs de matériel de fête. Le client décrit son projet étape
// par étape et demande un devis, ou réserve du matériel pour une date ; l'atelier suit les devis à
// faire, les relances, les fabrications en cours, les livraisons et les retours.
//
// Captures du 23/12/2026 : des écrans conçus pendant la prospection. Ce ne sont pas des clients : ne
// jamais écrire qu'un de ces sites est en ligne ni qu'une de ces gestions est en service.
// Jamais la proposition retenue. La règle et la liste sont dans docs/captures-maquettes.md : la
// compléter à chaque nouvelle capture.

const QUOTE = 'Demande de devis en ligne'
const REQUEST = 'Demande en ligne'
const BOOKING = 'Réservation en ligne'

export const artisans: MetierContent = {
  path: '/artisans',
  folder: 'artisans',

  meta: {
    title: 'Devis en ligne pour artisans et créateurs | Appvise Consulting',
    description:
      'Vos clients décrivent leur projet étape par étape et demandent un devis. Vous suivez les devis à faire, les relances et les fabrications en cours. Pour artisans, créateurs et loueurs de matériel.',
  },

  hero: {
    eyebrow: 'Menuisiers, marbriers, bijoutiers, loueurs de matériel',
    title: 'Vos clients demandent «\u00a0c’est\u00a0combien\u00a0?\u00a0» avec les mesures, les photos et la date.',
    accent: 'Vous n’avez plus qu’à faire votre prix.',
    text: 'Je crée le site où l’on vous décrit son projet, étape par étape. Derrière, une gestion simple prépare le devis avec vos prix, puis suit la relance et la fabrication. Et aucun devis ne part sans vous.',
  },

  showcase: {
    label: 'Choisir un métier pour voir des exemples de sites',
    trades: [
      {
        id: 'artisan',
        tab: 'Artisan',
        sites: [
          {
            id: 'bibliotheque',
            title: 'Le meuble suit la largeur du mur',
            what: 'Le client glisse la mesure sur la photo, et le prix bouge avec elle. La demande part avec les bonnes dimensions.',
            alt: 'Site d’un menuisier\u00a0: une bibliothèque en bois de 2,86\u00a0m, une mesure à faire glisser et une fourchette de prix, pose comprise',
            address: QUOTE,
          },
          {
            id: 'plan-travail',
            title: 'Le plan de travail, dessiné par le client',
            what: 'La forme, la longueur, l’évier, la pierre\u00a0: tout change sous ses yeux. Vous recevez des cotes, pas un croquis au dos d’une enveloppe.',
            alt: 'Site d’un marbrier\u00a0: un plan de travail en L avec ses cotes, un évier, une plaque et la pierre au choix',
            address: QUOTE,
          },
          {
            id: 'moulure',
            title: 'Une moulure à refaire à l’identique',
            what: 'Le profil, le bois, la longueur. Le client envoie la photo du morceau cassé, et il a déjà une idée du prix.',
            alt: 'Site d’une menuiserie\u00a0: une moulure en chêne vue de près, six profils, sept bois et le prix pour 50\u00a0mètres',
            address: QUOTE,
          },
        ],
      },
      {
        id: 'createur',
        tab: 'Créateur',
        sites: [
          {
            id: 'bijou',
            title: 'Quatre façons de commencer un bijou',
            what: 'Une pierre à monter, une bague, des alliances, un pendentif. Chacun raconte son idée au bon endroit.',
            alt: 'Site d’une bijouterie\u00a0: des améthystes, une bague rose, deux alliances et un pendentif, avec un bouton pour chaque création',
            address: REQUEST,
          },
          {
            id: 'robe',
            title: 'La robe commence par la matière',
            what: 'Dentelle, perles, satin ou traîne\u00a0: on choisit ce que l’on aime, on donne sa date, et on réserve un essayage.',
            alt: 'Site d’une maison de robes de mariée\u00a0: quatre matières en photo, la date du mariage et un bouton pour réserver un essayage',
            address: REQUEST,
          },
          {
            id: 'maillot',
            title: 'Son nom sur le maillot, avant de commander',
            what: 'Le nom, le numéro, la couleur\u00a0: le client voit le résultat et le corrige lui-même. Vous n’imprimez que ce qu’il a validé.',
            alt: 'Site d’un atelier de marquage\u00a0: un maillot bleu au nom de Léo, numéro 7, avec huit couleurs au choix',
            address: QUOTE,
          },
        ],
      },
      {
        id: 'location',
        tab: 'Location de matériel',
        sites: [
          {
            id: 'fete',
            title: 'Combien serez-vous à table\u00a0?',
            what: 'On donne le nombre d’invités, et le site compte les tables et les bancs. On les réserve pour une date précise.',
            alt: 'Site d’un loueur de matériel de fête\u00a0: des rangées de bancs sur l’herbe, 80 invités, dix tables et vingt bancs avec le prix du week-end',
            address: BOOKING,
          },
          {
            id: 'toiles',
            title: 'La tente, la date, le nombre d’invités',
            what: 'Trois tentes, un prix au mètre carré, et la réponse tout de suite\u00a0: votre date est libre.',
            alt: 'Site d’un loueur de tentes\u00a0: trois tentes en photo avec leur prix au mètre carré, la date, le nombre d’invités et le lieu',
            address: BOOKING,
          },
          {
            id: 'ecran',
            title: 'Le client écrit, l’écran s’allume',
            what: 'Il tape son message et le voit en grand, avec la taille et le prix de la soirée. C’est plus parlant qu’une fiche technique.',
            alt: 'Site d’un loueur d’écrans\u00a0: «\u00a0Vive les mariés\u00a0» en lettres lumineuses au-dessus d’un public, trois tailles et le prix de la soirée',
            address: BOOKING,
          },
        ],
      },
    ],
  },

  daily: {
    title: 'Un simple message ne suffit pas pour faire un devis.',
    text: 'Il manque la hauteur, la couleur ou la date. Alors on s’écrit, on se rappelle, et le devis attend.',
    situations: [
      {
        title: '«\u00a0Bonjour, c’est combien pour une bibliothèque\u00a0?\u00a0»',
        body: 'Quelle largeur, quel bois, quel étage\u00a0? Il faut plusieurs messages avant de pouvoir chiffrer.',
        cost: 'Pendant ce temps, le client écrit peut-être à d’autres.',
      },
      {
        title: 'Les devis se font le soir.',
        body: 'La journée est à l’atelier ou sur le chantier. Les prix sont dans votre tête, et c’est souvent presque le même calcul.',
        cost: 'Soit le dîner refroidit, soit le devis attend dimanche.',
      },
      {
        title: 'Le devis est parti, et plus de nouvelles.',
        body: 'Faut-il relancer, et quand\u00a0? On n’aime pas insister, alors on attend.',
        cost: 'En face, quelqu’un attendait peut-être votre appel pour dire oui.',
      },
      {
        title: 'Les mêmes tables sont promises à deux mariages.',
        body: 'Une fois au téléphone, une fois par mail. Vous le voyez en chargeant le camion.',
        cost: 'Il faut trouver vingt tables ailleurs, le samedi matin, à n’importe quel prix.',
      },
    ],
    closing: {
      before: 'On ne choisit pas un métier de la main pour écrire des mails.',
      accent: 'Ce qui se chiffre toujours pareil peut se préparer tout seul.',
      after: 'Vous gardez le dernier mot sur le prix.',
    },
  },

  sides: {
    title: 'Le client prépare sa demande. Vous gardez l’œil et la main.',
    text: 'Le site pose les questions que vous posez à chaque fois. La réponse vous arrive avec les photos, prête à chiffrer.',
    clients: {
      title: 'Décrire son idée sans connaître les termes.',
      items: [
        {
          what: 'Des questions simples, une par une\u00a0: où, quelle taille, quelle matière.',
          gain: 'Pas besoin de savoir ce qu’est une doucine ou un sertissage.',
        },
        {
          what: 'Des photos de l’endroit, du modèle ou de la pièce à refaire.',
          gain: 'Vous ne prenez la route que si le projet est pour vous.',
        },
        {
          what: 'Une idée du prix, si vous choisissez de l’afficher.',
          gain: 'Ceux qui vont au bout savent à quoi s’attendre.',
        },
        {
          what: 'La date du mariage, de la fête ou du chantier.',
          gain: 'Le matériel déjà pris ce jour-là n’est plus proposé.',
        },
        {
          what: 'L’avancée de sa commande, du dessin à la livraison.',
          gain: 'Le client regarde quand il veut, et vous restez à l’établi.',
        },
      ],
    },
    you: {
      title: 'Chaque projet à sa place, du premier message à la livraison.',
      items: [
        {
          what: 'Les demandes arrivent rangées, avec les mesures et les photos.',
          gain: 'Vous chiffrez dès la première lecture, sans redemander la largeur.',
        },
        {
          what: 'Le devis est préparé avec vos prix.',
          gain: 'Le soir, il n’y a plus qu’à relire, corriger et envoyer.',
        },
        {
          what: 'La relance part au bon moment, avec vos mots.',
          gain: 'Vous n’avez plus à vous demander s’il faut rappeler.',
        },
        {
          what: 'Les fabrications en cours\u00a0: à dessiner, à l’atelier, à livrer.',
          gain: 'Quand un client appelle, la réponse est sous vos yeux.',
        },
        {
          what: 'Le matériel loué, avec ses livraisons, ses montages et ses retours.',
          gain: 'Une table ne se promet plus deux fois pour le même samedi.',
        },
      ],
    },
    closing: {
      before: 'On peut commencer par le projet que l’on vous demande le plus souvent. Et si le bouche-à-oreille remplit déjà votre carnet,',
      accent: 'je vous le dis.',
    },
  },

  gestion: {
    title: 'Les devis à envoyer, les pièces en cours, le matériel libre.',
    text: 'Chaque demande du site devient une fiche, avec ses mesures, ses photos et son prix. Vous la suivez jusqu’à la livraison ou au retour. Voici un exemple par métier.',
    label: 'Choisir un métier pour voir sa gestion',
    screens: [
      {
        id: 'devis',
        tab: 'Artisan',
        address: 'Gestion · Devis',
        title: 'Des devis déjà calculés avec vos prix.',
        what: 'La demande est à gauche, le devis est prêt au milieu. Vous changez une ligne, vous relisez le message, vous envoyez. Ce qui manque est signalé à droite.',
        alt: 'Gestion d’un menuisier\u00a0: six demandes à chiffrer avec leur photo, un devis d’escalier à relire et trois points à vérifier',
      },
      {
        id: 'bijoux',
        tab: 'Créateur',
        address: 'Gestion · Commandes',
        title: 'Où en est chaque création, et chez qui.',
        what: 'Au dessin, à l’établi, au sertissage\u00a0: chaque bijou a son étape et sa date de remise. La taille à confirmer et le client qui n’a pas répondu sont mis à part.',
        alt: 'Gestion d’une bijouterie\u00a0: la recherche d’un client, un pendentif poli à remettre le 10\u00a0juin et les créations en cours avec leur étape',
      },
      {
        id: 'stock',
        tab: 'Location de matériel',
        address: 'Gestion · Stock par date',
        title: 'Les chaises qui restent, samedi par samedi.',
        what: 'Le compte se refait à chaque demande et à chaque retour. Le samedi où il en manque se voit en rouge, avant de dire oui.',
        alt: 'Gestion d’un loueur de matériel\u00a0: les chaises et les tables libres pour cinq samedis de juillet, et le 17\u00a0juillet où il en manque',
      },
    ],
  },

  proof: {
    title: 'Un prix qui se calcule. Une demande déjà remplie.',
    text: 'Ce sont les deux moitiés de ce que je vous propose, et elles existent déjà\u00a0: l’une chez une confiserie, l’autre chez un géomètre-expert.',
  },

  method: {
    title: 'Je travaille comme vous\u00a0: sur devis, en 4 étapes',
    steps: [
      {
        title: 'L’appel',
        body: 'Vous me montrez les dernières demandes reçues, et la façon dont vous en tirez un devis. Vous recevez un écrit sous 48\u00a0h.',
      },
      {
        title: 'La proposition',
        body: 'Les questions à poser à vos clients, ce qui se chiffrera tout seul, mon prix et le délai. Tout est écrit avant de commencer.',
      },
      {
        title: 'La réalisation',
        body: 'Je construis avec vos photos, vos matières et vos règles de prix. Vous validez à chaque étape.',
      },
      {
        title: 'La mise en service',
        body: 'On y passe vos prochaines demandes et je reste disponible. Vous ne réglez le solde que lorsque l’outil fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
      },
    ],
  },

  faq: [
    {
      q: 'Chaque projet est différent. Comment un site peut-il donner un prix\u00a0?',
      a: 'Il ne donne pas un prix ferme. Il affiche une fourchette, à partir de vos propres règles\u00a0: la longueur, la matière, la pose. Le vrai devis, c’est vous qui l’envoyez, après avoir vu les photos et les mesures.',
    },
    {
      q: 'Et si je ne veux pas montrer mes prix\u00a0?',
      a: 'Le site n’en affiche aucun. Il sert alors à recevoir une demande complète\u00a0: les mesures, les photos, la date. Vous faites votre prix au calme, et personne ne le voit avant vous.',
    },
    {
      q: 'Je n’ai pas de belles photos de mon travail.',
      a: 'Celles de votre téléphone suffisent souvent, si la lumière est bonne. On choisit ensemble celles qui parlent le mieux, et je vous dis lesquelles refaire.',
    },
    {
      q: 'Je reçois beaucoup de demandes qui ne mènent à rien.',
      a: 'Les questions font déjà le tri\u00a0: le lieu, le budget, la date. Vous voyez vite ce qui est pour vous, et une réponse polie peut partir aux autres.',
    },
    {
      q: 'Mon matériel sort et revient toutes les semaines. Le stock suivra\u00a0?',
      a: 'Oui. Chaque réservation retire le matériel à ses dates, chaque retour le remet. Une chaise cassée se note en deux gestes, et elle ne se promet plus.',
    },
    {
      q: 'Je vends aussi des pièces déjà faites. Est-ce possible\u00a0?',
      a: 'Oui. Les pièces en stock se commandent et se paient en ligne, les pièces sur mesure passent par une demande. Une pièce unique vendue sur un salon se retire du site depuis votre téléphone.',
    },
    {
      q: 'Le client peut-il accepter le devis en ligne\u00a0?',
      a: 'Oui, si vous le souhaitez\u00a0: il l’accepte et verse l’acompte dans la foulée. Vous pouvez aussi garder vos devis habituels. L’outil vous dit alors lesquels attendent une réponse.',
    },
    {
      q: 'Dois-je refaire tout mon site\u00a0?',
      a: 'Non. Une page de demande ajoutée à votre site suffit souvent, avec un lien à mettre sur vos réseaux et sur vos cartes de visite. Si votre site ne vous sert plus, on peut aussi le refaire. On en décide après l’appel, pas avant.',
    },
    {
      q: 'Combien cela coûte-t-il\u00a0?',
      a: 'Le prix dépend de ce que l’on met en place\u00a0: une page de demande, un site complet, le suivi des devis et des fabrications, ou les trois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
    },
    {
      q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
      a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
    },
    {
      q: 'Et si ce n’est pas utile chez moi\u00a0?',
      a: 'Je vous le dis. Si vous faites deux devis par mois et que votre carnet est plein, gardez votre façon de faire. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux laisser entre vos mains.',
    },
  ],

  final: {
    title: 'Montrez-moi vos dernières demandes.',
    text: '30\u00a0minutes en visio, avec un message reçu, une photo de chantier ou un devis, tels qu’ils sont. Vous recevez sous 48\u00a0h un écrit\u00a0: les questions à poser en ligne, ce qui peut se chiffrer tout seul, et ce qu’il vaut mieux garder entre vos mains. Gratuit, sans engagement.',
    note: 'Rien à préparer\u00a0: votre téléphone, avec ses photos et ses messages, suffit. Le prochain «\u00a0c’est combien\u00a0?\u00a0» arrivera peut-être ce soir.',
  },
}
