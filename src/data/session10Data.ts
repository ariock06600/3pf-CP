import { LessonPhase } from './sessionData';

export type S10SceneId = 'aider_ramasser' | 'bousculer_rang' | 'inviter_cour';
export type S10TreeChoice = 'pousse' | 'ne_pousse_pas';

export type S10SlideKind =
  | 'intro'
  | 'kind_gesture'
  | 'class_gestures'
  | 'yard_gestures'
  | 'growing_tree'
  | 'game_observation'
  | 'class_poster'
  | 'cp_recap'
  | 'year_promise'
  | 'summary';

export interface S10SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S10SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S10ObservationScene {
  id: S10SceneId;
  title: string;
  description: string;
  expectedImpact: S10TreeChoice;
  explanation: string;
}

export interface S10WorksheetGesture {
  id: 'aider' | 'partager' | 'inviter' | 'bousculer';
  label: string;
  detail: string;
  isKind: boolean;
}

export const S10_OBSERVATION_SCENES: S10ObservationScene[] = [
  {
    id: 'aider_ramasser',
    title: 'Aider un élève à ramasser ses affaires tombées',
    description: 'Des cahiers et des crayons glissent par terre dans le couloir ; un camarade s’agenouille pour aider.',
    expectedImpact: 'pousse',
    explanation: 'Oui, ce geste fait pousser l’arbre ! Aider quelqu’un qui a laissé tomber ses affaires rassure et réjouit.',
  },
  {
    id: 'bousculer_rang',
    title: 'Bousculer dans le rang',
    description: 'En attendant pour rentrer en classe, un élève pousse par impatience le cartable de celui qui est devant.',
    expectedImpact: 'ne_pousse_pas',
    explanation: 'Non, ce geste ne fait pas pousser l’arbre : bousculer gêne, fait peur ou fait mal. On respecte la bulle de chacun.',
  },
  {
    id: 'inviter_cour',
    title: 'Dire « Tu veux jouer avec nous ? »',
    description: 'Pendant la récréation, deux camarades font signe avec le sourire à un enfant pour qu’il rejoigne leur jeu.',
    expectedImpact: 'pousse',
    explanation: 'Oui, ce geste fait pousser l’arbre ! Inviter un camarade apporte de la joie comme une nouvelle feuille lumineuse.',
  },
];

export const S10_WORKSHEET_GESTURES: S10WorksheetGesture[] = [
  {
    id: 'aider',
    label: 'Aider',
    detail: 'Ramasser un cahier tombé ou consoler un ami.',
    isKind: true,
  },
  {
    id: 'partager',
    label: 'Partager',
    detail: 'Prêter un crayon ou faire une place dans le jeu.',
    isKind: true,
  },
  {
    id: 'inviter',
    label: 'Inviter',
    detail: 'Dire : « Tu veux jouer avec nous ? »',
    isKind: true,
  },
  {
    id: 'bousculer',
    label: 'Bousculer dans le rang',
    detail: 'Pousser un camarade sans faire attention.',
    isKind: false,
  },
];

