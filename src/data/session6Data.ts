import { LessonPhase } from './sessionData';

export type S6SceneId = 'gouter_different' | 'lunettes_court_vite' | 'calme_vs_saute';
export type S6SlideKind =
  | 'intro'
  | 'same_and_different'
  | 'different_tastes'
  | 'visible_invisible'
  | 'why_mocking'
  | 'effect_of_mocking'
  | 'game_observation'
  | 'discover_from_others'
  | 'respect_rule'
  | 'summary';

export interface S6SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S6SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S6ObservationScene {
  id: S6SceneId;
  title: string;
  description: string;
  canBeFriends: boolean;
  explanation: string;
}

export type S6TasteId = 'pinceau' | 'ballon' | 'livre' | 'musique';

export interface S6TasteItem {
  id: S6TasteId;
  label: string;
  friend: 'Léo' | 'Maya';
}

export const S6_OBSERVATION_SCENES: S6ObservationScene[] = [
  {
    id: 'gouter_different',
    title: 'Deux amis qui n’aiment pas le même goûter',
    description: 'L’un croque dans une pomme rouge, l’autre préfère une banane et un yaourt.',
    canBeFriends: true,
    explanation: 'Oui, on reste amis ! On n’a pas besoin d’aimer les mêmes aliments pour s’entendre et rire ensemble.',
  },
  {
    id: 'lunettes_court_vite',
    title: 'Un camarade avec des lunettes qui court très vite',
    description: 'Il porte des lunettes rondes et adore la course de vitesse dans la cour.',
    canBeFriends: true,
    explanation: 'Oui, on reste amis ! Les lunettes aident à bien voir et n’empêchent ni de courir vite ni de jouer ensemble.',
  },
  {
    id: 'calme_vs_saute',
    title: 'Un élève joue calmement pendant qu’un autre saute',
    description: 'L’un lit tranquillement sur le banc pendant que son ami joue à la marelle.',
    canBeFriends: true,
    explanation: 'Oui, on reste amis ! Chacun peut choisir un jeu calme ou actif à la récréation et se retrouver ensuite.',
  },
];

export const S6_TASTES: S6TasteItem[] = [
  { id: 'pinceau', label: 'Peindre et dessiner', friend: 'Maya' },
  { id: 'ballon', label: 'Jouer au ballon', friend: 'Léo' },
  { id: 'livre', label: 'Lire des histoires de dinosaures', friend: 'Maya' },
  { id: 'musique', label: 'Faire de la musique', friend: 'Léo' },
];

