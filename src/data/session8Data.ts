import { LessonPhase } from './sessionData';

export type S8SceneId = 'genou_blesse' | 'pousse_pleure' | 'crayon_oublie';
export type S8SlideKind =
  | 'intro'
  | 'not_snitching'
  | 'tattle_to_annoy'
  | 'alert_to_protect'
  | 'magic_question'
  | 'game_observation'
  | 'fear_of_snitch'
  | 'how_to_explain'
  | 'adult_response'
  | 'summary';

export interface S8SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S8SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S8ObservationScene {
  id: S8SceneId;
  title: string;
  description: string;
  intent: 'proteger' | 'embeter';
  explanation: string;
}

export interface S8WorksheetSituation {
  id: string;
  label: string;
  needsAlertToProtect: boolean;
}

export const S8_OBSERVATION_SCENES: S8ObservationScene[] = [
  {
    id: 'genou_blesse',
    title: 'Un élève tombe et se fait mal au genou',
    description: 'Il s’est écorché le genou dans la cour et grimace de douleur.',
    intent: 'proteger',
    explanation: 'Aider / Protéger ! Quelqu’un a mal et a besoin d’être soigné : on prévient vite un adulte.',
  },
  {
    id: 'pousse_pleure',
    title: 'Un camarade est poussé et pleure',
    description: 'Il est assis près du banc en pleurant parce qu’un élève l’a bousculé.',
    intent: 'proteger',
    explanation: 'Aider / Protéger ! Un camarade a peur ou souffre : prévenir un adulte est courageux et utile.',
  },
  {
    id: 'crayon_oublie',
    title: 'Un enfant a oublié de ranger un crayon',
    description: 'Un crayon vert est resté posé sur le bureau et personne n’est en danger.',
    intent: 'embeter',
    explanation: 'Pas de danger ! Personne n’a mal. On peut gentiment le rappeler à son camarade sans aller faire punir.',
  },
];

export const S8_WORKSHEET_SITUATIONS: S8WorksheetSituation[] = [
  {
    id: 'camarade_tombe',
    label: 'Un camarade tombe dans la cour et s’est fait mal.',
    needsAlertToProtect: true,
  },
  {
    id: 'enfant_pousse_pleure',
    label: 'Un élève se fait bousculer ou insulter et pleure.',
    needsAlertToProtect: true,
  },
  {
    id: 'camarade_toujours_seul',
    label: 'Un enfant est rejeté et tout seul tous les jours.',
    needsAlertToProtect: true,
  },
  {
    id: 'crayon_mal_range',
    label: 'Un camarade a oublié un crayon sur sa table sans danger.',
    needsAlertToProtect: false,
  },
];