export const SLIDES_S10: S10SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 10',
    title: 'Notre arbre de la gentillesse',
    subtitle: 'Créer une affiche collective des gestes qui font du bien à la classe',
    kind: 'intro',
    bodyLines: [
      'Tout au long de l’année en CP, nous avons découvert comment prendre soin de nos émotions et des autres.',
      'Aujourd’hui, nous allons imaginer et faire pousser ensemble le grand arbre de la gentillesse de notre classe !',
    ],
    teacherPrompt:
      'Projeter l’image du grand arbre lumineux entouré d’élèves tenant des feuilles colorées. Faire décrire les couleurs, les cœurs et l’ambiance joyeuse.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Comprendre',
    title: 'Qu’est-ce qu’un geste qui fait du bien ?',
    subtitle: 'Une action simple, polie ou attentive qui aide ou réjouit un autre élève',
    kind: 'kind_gesture',
    bodyLines: [
      'Un geste de gentillesse n’a pas besoin d’être immense : un sourire, un mot doux ou un petit coup de main suffisent.',
      'C’est une attention simple qui apporte du calme, de la joie ou du réconfort à un camarade.',
    ],
    highlightText: 'Un petit geste simple peut illuminer la journée de quelqu’un.',
    teacherPrompt:
      'Demander aux élèves de donner un exemple d’un tout petit geste qui leur a déjà fait plaisir cette semaine.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · En classe',
    title: 'Des gestes de gentillesse dans la classe',
    subtitle: 'Dans la salle de classe, chaque geste compte',
    kind: 'class_gestures',
    bodyLines: [
      'Prêter un crayon ou une gomme à un voisin qui n’en a plus, ou l’aider à ranger les livres.',
      'Écouter tranquillement quand un camarade parle au regroupement et lui faire une petite place sur le banc.',
    ],
    teacherPrompt:
      'Mettre en avant le quotidien de la classe : écouter, prêter, ranger ensemble et accueillir sur le banc.',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · En récréation',
    title: 'Des gestes de gentillesse dans la cour',
    subtitle: 'Veiller les uns sur les autres pendant les jeux',
    kind: 'yard_gestures',
    bodyLines: [
      'Inviter un camarade resté seul à jouer ou élargir la ronde pour lui faire une place.',
      'S’arrêter aussitôt et demander « Est-ce que ça va ? » si quelqu’un tombe ou s’est fait mal.',
    ],
    teacherPrompt:
      'Faire le lien avec les séances précédentes (tout seul dans la cour, distinguer jeu et bagarre).',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Notre symbole',
    title: 'Un arbre qui grandit avec nous',
    subtitle: 'Chaque geste gentil est comme une nouvelle feuille ou une fleur qui fait grandir notre classe',
    kind: 'growing_tree',
    bodyLines: [
      'Imaginez un arbre tout nu en hiver : quand nous ajoutons des gestes attentifs, il se couvre de feuilles, de fleurs et de cœurs.',
      'Plus la classe multiplie les gestes qui font du bien, plus notre arbre devient fort, feuillu et abritant.',
    ],
    highlightText: 'Chaque feuille représente un vrai geste qui prend soin du groupe.',
    teacherPrompt:
      'Expliquer que l’affiche collective restera accrochée au mur et pourra recevoir de nouvelles feuilles toute l’année.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Jeu d’observation',
    title: 'Quel geste fait pousser l’arbre ?',
    subtitle: 'Observe ces trois scènes d’école et choisis ensemble si l’arbre pousse ou non',
    kind: 'game_observation',
    bodyLines: [],
    teacherPrompt:
      'Faire justifier chaque vote à l’oral : qu’est-ce qui change pour la personne aidée ou bousculée ?',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Atelier collectif',
    title: 'Fabriquer ensemble l’affiche de la classe',
    subtitle: 'Chaque élève choisit ou dessine un geste gentil sur une feuille/étiquette pour nourrir l’arbre collectif',
    kind: 'class_poster',
    bodyLines: [
      'Chacun reçoit une feuille de papier découpée pour y dessiner (ou écrire avec aide) un geste qu’il sait faire pour la classe.',
      'Puis, tous ensemble, nous venons coller nos feuilles sur les branches du grand tronc affiché au mur.',
    ],
    teacherPrompt:
      'Rassurer les élèves sur le fait que chacun contribue à sa manière (dessin, mot court, collage) sans esprit de compétition.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Tout notre parcours CP',
    title: 'Se souvenir de tout ce qu’on a appris en CP',
    subtitle: 'Nos super-pouvoirs du vivre-ensemble travaillés pendant les 10 séances',
    kind: 'cp_recap',
    bodyLines: [
      'Écouter sa météo intérieure, respecter sa bulle et celle des autres, et choisir des mots qui caressent.',
      'Dire « Stop ! » calmement avec son corps, accueillir les différences, inviter celui qui est seul et parler aux adultes de confiance.',
    ],
    teacherPrompt:
      'Laisser les élèves retrouver avec fierté le souvenir des séances 1 à 9 en évoquant quelques mots-clés.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Vers l’avenir',
    title: 'Une promesse douce pour toute l’année',
    subtitle: 'Essayer chaque jour de faire au moins un petit geste qui aide ou qui rassure',
    kind: 'year_promise',
    bodyLines: [
      'Personne n’est parfait tout le temps, mais chacun peut choisir de faire chaque jour un petit geste attentif.',
      'Même un simple sourire, un merci ou une main tendue rend notre école plus douce pour tout le monde.',
    ],
    highlightText: 'Pas besoin d’être parfait : un petit geste chaque jour change déjà la classe.',
    teacherPrompt:
      'Éviter toute pression morale : la gentillesse est un choix joyeux et progressif, jamais une obligation pesante.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif de fin de séance',
    title: 'Ensemble sous notre arbre',
    subtitle: 'Nous faisons de la classe un endroit sûr, joyeux et accueillant pour chacun',
    kind: 'summary',
    bodyLines: [
      'Un geste gentil (aider, partager, écouter, inviter) fait grandir le bien-être de toute la classe.',
      'Notre affiche collective de l’arbre de la gentillesse nous rappelle tout ce que nous savons faire ensemble.',
      'Sous cet arbre, chacun a sa place, est respecté et sait vers quel adulte se tourner si besoin.',
    ],
    teacherPrompt:
      'Clôturer la séance en distribuant la trace écrite A4 (et le coloriage de l’arbre) puis en inaugurant l’affiche murale de la classe.',
  },
];

