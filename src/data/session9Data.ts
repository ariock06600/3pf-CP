import { LessonPhase } from './sessionData';

export type S9SceneId = 'souci_cour' | 'inquietude_cantine' | 'gene_classe';
export type S9AdultChoiceId = 'surveillant_cour' | 'adulte_cantine' | 'enseignant_aesh';

export type S9SlideKind =
  | 'intro'
  | 'trusted_adult'
  | 'chain_members'
  | 'why_a_chain'
  | 'where_in_school'
  | 'game_observation'
  | 'if_adult_busy'
  | 'home_support'
  | 'starter_phrases'
  | 'summary';

export interface S9SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S9SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S9ObservationScene {
  id: S9SceneId;
  title: string;
  description: string;
  expectedAdult: S9AdultChoiceId;
  explanation: string;
}

export interface S9ChainLinkItem {
  id: 'enseignant' | 'direction' | 'cour_cantine' | 'atsem_aesh';
  roleLabel: string;
  placeHint: string;
}

export const S9_ADULT_OPTIONS: { id: S9AdultChoiceId; label: string }[] = [
  { id: 'surveillant_cour', label: 'Surveillant / animateur de cour' },
  { id: 'adulte_cantine', label: 'Animateur / ATSEM de cantine' },
  { id: 'enseignant_aesh', label: 'Maîtresse / maître ou AESH' },
];

export const S9_OBSERVATION_SCENES: S9ObservationScene[] = [
  {
    id: 'souci_cour',
    title: 'Un souci dans la cour pendant la récréation',
    description: 'Un camarade se fait bousculer près du préau pendant la récréation.',
    expectedAdult: 'surveillant_cour',
    explanation: 'Surveillant ou animateur de cour ! Ils sont juste là dans la cour pour veiller sur les jeux et intervenir vite.',
  },
  {
    id: 'inquietude_cantine',
    title: 'Une inquiétude pendant le repas à la cantine',
    description: 'À la cantine, un élève est gêné ou inquiet à sa table.',
    expectedAdult: 'adulte_cantine',
    explanation: 'Animateur ou ATSEM de cantine ! Ils accompagnent les enfants pendant tout le repas et sont prêts à aider.',
  },
  {
    id: 'gene_classe',
    title: 'Une gêne dans la classe',
    description: 'Quelqu’un dit des mots blessants ou gêne son voisin au moment du travail.',
    expectedAdult: 'enseignant_aesh',
    explanation: 'La maîtresse, le maître ou l’AESH ! Ils sont présents dans la classe pour écouter et ramener le calme.',
  },
];

export const S9_CHAIN_LINKS: S9ChainLinkItem[] = [
  {
    id: 'enseignant',
    roleLabel: 'Maîtresse / Maître',
    placeHint: 'Dans la classe',
  },
  {
    id: 'direction',
    roleLabel: 'Directeur / Directrice',
    placeHint: 'Dans l’école',
  },
  {
    id: 'cour_cantine',
    roleLabel: 'Adulte de cour / cantine',
    placeHint: 'Cour et réfectoire',
  },
  {
    id: 'atsem_aesh',
    roleLabel: 'ATSEM / AESH',
    placeHint: 'Classe et couloir',
  },
];

