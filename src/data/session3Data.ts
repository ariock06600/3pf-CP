import { LessonPhase } from './sessionData';

export type S3SceneId = 'superheros_riant' | 'croche_pied' | 'camarade_pleure';
export type S3SlideKind =
  | 'intro'
  | 'play_pretend'
  | 'real_hurt'
  | 'play_clues'
  | 'slip_clues'
  | 'excuse_check'
  | 'game_observation'
  | 'when_it_hurts'
  | 'when_crossed_limit'
  | 'summary';

export interface S3SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S3SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S3ObservationScene {
  id: S3SceneId;
  title: string;
  description: string;
  category: 'jeu' | 'violence';
  explanation: string;
}

export const S3_OBSERVATION_SCENES: S3ObservationScene[] = [
  {
    id: 'superheros_riant',
    title: 'Deux enfants jouent aux super-héros en riant',
    description: 'Ils courent avec leurs capes imaginaires sans se toucher et rient tous les deux.',
    category: 'jeu',
    explanation: 'C’est un jeu ! Tout le monde est d’accord, personne n’a mal et les deux amis s’amusent.',
  },
  {
    id: 'croche_pied',
    title: 'Faire un croche-pied en courant',
    description: 'Un élève met son pied devant un camarade pour le faire tomber exprès dans la cour.',
    category: 'violence',
    explanation: 'C’est de la violence ! Un croche-pied peut blesser et fait peur : ce n’est jamais un jeu.',
  },
  {
    id: 'camarade_pleure',
    title: 'Un camarade pleure après une bousculade',
    description: 'L’autre enfant dit « c’était pour rire », mais son camarade a mal et pleure.',
    category: 'violence',
    explanation: 'Quand l’autre a mal ou pleure, ce n’est plus un jeu ! Il faut s’arrêter tout de suite et aider.',
  },
];

