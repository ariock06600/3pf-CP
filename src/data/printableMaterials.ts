import { SessionId } from '../components/LandingView';

export interface PrintableMaterialInfo {
  sessionId: SessionId;
  sessionNumber: number;
  title: string;
  description: string;
  contents: string[];
  pagesLabel: string;
  filenameBase: string;
}

export const PRINTABLE_MATERIALS_BY_SESSION: Partial<Record<SessionId, PrintableMaterialInfo>> = {
  seance1: {
    sessionId: 'seance1',
    sessionNumber: 1,
    title: 'Affiches & cartons météo des émotions',
    description:
      'Kit prêt à imprimer pour le tableau du matin, le coin calme et le jeu de reconnaissance des émotions.',
    contents: [
      'Panneau mural des 4 émotions météo (Soleil, Pluie, Orage, Vent)',
      '4 cartes / éventails météo à découper pour lever en classe',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-1-meteo-emotions',
  },
  seance3: {
    sessionId: 'seance3',
    sessionNumber: 3,
    title: 'Cartes-situations & colonnes de tri (Jeu / Ça fait mal)',
    description:
      'Support de tri collectif et en petits groupes pour différencier le jeu sans danger des gestes qui font mal.',
    contents: [
      '2 en-têtes de colonnes pour le tableau + 2 cartes repères',
      '6 cartes-situations de cour à découper et classer',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-3-cartes-situations',
  },
  seance4: {
    sessionId: 'seance4',
    sessionNumber: 4,
    title: 'Bandes-bulles & étiquettes (Mots qui caressent / qui piquent)',
    description:
      'Grandes bandes de parole prêtes à découper et aimanter au tableau pour l’atelier de tri et de reformulation.',
    contents: [
      '2 en-têtes de colonnes pour le tableau',
      '8 bandes-bulles à trier + 2 bandes vierges à compléter',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-4-bandes-mots',
  },
  seance5: {
    sessionId: 'seance5',
    sessionNumber: 5,
    title: 'Panneaux « STOP ! » à découper & affiche posture',
    description:
      'Panneaux octogonaux pour l’entraînement vocal et corporel en classe ainsi que la fiche repère murale.',
    contents: [
      '2 grands panneaux « STOP ! » avec main ouverte à découper',
      'Affiche murale des 4 repères corporels pour dire Stop',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-5-panneaux-stop',
  },
  seance6: {
    sessionId: 'seance6',
    sessionNumber: 6,
    title: 'Cartes-images « Qui aime quoi ? » & règle du respect',
    description:
      'Cartes illustrées pour animer le jeu des deux cercles au sol et affiche murale de la règle de classe.',
    contents: [
      '6 cartes-images illustrées (pomme, ballon, livre, pinceau, vélo, musique)',
      'Affiche « Notre règle du respect » + 2 cartes vierges',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-6-cartes-jeu-differences',
  },
  seance8: {
    sessionId: 'seance8',
    sessionNumber: 8,
    title: 'Cartes-situations & panneau « Question magique »',
    description:
      'Matériel de tri collectif au tableau pour distinguer l’alerte qui protège de la petite dispute sans danger.',
    contents: [
      'Panneau « Est-ce que ça protège quelqu’un ? » + 2 en-têtes de colonnes',
      '6 cartes-situations d’école à tirer et classer',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-8-cartes-alerte',
  },
  seance9: {
    sessionId: 'seance9',
    sessionNumber: 9,
    title: 'Étiquettes-maillons de la chaîne des adultes',
    description:
      'Grands maillons illustrés à découper et accrocher sur une ficelle pour représenter tous les adultes de l’école.',
    contents: [
      '6 maillons métiers de l’école (classe, cour, cantine, direction, soin)',
      '2 maillons vierges à personnaliser avec les prénoms de l’école',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-9-chaine-adultes',
  },
  seance10: {
    sessionId: 'seance10',
    sessionNumber: 10,
    title: 'Arbre collectif & gabarits de feuilles à découper',
    description:
      'Base murale de l’arbre de la gentillesse et planche de feuilles/cœurs à distribuer aux élèves pour l’affiche de classe.',
    contents: [
      'Tronc, branches et bannière « Notre arbre de la gentillesse »',
      'Planche de 6 feuilles d’élèves + 2 cœurs prêts à découper',
    ],
    pagesLabel: '2 pages A4',
    filenameBase: 'materiel-imprimable-cp-seance-10-arbre-gentillesse',
  },
};