export const SLIDES_S9: S9SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 9',
    title: 'La chaîne des adultes',
    subtitle: 'Identifier tous les adultes de confiance dans l’école',
    kind: 'intro',
    bodyLines: [
      'Dans notre école, vous n’êtes jamais seuls face à un problème, une peur ou une injustice.',
      'Autour de vous existe une grande chaîne bienveillante d’adultes prêts à écouter, protéger et aider chaque élève.',
    ],
    teacherPrompt:
      'Accueillir la classe devant l’illustration de l’école entourée par une ronde d’adultes et d’enfants. Faire repérer tous les adultes que les élèves reconnaissent.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Comprendre la confiance',
    title: 'Qu’est-ce qu’un adulte de confiance à l’école ?',
    subtitle: 'Quelqu’un qui écoute, protège et aide les élèves',
    kind: 'trusted_adult',
    bodyLines: [
      'Un adulte de confiance est une grande personne qui travaille dans l’école pour prendre soin des enfants.',
      'Il nous écoute calmement, nous protège si quelqu’un nous fait du mal et cherche avec nous une solution juste.',
    ],
    highlightText: 'Un adulte de confiance prend toujours ta parole au sérieux.',
    teacherPrompt:
      'Insister sur la bienveillance et la sécurité : on peut toujours parler à un adulte de l’école sans craindre d’être puni injustement.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Les visages de l’école',
    title: 'Qui fait partie de la chaîne des adultes ?',
    subtitle: 'Plusieurs métiers unis pour le bien-être de chacun',
    kind: 'chain_members',
    bodyLines: [
      'Dans la classe : la maîtresse, le maître, l’ATSEM ou l’AESH.',
      'Dans l’école : le directeur ou la directrice, les surveillants et animateurs de cour et de cantine, ainsi que l’infirmière ou le médecin scolaire.',
    ],
    teacherPrompt:
      'Adapter aux personnels réellement présents dans votre école et nommer avec les élèves les prénoms ou visages qu’ils connaissent.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Une force collective',
    title: 'Pourquoi parle-t-on d’une « chaîne » ?',
    subtitle: 'Chaque adulte est un maillon relié aux autres',
    kind: 'why_a_chain',
    bodyLines: [
      'Dans une chaîne, tous les anneaux (les maillons) se tiennent solidement ensemble.',
      'Si un adulte est occupé à ce moment-là, un autre adulte peut prendre le relais, écouter et transmettre l’information.',
    ],
    highlightText: 'Tous les adultes de l’école se parlent pour aider les élèves.',
    teacherPrompt:
      'Faire le lien avec le bricolage ou l’activité des maillons de papier / pinces à linge prévue dans la fiche pédagogique.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Les lieux repères',
    title: 'Où trouver ces adultes dans l’école ?',
    subtitle: 'À chaque moment de la journée, un adulte est tout près',
    kind: 'where_in_school',
    bodyLines: [
      'On trouve des adultes de confiance dans la classe, dans la cour de récréation et au réfectoire.',
      'On en trouve aussi dans le couloir, au bureau de direction ou à l’infirmerie.',
    ],
    teacherPrompt:
      'Faire nommer les endroits précis de l’école (porte du bureau, salle des maîtres, préau, cantine) pour que chaque élève sache s’orienter.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Jeu d’observation',
    title: 'À qui parler ?',
    subtitle: 'Observe chaque moment de la journée et choisis l’adulte le plus proche',
    kind: 'game_observation',
    bodyLines: [],
    teacherPrompt:
      'Faire réfléchir la classe aux 3 moments de la journée : récréation, cantine, classe. Rappeler que tous les adultes restent reliés entre eux.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Ne jamais rester seul',
    title: 'Et si le premier adulte était occupé ?',
    subtitle: 'On insiste calmement ou on va voir un autre maillon',
    kind: 'if_adult_busy',
    bodyLines: [
      'Parfois, un adulte n’a pas tout entendu ou aide déjà un autre enfant à ce moment précis.',
      'Je ne garde jamais mon problème tout seul : j’attends une seconde pour lui redire calmement ou je vais voir un autre adulte de confiance.',
    ],
    highlightText: 'Si un maillon est occupé, je m’adresse au maillon d’à côté.',
    teacherPrompt:
      'Rassurer les élèves : revenir parler ou changer d’adulte quand on a un vrai souci n’est ni impoli ni interdit.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Entre l’école et la maison',
    title: 'Et à la maison aussi ?',
    subtitle: 'Une chaîne qui continue avec la famille et l’école ensemble',
    kind: 'home_support',
    bodyLines: [
      'Les parents ou les adultes de confiance à la maison font aussi partie de mon soutien : je peux tout leur raconter le soir.',
      'En plus, prévenir un adulte à l’école aide aussi l’école à agir tout de suite sur place pendant la journée.',
    ],
    teacherPrompt:
      'Valoriser le lien famille-école : les parents peuvent aider à rassurer et à informer l’enseignant ou la direction.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Oser commencer',
    title: 'Ce qu’on peut dire pour commencer',
    subtitle: 'Trois petites phrases simples quand on ne sait pas comment démarrer',
    kind: 'starter_phrases',
    bodyLines: [
      '« Bonjour, j’ai besoin d’aide s’il vous plaît. »',
      '« Quelque chose m’embête tous les jours et j’aimerais vous en parler. »',
      '« J’ai peur dans la cour » ou « Un camarade ne va pas bien ». ',
    ],
    teacherPrompt:
      'Faire répéter doucement ces phrases d’amorce en classe entière pour donner des mots faciles aux élèves timides.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif de fin de séance',
    title: 'À retenir ensemble',
    subtitle: 'La chaîne des adultes ne s’arrête jamais',
    kind: 'summary',
    bodyLines: [
      'À l’école, je connais plusieurs adultes de confiance : en classe, dans la cour, à la cantine et à la direction.',
      'Si l’un est occupé, je peux demander calmement à un autre adulte, et j’en parle aussi à la maison.',
      'Oser parler à un maillon de la chaîne permet toujours de ne pas rester seul.',
    ],
    teacherPrompt:
      'Clôturer en distribuant la trace écrite CP (ou le coloriage) pour relier les maillons de la chaîne de confiance.',
  },
];

