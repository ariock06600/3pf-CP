import { LessonPhase } from './sessionData';

export type S7SceneId = 'eleve_seul_preau' | 'enfants_invitent' | 'groupe_eloigne';
export type S7SlideKind =
  | 'intro'
  | 'lonely_feelings'
  | 'choice_vs_excluded'
  | 'how_to_spot'
  | 'how_to_invite'
  | 'respect_if_no'
  | 'game_observation'
  | 'make_room'
  | 'ask_adult'
  | 'summary';

export interface S7SlideData {
  id: number;
  kicker: string;
  title: string;
  subtitle: string;
  kind: S7SlideKind;
  bodyLines: string[];
  highlightText?: string;
  teacherPrompt: string;
}

export interface S7ObservationScene {
  id: S7SceneId;
  title: string;
  description: string;
  verdict: 'bon_geste' | 'a_changer';
  explanation: string;
}

export interface S7InvitationPhrase {
  id: 'phrase_gentille' | 'phrase_fermee';
  label: string;
  isWelcoming: boolean;
}

export interface S7GestureItem {
  id: string;
  label: string;
  isGoodGesture: boolean;
}

export const S7_OBSERVATION_SCENES: S7ObservationScene[] = [
  {
    id: 'eleve_seul_preau',
    title: 'Un élève seul près du préau',
    description: 'Il serre sa petite peluche et regarde les autres jouer sans oser s’approcher.',
    verdict: 'a_changer',
    explanation: 'À inviter ! On s’approche avec un sourire calme et on lui demande : « Tu veux jouer avec nous ? ».',
  },
  {
    id: 'enfants_invitent',
    title: 'Deux enfants qui l’invitent à jouer',
    description: 'Ils ouvrent leur ronde avec le ballon et lui tendent la main gentiment.',
    verdict: 'bon_geste',
    explanation: 'Bon geste d’accueil ! Faire une place et proposer un jeu aide tout de suite le camarade à se sentir bien.',
  },
  {
    id: 'groupe_eloigne',
    title: 'Un groupe qui s’éloigne en riant',
    description: 'Trois camarades tournent le dos en ricanant pendant qu’un élève reste à l’écart.',
    verdict: 'a_changer',
    explanation: 'À changer ! Laisser quelqu’un de côté en riant blesse beaucoup. On accueille ou on prévient un adulte.',
  },
];

export const S7_INVITATION_PHRASES: S7InvitationPhrase[] = [
  {
    id: 'phrase_gentille',
    label: '« Tu veux jouer avec nous ? »',
    isWelcoming: true,
  },
  {
    id: 'phrase_fermee',
    label: '« Reste tout seul là-bas ! »',
    isWelcoming: false,
  },
];

export const S7_WORKSHEET_GESTURES: S7GestureItem[] = [
  {
    id: 'sourire_inviter',
    label: 'Je souris et je dis : « Tu veux jouer avec nous ? »',
    isGoodGesture: true,
  },
  {
    id: 'faire_place',
    label: 'J’ouvre la ronde ou le jeu pour lui faire une place.',
    isGoodGesture: true,
  },
  {
    id: 'respecter_non',
    label: 'S’il dit non, je lui dis qu’il pourra venir plus tard.',
    isGoodGesture: true,
  },
  {
    id: 'eloigner_riant',
    label: 'Je m’éloigne en riant pour le laisser tout seul.',
    isGoodGesture: false,
  },
];

