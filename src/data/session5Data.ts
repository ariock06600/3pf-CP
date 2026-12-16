import { LessonPhase } from './sessionData';

export type S5PostureSceneId = 'tete_basse' | 'taper_repondre' | 'droit_ferme';
export type S5SlideKind =
  | 'intro'
  | 'why_stop'
  | 'firm_without_hitting'
  | 'stop_posture'
  | 'whisper_vs_firm'
  | 'when_to_say_stop'
  | 'game_observation'
  | 'when_not_heard'
  | 'respect_others_stop'
  | 'summary';

export interface S5SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S5SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S5PostureObservationScene {
  id: S5PostureSceneId;
  title: string;
  description: string;
  verdict: 'bon_reflexe' | 'a_changer';
  explanation: string;
}

export interface S5WorksheetReflexItem {
  id: string;
  label: string;
  isGoodReflex: boolean;
}

export const S5_OBSERVATION_SCENES: S5PostureObservationScene[] = [
  {
    id: 'tete_basse',
    title: 'Baisser la tête et chuchoter tout bas',
    description: 'L’élève regarde ses chaussures et murmure « stop » presque sans aucun son.',
    verdict: 'a_changer',
    explanation: 'À améliorer : si l’on chuchote la tête baissée, l’autre camarade risque de ne pas entendre le « Stop ».',
  },
  {
    id: 'taper_repondre',
    title: 'Taper pour répondre quand on est gêné',
    description: 'Au lieu de parler, l’élève pousse ou donne un coup pour faire arrêter l’autre.',
    verdict: 'a_changer',
    explanation: 'À éviter : on ne répond jamais par un coup ! Le « Stop » se dit avec des mots et une main ouverte.',
  },
  {
    id: 'droit_ferme',
    title: 'Se tenir droit et dire « Stop, je n’aime pas ça »',
    description: 'Pieds posés au sol, regard clair, main ouverte devant soi et voix posée et ferme.',
    verdict: 'bon_reflexe',
    explanation: 'Bon réflexe ! La voix ferme et la posture droite montrent clairement la limite sans violence.',
  },
];

export const S5_WORKSHEET_REFLEXES: S5WorksheetReflexItem[] = [
  { id: 'voix_ferme', label: 'Parler avec une voix claire et ferme', isGoodReflex: true },
  { id: 'se_tenir_droit', label: 'Se tenir droit avec la main ouverte « Stop »', isGoodReflex: true },
  { id: 'frapper', label: 'Frapper ou pousser pour répondre', isGoodReflex: false },
  { id: 'rien_dire', label: 'Se laisser faire sans rien dire', isGoodReflex: false },
  { id: 'adulte', label: 'Demander de l’aide à un adulte si besoin', isGoodReflex: true },
];