export const SLIDES_S3: S3SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 3',
    title: 'Pour de vrai ou pour de faux ?',
    subtitle: 'Différencier la bagarre pour jouer de la bagarre qui fait mal',
    kind: 'intro',
    bodyLines: [
      'Parfois dans la cour, on aime inventer des jeux d’aventure ou faire semblant.',
      'Aujourd’hui, nous allons apprendre à voir quand un jeu reste joyeux et quand il devient dangereux.',
    ],
    teacherPrompt: 'Demander aux élèves quels jeux ils aiment inventer en récréation (loup, robots, super-héros) et quand un jeu est réussi.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Jouer ensemble',
    title: 'Qu’est-ce que « jouer pour de faux » ?',
    subtitle: 'Un jeu où tout le monde est d’accord',
    kind: 'play_pretend',
    bodyLines: [
      'Dans le jeu de rôle ou la bagarre pour jouer, on fait semblant sans se faire mal.',
      'Tout le monde est d’accord pour jouer ensemble et tout le monde rit.',
      'Si quelqu’un dit « Stop ! », le jeu s’arrête immédiatement.',
    ],
    teacherPrompt: 'Faire reformuler les trois conditions du jeu : accord, absence de coups, arrêt immédiat au mot « Stop ».',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Attention danger',
    title: 'Qu’est-ce que « faire mal pour de vrai » ?',
    subtitle: 'Quand le corps ou le cœur souffre',
    kind: 'real_hurt',
    bodyLines: [
      'Donner un coup, pousser fort, faire un croche-pied ou griffer fait mal pour de vrai.',
      'Même si on court ou qu’on crie fort, dès que quelqu’un a mal ou a peur, ce n’est plus un jeu.',
    ],
    highlightText: 'À l’école, faire mal pour de vrai est toujours interdit.',
    teacherPrompt: 'Nommer clairement les gestes interdits (croche-pied, coups, griffures, placages) sans jamais les mimer physiquement.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Les bons indices',
    title: 'Les indices du jeu qui reste un jeu',
    subtitle: 'Comment savoir que tout va bien ?',
    kind: 'play_clues',
    bodyLines: [
      'Les visages sont détendus et les deux enfants ont le sourire.',
      'L’équilibre est partagé : personne n’est coincé au sol ni bloqué contre un mur.',
      'Personne ne se sent humilié ou forcé de continuer.',
    ],
    teacherPrompt: 'Apprendre aux élèves à lire les visages (lien avec la Séance 1) et les postures pendant les jeux.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Signaux d’alerte',
    title: 'Les indices que ça dérape',
    subtitle: 'Quand il faut s’arrêter tout de suite',
    kind: 'slip_clues',
    bodyLines: [
      'Un visage se ferme, les sourcils se froncent ou des larmes coulent.',
      'Une voix tremble, l’enfant recule ou dit qu’il veut arrêter.',
      'Un élève se retrouve seul face à plusieurs qui le coincent.',
    ],
    teacherPrompt: 'Demander aux élèves quels signes montrent qu’un camarade ne s’amuse plus.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Réfléchir ensemble',
    title: '« C’était pour rire ! » : est-ce une excuse ?',
    subtitle: 'Le ressenti de l’autre compte autant que le mien',
    kind: 'excuse_check',
    bodyLines: [
      'Non ! Dire « c’était pour rire » ou « c’était pour de faux » n’efface pas la douleur.',
      'Si ton camarade a mal, a peur ou est triste, alors ce n’était pas drôle pour lui.',
    ],
    highlightText: 'Pour que ce soit un vrai jeu, il faut rire à deux !',
    teacherPrompt: 'Déconstruire l’excuse fréquente « mais j’rigolais ! » en ramenant toujours à l’effet produit sur l’autre.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Jeu ou violence ?',
    subtitle: 'Observe chaque situation de cour et donne ton avis',
    kind: 'game_observation',
    bodyLines: [
      'Clique sur « Jeu sans danger » ou « Violence (ça fait mal) » pour chaque situation.',
    ],
    teacherPrompt: 'Faire justifier chaque choix par les élèves à partir des indices vus aux diapos 4 et 5.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Se protéger',
    title: 'Que faire quand le jeu fait mal ?',
    subtitle: 'Dire stop, s’éloigner et demander de l’aide',
    kind: 'when_it_hurts',
    bodyLines: [
      '1. Je dis fort et clairement : « Stop, ça fait mal ! ».',
      '2. Je m’éloigne tout de suite de la situation.',
      '3. Je vais prévenir un adulte de l’école (maîtresse, maître, animateur, ATSEM).',
    ],
    highlightText: 'Prévenir un adulte protège tout le monde : ce n’est pas rapporter.',
    teacherPrompt: 'Répéter la phrase « Stop, ça fait mal ! » et rappeler les lieux ressources dans la cour.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Prendre soin de l’autre',
    title: 'Que faire si on a dépassé la limite ?',
    subtitle: 'Reconnaître son geste et réparer',
    kind: 'when_crossed_limit',
    bodyLines: [
      '1. Je m’arrête immédiatement dès que l’autre dit stop ou pleure.',
      '2. Je m’excuse sincèrement sans dire « c’était juste pour rire ».',
      '3. Je vérifie que mon camarade va bien et je ne recommence plus.',
    ],
    teacherPrompt: 'Valoriser la responsabilité et l’empathie : chacun peut s’emporter dans un jeu, mais l’important est de s’arrêter et de prendre soin.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif',
    title: 'Un vrai jeu rend content à deux',
    subtitle: 'Ce que nous retenons aujourd’hui',
    kind: 'summary',
    bodyLines: [
      'Jouer pour de faux, c’est rire ensemble sans jamais blesser ni bloquer quelqu’un.',
      'Si ça fait mal, si ça fait peur ou si quelqu’un pleure : ce n’est plus un jeu, on arrête tout de suite.',
      'J’ai toujours le droit de dire « Stop, ça fait mal ! » et d’en parler à un adulte.',
    ],
    teacherPrompt: 'Introduire la trace écrite (pastilles vertes et rouges) et la planche de coloriage « Jeu doux & respect ».',
  },
];

