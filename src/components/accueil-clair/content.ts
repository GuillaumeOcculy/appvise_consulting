// Textes de l'accueil réécrit (deuxième série d'aperçus clairs, décembre 2026).
// Méthode : problème → ce qui tourne sans vous → preuves → méthode → garantie →
// qui je suis → appel. Uniquement des preuves réelles (PRODUCT.md, « Evidence on
// Hand ») ; les tâches et les horaires des dessins sont des exemples, marqués comme tels.

export const hero = {
  titleStart: 'Ce que vous refaites chaque semaine peut',
  titleEmphasis: 'tourner sans vous.',
  body: 'Relancer les devis, caler les rendez-vous, recopier les demandes : je repère ce qui se répète chez vous et je le fais tourner tout seul, avec ou sans IA. Même si vous n\'êtes pas technique.',
  primary: 'Réserver mon diagnostic gratuit',
  quiz: 'Pas encore prêt ? Faites le quiz (2 min)',
  note: '30 minutes en visio. Sous 48 h, vous recevez par écrit ce qui peut tourner sans vous, que vous travailliez avec moi ou non.',
  quote: 'J\'utilise le site tous les jours.',
  quoteBy: 'Laurent Bazile, géomètre-expert',
}

// Les tâches répétées des dessins (exemples tirés de « ce qui tourne sans vous »).
export const tasks = {
  relance: 'Relancer les devis',
  rdv: 'Confirmer les rendez-vous',
  recopie: 'Recopier les demandes',
  emails: 'Répondre aux e-mails courants',
}

export const problem = {
  title: 'Votre métier avance. L\'administratif, lui, s\'accumule.',
  items: [
    {
      title: 'Le soir, vous rattrapez la journée.',
      body: 'Relancer les devis, répondre aux mêmes questions, recopier les mêmes informations d\'un outil à l\'autre. Des heures chaque semaine que personne ne vous paie.',
    },
    {
      title: 'Chaque nouveau client ajoute du travail invisible.',
      body: 'Plus vous signez, plus l\'administratif grossit. Certains finissent par refuser des missions : pas faute de demande, faute de temps.',
    },
    {
      title: 'À la main, quelque chose finit par passer à la trappe.',
      body: 'Un rappel oublié, une facture qui traîne, un client relancé trop tard. Ce n\'est pas un manque de rigueur : c\'est trop de choses à tenir de tête.',
    },
  ],
  close: 'Et si un outil a déjà fini dans un coin chez vous, ce n\'est pas vous le problème. C\'est un outil choisi avant d\'avoir regardé votre semaine.',
}

export const automations = {
  title: 'Ce qui peut tourner sans vous',
  intro: 'La plupart du temps, pas besoin d\'intelligence artificielle : des règles simples, exécutées à chaque fois, suffisent. L\'IA vient en renfort quand il faut lire, trier ou rédiger.',
  columns: [
    {
      label: 'Sans IA',
      title: 'Des règles simples, exécutées à chaque fois',
      items: [
        'Les devis restés sans réponse sont relancés à date fixe. Vous n\'avez plus à y penser.',
        'Le client choisit son créneau, reçoit la confirmation puis le rappel. Plus d\'aller-retour par e-mail.',
        'Les demandes du formulaire arrivent dans votre logiciel, sans ressaisie.',
        'Vous êtes prévenu quand un dossier attend votre décision, et seulement là.',
      ],
    },
    {
      label: 'Avec un agent IA',
      title: 'Quand il faut lire, trier ou rédiger',
      items: [
        'Vos réponses aux e-mails courants sont préparées. Vous relisez, vous envoyez.',
        'Les demandes ou les CV sont triés selon vos critères avant d\'arriver chez vous.',
        'Vos notes deviennent un compte rendu ou une annonce prête à relire.',
        'Un dossier incomplet est repéré avant d\'atterrir sur votre bureau.',
      ],
    },
  ],
  note: 'Ce sont des exemples : votre liste à vous sort du diagnostic. Et si rien ne mérite d\'être automatisé chez vous, je vous le dis.',
}