export const LESSON_PLAN_S10: {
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
  headerMeta: 'Niveau CP · Thème : Harcèlement scolaire (prévention primaire / vivre-ensemble) · Séance 10',
  title: 'Séance 10 : Notre arbre de la gentillesse',
  durationTotal: '45 min',
  objectives: [
    'Identifier des gestes concrets d’entraide, de partage et d’attention dans la classe et dans la cour.',
    'Synthétiser les acquis du parcours CP (émotions, bulle, mots doux, Stop, inclusion, adultes de confiance).',
    'Créer ensemble une affiche collective visible toute l’année représentant les gestes qui font du bien à la classe.',
  ],
  competencies: [
    'EMC : Coopérer et prendre soin du climat de classe en agissant avec respect envers autrui.',
    'Compétences psychosociales : Empathie en acte, comportement prosocial et sentiment d’appartenance au groupe.',
    'Prévention pHARe : Ancrer durablement des repères collectifs de bienveillance dans la vie de la classe.',
  ],
  materials: [
    {
      name: 'Une grande feuille de papier kraft ou deux feuilles A3/A4 scotchées',
      detail: 'Pour tracer un grand tronc et des branches afin de réaliser l’affiche collective.',
    },
    {
      name: 'Feuilles A4 ou gabarits de feuilles découpées',
      detail: 'Une feuille de papier par élève pour y dessiner ou écrire son geste gentil.',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Fournitures ordinaires des trousses pour colorier et décorer l’arbre.',
    },
    {
      name: 'Colle en bâton ou patafix',
      detail: 'Pour fixer chaque feuille d’élève sur les branches de l’affiche collective.',
    },
    {
      name: 'Tableau ou mur de la classe',
      detail: 'Pour installer et valoriser l’arbre à hauteur des élèves.',
    },
  ],
  phases: [
    {
      stepNumber: '1',
      title: 'Accueil et découverte de l’arbre lumineux',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions:
        'Projeter la Diapositive 1. Annoncer que cette dixième séance rassemble tout ce que la classe a appris en CP pour créer un grand projet collectif.',
      studentActions:
        'Observent l’illustration de l’arbre, nomment les feuilles et les cœurs, et réagissent à l’idée d’affiche de classe.',
    },
    {
      stepNumber: '2',
      title: 'Découverte et tri des gestes (Diaporama 2 à 6)',
      duration: '12 min',
      modality: 'Collectif · Diapositives 2 à 6',
      teacherActions:
        'Faire émerger des exemples concrets en classe et dans la cour (diapos 2 à 5), puis animer le jeu d’observation « Quel geste fait pousser l’arbre ? » (diapo 6).',
      studentActions:
        'Proposent des gestes simples (prêter, écouter, inviter, ramasser), votent sur les 3 scènes et expliquent pourquoi un geste aide ou bouscule.',
    },
    {
      stepNumber: '3',
      title: 'Création collective de l’arbre de la gentillesse de la classe',
      duration: '18 min',
      modality: 'Individuel puis collectif · Papier kraft/A3, gabarits de feuilles, colle/patafix',
      teacherActions:
        'Présenter le tronc dessiné sur le papier kraft ou deux feuilles A3 scotchées (diapo 7). Distribuer une feuille découpée à chaque élève pour qu’il dessine (ou écrive avec dictée à l’adulte) un geste qui fait du bien.',
      studentActions:
        'Dessinent et colorient un geste de gentillesse sur leur feuille, puis viennent chacun leur tour présenter brièvement et coller leur feuille sur les branches de l’affiche.',
    },
    {
      stepNumber: '4',
      title: 'Valorisation des acquis CP et promesse douce',
      duration: '5 min',
      modality: 'Collectif · Diapositives 8 à 10',
      teacherActions:
        'Rappeler les super-pouvoirs appris pendant les 10 séances (diapo 8), formuler sans pression la petite promesse douce (diapo 9) et lire le récapitulatif ensemble (diapo 10).',
      studentActions:
        'Admirent l’affiche collective terminée et citent ce qu’ils retiennent de tout le parcours CP.',
    },
    {
      stepNumber: '5',
      title: 'Institutionnalisation et trace écrite',
      duration: '5 min',
      modality: 'Individuel · Fiche CP A4',
      teacherActions:
        'Distribuer la trace écrite A4 (et la planche de coloriage selon le moment). Guider l’exercice d’entourage/coloriage des bons gestes et la copie de la phrase modèle.',
      studentActions:
        'Entourent et colorient les gestes gentils (aider, partager, inviter), complètent la phrase courte à trous et écrivent la phrase d’engagement sur les lignes CP.',
    },
  ],
  postureAndVigilance: [
    'Veiller à ce que chaque élève puisse contribuer à sa mesure (dessin simple, mot dicté à l’enseignant, choix parmi des gestes illustrés) afin que personne ne se sente en difficulté.',
    'Éviter de transformer la gentillesse en obligation pesante ou culpabilisante : valoriser les gestes sincères, le droit à l’erreur et le fait qu’on a aussi le droit de dire Stop ou de se sentir fatigué.',
    'Afficher l’arbre dans un lieu visible de la classe à hauteur d’enfant pour y revenir régulièrement tout au long de l’année lorsque l’on observe un beau geste d’entraide.',
  ],
  extensions: [
    'Ajouter de nouvelles feuilles ou petites fleurs en papier dès qu’un élève souhaite raconter un geste gentil reçu dans la semaine (rituel du vendredi).',
    'Prendre une photo de l’affiche collective terminée pour la coller dans le cahier de vie ou le cahier d’EMC des élèves.',
    'Réinvestir le dessin de l’arbre à colorier lors d’un temps calme pour y dessiner ses propres cœurs et gestes préférés.',
  ],
};