export const LESSON_PLAN_S3 = {
  headerMeta: 'Niveau : CP · Programme pHARe / EMC · Prévention primaire · Séance 3',
  title: 'Pour de vrai ou pour de faux ? Différencier la bagarre pour jouer de la bagarre qui fait mal',
  durationTotal: '45 minutes',
  objectives: [
    'Identifier les critères d’un jeu sans danger (accord mutuel, sourire partagé, arrêt immédiat au mot « Stop »).',
    'Reconnaître les signes qu’un jeu dérape vers la violence (douleur, larmes, peur, déséquilibre, blocage).',
    'Comprendre que l’excuse « c’était pour rire » ne rend pas un geste violent acceptable.',
    'Savoir réagir : dire « Stop, ça fait mal ! », s’éloigner, prévenir un adulte, ou s’excuser sincèrement si l’on a dépassé la limite.',
  ],
  competencies: [
    'EMC — Respecter autrui : refuser toute forme de violence physique ou verbale, même sous couvert de jeu.',
    'EMC — Développer le discernement moral : évaluer l’effet de ses actes sur les ressentis d’un camarade.',
    'pHARe — Prévention primaire : distinguer jeux de cour, bousculades et comportements violents répétés.',
  ],
  materials: [
    {
      name: 'Feuilles blanches A4',
      detail: 'Pour imprimer la trace écrite élève et la planche de coloriage.',
    },
    {
      name: 'Crayons de couleur verts et rouges',
      detail: 'Pour colorier les pastilles de la trace écrite (vert = jeu sans danger, rouge = violence).',
    },
    {
      name: 'Ciseaux à bouts ronds et colle en bâton',
      detail: 'Optionnel si les élèves découpent et collent les cartes-situations sur leur cahier d’EMC.',
    },
    {
      name: 'Cartes-situations imprimées ou dessinées à la main',
      detail: '3 à 4 petites scènes simples de récréation pour l’activité de tri en petits groupes.',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Divisé en deux colonnes (« Jeu pour de faux » / « Ça fait mal pour de vrai »).',
    },
  ],
  phases: [
    {
      stepNumber: '01',
      title: 'Accueil & mise en lien avec les séances 1 et 2',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions: 'Rappeler les émotions (Séance 1) et la bulle (Séance 2). Projeter la diapo 1 et demander : « À quoi joue-t-on dans la cour sans se faire mal ? »',
      studentActions: 'Citer des jeux de récréation appréciés et évoquer ce qu’ils ressentent quand un jeu se passe bien.',
    },
    {
      stepNumber: '02',
      title: 'Découverte : indices du jeu et signaux d’alerte',
      duration: '15 min',
      modality: 'Collectif · Diaporama (diapos 2 à 7)',
      teacherActions: 'Projeter les diapos 2 à 6 en insistant sur « c’était pour rire » (diapo 6). Réaliser collectivement le jeu d’observation de la diapo 7.',
      studentActions: 'Repèrent les indices sur les visages, expliquent pourquoi un croche-pied n’est pas un jeu et verbalisent les émotions.',
    },
    {
      stepNumber: '03',
      title: 'Activité de tri de situations en petits groupes',
      duration: '15 min',
      modality: 'Groupes de 3 ou 4 · Cartes-situations',
      teacherActions: 'Distribuer aux groupes des cartes-situations de cour (sans contact physique). Accompagner la justification et valider au tableau en deux colonnes (diapos 8-9).',
      studentActions: 'Trient les cartes (vert = jeu doux, rouge = ça fait mal), formulent « Stop, ça fait mal ! » et proposent comment réparer si on a dépassé la limite.',
    },
    {
      stepNumber: '04',
      title: 'Institutionnalisation & trace écrite',
      duration: '10 min',
      modality: 'Individuel · Fiche élève A4',
      teacherActions: 'Projeter le récapitulatif (diapo 10). Lire les consignes de la trace écrite avant le coloriage des pastilles vertes/rouges.',
      studentActions: 'Colorient les pastilles selon les 3 situations, complètent la phrase courte et collent la fiche dans le cahier d’EMC.',
    },
  ] as LessonPhase[],
  postureAndVigilance: [
    'Ne jamais mettre les élèves en situation de contact physique brusque ou de simulation de bagarre pendant la séance : tout se travaille par l’observation d’images et la parole.',
    'Rappeler la règle absolue de non-violence à l’école : aucun jeu n’autorise les coups, croche-pieds ou plaquages.',
    'Accueillir la parole d’un élève qui admet avoir « dépassé la limite » dans le passé en lui montrant comment réparer et s’excuser sincèrement.',
    'Veiller à ce que l’activité reste rassurante et concrète pour des élèves de 6-7 ans.',
  ],
  extensions: [
    'Affichage de classe : réaliser la grande affiche « Un vrai jeu rend content à deux » avec les dessins coloriés de la séance.',
    'Observation bienveillante en récréation : faire un bref bilan en retour de récréation pendant la semaine pour féliciter les jeux respectueux.',
    'Jeu de rôle verbal uniquement : s’entraîner à dire « Stop, ça fait mal ! » puis aller chercher un adulte.',
  ],
};
