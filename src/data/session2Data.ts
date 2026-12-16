import { LessonPhase } from './sessionData';

export type BubbleSceneId = 'calin_demande' | 'bousculade_rang' | 'jeu_distance';
export type BubbleSlideKind =
  | 'intro'
  | 'concept'
  | 'body_ownership'
  | 'variable_size'
  | 'discomfort_signal'
  | 'game_or_push'
  | 'game_observation'
  | 'protect_bubble'
  | 'respect_other'
  | 'summary';

export interface BubbleSlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: BubbleSlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface BubbleObservationScene {
  id: BubbleSceneId;
  title: string;
  description: string;
  status: 'respectee' | 'envahie';
  explanation: string;
}

export const BUBBLE_OBSERVATION_SCENES: BubbleObservationScene[] = [
  {
    id: 'calin_demande',
    title: 'Demander avant de faire un câlin',
    description: 'Lina demande : « Tu veux bien un câlin ? » avant de s’approcher de son amie.',
    status: 'respectee',
    explanation: 'Bulle respectée ! On demande toujours l’accord avant de toucher ou d’enlacer quelqu’un.',
  },
  {
    id: 'bousculade_rang',
    title: 'Bousculer dans le rang',
    description: 'Dans le couloir, un élève pousse et colle son camarade contre le mur pour passer devant.',
    status: 'envahie',
    explanation: 'Bulle envahie ! Pousser ou coller un camarade dépasse la limite de son espace personnel.',
  },
  {
    id: 'jeu_distance',
    title: 'Jouer ensemble à bonne distance',
    description: 'Deux camarades jouent aux billes ou au ballon en gardant chacun leur place autour d’eux.',
    status: 'respectee',
    explanation: 'Bulle respectée ! On peut jouer et rire ensemble sans entrer dans la bulle de l’autre sans accord.',
  },
];

