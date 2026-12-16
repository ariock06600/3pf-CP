export type EmotionId = 'joie' | 'tristesse' | 'colere' | 'peur';

export interface EmotionItem {
  id: EmotionId;
  label: string;
  syllables: string;
  weatherName: string;
  shortPhrase: string;
  faceCue: string;
  classroomExample: string;
  colorHex: string;
  bgTintHex: string;
  borderHex: string;
}

export interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  kicker: string;
  kind: 'intro' | 'concept' | 'emotion' | 'game_match' | 'game_violence' | 'speak_up' | 'summary';
  emotionId?: EmotionId;
  bodyLines: string[];
  teacherPrompt: string;
}

export interface ViolenceScenario {
  id: string;
  text: string;
  category: 'emotion' | 'violence';
  explanation: string;
}

export interface LessonPhase {
  stepNumber: string;
  title: string;
  duration: string;
  modality: string;
  teacherActions: string;
  studentActions: string;
}

export const EMOTIONS: EmotionItem[] = [
  {
    id: 'joie',
    label: 'La joie',
    syllables: 'la joie',
    weatherName: 'Le soleil',
    shortPhrase: 'Je me sens bien, léger et heureux.',
    faceCue: 'Bouche qui sourit, joues rondes, yeux brillants.',
    classroomExample: 'Réussir un puzzle difficile ou jouer ensemble dans la cour.',
    colorHex: '#B45309',
    bgTintHex: '#FEF3C7',
    borderHex: '#F59E0B',
  },
  {
    id: 'tristesse',
    label: 'La tristesse',
    syllables: 'la tris-tesse',
    weatherName: 'Le nuage de pluie',
    shortPhrase: 'J’ai le cœur lourd, parfois envie de pleurer.',
    faceCue: 'Coins de la bouche vers le bas, sourcils tombants, petites larmes.',
    classroomExample: 'Perdre un jouet précieux ou se sentir seul à la récréation.',
    colorHex: '#0369A1',
    bgTintHex: '#E0F2FE',
    borderHex: '#0EA5E9',
  },
  {
    id: 'colere',
    label: 'La colère',
    syllables: 'la co-lère',
    weatherName: 'L’orage et l’éclair',
    shortPhrase: 'Ça chauffe très fort dedans, je suis fâché.',
    faceCue: 'Sourcils froncés vers le bas, mâchoire serrée, joues rouges.',
    classroomExample: 'Quelqu’un casse ma construction ou me pousse dans le rang.',
    colorHex: '#B91C1C',
    bgTintHex: '#FEE2E2',
    borderHex: '#EF4444',
  },
  {
    id: 'peur',
    label: 'La peur',
    syllables: 'la peur',
    weatherName: 'Le vent et le brouillard',
    shortPhrase: 'Mon cœur bat vite, je veux me protéger.',
    faceCue: 'Grands yeux écarquillés, sourcils relevés, bouche en petit O.',
    classroomExample: 'Un grand bruit soudain, une ombre ou une dispute à côté.',
    colorHex: '#6D28D9',
    bgTintHex: '#EDE9FE',
    borderHex: '#8B5CF6',
  },
];