export const LESSON_PLAN_S9: {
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
  headerMeta: 'Niveau CP · Thème : Harcèlement scolaire (prévention primaire / vivre-ensemble) · Séance 9',
  title: 'Séance 9 : La chaîne des adultes',
  durationTotal: '45 min',
  objectives: [
    'Identifier les différents adultes de confiance présents à l’école (classe, cour, cantine, direction, soin).',
    'Comprendre la métaphore de la « chaîne » : si un adulte est occupé, un autre peut écouter et transmettre.',
    'S’approprier des formules simples pour demander de l’aide à l’école et continuer d’en parler à la maison.',
  ],
  competencies: [
    'EMC : Connaître les adultes ressources de son établissement et oser recourir à leur protection.',
    'Compétences psychosociales : Demande d’aide, confiance en soi et repérage des ressources de sécurité.',
    'Prévention pHARe : Briser l’isolement en multipliant les interlocuteurs identifiés dans l’école.',
  ],
  materials: [
    {
      name: 'Feuilles A4 blanches',
      detail: 'Pour les traces écrites et les coloriages des élèves.',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Matériel ordinaire des trousses pour relier et colorier les maillons.',
    },
    {
      name: 'Bandes de papier ou ficelle et pinces à linge',
      detail: 'Pour assembler ou relier matériellement les maillons des adultes de l’école.',
    },
    {
      name: 'Prénoms ou rôles des personnels présents dans l’école',
      detail: 'Étiquettes ou photos simples (si la classe le souhaite) des adultes réels de l’établissement.',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Pour noter les lieux repères et afficher la chaîne des maillons.',
    },
  ],
  phases: [
    {
      stepNumber: '1',
      title: 'Accueil et découverte de l’école protégée',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions:
        'Projeter la Diapositive 1. Faire observer la ronde d’adultes et d’élèves autour de l’école et nommer ce que signifie « avoir confiance ».',
      studentActions:
        'Décrivent l’illustration et citent spontanément les adultes qu’ils connaissent déjà dans l’école.',
    },
    {
      stepNumber: '2',
      title: 'Cartographie des adultes de l’école',
      duration: '12 min',
      modality: 'Collectif · Diapositives 2 à 5',
      teacherActions:
        'Présenter les différents métiers de l’école (maîtresse/maître, ATSEM/AESH, direction, surveillants de cour/cantine, infirmière) et les lieux associés. Insister sur le principe des maillons reliés.',
      studentActions:
        'Associent chaque rôle à un lieu réel de leur école et nomment les personnes qu’ils croisent chaque jour.',
    },
    {
      stepNumber: '3',
      title: 'Jeu collectif « La chaîne des maillons de confiance / Qui contacter ? »',
      duration: '15 min',
      modality: 'Classe entière · Bandes de papier ou ficelle/pinces à linge',
      teacherActions:
        'Écrire chaque rôle (ou prénom d’adulte de l’école) sur une bande de papier ou une étiquette accrochée à la ficelle avec des pinces à linge pour former une vraie chaîne au tableau. Énoncer des moments de la journée et faire choisir un maillon.',
      studentActions:
        'Relient les bandes de papier ou accrochent les pinces à linge sur la ficelle, puis expliquent à quel maillon s’adresser selon le lieu et répètent une phrase d’amorce.',
    },
    {
      stepNumber: '4',
      title: 'Jeu d’observation et phrases pour oser parler',
      duration: '8 min',
      modality: 'Collectif · Diapositives 6 à 10',
      teacherActions:
        'Résoudre les 3 situations de la diapositive 6, rappeler quoi faire si un adulte est occupé (diapo 7), évoquer les parents à la maison (diapo 8) et faire répéter les phrases simples de la diapo 9.',
      studentActions:
        'Votent sur les 3 scènes de la journée scolaire et s’entraînent à dire : « J’ai besoin d’aide » avec calme.',
    },
    {
      stepNumber: '5',
      title: 'Institutionnalisation et trace écrite',
      duration: '5 min',
      modality: 'Individuel · Fiche CP A4',
      teacherActions:
        'Distribuer la trace écrite A4 (et le coloriage de la chaîne selon le temps). Accompagner la lecture des quatre maillons et la copie de la phrase modèle.',
      studentActions:
        'Colorient et relient les maillons de confiance de l’école, complètent les deux phrases à trous et recopient la phrase d’engagement.',
    },
  ],
  postureAndVigilance: [
    'Adapter systématiquement les rôles cités (ATSEM, AESH, animateurs périscolaires, direction, RASED, infirmier) aux personnels réellement présents dans l’école.',
    'Rassurer les élèves sur la confidentialité bienveillante : ce qu’un enfant confie pour se protéger est accueilli avec respect, sans jamais entraîner de punition injuste.',
    'Veiller à ce que la chaîne mentionnée soit réellement réactive en équipe : si un élève vient vers un adulte pendant une surveillance, lui accorder un signe d’écoute ou un rendez-vous rapide après la récréation.',
  ],
  extensions: [
    'Suspendre la vraie chaîne en papier de la classe au-dessus du coin regroupement avec les prénoms des adultes de l’école.',
    'Inviter pendant 5 minutes le directeur/la directrice ou l’animateur référent de cantine pour qu’il salue la classe et confirme son rôle de maillon de confiance.',
    'Réaliser un petit parcours photo ou dessin des lieux ressources de l’école avec les élèves.',
  ],
};
