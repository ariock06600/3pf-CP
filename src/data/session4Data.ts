import { LessonPhase } from './sessionData';

export type S4BubbleId = 'ramasser_crayons' | 'trop_lent' | 'partage_ballon';
export type S4SlideKind =
  | 'intro'
  | 'power_of_words'
  | 'caressing_words'
  | 'caressing_feeling'
  | 'prickly_words'
  | 'prickly_feeling'
  | 'game_observation'
  | 'words_stay_head'
  | 'what_to_do'
  | 'summary';

export interface S4SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S4SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S4SpeechBubbleItem {
  id: S4BubbleId;
  quote: string;
  shortLabel: string;
  kind: 'caresse' | 'pique';
  explanation: string;
}

export const S4_SPEECH_BUBBLES: S4SpeechBubbleItem[] = [
  {
    id: 'ramasser_crayons',
    quote: '« Je t’aide à ramasser tes crayons »',
    shortLabel: 'Je t’aide à ramasser tes crayons.',
    kind: 'caresse',
    explanation: 'C’est un mot qui caresse ! Proposer son aide rend l’école joyeuse et rassurante.',
  },
  {
    id: 'trop_lent',
    quote: '« T’es trop lent »',
    shortLabel: 'T’es trop lent !',
    kind: 'pique',
    explanation: 'C’est un mot qui pique ! Critiquer ou se moquer fait mal à l’intérieur et décourage.',
  },
  {
    id: 'partage_ballon',
    quote: '« On partage le ballon ? »',
    shortLabel: 'On partage le ballon ?',
    kind: 'caresse',
    explanation: 'C’est un mot qui caresse ! Inviter un camarade à jouer ouvre une belle amitié.',
  },
];