export const SLIDES_S5: S5SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 5',
    title: 'Dire « Stop ! »',
    subtitle: 'S’entraîner à dire non fermement avec sa voix et sa posture',
    kind: 'intro',
    bodyLines: [
      'Parfois, quelque chose ne nous plaît pas, nous gêne ou dépasse notre bulle.',
      'Aujourd’hui, nous allons apprendre à utiliser un mot très utile : le mot « Stop ! » avec la bonne voix et la bonne posture.',
    ],
    teacherPrompt: 'Accueillir les élèves calmement. Faire observer l’enfant debout, calme et sûr de lui avec la paume de la main ouverte.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Poser une limite',
    title: 'À quoi sert le mot « Stop » ?',
    subtitle: 'Dire clairement quand quelque chose nous gêne',
    kind: 'why_stop',
    bodyLines: [
      'Le mot « Stop » sert à poser une limite claire sans se disputer.',
      'On l’utilise dès qu’une situation ne nous plaît pas, nous serre, nous fait mal ou nous fait peur.',
    ],
    highlightText: 'Dire « Stop », c’est dire : « Ça, je ne suis pas d’accord ! »',
    teacherPrompt: 'Relier avec les séances 2, 3 et 4 (bulle personnelle, jeu qui dérape, mot qui pique).',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Voix ferme et calme',
    title: 'Dire « Stop » sans crier méchamment ni frapper',
    subtitle: 'Comme un panneau clair dans la rue',
    kind: 'firm_without_hitting',
    bodyLines: [
      'Un panneau STOP ne crie pas et ne tape pas : pourtant tout le monde comprend qu’il faut s’arrêter.',
      'Pour dire « Stop », j’utilise une voix ferme, claire et posée, jamais les mains pour frapper.',
    ],
    teacherPrompt: 'Faire comprendre la différence entre être agressif (crier/frapper) et être ferme et clair.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Le langage du corps',
    title: 'La posture du corps qui dit « Stop »',
    subtitle: 'Quatre repères simples avec mon corps',
    kind: 'stop_posture',
    bodyLines: [
      '1. Les deux pieds bien ancrés au sol.',
      '2. Le dos droit et la tête haute.',
      '3. Le regard dirigé calmement vers l’autre.',
      '4. La main ouverte à hauteur de poitrine ou de taille.',
    ],
    teacherPrompt: 'Observer les 4 repères sur l’illustration avant de proposer un essai calme debout à sa place (sans pousser ni toucher).',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Trouver le bon volume',
    title: '« Stop » en chuchotant ou « Stop » affirmé ?',
    subtitle: 'La voix doit être entendue par l’autre',
    kind: 'whisper_vs_firm',
    bodyLines: [
      'Si je chuchote tout bas en cachant mon visage, mon camarade risque de ne pas m’entendre.',
      'Avec une voix posée, claire et un peu plus forte, mon message est entendu dès la première fois.',
    ],
    teacherPrompt: 'Faire entendre par l’enseignant les deux tons (tout bas vs posé et ferme) et demander à la classe lequel on entend le mieux.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Les bons moments',
    title: 'Quand faut-il dire « Stop » ?',
    subtitle: 'Écouter les signaux de son corps et de son cœur',
    kind: 'when_to_say_stop',
    bodyLines: [
      'Quand je n’ai pas envie d’un câlin ou d’un jeu.',
      'Quand un jeu de cour devient trop brusque ou fait mal.',
      'Quand on me bouscule, qu’on prend mes affaires ou qu’on dit un mot qui pique.',
    ],
    teacherPrompt: 'Rappeler qu’on a le droit de dire « Stop » même à un ami ou à un jeu qu’on aimait deux minutes plus tôt.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Voix et posture : quel est le bon réflexe ?',
    subtitle: 'Observe chaque élève et choisis avec la classe',
    kind: 'game_observation',
    bodyLines: [
      'Clique sur « Bon réflexe » ou « À changer » pour chacune des 3 situations.',
    ],
    teacherPrompt: 'Faire verbaliser pourquoi les deux premières attitudes ne protègent pas efficacement et valoriser la posture calme et droite.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Ne pas rester seul',
    title: 'Et si l’autre n’écoute pas le « Stop » ?',
    subtitle: 'Reculer, s’éloigner et prévenir un adulte',
    kind: 'when_not_heard',
    bodyLines: [
      'Parfois, un camarade ou un groupe continue malgré le « Stop » : ce mot n’est pas magique tout seul.',
      'Si l’autre n’écoute pas : je recule, je m’éloigne et je vais tout de suite prévenir un adulte de l’école.',
    ],
    highlightText: 'Tu n’as jamais à régler seul une situation qui continue malgré ton « Stop ».',
    teacherPrompt: 'Point de vigilance essentiel : insister sur le fait que le recours à l’adulte est normal et protecteur.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Vivre ensemble',
    title: 'Respecter le « Stop » des autres',
    subtitle: 'S’arrêter tout de suite quand un camarade dit non',
    kind: 'respect_others_stop',
    bodyLines: [
      'Quand un camarade dit « Stop », je m’arrête immédiatement.',
      'Même si je pensais rigoler ou jouer, le « Stop » de l’autre veut toujours dire : on arrête maintenant.',
    ],
    teacherPrompt: 'Montrer la réciprocité : savoir dire Stop pour soi, et savoir entendre et respecter le Stop de ses camarades.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif',
    title: 'Les 3 gestes du « Stop ! »',
    subtitle: 'Ce que nous retenons aujourd’hui',
    kind: 'summary',
    bodyLines: [
      '1. Je me tiens droit, les deux pieds au sol, avec la main ouverte devant moi.',
      '2. Je parle avec une voix calme et ferme : « Stop, je n’aime pas ça ! ».',
      '3. Si l’autre n’écoute pas, je m’éloigne et je demande de l’aide à un adulte.',
    ],
    teacherPrompt: 'Introduire la trace écrite A4 (entourer les bons réflexes / barrer les mauvais) et le coloriage « STOP ! ».',
  },
];