export const SLIDES_S2: BubbleSlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 2',
    title: 'Dans ma bulle',
    subtitle: 'Comprendre la notion d’espace personnel et le respect du corps de l’autre',
    kind: 'intro',
    bodyLines: [
      'Tout autour de toi, il existe une grande bulle invisible qui t’appartient.',
      'Dans ta bulle, tu dois te sentir calme, respecté et en sécurité.',
    ],
    teacherPrompt: 'Demander aux élèves d’ouvrir grands les bras et de tourner doucement sur eux-mêmes pour tracer l’espace de leur bulle imaginaire.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Découvrir',
    title: 'Qu’est-ce que ma bulle ?',
    subtitle: 'Un espace invisible autour de mon corps',
    kind: 'concept',
    bodyLines: [
      'Ma bulle est comme une maison transparente qui me suit partout.',
      'Elle me permet de respirer, de bouger et de me sentir en sécurité.',
      'Chaque personne — enfant ou adulte — possède sa propre bulle.',
    ],
    teacherPrompt: 'Expliquer que cette bulle est invisible mais très réelle dans ce que nous ressentons.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Un droit important',
    title: 'Mon corps m’appartient',
    subtitle: 'C’est moi qui décide qui peut m’approcher ou me toucher',
    kind: 'body_ownership',
    bodyLines: [
      'Personne n’a le droit de me toucher, me pousser ou me chatouiller sans mon accord.',
      'Même si c’est un copain ou une copine, j’ai toujours le droit de dire non.',
    ],
    highlightText: 'Mon corps est à moi : je peux dire oui ou non.',
    teacherPrompt: 'Insister avec douceur sur le fait que même les chatouilles s’arrêtent immédiatement quand quelqu’un dit « stop ».',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Observer',
    title: 'La bulle change selon les moments',
    subtitle: 'Parfois toute proche, parfois plus grande',
    kind: 'variable_size',
    bodyLines: [
      'Avec mes parents ou pour un câlin voulu, ma bulle devient toute petite et accueillante.',
      'Avec les camarades dans le rang ou dans la cour, ma bulle est plus grande : on garde une distance confortable.',
    ],
    teacherPrompt: 'Faire comparer deux moments : un câlin choisi en famille vs attendre dans le rang devant la porte.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Écouter son corps',
    title: 'Quand quelqu’un entre trop près sans demander',
    subtitle: 'Mon corps m’envoie un signal d’alerte',
    kind: 'discomfort_signal',
    bodyLines: [
      'Si quelqu’un s’approche trop près sans mon accord, je peux me sentir serré ou gêné.',
      'Mon ventre se noue, j’ai envie de reculer : c’est le signal que ma bulle est envahie.',
    ],
    teacherPrompt: 'Aider les élèves à repérer leurs signaux physiques (cœur qui bat vite, envie de reculer, crispation).',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Règle de classe',
    title: 'Jeu ou bousculade ?',
    subtitle: 'Même en jouant, on respecte les limites',
    kind: 'game_or_push',
    bodyLines: [
      'Pour que le jeu reste amusant, tout le monde doit être d’accord et en sécurité.',
      'Pousser fort, tirer les vêtements ou coller quelqu’un contre un mur n’est pas un jeu : cela dépasse la limite de sa bulle.',
    ],
    highlightText: 'Si quelqu’un n’aime plus ça, le jeu s’arrête tout de suite.',
    teacherPrompt: 'Relier à la Séance 1 : distinguer le jeu partagé de la violence ou de la bousculade subie.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Bulle respectée ou bulle envahie ?',
    subtitle: 'Observe ces 3 scènes de classe ou de cour et donne ton avis',
    kind: 'game_observation',
    bodyLines: [
      'Pour chaque scène, choisis si la bulle est respectée ou envahie.',
    ],
    teacherPrompt: 'Laisser les élèves expliquer à voix haute ce qu’ils voient sur chaque image avant de valider la réponse.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Agir avec calme',
    title: 'Comment protéger sa bulle ?',
    subtitle: 'Un geste clair et des mots calmes mais fermes',
    kind: 'protect_bubble',
    bodyLines: [
      '1. Je tends ma main ouverte vers l’avant comme un panneau « Stop ».',
      '2. Je regarde la personne et je dis calmement et fermement :',
    ],
    highlightText: '« Recule s’il te plaît, tu es dans ma bulle ! »',
    teacherPrompt: 'Faire pratiquer le geste de la main ouverte et la phrase en chœur, puis en binômes sans contact.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Le respect mutuel',
    title: 'Respecter la bulle des autres',
    subtitle: 'Demander et accepter la réponse avec gentillesse',
    kind: 'respect_other',
    bodyLines: [
      'Avant de toucher, prendre la main ou faire un câlin, je demande : « Tu veux bien ? ».',
      'Si mon camarade répond « Non » ou « Pas maintenant », j’accepte sans me fâcher.',
    ],
    teacherPrompt: 'Valoriser celui qui accepte un « Non » avec calme : c’est être un véritable ami respectueux.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif',
    title: 'Les 3 règles d’or de ma bulle',
    subtitle: 'Ce que nous retenons aujourd’hui',
    kind: 'summary',
    bodyLines: [
      '1. Mon corps m’appartient : j’ai le droit de protéger ma bulle.',
      '2. Je dis calmement « Recule s’il te plaît » et j’accepte quand un camarade me dit non.',
      '3. Si quelqu’un continue de ne pas respecter mon corps ou ma bulle, je préviens tout de suite un adulte.',
    ],
    teacherPrompt: 'Clore la séance sur une note rassurante avant de distribuer la trace écrite et le dessin à colorier.',
  },
];