export const proofs = {
  title: 'Chez mes clients, ça tourne déjà',
  cases: [
    {
      label: 'Géomètre-expert · Cabinet Laurent Bazile',
      title: 'Il ne parle plus qu\'aux clients qui ont vraiment besoin de lui.',
      body: 'Un site professionnel, un questionnaire qui qualifie chaque demande en amont, des rendez-vous qui se calent seuls. Fini les appels avec des prospects hors cible.',
      value: 'Tous les jours',
      caption: 'il s\'en sert pour son activité',
      href: '/site-sur-mesure#cas-client',
      link: 'Lire le cas en détail',
    },
    {
      label: 'Confiserie · Savoirs Sucrés',
      title: 'Le coût réel de chaque produit, sans tableur.',
      body: 'Un outil sur mesure calcule le prix de revient de ses 10 références. Fini les calculs à la main.',
      value: '15 à 30 min',
      caption: 'de calcul en moins, par produit',
    },
  ],
  reviewsTitle: 'Avis vérifiés sur Malt',
  reviews: [
    { quote: 'Pour moi qui ne suis pas un adepte des applications, c\'est un bon interlocuteur. À l\'écoute, disponible, efficace.', name: 'Thierry', company: 'Dirigeant, Savoirs Sucrés' },
    { quote: 'J\'ai apprécié sa patience sur des technologies que je ne maîtrisais pas.', name: 'Jordan', company: 'JDN Consulting' },
    { quote: 'Impressionné par sa capacité à comprendre les besoins et à livrer dans un temps record.', name: 'Fabien', company: 'CTO, Hubflo' },
  ],
  all: 'Voir tous les cas clients',
}

export const method = {
  title: 'Comment ça se passe',
  steps: [
    { title: 'Diagnostic gratuit', body: 'On regarde votre semaine ensemble, 30 minutes en visio. Sous 48 h, vous recevez par écrit ce qui peut tourner sans vous, et ce qui n\'en vaut pas la peine.' },
    { title: 'Proposition', body: 'Le périmètre et le prix sont écrits et fixés avant tout engagement. Pas de surprise ensuite.' },
    { title: 'Réalisation', body: 'Je construis, vous validez chaque étape. On parle de votre activité, pas de technique.' },
    { title: 'Livraison et suivi', body: 'Vous réglez le solde quand l\'outil fait ce qu\'on a défini. Six mois après, on fait le point ensemble.' },
  ],
}

export const guarantee = {
  title: 'Vous ne payez le solde que si l\'outil fait ce qu\'on a écrit ensemble.',
  body: 'Avant de commencer, on écrit ce que l\'outil doit faire, cas par cas, et le prix est fixé. À la livraison, on vérifie chaque point ensemble. Tant qu\'un point ne fonctionne pas, je corrige sans frais.',
  items: [
    'Périmètre écrit et prix fixe avant de commencer',
    'Acompte au démarrage, solde à la livraison vérifiée',
    'Rendez-vous d\'ajustement inclus six mois après',
    'Toute nouvelle demande est chiffrée à part, avant d\'être faite',
  ],
  close: 'Mon critère de réussite : que l\'outil fasse encore partie de votre quotidien dans six mois.',
}

export const about = {
  title: 'Un seul interlocuteur, du diagnostic à la livraison',
  name: 'Guillaume Occuly',
  role: 'Appvise Consulting',
  body: [
    'Je développe pour le web depuis plus de 10 ans et je suis doublement certifié sur n8n, l\'outil d\'automatisation que j\'utilise. Avant de travailler avec des indépendants, j\'ai construit des outils utilisés par des millions de personnes, pour des entreprises comme Effy, Solocal ou Wifirst.',
    'Ce qui peut s\'automatiser simplement, je l\'automatise. Ce qui demande plus, je le développe sur mesure. Et l\'IA, seulement là où elle vous fait gagner du temps ou des clients.',
  ],
  refusalsTitle: 'Ce que je ne ferai pas',
  refusals: [
    'Vous vendre un devis surprise : vous connaissez le périmètre et le prix avant de commencer.',
    'Livrer un outil qui ne marche qu\'à moitié : je corrige sans frais tant qu\'il ne fait pas ce qu\'on a défini.',
    'Vous parler technique : on parle de votre activité et de vos résultats.',
  ],
  logosTitle: 'J\'ai développé pour eux avant de me consacrer aux indépendants',
  logos: [
    { name: 'Effy', src: '/logos/effy.svg', h: 'h-7' },
    { name: 'Altares D&B', src: '/logos/altares.svg', h: 'h-5' },
    { name: 'Solocal', src: '/logos/solocal.svg', h: 'h-6' },
    { name: 'Wifirst', src: '/logos/wifirst.svg', h: 'h-14' },
    { name: 'Weezevent', src: '/logos/weezevent.svg', h: 'h-7' },
    { name: 'Hubflo', src: '/logos/hubflo.svg', h: 'h-7' },
  ],
  youtube: 'Ma chaîne YouTube',
}

export const finalCta = {
  title: 'Dans six mois, qu\'est-ce qui ne passera plus par vous ?',
  body: '30 minutes en visio pour regarder votre semaine. Le diagnostic écrit arrive sous 48 h. Gratuit et sans engagement.',
  ps: 'Même si vous ne travaillez pas avec moi ensuite, le diagnostic est à vous.',
}