export const SLIDES_S4: S4SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 4',
    title: 'Les mots qui caressent, les mots qui piquent',
    subtitle: 'Prendre conscience de l’impact des paroles',
    kind: 'intro',
    bodyLines: [
      'Tous les jours en classe et dans la cour, nous échangeons plein de mots.',
      'Aujourd’hui, nous allons découvrir pourquoi certains mots sont doux comme une plume et d’autres piquent comme une épine.',
    ],
    teacherPrompt: 'Accueillir les élèves calmement. Montrer l’illustration de la plume et des bulles, puis demander ce qu’on ressent quand on entend un gentil mot le matin.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Le pouvoir des paroles',
    title: 'Les mots ont un pouvoir',
    subtitle: 'Pas besoin de toucher pour faire du bien… ou pour faire mal',
    kind: 'power_of_words',
    bodyLines: [
      'Même sans pousser ni taper, nos paroles voyagent jusqu’au cœur de l’autre.',
      'Un mot peut encourager, rassurer et donner le sourire… ou au contraire blesser à l’intérieur.',
    ],
    highlightText: 'Avant de parler, je peux choisir des mots qui font du bien.',
    teacherPrompt: 'Faire observer aux élèves qu’une blessure par les mots ne se voit pas sur la peau, mais se ressent dans le cœur.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Les mots doux',
    title: 'Les mots qui caressent',
    subtitle: 'Des paroles douces et encourageantes',
    kind: 'caressing_words',
    bodyLines: [
      '« Merci ! », « S’il te plaît », « Tu veux jouer avec moi ? »',
      '« Bravo, tu as réussi ! », « Ce n’est pas grave, tu peux réessayer. »',
      'Ces paroles réchauffent comme une petite couverture douce.',
    ],
    teacherPrompt: 'Demander aux élèves d’ajouter d’autres mots qui caressent qu’ils aiment entendre en classe ou à la maison.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Dans mon cœur',
    title: 'Comment se sent-on avec un mot qui caresse ?',
    subtitle: 'Le cœur léger et le sourire aux lèvres',
    kind: 'caressing_feeling',
    bodyLines: [
      'Le cœur est léger comme une plume.',
      'On sourit, on se sent en confiance et on a envie d’avancer et d’essayer encore.',
    ],
    teacherPrompt: 'Relier aux sensations corporelles (Séance 1) : visage détendu, joie, élan pour apprendre ensemble.',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Attention aux épines',
    title: 'Les mots qui piquent',
    subtitle: 'Moqueries, surnoms méchants et phrases qui rabaissent',
    kind: 'prickly_words',
    bodyLines: [
      'Les surnoms méchants ou les moqueries sur les vêtements, la taille ou la voix.',
      'Les phrases qui rabaissent : « T’es nul », « Bébé », « Personne ne veut de toi ».',
    ],
    highlightText: 'Ces mots ne font pas rire : ils blessent l’autre.',
    teacherPrompt: 'Lire les exemples posément sans faire répéter d’insultes graves à voix haute ; nommer simplement les catégories de paroles blessantes.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Les ressentis',
    title: 'Comment se sent-on avec un mot qui pique ?',
    subtitle: 'Comme une petite aiguille ou une ortie',
    kind: 'prickly_feeling',
    bodyLines: [
      'À l’intérieur, ça pique comme une petite aiguille ou une feuille d’ortie.',
      'On peut devenir triste, avoir le ventre serré, être gêné ou se mettre en colère.',
    ],
    teacherPrompt: 'Valider toutes ces émotions : ressentir de la peine ou de la colère après une moquerie est tout à fait normal.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Caresse ou pique ?',
    subtitle: 'Lis chaque bulle avec la classe et classe la parole',
    kind: 'game_observation',
    bodyLines: [
      'Pour chaque bulle de parole, clique sur « Mot qui caresse » ou « Mot qui pique ».',
    ],
    teacherPrompt: 'Faire lire les 3 bulles simples à voix haute puis demander aux élèves de justifier leur choix.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Mémoire du cœur',
    title: 'Les mots restent parfois dans la tête',
    subtitle: 'Un mot qui pique ne s’envole pas tout seul',
    kind: 'words_stay_head',
    bodyLines: [
      'Même quand la récréation est finie, une parole blessante peut continuer de trotter dans la tête.',
      'Répéter des mots qui piquent tous les jours rend la journée très lourde pour un camarade.',
    ],
    teacherPrompt: 'Poser les bases de la prévention du harcèlement (répétition des paroles blessantes qui s’installent dans la durée).',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Oser agir',
    title: 'Que faire face à un mot qui pique ?',
    subtitle: 'Trois réflexes pour se protéger',
    kind: 'what_to_do',
    bodyLines: [
      '1. Ne te sens jamais obligé de croire un mot méchant : ce n’est pas la vérité sur toi.',
      '2. Dis calmement « Stop, ce mot me fait mal » et éloigne-toi.',
      '3. Parle tout de suite à un adulte de confiance (maîtresse, maître, animateur, parents).',
    ],
    highlightText: 'En parler à un adulte aide à retrouver le calme et protège toute la classe.',
    teacherPrompt: 'Faire reformuler les trois étapes et rappeler que demander de l’aide est courageux.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif',
    title: 'Choisissons les mots qui font grandir',
    subtitle: 'Ce que nous retenons aujourd’hui',
    kind: 'summary',
    bodyLines: [
      'Les mots qui caressent rassurent, encouragent et rendent le cœur léger.',
      'Les mots qui piquent (moqueries, surnoms, rejet) font mal et restent parfois longtemps dans la tête.',
      'Si un mot me blesse, je ne le garde pas pour moi : je dis stop et j’en parle à un adulte.',
    ],
    teacherPrompt: 'Distribuer la trace écrite A4 (bulles à colorier en bleu/vert ou rose/orange) puis la planche de coloriage des mots doux.',
  },
];