export const SLIDES: SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 1',
    title: 'La météo des émotions',
    subtitle: 'Nommer la joie, la tristesse, la colère et la peur sur des visages',
    kind: 'intro',
    bodyLines: [
      'Aujourd’hui, nous allons apprendre à reconnaître ce que nous ressentons.',
      'Comme le ciel change dehors, notre cœur a aussi sa propre météo !',
    ],
    teacherPrompt: 'Demander aux élèves quel temps il fait dehors aujourd’hui, puis faire le lien avec notre « météo intérieure ».',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Comprendre',
    title: 'Qu’est-ce qu’une émotion ?',
    subtitle: 'Un message à l’intérieur de nous',
    kind: 'concept',
    bodyLines: [
      'Une émotion est un message que notre corps envoie quand il se passe quelque chose.',
      'Comme la météo dans le ciel, une émotion arrive, puis elle finit par passer.',
      'Toutes les émotions sont normales : tout le monde en ressent chaque jour.',
    ],
    teacherPrompt: 'Rassurer les enfants : il n’y a pas de « mauvaise » émotion. Chaque émotion nous informe d’un besoin.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Émotion 1',
    title: 'Le soleil : La joie',
    subtitle: 'Quand tout brille à l’intérieur',
    kind: 'emotion',
    emotionId: 'joie',
    bodyLines: [
      'Sur le visage : les lèvres montent pour sourire, les yeux pétillent.',
      'En classe : quand je réussis un puzzle, quand un ami partage son jeu.',
      'Dans le corps : on se sent léger, on a envie de rire et de sauter.',
    ],
    teacherPrompt: 'Inviter les élèves à mimer le visage de la joie et à citer un petit moment de soleil de leur journée.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Émotion 2',
    title: 'Le nuage et la pluie : La tristesse',
    subtitle: 'Quand le cœur est tout lourd',
    kind: 'emotion',
    emotionId: 'tristesse',
    bodyLines: [
      'Sur le visage : les coins de la bouche descendent, les yeux peuvent pleurer.',
      'En classe : quand je perds mon doudou ou mon crayon, ou quand je me sens seul.',
      'Le besoin : on a souvent besoin d’un mot gentil ou d’être consolé.',
    ],
    teacherPrompt: 'Faire observer le visage triste. Expliquer que pleurer aide parfois le nuage à passer.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Émotion 3',
    title: 'L’orage et l’éclair : La colère',
    subtitle: 'Quand ça gronde très fort',
    kind: 'emotion',
    emotionId: 'colere',
    bodyLines: [
      'Sur le visage : les sourcils se froncent, la bouche et les poings se serrent.',
      'En classe : quand on casse ma tour de cubes ou qu’on me pousse sans excuse.',
      'Important : la colère prévient que quelque chose n’est pas juste pour nous.',
    ],
    teacherPrompt: 'Observer la crispation des sourcils et des mains. Préparer la distinction entre ressentir la colère et frapper.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Émotion 4',
    title: 'Le vent et le brouillard : La peur',
    subtitle: 'Quand quelque chose nous inquiète',
    kind: 'emotion',
    emotionId: 'peur',
    bodyLines: [
      'Sur le visage : les yeux s’ouvrent très grand, les sourcils montent, la bouche forme un O.',
      'En classe : un bruit très fort, une ombre dans le couloir ou voir une dispute.',
      'Le besoin : la peur nous dit de chercher un endroit sûr ou un adulte.',
    ],
    teacherPrompt: 'Demander aux élèves comment réagit le corps quand on a peur (cœur rapide, envie de reculer).',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Quel est ce visage ?',
    subtitle: 'Observe chaque visage et relie-le à sa météo',
    kind: 'game_match',
    bodyLines: [
      'Clique d’abord sur un visage, puis sur le mot ou la météo qui correspond.',
    ],
    teacherPrompt: 'Faire participer les élèves à tour de rôle au tableau ou en levant les cartons météo.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Règle d’or de la classe',
    title: 'Émotion ou violence ?',
    subtitle: 'Comprendre la différence entre ressentir et faire mal',
    kind: 'game_violence',
    bodyLines: [
      'On a toujours le droit de ressentir une émotion (même une grande colère).',
      'Mais on n’a JAMAIS le droit de faire mal à quelqu’un avec ses mains ou ses mots.',
    ],
    teacherPrompt: 'Classer chaque situation avec les élèves : « Est-ce une émotion que je ressens, ou un geste violent interdit ? »',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Oser parler',
    title: 'Oser le dire avec des mots',
    subtitle: 'Parler protège tout le monde',
    kind: 'speak_up',
    bodyLines: [
      '1. Je lève la main ou je m’arrête quand ça ne va pas.',
      '2. Je dis ce que je ressens : « Je suis triste », « J’ai peur », « Je suis en colère ».',
      '3. Je préviens un adulte (maîtresse, maître, ATSEM, animateur) si quelqu’un me fait mal ou me menace.',
    ],
    teacherPrompt: 'Faire répéter en chœur la phrase-clé : « Stop, je n’aime pas ça ! » et rappeler qui sont les adultes ressources de l’école.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif',
    title: 'Notre ciel de classe bienveillant',
    subtitle: 'Ce que nous retenons aujourd’hui',
    kind: 'summary',
    bodyLines: [
      'Nous savons nommer 4 émotions : la joie (soleil), la tristesse (pluie), la colère (orage) et la peur (vent).',
      'Dire ce que l’on ressent et demander de l’aide à un adulte, ce n’est pas rapporter : c’est courageux !',
    ],
    teacherPrompt: 'Distribuer ensuite la trace écrite CP et proposer le dessin à colorier en prolongement calme.',
  },
];

export const VIOLENCE_SCENARIOS: ViolenceScenario[] = [
  {
    id: 'v1',
    text: 'Être très en colère parce que mon crayon est cassé.',
    category: 'emotion',
    explanation: 'Ressentir de la colère est autorisé ! C’est un message à l’intérieur de moi.',
  },
  {
    id: 'v2',
    text: 'Pousser fort un camarade pour prendre sa place dans le rang.',
    category: 'violence',
    explanation: 'C’est de la violence : on fait mal au corps d’un camarade. C’est interdit à l’école.',
  },
  {
    id: 'v3',
    text: 'Se moquer d’un élève qui pleure et l’appeler « bébé ».',
    category: 'violence',
    explanation: 'Les mots qui blessent ou humilient sont aussi une violence. Ils font mal au cœur.',
  },
  {
    id: 'v4',
    text: 'Avoir peur quand deux grands crient dans la cour.',
    category: 'emotion',
    explanation: 'Avoir peur est une émotion normale. Il faut aller prévenir un adulte.',
  },
];