export const SLIDES_S7: S7SlideData[] = [
  {
    id: 1,
    kicker: 'CP · Vivre-ensemble (pHARe / EMC) · Séance 7',
    title: 'Tout seul dans la cour',
    subtitle: 'Repérer un camarade isolé et apprendre à l’inviter à jouer',
    kind: 'intro',
    bodyLines: [
      'Pendant la récréation, la cour est un endroit joyeux où l’on court, on discute et on joue ensemble.',
      'Mais parfois, un camarade reste tout seul près du banc ou du mur. Aujourd’hui, nous allons apprendre à le repérer et à lui tendre la main.',
    ],
    teacherPrompt:
      'Accueillir la classe face à l’illustration. Demander aux élèves ce qu’ils voient près du banc et ce que font les deux enfants qui s’approchent.',
  },
  {
    id: 2,
    kicker: 'Diapositive 2 · Comprendre les ressentis',
    title: 'Que ressent-on quand on est tout seul pendant la récréation ?',
    subtitle: 'Tristesse, gêne et impression d’être invisible',
    kind: 'lonely_feelings',
    bodyLines: [
      'Quand personne ne vient nous voir, on peut ressentir de la tristesse, de la timidité ou de la gêne.',
      'On a parfois le ventre serré et l’impression d’être invisible, alors qu’on aimerait bien jouer avec les autres.',
    ],
    highlightText: 'Un petit geste gentil peut changer toute la récréation d’un camarade.',
    teacherPrompt:
      'Relier à la Séance 1 (tristesse, peur/gêne) sans obliger un élève à raconter une situation personnelle douloureuse.',
  },
  {
    id: 3,
    kicker: 'Diapositive 3 · Savoir faire la différence',
    title: 'Être seul par choix ou être mis de côté ?',
    subtitle: 'Un moment calme voulu n’est pas pareil qu’être rejeté',
    kind: 'choice_vs_excluded',
    bodyLines: [
      'Parfois, un élève choisit d’être seul un moment pour se reposer, rêver ou lire tranquillement sur un banc.',
      'D’autres fois, un camarade est mis de côté ou n’ose pas demander à rejoindre un jeu.',
    ],
    teacherPrompt:
      'Insister sur la différence entre solitude choisie (repos, calme) et isolement subi. On demande gentiment pour savoir !',
  },
  {
    id: 4,
    kicker: 'Diapositive 4 · Ouvrir les yeux',
    title: 'Comment repérer un camarade qui a besoin d’un geste ?',
    subtitle: 'Les petits indices dans la cour d’école',
    kind: 'how_to_spot',
    bodyLines: [
      'On observe les regards : un camarade qui regarde les jeux de loin aimerait souvent participer.',
      'S’il reste assis longtemps près du banc, du préau ou du mur sans jouer avec personne, c’est le moment d’aller le voir.',
    ],
    teacherPrompt:
      'Faire mimer ou décrire les indices visuels (posture repliée, regard tourné vers le jeu, hésitation à s’approcher).',
  },
  {
    id: 5,
    kicker: 'Diapositive 5 · Les mots pour accueillir',
    title: 'Comment inviter quelqu’un à jouer ?',
    subtitle: 'Des phrases simples, douces et accueillantes',
    kind: 'how_to_invite',
    bodyLines: [
      'On s’approche calmement avec le sourire, sans l’encercler ni le tirer par le bras.',
      'On peut lui dire tout simplement : « Tu veux jouer avec nous ? » ou « Viens faire une ronde ou un jeu de ballon ! »',
    ],
    highlightText: '« Tu veux jouer avec nous ? » : une phrase magique de la cour !',
    teacherPrompt:
      'Faire répéter collectivement les deux phrases d’invitation avec une voix douce et un sourire accueillant.',
  },
  {
    id: 6,
    kicker: 'Diapositive 6 · Respecter le rythme de l’autre',
    title: 'Et si le camarade n’a pas envie tout de suite ?',
    subtitle: 'Ne jamais forcer et garder la porte ouverte',
    kind: 'respect_if_no',
    bodyLines: [
      'Parfois, le camarade préfère rester tranquille quelques minutes ou a encore un peu peur de venir.',
      'On respecte son « non », on ne le force pas et on lui dit gentiment : « D’accord, tu peux venir quand tu veux ! »',
    ],
    teacherPrompt:
      'Relier à la Séance 2 (« Dans ma bulle ») : respecter le choix de l’autre, même quand notre proposition est gentille.',
  },
  {
    id: 7,
    kicker: 'Diapositive 7 · Jeu d’observation',
    title: 'Que faire dans la cour ?',
    subtitle: 'Observe chaque scène de récréation et choisis la bonne réponse',
    kind: 'game_observation',
    bodyLines: [],
    teacherPrompt:
      'Faire réagir la classe sur chacune des 3 scènes illustrées : distinguer l’élève qui attend une invitation, le geste d’accueil et le rejet à stopper.',
  },
  {
    id: 8,
    kicker: 'Diapositive 8 · Jouer ensemble',
    title: 'Accueillir dans le jeu',
    subtitle: 'Faire une vraie place dans la ronde ou l’équipe',
    kind: 'make_room',
    bodyLines: [
      'Inviter quelqu’un, c’est aussi lui faire une place : ouvrir la ronde, lui passer le ballon ou lui expliquer les règles simplement.',
      'On veille à ce que le nouveau joueur ne reste pas sur le côté sans toucher le ballon ou sans tour de jeu.',
    ],
    teacherPrompt:
      'Demander comment on fait concrètement une place dans une ronde, un loup glacé ou un jeu de passe à la balle.',
  },
  {
    id: 9,
    kicker: 'Diapositive 9 · Oser parler',
    title: 'Demander l’aide d’un adulte',
    subtitle: 'Ne jamais laisser un camarade toujours rejeté',
    kind: 'ask_adult',
    bodyLines: [
      'Si un élève est toujours tout seul chaque jour, ou si un groupe le rejette exprès en se moquant, ce n’est plus normal.',
      'Dans ce cas, j’ose prévenir tout de suite un adulte de la cour (enseignant, ATSEM ou animateur) pour qu’il aide.',
    ],
    highlightText: 'Prévenir un adulte pour protéger un camarade, ce n’est pas rapporter : c’est aider !',
    teacherPrompt:
      'Rappeler la règle d’or pHARe : dès qu’une situation dure ou qu’on voit un élève rejeté, on alerte un adulte référent dans la cour.',
  },
  {
    id: 10,
    kicker: 'Diapositive 10 · Récapitulatif de fin de séance',
    title: 'À retenir ensemble',
    subtitle: 'Ouvrir les yeux et ouvrir la porte aux autres',
    kind: 'summary',
    bodyLines: [
      'Je regarde autour de moi dans la cour pour repérer un camarade qui semble seul.',
      'Je l’invite avec le sourire (« Tu veux jouer avec nous ? ») tout en respectant s’il préfère rester au calme.',
      'Si un camarade est toujours isolé ou rejeté par les autres, je préviens tout de suite un adulte.',
    ],
    teacherPrompt:
      'Clôturer en préparant le court jeu de rôle « L’invitation dans la cour » ou le passage à la trace écrite CP.',
  },
];