export const SLIDES_S6: S6SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 6',
    title: 'Le droit à la différence',
    subtitle: 'Découvrir qu’on peut aimer des choses différentes et rester amis',
    kind: 'intro',
    bodyLines: [
      'Dans notre classe de CP, nous sommes tous ensemble chaque jour.',
      'Pourtant, nous ne nous ressemblons pas tous et nous n’aimons pas tous exactement les mêmes choses. C’est une vraie richesse !',
    ],
    teacherPrompt: 'Accueillir les élèves en cercle ou face au tableau. Faire observer les enfants de l’illustration (cheveux, lunettes, passions différentes) et demander ce qu’ils remarquent.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Notre classe',
    title: 'Tous pareils, tous différents !',
    subtitle: 'Le même lieu, chacun avec sa personnalité',
    kind: 'same_and_different',
    bodyLines: [
      'Nous sommes tous élèves dans la même classe et nous partageons les mêmes règles de respect.',
      'En même temps, chacun a ses goûts, ses envies, sa taille, sa couleur de cheveux et ses qualités.',
    ],
    highlightText: 'Être différent des autres est tout à fait normal.',
    teacherPrompt: 'Faire nommer aux élèves des points communs dans la classe (même école, même âge) puis des différences joyeuses.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Nos passions',
    title: 'Aimer des choses différentes',
    subtitle: 'Aucun goût n’est « bizarre » ou interdit',
    kind: 'different_tastes',
    bodyLines: [
      'Un enfant adore le dessin, un autre le foot, un autre la lecture, la danse ou les dinosaures.',
      'Les garçons comme les filles peuvent aimer le rose, le bleu, les voitures, la cuisine ou la corde à sauter.',
    ],
    teacherPrompt: 'Déconstruire en douceur les stéréotypes : insister sur le fait que toutes les passions et jeux calmes ou sportifs sont ouverts à tous.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Observer avec respect',
    title: 'Des différences visibles et d’autres invisibles',
    subtitle: 'Ce qui se voit… et ce qui est à l’intérieur',
    kind: 'visible_invisible',
    bodyLines: [
      'Certaines différences se voient : les lunettes, les cheveux bouclés ou raides, la taille, la façon de courir ou la langue parlée à la maison.',
      'D’autres ne se voient pas : ce qu’on aime manger, nos peurs, nos rêves ou nos passions secrètes.',
    ],
    teacherPrompt: 'Expliquer avec bienveillance que certaines choses se voient de l’extérieur et d’autres se découvrent en parlant avec l’autre.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Comprendre les moqueries',
    title: 'Pourquoi se moque-t-on parfois des différences ?',
    subtitle: 'La peur de ce que l’on ne connaît pas encore',
    kind: 'why_mocking',
    bodyLines: [
      'Parfois, des enfants rient d’une différence parce qu’ils ne la connaissent pas bien.',
      'Parfois aussi, on croit qu’il faudrait obligatoirement faire ou aimer comme tout le monde.',
    ],
    teacherPrompt: 'Aider les élèves à comprendre le mécanisme sans culpabiliser ni pointer du doigt : l’inconnu surprend parfois, mais on choisit de respecter.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Les ressentis',
    title: 'Ce que fait une moquerie sur une différence',
    subtitle: 'Une blessure invisible qui fait mal au cœur',
    kind: 'effect_of_mocking',
    bodyLines: [
      'Une moquerie blesse l’autre et lui donne parfois envie de se cacher ou de ne plus venir jouer.',
      'Pourtant, aimer autre chose ou porter des lunettes n’empêche jamais d’être un super camarade !',
    ],
    highlightText: 'On ne laisse jamais un camarade seul à cause d’une moquerie.',
    teacherPrompt: 'Relier à la Séance 1 (tristesse/colère) et à la Séance 4 (les mots qui piquent). Demander comment consoler ou soutenir ce camarade.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Amis malgré nos différences ?',
    subtitle: 'Observe chaque situation de classe et donne ton avis',
    kind: 'game_observation',
    bodyLines: [],
    teacherPrompt: 'Faire voter la classe situation par situation. Conclure à chaque fois qu’on peut avoir des goûts ou des besoins différents et être de vrais amis.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · S’ouvrir aux autres',
    title: 'Découvrir de nouvelles choses grâce aux autres',
    subtitle: 'Les différences sont des trésors à partager',
    kind: 'discover_from_others',
    bodyLines: [
      'Un camarade peut nous apprendre un jeu qu’on ne connaissait pas encore.',
      'Grâce aux autres, on découvre de nouvelles histoires, des chansons, des idées de dessins ou de recettes.',
    ],
    teacherPrompt: 'Inviter 2 ou 3 élèves volontaires à raconter un jeu ou un mot nouveau appris grâce à un ami.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · La règle de la classe',
    title: 'La règle du respect de chacun',
    subtitle: 'Un cadre clair pour protéger tout le monde',
    kind: 'respect_rule',
    bodyLines: [
      'On ne se moque jamais du physique, des lunettes, des vêtements, des goûts ou de la famille d’un camarade.',
      'Si quelqu’un se moque de moi ou d’un ami, je dis « Stop ! » et j’en parle à un adulte.',
    ],
    highlightText: 'Chacun mérite le même respect dans la classe et dans la cour.',
    teacherPrompt: 'Relier à la Séance 5 (« Dire Stop ! »). Faire répéter la règle du respect avec calme et fierté.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif de fin de séance',
    title: 'À retenir ensemble',
    subtitle: 'Différents et amis au CP',
    kind: 'summary',
    bodyLines: [
      'Chacun a le droit d’être soi-même et d’avoir ses propres goûts.',
      'On n’a pas besoin de tout faire pareil pour jouer ensemble et s’apprécier.',
      'Nos différences rendent notre classe plus riche, plus curieuse et plus joyeuse.',
    ],
    teacherPrompt: 'Clôturer par un tour rapide positif : chaque élève cite une chose qu’il aime bien (sans commentaire négatif permis).',
  },
];