export const LESSON_PLAN_S2 = {
  headerMeta: 'Niveau : CP · Programme pHARe / EMC · Prévention primaire · Séance 2',
  title: 'Dans ma bulle : comprendre l’espace personnel et le respect du corps de l’autre',
  durationTotal: '45 minutes',
  objectives: [
    'Comprendre la notion d’espace personnel (« ma bulle ») et repérer ses limites autour de soi.',
    'Prendre conscience que son corps appartient à chacun et qu’un contact nécessite l’accord de l’autre.',
    'Distinguer un jeu partagé d’une bousculade ou d’un geste intrusif.',
    'Apprendre à dire calmement « Recule s’il te plaît, tu es dans ma bulle » et à respecter le « non » d’autrui.',
  ],
  competencies: [
    'EMC — Respecter autrui : respecter le corps de l’autre, demander son accord avant tout contact.',
    'EMC — Se sentir membre d’une collectivité : appliquer les règles de sécurité et de bienveillance dans le rang et la cour.',
    'pHARe — Prévention primaire : repérer les premiers signes d’intrusion ou de bousculade et savoir solliciter l’adulte.',
  ],
  materials: [
    {
      name: 'Cerceaux de motricité de l’école ou ficelle/laine',
      detail: '1 par élève (ou tracés au sol) pour matérialiser concrètement sa bulle pendant le jeu corporel.',
    },
    {
      name: 'Craies de cour ou ruban adhésif de masquage',
      detail: 'Pour délimiter des zones ou tracer la taille des bulles au sol dans la cour ou la salle.',
    },
    {
      name: 'Feuilles blanches A4',
      detail: 'Pour l’impression de la trace écrite élève et de la planche de dessin.',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Notamment vert et rouge pour l’exercice de la trace écrite, plus couleurs libres pour le coloriage.',
    },
  ],
  phases: [
    {
      stepNumber: '01',
      title: 'Accueil & rappel de la Séance 1',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions: 'Rappeler brièvement les 4 émotions météo puis projeter les diapos 1 et 2 pour introduire la bulle invisible autour de chacun.',
      studentActions: 'Étendent les bras doucement autour d’eux pour visualiser la taille de leur propre bulle.',
    },
    {
      stepNumber: '02',
      title: 'Découverte guidée par le diaporama',
      duration: '15 min',
      modality: 'Collectif · Diapos 3 à 7',
      teacherActions: 'Projeter les diapos 3 à 6 (mon corps m’appartient, bulle variable, jeu vs bousculade). Faire observer et classer les 3 scènes de la diapo 7.',
      studentActions: 'Observent les scènes, nomment les ressentis de gêne ou de bien-être et justifient si la bulle est respectée ou envahie.',
    },
    {
      stepNumber: '03',
      title: 'Jeu corporel : « La marche des bulles »',
      duration: '15 min',
      modality: 'Salle de motricité ou cour · Cerceaux / ficelle',
      teacherActions: 'Chaque élève marche dans son cerceau (ou bulle imaginaire tracée à la craie) sans toucher celui des autres. Au signal, pratiquer le geste « main ouverte » et la phrase « Recule s’il te plaît » (diapos 8-9).',
      studentActions: 'Se déplacent en veillant à ne heurter aucune bulle, s’entraînent à demander « Tu veux bien ? » et à dire calmement « Stop, tu es dans ma bulle ».',
    },
    {
      stepNumber: '04',
      title: 'Échange, structuration & trace écrite',
      duration: '10 min',
      modality: 'Collectif puis individuel · Fiche A4',
      teacherActions: 'Projeter les 3 règles d’or (diapo 10). Lire les consignes de la trace écrite CP (entourer en vert/rouge, compléter la phrase à trous).',
      studentActions: 'Réalisent la trace écrite avec les crayons vert et rouge, puis colorient la planche des deux bulles d’amitié en prolongement.',
    },
  ] as LessonPhase[],
  postureAndVigilance: [
    'Ne jamais forcer un élève au contact physique (ni bise, ni câlin, ni prise de main obligatoire) : montrer l’exemple du respect corporel.',
    'Valoriser le consentement dès le CP : féliciter aussi bien l’enfant qui pose sa limite que celui qui accepte un « Non » sans colère.',
    'Pendant « la marche des bulles », veiller à un rythme calme pour éviter que l’activité ne tourne à la bousculade.',
    'Rester attentif aux révélations éventuelles sur des gestes subis à la maison ou en récréation et accueillir la parole en aparté.',
  ],
  extensions: [
    'Dans les rangs et déplacements : instaurer le mot-code « On garde sa bulle ! » avant de sortir en récréation.',
    'Arts visuels : décorer les deux bulles du dessin imprimable et afficher les réalisations sur le mur du vivre-ensemble.',
    'Lien avec la Séance 1 : demander aux élèves quelle météo apparaît dans leur cœur quand leur bulle est respectée (soleil) ou envahie (orage/vent).',
  ],
};