export const SLIDES_S8: S8SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 8',
    title: 'Rapporter ou demander de l’aide ?',
    subtitle: 'Distinguer la délation (pour embêter) de l’alerte (pour protéger)',
    kind: 'intro',
    bodyLines: [
      'À l’école, nous parlons parfois aux adultes pour raconter ce qui se passe.',
      'Aujourd’hui, nous allons apprendre la grande différence entre « rapporter pour embêter » et « demander de l’aide pour protéger ».',
    ],
    teacherPrompt:
      'Accueillir la classe face à l’illustration d’une élève qui parle calmement à son enseignante. Demander aux enfants quand ils ont besoin de parler à un adulte.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Oser parler',
    title: 'Parler à un adulte, ce n’est pas « être une balance »',
    subtitle: 'Demander de l’aide sert à protéger et à régler les problèmes',
    kind: 'not_snitching',
    bodyLines: [
      'Parfois, certains enfants ont peur qu’on les traite de « rapporteur » s’ils parlent à la maîtresse ou au maître.',
      'À l’école, demander de l’aide n’est jamais un défaut : cela sert à protéger quelqu’un et à ramener le calme.',
    ],
    highlightText: 'Parler pour protéger, ce n’est pas « être une balance » : c’est prendre soin des autres.',
    teacherPrompt:
      'Déconstruire fermement l’expression « faire sa balance » souvent entendue dès le CP. Expliquer que les adultes attendent qu’on les prévienne si quelqu’un souffre.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Faire la différence',
    title: 'Quand on prévient pour embêter ou faire punir',
    subtitle: 'Rapporter pour se venger ou pour une toute petite erreur sans danger',
    kind: 'tattle_to_annoy',
    bodyLines: [
      'On rapporte pour embêter quand on accuse un camarade juste pour le faire gronder ou pour se venger.',
      'Par exemple : courir voir l’adulte parce qu’un élève a laissé un crayon posé sur son bureau ou a fait une minuscule bêtise sans aucun danger.',
    ],
    teacherPrompt:
      'Commenter l’illustration du crayon sur la table : personne n’a mal, personne n’est en danger. On peut juste le dire gentiment à son camarade.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Un geste courageux',
    title: 'Quand on demande de l’aide pour protéger',
    subtitle: 'Blessure, peur, violence, insultes ou isolement répété',
    kind: 'alert_to_protect',
    bodyLines: [
      'On alerte pour protéger dès que quelqu’un est blessé, a peur, se fait taper, pousser ou insulter.',
      'C’est aussi très important de prévenir un adulte si un camarade est toujours rejeté ou embêté chaque jour.',
    ],
    highlightText: 'Prévenir quand quelqu’un a mal ou a peur est un geste courageux et utile.',
    teacherPrompt:
      'Rappeler les situations concrètes vues dans les séances précédentes : genou blessé, coup, « mots qui piquent », élève rejeté dans la cour.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Le bon repère',
    title: 'La question magique : « Est-ce que ça protège quelqu’un ? »',
    subtitle: 'Vérifier son intention avant d’aller parler',
    kind: 'magic_question',
    bodyLines: [
      'Avant de prévenir un adulte, je me pose cette question simple dans ma tête : « Est-ce que ça protège quelqu’un ou est-ce que quelqu’un a besoin d’aide ? »',
      'Si la réponse est OUI, j’y vais tout de suite sans hésiter !',
    ],
    highlightText: 'Question magique : « Est-ce que ça protège quelqu’un ? »',
    teacherPrompt:
      'Faire répéter la question magique à voix haute par toute la classe. Montrer qu’en cas de doute, on préfère toujours vérifier avec un adulte bienveillant.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Jeu d’observation',
    title: 'Protéger ou embêter ?',
    subtitle: 'Observe chaque situation de CP et donne ton avis',
    kind: 'game_observation',
    bodyLines: [],
    teacherPrompt:
      'Faire voter la classe situation par situation en utilisant la question magique (« Est-ce que ça protège quelqu’un ? »).',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Rassurer la classe',
    title: 'Et si on a peur de passer pour un « rapporteur » ?',
    subtitle: 'Les adultes font la différence et protègent ceux qui alertent',
    kind: 'fear_of_snitch',
    bodyLines: [
      'Les enseignants, les ATSEM et les animateurs savent très bien faire la différence entre embêter et protéger.',
      'Aider un ami qui n’arrive pas à se défendre tout seul est une vraie preuve de solidarité et d’amitié.',
    ],
    teacherPrompt:
      'Rassurer les élèves timides : on peut parler à l’adulte un peu à part, tranquillement, sans que tout le monde écoute.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Savoir expliquer',
    title: 'Comment bien expliquer la situation à un adulte ?',
    subtitle: 'Parler avec calme, précision et vérité',
    kind: 'how_to_explain',
    bodyLines: [
      'Je respire doucement et je dis calmement ce qui s’est passé, sans crier ni inventer.',
      'J’indique qui est concerné, où cela se passe et si quelqu’un a mal ou a peur.',
    ],
    teacherPrompt:
      'Donner un modèle simple de phrase CP : « Maîtresse, Léo est tombé près du banc et il pleure » ou « Quelqu’un pousse Maya dans le rang ».',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Le rôle des grands',
    title: 'Ce que fait l’adulte ensuite',
    subtitle: 'Écouter, rassurer, vérifier et protéger chacun',
    kind: 'adult_response',
    bodyLines: [
      'L’adulte écoute d’abord avec attention et rassure l’enfant qui vient demander de l’aide.',
      'Ensuite, il va voir ce qui se passe, vérifie avec calme et agit pour que tout le monde soit en sécurité.',
    ],
    highlightText: 'À l’école, les adultes sont là pour protéger chaque élève.',
    teacherPrompt:
      'Montrer aux élèves qu’alerter un adulte déclenche une aide calme et juste, pas de la dispute.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif de fin de séance',
    title: 'À retenir ensemble',
    subtitle: 'Alerter pour protéger est toujours une bonne décision',
    kind: 'summary',
    bodyLines: [
      'Je me pose la question magique : « Est-ce que ça protège quelqu’un ? »',
      'Si quelqu’un a mal, a peur ou est embêté à répétition, ce n’est jamais « rapporter » : je demande de l’aide.',
      'Demander de l’aide pour me protéger ou protéger un camarade est toujours une bonne décision.',
    ],
    teacherPrompt:
      'Clôturer la séance en valorisant le courage et la solidarité des élèves, puis distribuer la trace écrite CP.',
  },
];