export const LESSON_PLAN_S6 = {
  headerMeta: 'Niveau CP · Thème : Harcèlement scolaire (prévention primaire / vivre-ensemble) · Séance 6',
  title: 'Séance 6 : Le droit à la différence',
  durationTotal: '45 min',
  objectives: [
    'Découvrir que l’on peut avoir des goûts, des apparences et des habitudes différents tout en restant amis.',
    'Identifier les différences visibles et invisibles comme une richesse pour la classe.',
    'Comprendre pourquoi les moqueries blessent et poser la règle ferme d’interdiction de toute moquerie.',
  ],
  competencies: [
    'EMC : Respecter autrui et accepter les différences (goûts, aspect physique, culture, rythme).',
    'Compétences psychosociales : Empathie, ouverture aux autres et affirmation sereine de ses goûts.',
    'Prévention pHARe : Refuser les moqueries et l’exclusion liées à une différence.',
  ],
  materials: [
    {
      name: 'Feuilles A4 blanches',
      detail: 'Pour les traces écrites et les coloriages des élèves.',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Matériel ordinaire des trousses pour relier, entourer et colorier.',
    },
    {
      name: 'Ficelles ou ruban de masquage',
      detail: 'Pour tracer deux grands cercles au sol lors du jeu « Qui aime quoi ? ».',
    },
    {
      name: 'Cartes-images simples du quotidien',
      detail: 'Dessins ou mots simples d’activités et objets (pomme, ballon, livre, pinceau, vélo).',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Pour noter les idées des élèves et afficher la règle du respect.',
    },
  ],
  phases: [
    {
      stepNumber: '1',
      title: 'Accueil et mise en confiance',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions:
        'Annoncer le thème du jour avec la Diapositive 1 : nous allons découvrir ce qui nous rassemble et ce qui rend chacun unique dans la classe.',
      studentActions:
        'Observent l’illustration d’accueil et remarquent les détails variés des personnages (lunettes, ballons, livres, pinceaux).',
    },
    {
      stepNumber: '2',
      title: 'Découverte guidée avec le diaporama',
      duration: '12 min',
      modality: 'Collectif · Diapositives 2 à 6',
      teacherActions:
        'Projeter les diapositives 2 à 6. Nommer les différences visibles et invisibles, expliquer que toutes les passions sont légitimes et montrer l’effet douloureux d’une moquerie.',
      studentActions:
        'Répondent oralement sans nommer de camarade, donnent des exemples de goûts variés et expriment ce que ressent l’enfant moqué.',
    },
    {
      stepNumber: '3',
      title: 'Jeu collectif « Qui aime quoi ? / Point commun et différence »',
      duration: '15 min',
      modality: 'Classe entière · Deux cercles au sol',
      teacherActions:
        'Former deux grands cercles au sol avec des ficelles ou du ruban de masquage et montrer une carte-image (ex. « J’aime dessiner » / « Je préfère courir »). Demander ensuite aux deux groupes de se saluer et de trouver un point commun (ex. « Nous sommes tous au CP ! »).',
      studentActions:
        'Se placent joyeusement dans le cercle qui correspond à leur choix, constatent qu’ils changent de voisins selon les questions et restent tous camarades.',
    },
    {
      stepNumber: '4',
      title: 'Jeu d’observation et règle de respect',
      duration: '8 min',
      modality: 'Collectif · Diapositives 7 à 9',
      teacherActions:
        'Faire observer les 3 situations de la diapositive 7, montrer qu’on apprend grâce aux autres (diapo 8) et formuler au tableau la règle de respect (diapo 9).',
      studentActions:
        'Justifient pourquoi les amis peuvent avoir des goûts différents et valident la règle : zéro moquerie sur le physique, les goûts ou la famille.',
    },
    {
      stepNumber: '5',
      title: 'Institutionnalisation et trace écrite',
      duration: '5 min',
      modality: 'Individuel · Fiche CP A4',
      teacherActions:
        'Projeter la diapositive 10 en synthèse puis distribuer la trace écrite CP (ou le dessin à colorier) avec consignes guidées pas à pas.',
      studentActions:
        'Relient les goûts de Léo et Maya, complètent la phrase à trous avec « amis » et « moquer », puis s’appliquent sur la ligne d’écriture.',
    },
  ],
  postureAndVigilance: [
    'Veiller absolument à ce qu’aucun élève ne soit désigné comme « cas particulier » malgré lui pendant les échanges.',
    'Valoriser la diversité du quotidien avec douceur (goûts, habitudes, rythmes, lunettes) sans exposer la vie privée ni les difficultés familiales.',
    'Éviter les stéréotypes rigides (« jeux de filles / jeux de garçons ») et rappeler que chacun a le droit de choisir librement ses activités.',
  ],
  extensions: [
    'Lecture offerte d’un album jeunesse sur la différence et l’amitié (ex. Elmer ou Quatre petits coins de rien du tout).',
    'Création d’une guirlande de la classe : chaque élève dessine ce qu’il préfère sur une petite étoile affichée ensemble.',
    'Rituel hebdomadaire « Découvrir une passion » : un élève volontaire montre un livre ou raconte son activité préférée pendant 2 minutes.',
  ],
};
