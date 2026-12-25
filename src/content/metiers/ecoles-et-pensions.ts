import type { MetierContent } from './types'

// /ecoles-et-pensions : pensions pour animaux, écoles et ateliers, centres équestres. Le client
// s'inscrit et joint ses documents ; l'équipe suit les dossiers, les pièces qui manquent et les
// paiements.
//
// Captures du 23/12/2026 : des écrans conçus pendant la prospection. Ce ne sont pas des clients : ne
// jamais écrire qu'un de ces sites est en ligne ni qu'une de ces gestions est en service.
// Jamais la proposition retenue. La règle et la liste sont dans docs/captures-maquettes.md : la
// compléter à chaque nouvelle capture. `gestion-dossiers` et `gestion-places` sont les mêmes que
// sur /site-sur-mesure : les changer aux deux endroits.

const SIGNUP = 'Inscription en ligne'
const BOOKING = 'Réservation en ligne'

export const ecolesEtPensions: MetierContent = {
  path: '/ecoles-et-pensions',
  folder: 'ecoles-et-pensions',

  meta: {
    title: 'Inscription en ligne pour écoles et pensions | Appvise Consulting',
    description:
      'Vos clients s’inscrivent en ligne et joignent leurs documents. Vous voyez les dossiers complets, les pièces qui manquent et les paiements. Pour pensions, écoles, ateliers et centres équestres.',
  },

  hero: {
    eyebrow: 'Pensions pour animaux, écoles, centres équestres',
    title: 'Vos clients s’inscrivent en ligne et joignent leurs papiers.',
    accent: 'Le premier jour, vous accueillez au lieu de réclamer.',
    text: 'Une place pour un chat, un cours le mercredi, un stage à la Toussaint\u00a0: je crée le site où l’on s’inscrit depuis chez soi. Derrière, une gestion simple dit quel dossier est complet, et réclame ce qui manque à votre place.',
  },

  showcase: {
    label: 'Choisir une activité pour voir des exemples de sites',
    trades: [
      {
        id: 'pension',
        tab: 'Pension',
        sites: [
          {
            id: 'medaille',
            title: 'Son prénom d’abord',
            what: 'On écrit le nom de son chien, et il se grave sur la médaille. Puis on voit les dates libres et le prix par jour.',
            alt: 'Site d’une pension pour chiens et chats\u00a0: un chiot avec une médaille au nom de Nino, et un bouton pour voir les dates libres',
            address: BOOKING,
          },
          {
            id: 'calendrier',
            title: 'Les places libres, jour par jour',
            what: 'Le client touche ses dates, dit combien il a de chats, et réserve. Les jours complets sont barrés.',
            alt: 'Site d’une pension pour chats\u00a0: le calendrier de mars avec les places libres sous chaque jour, et le prix par jour',
            address: BOOKING,
          },
          {
            id: 'sieste',
            title: 'Rassurer avant de parler de dates',
            what: 'Une grande photo, trois phrases, et les chambres libres. C’est ce que l’on cherche quand on laisse son chat pour la première fois.',
            alt: 'Site d’une pension pour chats\u00a0: un chat qui fait sa toilette, le mot «\u00a0Miaou\u00a0» en grand et un bouton pour voir les chambres libres',
            address: BOOKING,
          },
        ],
      },
      {
        id: 'ecole',
        tab: 'École, atelier',
        sites: [
          {
            id: 'danse',
            title: 'Quatre questions, et le cours est trouvé',
            what: 'L’âge, la danse, le jour\u00a0: le site propose le bon cours. On vient l’essayer, puis on s’inscrit.',
            alt: 'Site d’une école de danse\u00a0: une danseuse, et la première des quatre questions, l’âge de l’élève',
            address: SIGNUP,
          },
          {
            id: 'couleurs',
            title: 'Chaque âge a sa couleur',
            what: 'Six cours, des tout-petits aux adultes, chacun avec son tarif. On trouve le sien sans ouvrir de brochure.',
            alt: 'Site d’un atelier d’arts plastiques\u00a0: six taches de couleur, une par cours, avec l’âge et le tarif',
            address: SIGNUP,
          },
          {
            id: 'poterie',
            title: 'Les prochains stages, avec les places',
            what: 'La date, ce que l’on y fait, les places qui restent, le prix. Un stage complet disparaît de la liste.',
            alt: 'Site d’un atelier de poterie\u00a0: une tasse bleue, et trois stages de juin avec leurs places libres et leur prix',
            address: SIGNUP,
          },
        ],
      },
      {
        id: 'equestre',
        tab: 'Centre équestre',
        sites: [
          {
            id: 'poney',
            title: 'Le bon créneau pour le bon galop',
            what: 'L’âge et le niveau de l’enfant, puis les cours qui lui vont. «\u00a0Dernière place\u00a0» se voit, «\u00a0complet\u00a0» aussi.',
            alt: 'Site d’un poney-club\u00a0: un poney à la crinière claire, l’âge et le niveau de l’enfant, et quatre créneaux avec les places',
            address: SIGNUP,
          },
          {
            id: 'balade',
            title: 'Les stages, vacances après vacances',
            what: 'Toussaint, Noël, hiver\u00a0: les journées, leur thème et les places. On en réserve une, ou plusieurs.',
            alt: 'Site d’un centre équestre\u00a0: deux chevaux devant une forêt, et six journées de stage à la Toussaint avec les places',
            address: SIGNUP,
          },
          {
            id: 'ecurie',
            title: 'Cours, stage ou pension',
            what: 'Trois portes, trois prix de départ. Celui qui cherche un box ne lit plus la page des baptêmes à poney.',
            alt: 'Site d’une écurie\u00a0: trois chevaux, un par porte, pour les cours, les stages et la pension, avec le prix de départ',
            address: SIGNUP,
          },
        ],
      },
    ],
  },

  daily: {
    title: 'À la rentrée et avant les vacances, tout le monde s’inscrit la même semaine.',
    text: 'Le reste de l’année, il faut retrouver ce que chacun a envoyé. Et ce qu’il n’a pas envoyé.',
    situations: [
      {
        title: 'Le certificat est dans un message. Ou sur une photo.',
        body: 'Ou dans une pochette, ou nulle part. Vous cherchez, dossier par dossier, avant le premier cours.',
        cost: 'L’enfant est là, en tenue, et vous ne savez pas s’il peut commencer.',
      },
      {
        title: 'Le carnet de vaccination arrive le jour même.',
        body: 'Le chien est devant la porte, ses maîtres partent à l’aéroport, et le rappel a deux mois de retard.',
        cost: 'Le refuser, ou prendre le risque pour tous les autres\u00a0: il faut décider sur le pas de la porte.',
      },
      {
        title: '«\u00a0Est-ce qu’il reste une place le mercredi\u00a0?\u00a0»',
        body: 'Il faut ouvrir le planning, compter les noms, et vérifier que personne ne vient d’appeler pour la même.',
        cost: 'Vous répondez «\u00a0je vous rappelle\u00a0». À la rentrée, cela fait beaucoup d’appels à rendre le soir.',
      },
      {
        title: 'Un élève est absent, il faut lui trouver un autre cours.',
        body: 'Quel groupe, quel niveau, quel jour\u00a0? Vous gardez la réponse en tête, avec tous les autres rattrapages.',
        cost: 'En juin, il reste des cours payés et jamais rattrapés. Et c’est à vous qu’on les réclame.',
      },
    ],
    closing: {
      before: 'Vous faites ce métier pour les animaux et pour les élèves.',
      accent: 'Les dossiers peuvent se ranger sans vous.',
      after: 'Vous n’ouvrez que ceux qui posent question.',
    },
  },

  sides: {
    title: 'L’inscription se fait à la maison. Le dossier arrive complet.',
    text: 'On choisit, on remplit la fiche une fois et on joint les papiers. Ce qui manque est réclamé à votre place, jusqu’à ce que tout y soit.',
    clients: {
      title: 'S’inscrire sans passer au bureau.',
      items: [
        {
          what: 'Les cours, les stages ou les chambres, avec les places qui restent.',
          gain: 'On sait tout de suite si le mercredi est encore possible.',
        },
        {
          what: 'Une fiche remplie une seule fois, pour l’enfant ou pour l’animal.',
          gain: 'L’année suivante, il n’y a plus qu’à la relire.',
        },
        {
          what: 'Les documents, pris en photo avec un téléphone.',
          gain: 'Certificat, vaccins, assurance\u00a0: ils vont dans le bon dossier, et plus dans vos messages.',
        },
        {
          what: 'Le paiement en une ou plusieurs fois, si vous le proposez.',
          gain: 'Chacun voit ce qu’il a réglé et ce qu’il reste.',
        },
        {
          what: 'La liste d’attente, quand le groupe est plein.',
          gain: 'On est prévenu si une place se libère, sans avoir à rappeler.',
        },
      ],
    },
    you: {
      title: 'Savoir quel dossier est prêt, sans les ouvrir tous.',
      items: [
        {
          what: 'Pour chaque inscription, ce qui est reçu et ce qui manque.',
          gain: 'Avant le premier cours ou la première nuit, vous savez qui est prêt.',
        },
        {
          what: 'La relance pour une pièce, un vaccin à refaire ou une échéance part toute seule.',
          gain: 'Un rappel en retard se voit avant l’arrivée, pas sur le pas de la porte.',
        },
        {
          what: 'Les places, cours par cours ou chambre par chambre.',
          gain: 'Quelqu’un renonce, et la première personne en attente est prévenue.',
        },
        {
          what: 'La feuille d’appel, ou les arrivées et les départs du jour.',
          gain: 'Avec les allergies, la ration ou le traitement sous les yeux.',
        },
        {
          what: 'Les absences et les rattrapages.',
          gain: 'L’élève choisit lui-même un autre cours de son niveau, là où il reste une place.',
        },
      ],
    },
    closing: {
      before: 'On peut commencer par un seul stage, ou par les vacances d’été. Et si vos classeurs sont déjà à jour,',
      accent: 'je vous le dis.',
    },
  },

  gestion: {
    title: 'Les dossiers complets d’un côté, ce qui manque de l’autre.',
    text: 'Chaque inscription arrive ici avec ses documents. Vous voyez les places, les absences et les paiements sans sortir un classeur. Voici un exemple par activité.',
    label: 'Choisir une activité pour voir sa gestion',
    screens: [
      {
        id: 'dossiers',
        tab: 'Pension',
        address: 'Gestion · Dossiers',
        title: 'Du papier qui manque au retour à la maison.',
        what: 'Chaque chat avance d’une colonne à l’autre. À gauche, ceux à qui il manque un vaccin ou un acompte, avec les jours qu’il reste. À droite, ceux qui rentrent chez eux aujourd’hui.',
        alt: 'Gestion d’une pension pour chats\u00a0: cinq colonnes, des dossiers où il manque un papier jusqu’aux chats qui rentrent chez eux aujourd’hui',
      },
      {
        id: 'places',
        tab: 'École, atelier',
        address: 'Gestion · Places',
        title: 'Un carré par place, payée, à suivre ou libre.',
        what: 'Les cours du jour avec leur feuille d’appel, puis tous les stages. Un stage n’a pas assez d’inscrits\u00a0? Il passe en haut, et vous décidez.',
        alt: 'Gestion d’un atelier\u00a0: les cours du jour avec un carré par place, les choses à faire aujourd’hui, puis les stages avec leurs places libres',
      },
      {
        id: 'planning',
        tab: 'Centre équestre',
        address: 'Gestion · Mercredi',
        title: 'Tout le mercredi, moniteur par moniteur.',
        what: 'Les places de chaque cours, les absents, les rattrapages déjà placés. En haut, les contrats incomplets et les paiements en retard.',
        alt: 'Gestion d’un centre équestre\u00a0: les cours du mercredi par moniteur, avec les places, les absences et les rattrapages',
      },
    ],
  },

  proof: {
    title: 'Une demande complète avant le premier appel\u00a0: c’est déjà construit.',
    text: 'Chez le géomètre-expert, un questionnaire prépare chaque demande. Pour une inscription, c’est la même idée\u00a0: les bonnes questions, une seule fois.',
  },

  method: {
    title: 'Prêt pour les prochaines inscriptions, en 4 étapes',
    steps: [
      {
        title: 'L’appel',
        body: 'Vous me montrez votre fiche d’inscription, les papiers que vous demandez et votre planning. Vous recevez un écrit sous 48\u00a0h.',
      },
      {
        title: 'La proposition',
        body: 'Ce qui se remplira en ligne, ce qui se relancera tout seul, le prix et le délai. Tout est écrit avant de commencer.',
      },
      {
        title: 'La réalisation',
        body: 'Je construis avec vos cours ou vos chambres, vos tarifs et vos règles. Vous validez à chaque étape.',
      },
      {
        title: 'La mise en service',
        body: 'On passe quelques vrais dossiers ensemble et je reste disponible. Vous ne réglez le solde que lorsque l’outil fait ce qu’on a défini. Six mois après, on fait le point ensemble.',
      },
    ],
  },

  faq: [
    {
      q: 'Certaines personnes ne voudront pas s’inscrire en ligne.',
      a: 'Elles remplissent la fiche papier, comme avant. Vous la notez une fois, vous ajoutez la photo des documents, et le dossier rejoint les autres.',
    },
    {
      q: 'Un document est périmé ou illisible. Qui s’en aperçoit\u00a0?',
      a: 'Chaque document reçu attend votre accord. S’il ne va pas, vous le refusez d’un geste, et un message dit ce qu’il faut renvoyer. Les dates de fin, comme un rappel de vaccin, sont suivies à votre place\u00a0: la demande part avant qu’il soit trop tard.',
    },
    {
      q: 'Où sont gardés les papiers des familles\u00a0?',
      a: 'Dans votre outil, derrière un accès protégé, et pas plus longtemps que nécessaire. On décide ensemble qui peut les voir et quand ils sont effacés, et c’est écrit dans la proposition.',
    },
    {
      q: 'Nos tarifs changent selon la fratrie, l’abonnement ou la carte de dix cours.',
      a: 'Le site applique vos règles et affiche le bon prix. Quand un cas sort de l’ordinaire, il passe dans «\u00a0À vérifier\u00a0», et c’est vous qui fixez le montant.',
    },
    {
      q: 'Comment se passent les rattrapages\u00a0?',
      a: 'L’élève prévient de son absence depuis son téléphone. Il voit les cours de son niveau où il reste une place, selon vos règles, et il choisit. Vous retrouvez le changement sur la feuille d’appel.',
    },
    {
      q: 'Je veux rencontrer l’animal avant de l’accueillir.',
      a: 'C’est possible. La première demande mène alors à une visite, pas à une réservation. Vous donnez votre accord ensuite, et le client choisit ses dates.',
    },
    {
      q: 'Peut-on payer en plusieurs fois, ou par chèque\u00a0?',
      a: 'Oui, si vous le proposez. Vous fixez le nombre de fois et les dates. Les chèques et les espèces se notent au même endroit, et le solde de chacun reste juste.',
    },
    {
      q: 'Dois-je refaire tout mon site\u00a0?',
      a: 'Non. Une page d’inscription à côté de votre site suffit souvent, avec un lien à envoyer et un QR code à l’accueil. Si votre site ne vous sert plus, on peut aussi le refaire. On en décide après l’appel, pas avant.',
    },
    {
      q: 'Combien cela coûte-t-il\u00a0?',
      a: 'Le prix dépend de ce que l’on met en place\u00a0: les inscriptions d’un stage, un site complet, le suivi des dossiers, ou tout à la fois. Il est fixé par écrit avant de commencer et il ne bouge pas. Vous ne réglez le solde que lorsque l’outil fait ce qui a été défini.',
    },
    {
      q: 'Qui s’en occupe une fois l’outil en service\u00a0?',
      a: 'Moi. Je reste votre interlocuteur pour l’hébergement, les mises à jour et les évolutions. Les conditions sont écrites dans la proposition, et toute nouvelle demande est chiffrée avant d’être faite.',
    },
    {
      q: 'Et si ce n’est pas utile chez moi\u00a0?',
      a: 'Je vous le dis. Avec une vingtaine d’élèves et les mêmes familles chaque année, une fiche et un classeur suffisent. L’écrit que vous recevez après l’appel indique ce qui vaut la peine, et ce qu’il vaut mieux garder comme aujourd’hui.',
    },
  ],

  final: {
    title: 'Montrez-moi votre fiche d’inscription.',
    text: '30\u00a0minutes en visio, avec votre fiche, votre planning et la liste des papiers que vous demandez, tels qu’ils sont. Vous recevez sous 48\u00a0h un écrit\u00a0: ce qui peut se remplir en ligne, ce qui peut se relancer sans vous, et ce qu’il vaut mieux garder comme aujourd’hui. Gratuit, sans engagement.',
    note: 'Les inscriptions de septembre et les séjours d’été se préparent des mois avant, pas la semaine où tout le monde appelle.',
  },
}