export const LESSON_PLAN_S8: {
  headerMeta: string;
  title: string;
  durationTotal: string;
  objectives: string[];
  competencies: string[];
  materials: { name: string; detail: string }[];
  phases: LessonPhase[];
  postureAndVigilance: string[];
  extensions: string[];
} = {
  headerMeta: 'Niveau CP · Thème : Harcèlement scolaire (prévention primaire / vivre-ensemble) · Séance 8',
  title: 'Séance 8 : Rapporter ou demander de l’aide ?',
  durationTotal: '45 min',
  objectives: [
    'Distinguer clairement la délation (chercher à embêter ou faire punir pour une broutille) de l’alerte bienveillante (demander de l’aide pour protéger).',
    'S’approprier la question repère « Est-ce que ça protège quelqu’un ? » face à une situation du quotidien scolaire.',
    'Savoir formuler une demande d’aide calme et précise auprès d’un adulte de l’école sans craindre d’être traité de « rapporteur ».',
  ],
  competencies: [
    'EMC : Comprendre le sens des règles de sécurité, coopérer et exercer son devoir d’entraide et d’alerte.',
    'Compétences psychosociales : Jugement moral adapté à l’âge, communication assertive et confiance envers les adultes.',
    'Prévention pHARe : Lever le tabou du « rapporteur » pour permettre le signalement précoce des violences et du harcèlement.',
  ],
  materials: [
    {
      name: 'Feuilles A4 blanches',
      detail: 'Pour les traces écrites et les coloriages des élèves.',
    },
    {
      name: 'Crayons de couleur verts et jaunes/oranges',
      detail: 'Pour colorier ou entourer les situations d’alerte bienveillante et de petite dispute.',
    },
    {
      name: 'Feutres',
      detail: 'Matériel simple des trousses pour les activités sur fiche.',
    },
    {
      name: 'Deux grandes feuilles ou deux colonnes au tableau',
      detail: 'Intitulées « Aider / Protéger » et « Faire attention / Pas un danger » pour le tri collectif.',
    },
    {
      name: 'Cartes-situations simples',
      detail: 'Petits cartons papier dessinés ou lus à voix haute par l’enseignant.',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Pour noter la question magique et structurer les colonnes de tri.',
    },
  ],
  phases: [
    {
      stepNumber: '1',
      title: 'Accueil et mise en confiance',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions:
        'Projeter la Diapositive 1. Présenter le thème du jour : quand a-t-on raison d’aller parler à un adulte à l’école ?',
      studentActions:
        'Observent l’illustration et expriment spontanément ce qu’ils pensent du mot « rapporter ».',
    },
    {
      stepNumber: '2',
      title: 'Découverte guidée avec le diaporama',
      duration: '12 min',
      modality: 'Collectif · Diapositives 2 à 5',
      teacherActions:
        'Distinguer l’intention d’embêter (diapo 3) de l’alerte pour protéger (diapo 4), puis faire répéter la question magique « Est-ce que ça protège quelqu’un ? » (diapo 5).',
      studentActions:
        'Donnent des exemples de petits oublis sans danger et de vraies situations où quelqu’un a besoin d’aide.',
    },
    {
      stepNumber: '3',
      title: 'Activité de tri de situations : « Aider / Protéger » vs « Pas un danger »',
      duration: '15 min',
      modality: 'Classe entière · Deux colonnes au tableau',
      teacherActions:
        'Afficher les deux grandes feuilles (ou tracer deux colonnes au tableau : « Aider / Protéger » et « Faire attention / Pas un danger »). Tirer une carte-situation simple à la fois (genou écorché, bousculade répétée, gomme tombée, insultes dans la cour) et faire voter avec la question magique.',
      studentActions:
        'Écoutent la carte-situation, lèvent le crayon vert (« Aider / Protéger ») ou jaune/orange (« Pas un danger ») et justifient avec leurs mots.',
    },
    {
      stepNumber: '4',
      title: 'Jeu d’observation et échange sur le rôle de l’adulte',
      duration: '8 min',
      modality: 'Collectif · Diapositives 6 à 10',
      teacherActions:
        'Résoudre ensemble le jeu de la diapositive 6, rassurer sur la peur d’être appelé « rapporteur » (diapo 7) et entraîner 2 ou 3 élèves à formuler une alerte calme (diapos 8 à 10).',
      studentActions:
        'S’entraînent à expliquer calmement qui a mal ou peur et expliquent comment l’adulte protège les élèves.',
    },
    {
      stepNumber: '5',
      title: 'Institutionnalisation et trace écrite',
      duration: '5 min',
      modality: 'Individuel · Fiche CP A4',
      teacherActions:
        'Distribuer la trace écrite CP (et le coloriage « Aider & Protéger » selon le temps), lire les consignes pas à pas et rappeler l’encadré « Je retiens ».',
      studentActions:
        'Cochent ou colorient les situations où l’on demande de l’aide pour protéger, complètent les mots manquants et copient la phrase modèle.',
    },
  ],
  postureAndVigilance: [
    'Éviter absolument de stigmatiser ou de rabrouer les élèves de début de CP qui viennent très souvent parler à l’adulte : ils apprennent encore à évaluer la gravité.',
    'Accompagner ces demandes fréquentes avec bienveillance pour aider à trier (« Est-ce que quelqu’un est en danger ou a mal ? Si non, essaie d’abord de lui dire calmement »), sans jamais décourager de venir alerter.',
    'En cas de soupçon de violence, de harcèlement répété ou de maltraitance, écouter immédiatement l’élève en privé et suivre le protocole de l’école.',
  ],
  extensions: [
    'Afficher dans la classe la question magique « Est-ce que ça protège quelqu’un ? » à côté du panneau « Dire Stop ! ».',
    'Mettre en place une petite « boîte à messages pour la maîtresse / le maître » (où l’élève peut déposer son prénom ou un dessin) s’il n’ose pas parler devant les autres.',
    'Organiser un court bilan de fin de parcours CP reprenant les 8 séances du vivre-ensemble.',
  ],
};