export const LESSON_PLAN_S7: {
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
  headerMeta: 'Niveau CP · Thème : Harcèlement scolaire (prévention primaire / vivre-ensemble) · Séance 7',
  title: 'Séance 7 : Tout seul dans la cour',
  durationTotal: '45 min',
  objectives: [
    'Repérer un camarade isolé dans la cour et distinguer une solitude choisie (besoin de calme) d’un isolement subi.',
    'Apprendre des formules simples et bienveillantes pour inviter quelqu’un à jouer et lui faire une place dans le jeu.',
    'Savoir respecter un refus temporaire sans forcer et prévenir un adulte lorsqu’un élève est durablement rejeté.',
  ],
  competencies: [
    'EMC : Développer l’attention à autrui, la solidarité et la coopération dans la cour de récréation.',
    'Compétences psychosociales : Empathie active, communication positive et respect du consentement de l’autre.',
    'Prévention pHARe : Lutter contre l’exclusion silencieuse et savoir alerter un adulte référent.',
  ],
  materials: [
    {
      name: 'Feuilles A4 blanches',
      detail: 'Pour les traces écrites et les dessins à colorier des élèves.',
    },
    {
      name: 'Crayons de couleur et feutres',
      detail: 'Matériel ordinaire des trousses pour entourer, cocher et colorier.',
    },
    {
      name: 'Une balle souple ou un foulard léger de classe',
      detail: 'Accessoire simple pour mimer le jeu de cour lors de la mise en situation.',
    },
    {
      name: 'Quelques chaises ou un coin du tapis',
      detail: 'Pour figurer simplement le banc de la cour pendant le jeu de rôle.',
    },
    {
      name: 'Tableau de la classe',
      detail: 'Pour noter les phrases d’invitation trouvées par les élèves.',
    },
  ],
  phases: [
    {
      stepNumber: '1',
      title: 'Accueil et mise en situation',
      duration: '5 min',
      modality: 'Collectif · Regroupement',
      teacherActions:
        'Projeter la Diapositive 1. Faire observer le banc de la cour, l’enfant seul et les camarades qui s’approchent avec le sourire.',
      studentActions:
        'Décrivent la scène avec leurs mots et disent ce qui va se passer selon eux.',
    },
    {
      stepNumber: '2',
      title: 'Comprendre et repérer la solitude dans la cour',
      duration: '12 min',
      modality: 'Collectif · Diapositives 2 à 6',
      teacherActions:
        'Guider les échanges sur les ressentis (diapo 2), la différence entre besoin de calme et mise à l’écart (diapo 3), les indices d’un enfant qui voudrait jouer (diapo 4), les phrases d’invitation (diapo 5) et le respect d’un « non » (diapo 6).',
      studentActions:
        'Expliquent les ressentis, répètent ensemble les phrases d’invitation et proposent des façons de ne pas forcer un camarade.',
    },
    {
      stepNumber: '3',
      title: 'Court jeu de rôle « L’invitation dans la cour »',
      duration: '13 min',
      modality: 'Binômes / Petits groupes · Coin tapis ou chaises',
      teacherActions:
        'Installer deux ou trois chaises (ou un coin du tapis) pour figurer le banc de la cour et confier la balle souple ou le foulard à deux élèves. Guider de très courtes scènes : 1) s’approcher calmement et dire « Tu veux jouer avec nous ? » ; 2) accueillir un « non merci, je me repose » avec bienveillance.',
      studentActions:
        'Jouent à tour de rôle l’enfant sur le banc et les camarades accueillants avec une voix douce, le sourire et un geste d’ouverture.',
    },
    {
      stepNumber: '4',
      title: 'Jeu d’observation et appel à l’adulte',
      duration: '10 min',
      modality: 'Collectif · Diapositives 7 à 10',
      teacherActions:
        'Faire voter la classe sur les 3 scènes de la diapositive 7, montrer comment ouvrir une ronde (diapo 8) et rappeler fermement quand prévenir un adulte de surveillance (diapo 9).',
      studentActions:
        'Justifient leurs choix sur les 3 scènes et identifient les adultes à qui parler dans la cour en cas d’exclusion répétée.',
    },
    {
      stepNumber: '5',
      title: 'Trace écrite CP',
      duration: '5 min',
      modality: 'Individuel · Fiche A4',
      teacherActions:
        'Distribuer la trace écrite (ou le dessin à colorier), lire chaque consigne à voix haute et accompagner la copie appliquée de la phrase modèle.',
      studentActions:
        'Entourent la phrase d’invitation accueillante, cochent les bons gestes d’accueil, complètent les deux phrases à trous et copient la phrase modèle.',
    },
  ],
  postureAndVigilance: [
    'Respecter le besoin ponctuel de calme ou de solitude choisie d’un élève : être seul quelques minutes pour souffler est un droit.',
    'Ne jamais pointer publiquement devant la classe un élève habituellement isolé afin d’éviter toute gêne ou stigmatisation.',
    'Rappeler régulièrement le rôle bienveillant des adultes de surveillance dans la cour (enseignants, ATSEM, animateurs) dès qu’un élève semble durablement rejeté.',
  ],
  extensions: [
    'Instaurer un « banc de l’amitié » symbolique ou un repère positif dans la cour pendant une semaine avec la classe.',
    'Après la récréation suivante, proposer un court bilan positif de 3 minutes : « Qui a pensé à inviter ou à faire une place aujourd’hui ? »',
    'Relier aux séances précédentes en affichant les phrases d’accueil à côté de la règle « Dire Stop ! » et des « mots qui caressent ».',
  ],
};