export const LESSON_PLAN_S5 = {
  headerMeta: 'Niveau : CP · Programme pHARe / EMC · Prévention primaire · Séance 5',
  title: 'Dire « Stop ! » : S’entraîner à dire non fermement avec sa voix et sa posture',
  durationTotal: '45 minutes',
  objectives: [
    'Comprendre le rôle du mot « Stop » pour poser une limite claire face à une gêne, un jeu brusque ou une parole blessante.',
    'Identifier les 4 repères corporels d’une posture affirmée et non violente (pieds au sol, dos droit, regard calme, main ouverte).',
    'Différencier une voix chuchotée inaudible, un cri agressif et une voix posée et ferme.',
    'Savoir respecter immédiatement le « Stop » d’un camarade, et recourir à un adulte si le « Stop » n’est pas écouté.',
  ],
  competencies: [
    'EMC — S’affirmer de manière pacifique et refuser de subir ou d’exercer une violence physique ou verbale.',
    'EMC — Respecter les limites et le consentement exprimés par ses camarades.',
    'pHARe — Prévention primaire : développer des compétences psychosociales d’affirmation de soi et de recours à l’adulte.',
  ],
  materials: [
    {
      name: 'Feuilles blanches A4',
      detail: 'Pour imprimer la trace écrite élève et la planche de coloriage « STOP ! ».',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Pour entourer les bons réflexes, barrer les gestes à éviter et décorer les panneaux « STOP ».',
    },
    {
      name: 'Cartons ou feuilles pliées en deux (panneaux « STOP » faits main)',
      detail: 'Découpés en classe avec des ciseaux à bouts ronds pour s’entraîner calmement.',
    },
    {
      name: 'Baguette en bois légère, paille ou rouleau en carton',
      detail: 'Optionnel pour tenir le petit panneau « STOP » fait main comme un vrai panneau de classe.',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Pour noter les 3 gestes du « Stop » et les phrases utiles (« Stop, je n’aime pas ça »).',
    },
  ],
  phases: [
    {
      stepNumber: '01',
      title: 'Accueil & sens du panneau « STOP »',
      duration: '5 min',
      modality: 'Collectif · Coin regroupement',
      teacherActions: 'Projeter la diapo 1 et montrer un panneau « STOP » fait main en carton/feuille pliée. Demander : « À quoi sert un panneau STOP dans la rue ? Et entre nous à l’école ? »',
      studentActions: 'Échangent sur le rôle du panneau pour éviter les accidents et posent le lien avec le vivre-ensemble.',
    },
    {
      stepNumber: '02',
      title: 'Découverte : voix, posture et jeu d’observation',
      duration: '15 min',
      modality: 'Collectif · Diaporama (diapos 2 à 7)',
      teacherActions: 'Présenter les 4 repères de posture (diapo 4) et faire comparer voix basse vs voix ferme (diapo 5). Réaliser le jeu d’observation « Voix et posture » (diapo 7).',
      studentActions: 'Repèrent les bons réflexes et expliquent pourquoi il ne faut ni murmurer tête baissée ni frapper.',
    },
    {
      stepNumber: '03',
      title: 'Entraînement collectif calme à la voix et à la posture',
      duration: '15 min',
      modality: 'Collectif puis volontaires · Sans contact physique',
      teacherActions: 'Inviter la classe entière (en chœur, sans obliger un élève timide à passer seul devant tous) à se mettre debout, pieds ancrés, main ouverte, pour dire ensemble : « Stop, je n’aime pas ça ! ». Travailler ensuite diapos 8 et 9.',
      studentActions: 'Expérimentent la posture droite et la voix calme et ferme en chœur ou avec leur petit panneau « STOP » fait main.',
    },
    {
      stepNumber: '04',
      title: 'Institutionnalisation & trace écrite A4',
      duration: '10 min',
      modality: 'Individuel · Fiche élève A4',
      teacherActions: 'Relire les 3 gestes (diapo 10). Expliquer la fiche A4 (entourer les bons réflexes, barrer les gestes à éviter, compléter la phrase).',
      studentActions: 'Réalisent la fiche, recopient la phrase courte et collent la trace écrite dans leur cahier d’EMC.',
    },
  ] as LessonPhase[],
  postureAndVigilance: [
    'Rappeler clairement qu’un « Stop » n’est pas toujours magique face à un plus fort ou à un groupe : si l’autre n’écoute pas, l’adulte reste le recours essentiel et immédiat.',
    'Ne jamais obliger un élève timide ou anxieux à parler fort seul devant toute la classe : privilégier la pratique en chœur ou en tout petit groupe bienveillant.',
    'Veiller à ce qu’aucun élève ne touche ni ne bouscule un camarade pendant l’entraînement à la posture.',
    'Insister sur la réciprocité : respecter le « Stop » d’un autre enfant est tout aussi important que de savoir le dire.',
  ],
  extensions: [
    'Fabriquer les petits panneaux « STOP » faits main (carton léger + paille ou rouleau en carton) pour le coin jeu calme.',
    'Relire régulièrement les 3 gestes du « Stop » avant les sorties en récréation pendant la semaine.',
    'Réaliser une affiche collective avec les dessins coloriés de la séance dans le couloir de l’école.',
  ],
};