export const LESSON_PLAN_S4 = {
  headerMeta: 'Niveau : CP · Programme pHARe / EMC · Prévention primaire · Séance 4',
  title: 'Les mots qui caressent, les mots qui piquent : Prendre conscience de l’impact des paroles',
  durationTotal: '45 minutes',
  objectives: [
    'Comprendre que les paroles ont un impact émotionnel réel (faire du bien ou blesser sans contact physique).',
    'Identifier des mots qui caressent (encouragements, remerciements, invitations) et des mots qui piquent (moqueries, surnoms méchants, rejet).',
    'Prendre conscience qu’une parole blessante peut rester longtemps dans la tête, surtout si elle est répétée.',
    'Savoir réagir face à un mot blessant : ne pas le croire, dire stop, s’éloigner et prévenir un adulte.',
  ],
  competencies: [
    'EMC — Respecter autrui : utiliser un langage bienveillant et refuser les moqueries et paroles humiliantes.',
    'EMC — Exprimer ses sentiments et écouter ceux des autres avec empathie.',
    'pHARe — Prévention primaire : repérer les violences verbales répétées et oser demander de l’aide.',
  ],
  materials: [
    {
      name: 'Feuilles A4 ou bandes de papier découpées',
      detail: 'Pour écrire ou dessiner de petits mots doux pour l’activité de tri collectif.',
    },
    {
      name: 'Crayons de couleur bleus/verts et roses/oranges',
      detail: 'Bleu/vert pour les mots qui caressent, rose/orange pour les mots qui piquent sur la trace écrite.',
    },
    {
      name: 'Feutres de la classe',
      detail: 'Pour tracer de grandes bulles de parole bien lisibles sur des bandes de papier.',
    },
    {
      name: 'Tableau de la classe et aimants ou patafix',
      detail: 'Pour afficher et trier les bandes-bulles en deux colonnes (« Mots qui caressent » / « Mots qui piquent »).',
    },
  ],
  phases: [
    {
      stepNumber: '01',
      title: 'Accueil & mise en situation douce',
      duration: '5 min',
      modality: 'Collectif · Coin regroupement',
      teacherActions: 'Projeter la diapo 1 (plume, nuage et bulles). Demander : « Quel gentil mot as-tu entendu ce matin ? Qu’est-ce que ça fait dans ton cœur ? »',
      studentActions: 'Échangent sur des mots doux du quotidien (« bonjour », « merci », « bravo »).',
    },
    {
      stepNumber: '02',
      title: 'Découverte : pouvoir des mots et ressentis',
      duration: '15 min',
      modality: 'Collectif · Diaporama (diapos 2 à 7)',
      teacherActions: 'Guider la lecture des diapos 2 à 6 en comparant la plume et l’ortie. Réaliser le jeu d’observation interactif « Caresse ou pique ? » (diapo 7).',
      studentActions: 'Décrivent ce qu’on ressent avec un mot doux vs un mot piquant et justifient le tri des 3 bulles.',
    },
    {
      stepNumber: '03',
      title: 'Tri collectif au tableau & transformation positive',
      duration: '15 min',
      modality: 'Collectif · Tableau, bandes de papier & aimants/patafix',
      teacherActions: 'Fixer au tableau deux colonnes avec des aimants ou de la patafix. Lire de courtes phrases préparées sur bandes de papier et aider les élèves à transformer chaque mot qui pique en alternative positive (diapos 8-9).',
      studentActions: 'Placent chaque bande-bulle dans la bonne colonne et proposent une phrase respectueuse pour la remplacer si besoin.',
    },
    {
      stepNumber: '04',
      title: 'Institutionnalisation & trace écrite A4',
      duration: '10 min',
      modality: 'Individuel · Fiche élève A4',
      teacherActions: 'Lire le récapitulatif (diapo 10). Expliquer le code couleur (bleu/vert = caresse, rose/orange = pique) avant la mise en autonomie.',
      studentActions: 'Colorient les bulles de parole, complètent la phrase courte, recopient la phrase modèle et collent la fiche dans le cahier.',
    },
  ] as LessonPhase[],
  postureAndVigilance: [
    'Éviter absolument de faire répéter à voix haute des insultes graves par les élèves afin de ne pas banaliser ni blesser.',
    'Ne jamais coller d’étiquette définitive sur un enfant (« méchant », « harceleur ») : on qualifie toujours le mot ou le geste, jamais la personne.',
    'Valoriser systématiquement les alternatives positives (« Tu peux dire plutôt : attends-moi, s’il te plaît »).',
    'Rester attentif aux réactions silencieuses d’un élève qui pourrait se reconnaître dans la situation de la diapo 8.',
  ],
  extensions: [
    'Boîte à mots doux de la classe : pendant la semaine, déposer un petit dessin ou un mot gentil pour un camarade.',
    'Affichage mural avec les planches de coloriage « Les mots qui caressent » autour du coin regroupement.',
    'Rituel du matin : offrir « le mot caresse du jour » à son voisin de table.',
  ],
};