export const LESSON_PLAN = {
  headerMeta: 'Niveau : CP · Programme pHARe / EMC · Prévention primaire · Séance 1',
  title: 'La météo des émotions : nommer ses ressentis et distinguer jeu et violence',
  durationTotal: '45 minutes',
  objectives: [
    'Identifier et nommer les quatre émotions de base (joie, tristesse, colère, peur) sur un visage.',
    'Associer chaque émotion à une métaphore météo accessible (soleil, nuage/pluie, orage, vent/brouillard).',
    'Distinguer le ressenti intérieur (toujours légitime) du comportement violent (toujours interdit).',
    'Oser verbaliser son ressenti et solliciter un adulte de confiance en cas de difficulté.',
  ],
  competencies: [
    'EMC — Respecter autrui : accepter les différences, comprendre que les mots et gestes ont un effet sur les autres.',
    'EMC — Réguler ses émotions : identifier et exprimer ses sentiments par un lexique simple.',
    'pHARe — Prévention primaire : poser les bases du climat scolaire serein et de l’appel à l’adulte.',
  ],
  materials: [
    { name: 'Feuilles blanches A4', detail: 'Pour la trace écrite imprimée et les brouillons de dessin.' },
    { name: 'Crayons de couleur et feutres', detail: 'Jaune (soleil), bleu (pluie), rouge (orage), violet/gris (vent).' },
    { name: 'Tableau de la classe et aimants ou patafix', detail: 'Pour afficher les 4 pictogrammes météo.' },
    { name: 'Pinces à linge en bois ou gommettes', detail: '1 par élève (prénom inscrit) pour positionner sa météo du matin.' },
    { name: 'Cartons / éventails météo faits main', detail: '4 petits carrés de papier coloriés par l’élève ou par binôme.' },
  ],
  phases: [
    {
      stepNumber: '01',
      title: 'Accueil & rituel météo du jour',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions: 'Afficher les diapos 1 et 2. Observer le ciel par la fenêtre puis introduire l’idée que notre cœur a aussi sa météo qui change.',
      studentActions: 'Observent le ciel, écoutent la consigne et expriment librement comment ils se sentent ce matin.',
    },
    {
      stepNumber: '02',
      title: 'Découverte des 4 émotions et lecture de visages',
      duration: '15 min',
      modality: 'Collectif · Diaporama (diapos 3 à 7)',
      teacherActions: 'Projeter les diapos 3 à 6 une à une. Faire décrire les yeux, sourcils et bouches. Lancer le jeu d’observation (diapo 7).',
      studentActions: 'Miment chaque expression, lèvent le carton météo correspondant et relient chaque visage à son nom.',
    },
    {
      stepNumber: '03',
      title: 'Mise en situation : émotion ou violence ?',
      duration: '15 min',
      modality: 'Oral guidé · Diapos 8 et 9',
      teacherActions: 'Utiliser la diapo 8 pour trier ressentis et gestes interdits. Faire répéter les phrases-ressources (diapo 9).',
      studentActions: 'Justifient pourquoi on peut être en colère sans taper, et identifient les adultes à prévenir.',
    },
    {
      stepNumber: '04',
      title: 'Institutionnalisation & trace écrite',
      duration: '10 min',
      modality: 'Individuel · Fiche élève A4',
      teacherActions: 'Projeter le récapitulatif (diapo 10). Lire collectivement les consignes simples de la trace écrite avant passation.',
      studentActions: 'Écrivent leur prénom, relient les visages aux émotions, cochent leur météo du jour et colorient.',
    },
  ] as LessonPhase[],
  postureAndVigilance: [
    'Bienveillance et non-jugement : accueillir chaque parole d’enfant sans moquerie ni étiquette (« tu es un colérique »).',
    'Dissocier l’émotion de l’acte : valider toujours le ressenti (« je vois que tu es très en colère ») tout en posant le cadre ferme sur l’interdit (« mais je ne te laisse pas taper »).',
    'Vigilance aux confidences : si un élève évoque une situation de peur ou de coups subis à l’école, noter ses propos avec neutralité et échanger avec lui en aparté après la séance.',
    'Accessibilité CP : privilégier des consignes courtes, la lecture à voix haute par l’enseignant et le passage par le mime avant l’écrit.',
  ],
  extensions: [
    'Rituel quotidien du matin : chaque élève place sa pince à linge sur la roue ou le panneau météo affiché en classe.',
    'Arts plastiques : mise en couleur de la planche « Dessin imprimable » et création d’un coin calme avec les 4 affiches météo.',
    'Littérature de jeunesse : lecture offerte d’albums sur les émotions (ex. La couleur des émotions) pour réinvestir le lexique.',
  ],
};
