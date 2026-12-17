import { jsPDF } from 'jspdf';
import type { SessionId } from '../components/LandingView';
import { PRINTABLE_MATERIALS_BY_SESSION } from '../data/printableMaterials';
import { EMOTIONS, EmotionId } from '../data/sessionData';
import { buildDownloadFilename } from './exportHelpers';

const PAGE_W = 210;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2;

export function hasPrintableMaterial(sessionId: SessionId): boolean {
  return Boolean(PRINTABLE_MATERIALS_BY_SESSION[sessionId]);
}

function resetDash(doc: jsPDF): void {
  doc.setLineDashPattern([], 0);
}

function drawCutBox(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 4,
  fillRgb?: [number, number, number]
): void {
  if (fillRgb) {
    doc.setFillColor(fillRgb[0], fillRgb[1], fillRgb[2]);
  }
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.45);
  doc.setLineDashPattern([2.4, 1.8], 0);
  doc.roundedRect(x, y, w, h, radius, radius, fillRgb ? 'FD' : 'S');
  resetDash(doc);
}

function drawKitPageHeader(
  doc: jsPDF,
  sessionNumber: number,
  title: string,
  subtitle: string
): void {
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.setLineWidth(0.35);
  doc.roundedRect(MARGIN, 10, CONTENT_W, 24, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(3, 105, 161);
  doc.text(
    `CP · Vivre-ensemble (pHARe / EMC) · Séance ${sessionNumber} · Matériel de classe à imprimer`,
    MARGIN + 5,
    16.5
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(15, 23, 42);
  doc.text(title, MARGIN + 5, 23.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(subtitle, MARGIN + 5, 30);
}

function drawKitPageFooter(
  doc: jsPDF,
  pageNumber: number,
  totalPages: number,
  note = 'Découper le long des pointillés avant la séance.'
): void {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(100, 116, 139);
  doc.text(note, MARGIN, 287);
  doc.text(`Page ${pageNumber} / ${totalPages}`, PAGE_W - MARGIN, 287, { align: 'right' });
}

function drawEmotionFaceVector(
  doc: jsPDF,
  cx: number,
  cy: number,
  r: number,
  id: EmotionId
): void {
  const fills: Record<EmotionId, [number, number, number]> = {
    joie: [254, 243, 199],
    tristesse: [224, 242, 254],
    colere: [254, 226, 226],
    peur: [237, 233, 254],
  };
  const [fr, fg, fb] = fills[id];
  doc.setFillColor(fr, fg, fb);
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.55);
  doc.circle(cx, cy, r, 'FD');

  doc.setFillColor(30, 41, 59);
  if (id === 'peur') {
    doc.setFillColor(255, 255, 255);
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.17, 'FD');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.17, 'FD');
    doc.setFillColor(30, 41, 59);
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.07, 'F');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.07, 'F');
  } else {
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.09, 'F');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.09, 'F');
  }

  doc.setLineWidth(0.55);
  if (id === 'joie') {
    doc.lines(
      [[r * 0.36, r * 0.28, r * 0.72, 0, r * 0.72, 0]],
      cx - r * 0.36,
      cy + r * 0.18,
      [1, 1],
      'S'
    );
  } else if (id === 'tristesse') {
    doc.lines(
      [[r * 0.32, -r * 0.24, r * 0.64, 0, r * 0.64, 0]],
      cx - r * 0.32,
      cy + r * 0.42,
      [1, 1],
      'S'
    );
    doc.setFillColor(56, 189, 248);
    doc.circle(cx + r * 0.45, cy + r * 0.1, r * 0.09, 'F');
  } else if (id === 'colere') {
    doc.line(cx - r * 0.5, cy - r * 0.38, cx - r * 0.15, cy - r * 0.24);
    doc.line(cx + r * 0.5, cy - r * 0.38, cx + r * 0.15, cy - r * 0.24);
    doc.lines(
      [[r * 0.32, -r * 0.18, r * 0.64, 0, r * 0.64, 0]],
      cx - r * 0.32,
      cy + r * 0.42,
      [1, 1],
      'S'
    );
  } else {
    doc.line(cx - r * 0.52, cy - r * 0.36, cx - r * 0.18, cy - r * 0.42);
    doc.line(cx + r * 0.18, cy - r * 0.42, cx + r * 0.52, cy - r * 0.36);
    doc.ellipse(cx, cy + r * 0.35, r * 0.15, r * 0.2, 'S');
  }
}

function drawWeatherVector(
  doc: jsPDF,
  cx: number,
  cy: number,
  size: number,
  id: EmotionId
): void {
  doc.setLineWidth(0.5);
  doc.setDrawColor(30, 41, 59);
  if (id === 'joie') {
    doc.setFillColor(251, 191, 36);
    doc.circle(cx, cy, size * 0.42, 'FD');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      doc.line(
        cx + Math.cos(a) * size * 0.55,
        cy + Math.sin(a) * size * 0.55,
        cx + Math.cos(a) * size * 0.8,
        cy + Math.sin(a) * size * 0.8
      );
    }
  } else if (id === 'tristesse') {
    doc.setFillColor(224, 242, 254);
    doc.roundedRect(cx - size * 0.65, cy - size * 0.35, size * 1.3, size * 0.55, 3, 3, 'FD');
    doc.setDrawColor(2, 132, 199);
    doc.line(cx - size * 0.35, cy + size * 0.35, cx - size * 0.43, cy + size * 0.7);
    doc.line(cx, cy + size * 0.35, cx - size * 0.08, cy + size * 0.7);
    doc.line(cx + size * 0.35, cy + size * 0.35, cx + size * 0.27, cy + size * 0.7);
  } else if (id === 'colere') {
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(cx - size * 0.65, cy - size * 0.42, size * 1.3, size * 0.52, 3, 3, 'FD');
    doc.setFillColor(239, 68, 68);
    doc.triangle(
      cx + size * 0.05,
      cy + size * 0.1,
      cx - size * 0.22,
      cy + size * 0.46,
      cx + size * 0.15,
      cy + size * 0.42,
      'FD'
    );
    doc.triangle(
      cx + size * 0.02,
      cy + size * 0.42,
      cx + size * 0.22,
      cy + size * 0.42,
      cx - size * 0.08,
      cy + size * 0.8,
      'FD'
    );
  } else {
    doc.setDrawColor(109, 40, 217);
    doc.setLineWidth(0.8);
    doc.line(cx - size * 0.6, cy - size * 0.28, cx + size * 0.45, cy - size * 0.28);
    doc.line(cx - size * 0.45, cy, cx + size * 0.65, cy);
    doc.line(cx - size * 0.55, cy + size * 0.28, cx + size * 0.35, cy + size * 0.28);
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function buildS1MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: Panneau mural des 4 émotions
  drawKitPageHeader(
    doc,
    1,
    'Panneau mural : La météo de la classe',
    'À afficher au tableau ou au coin regroupement pour le rituel du matin'
  );

  const cardW = 86;
  const cardH = 92;
  const gap = 8;
  EMOTIONS.forEach((emo, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cardW + gap);
    const y = 41 + row * (cardH + gap);

    const tint = hexToRgb(emo.bgTintHex);
    const border = hexToRgb(emo.borderHex);
    const accent = hexToRgb(emo.colorHex);

    doc.setFillColor(tint[0], tint[1], tint[2]);
    doc.setDrawColor(border[0], border[1], border[2]);
    doc.setLineWidth(0.75);
    doc.roundedRect(x, y, cardW, cardH, 4, 4, 'FD');

    drawWeatherVector(doc, x + 23, y + 21, 13, emo.id);
    drawEmotionFaceVector(doc, x + 63, y + 21, 12, emo.id);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(accent[0], accent[1], accent[2]);
    doc.text(emo.label.toUpperCase(), x + cardW / 2, y + 44, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(30, 41, 59);
    doc.text(emo.weatherName, x + cardW / 2, y + 51, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const phraseLines = doc.splitTextToSize(emo.shortPhrase, cardW - 10);
    doc.text(phraseLines, x + cardW / 2, y + 59, { align: 'center' });

    // Clothespin / sticker zone
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.35);
    doc.setLineDashPattern([1.5, 1.5], 0);
    doc.roundedRect(x + 6, y + 70, cardW - 12, 16, 2, 2, 'FD');
    resetDash(doc);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    doc.text('Zone pour les pinces à linge / prénoms', x + cardW / 2, y + 79.5, {
      align: 'center',
    });
  });

  // Bottom classroom rule strip
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.55);
  doc.roundedRect(MARGIN, 239, CONTENT_W, 34, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(3, 105, 161);
  doc.text('Règle d’or de notre classe', MARGIN + 6, 248);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  const ruleLines = doc.splitTextToSize(
    'Toutes les émotions sont normales (joie, tristesse, colère, peur). J’ai toujours le droit de ressentir et de dire ce que je ressens, mais jamais de taper ni de blesser avec des mots.',
    CONTENT_W - 12
  );
  doc.text(ruleLines, MARGIN + 6, 255.5);

  drawKitPageFooter(doc, 1, 2, 'Affiche murale à conserver dans le coin regroupement.');

  // Page 2: 4 cartons / éventails météo à découper
  doc.addPage();
  drawKitPageHeader(
    doc,
    1,
    'Cartons / éventails météo à découper',
    'À imprimer et découper pour que chaque élève ou binôme lève la bonne météo'
  );

  const cutW = 86;
  const cutH = 108;
  EMOTIONS.forEach((emo, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cutW + gap);
    const y = 41 + row * (cutH + gap);
    const tint = hexToRgb(emo.bgTintHex);
    const accent = hexToRgb(emo.colorHex);

    drawCutBox(doc, x, y, cutW, cutH, 4, [255, 255, 255]);

    // Inner colored card frame
    doc.setFillColor(tint[0], tint[1], tint[2]);
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(0.6);
    doc.roundedRect(x + 5, y + 6, cutW - 10, cutH - 22, 3, 3, 'FD');

    drawWeatherVector(doc, x + 25, y + 29, 14, emo.id);
    drawEmotionFaceVector(doc, x + 61, y + 29, 13, emo.id);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(accent[0], accent[1], accent[2]);
    doc.text(emo.label.toUpperCase(), x + cutW / 2, y + 57, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(30, 41, 59);
    doc.text(emo.weatherName, x + cutW / 2, y + 65, { align: 'center' });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(emo.syllables, x + cutW / 2, y + 74, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    doc.text('Zone pour tenir le carton', x + cutW / 2, y + cutH - 6.5, { align: 'center' });
  });

  drawKitPageFooter(doc, 2, 2);
  return doc;
}

function buildS3MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: En-têtes des 2 colonnes + 2 repères muraux
  drawKitPageHeader(
    doc,
    3,
    'En-têtes de tri au tableau & cartes repères',
    'À découper et aimanter en haut de deux colonnes pour l’activité de tri collectif'
  );

  // Left column header (Jeu pour de faux)
  drawCutBox(doc, MARGIN, 42, 86, 56, 4, [236, 253, 245]);
  doc.setFillColor(16, 185, 129);
  doc.circle(MARGIN + 15, 58, 7.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text('OK', MARGIN + 15, 60.2, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(4, 120, 87);
  doc.text('JEU POUR DE FAUX', MARGIN + 27, 56);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const leftDesc = doc.splitTextToSize(
    'Tout le monde est d’accord, tout le monde rit et personne n’a mal.',
    54
  );
  doc.text(leftDesc, MARGIN + 27, 64);

  // Right column header (Ça fait mal pour de vrai)
  drawCutBox(doc, MARGIN + 94, 42, 86, 56, 4, [254, 242, 242]);
  doc.setFillColor(220, 38, 38);
  doc.circle(MARGIN + 109, 58, 7.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text('!', MARGIN + 109, 60.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(185, 28, 28);
  doc.text('ÇA FAIT MAL', MARGIN + 121, 54);
  doc.text('POUR DE VRAI', MARGIN + 121, 60);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const rightDesc = doc.splitTextToSize(
    'Coups, croche-pieds, griffures, larmes ou peur : ce n’est plus un jeu.',
    54
  );
  doc.text(rightDesc, MARGIN + 121, 67);

  // Poster 1: 3 indices du vrai jeu
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.6);
  doc.roundedRect(MARGIN, 110, CONTENT_W, 74, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Les 3 indices du vrai jeu (à afficher en classe)', MARGIN + 8, 123);

  const s3Clues = [
    '1. Accord : tout le monde a envie de jouer ensemble.',
    '2. Sourire partagé : les deux enfants rient et personne ne se sent coincé.',
    '3. Arrêt immédiat : dès que quelqu’un dit « Stop ! », on s’arrête tout de suite.',
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  s3Clues.forEach((line, i) => {
    const wrapped = doc.splitTextToSize(line, CONTENT_W - 16);
    doc.text(wrapped, MARGIN + 8, 136 + i * 15);
  });

  // Poster 2: Phrase d'arrêt immédiat
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.6);
  doc.roundedRect(MARGIN, 196, CONTENT_W, 70, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(180, 83, 9);
  doc.text('« C’était pour rire ! » n’est pas une excuse', MARGIN + 8, 210);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const excuseLines = doc.splitTextToSize(
    'Pour qu’un jeu soit réussi, il faut rire à deux. Si un camarade a mal, a peur ou pleure, je m’arrête tout de suite, je vérifie qu’il va bien et je m’excuse sincèrement.',
    CONTENT_W - 16
  );
  doc.text(excuseLines, MARGIN + 8, 222);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(185, 28, 28);
  doc.text('Phrase pour se protéger : « Stop, ça fait mal ! »', MARGIN + 8, 253);

  drawKitPageFooter(doc, 1, 2, 'Découper les deux en-têtes du haut et afficher les repères au mur.');

  // Page 2: 6 cartes-situations de cour à découper
  doc.addPage();
  drawKitPageHeader(
    doc,
    3,
    '6 cartes-situations de cour à découper',
    'À trier en petits groupes ou au tableau (pastille verte = jeu, pastille rouge = ça fait mal)'
  );

  const s3Cards = [
    {
      num: 'Carte 1',
      title: 'Jouer aux super-héros en riant',
      detail: 'Deux enfants courent avec des capes imaginaires sans se toucher et rient tous les deux.',
    },
    {
      num: 'Carte 2',
      title: 'Faire un croche-pied en courant',
      detail: 'Un élève met son pied devant un camarade pour le faire tomber exprès dans la cour.',
    },
    {
      num: 'Carte 3',
      title: 'Un camarade pleure après une bousculade',
      detail: 'L’autre dit « c’était pour rire », mais son camarade a mal au bras et pleure.',
    },
    {
      num: 'Carte 4',
      title: 'Jouer à chat perché sans se pousser',
      detail: 'Tout le monde est d’accord sur les règles et chacun respecte la bulle de l’autre.',
    },
    {
      num: 'Carte 5',
      title: 'Coincer un camarade contre le mur',
      detail: 'Trois élèves bloquent le passage à un camarade qui demande à sortir.',
    },
    {
      num: 'Carte 6',
      title: 'S’arrêter tout de suite au mot « Stop ! »',
      detail: 'Pendant un jeu de ballon, un enfant dit « Stop » : tout le monde s’arrête aussitôt.',
    },
  ];

  const cardW = 86;
  const cardH = 72;
  const gap = 8;
  s3Cards.forEach((card, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cardW + gap);
    const y = 41 + row * (cardH + gap);

    drawCutBox(doc, x, y, cardW, cardH, 4, [255, 255, 255]);

    doc.setFillColor(241, 245, 249);
    doc.roundedRect(x + 5, y + 5, 24, 7.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(card.num, x + 17, y + 10.2, { align: 'center' });

    // Colorable vote circle top right
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.5);
    doc.circle(x + cardW - 11, y + 11, 5.5, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(card.title, cardW - 12);
    doc.text(titleLines, x + 6, y + 25);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(71, 85, 105);
    const descLines = doc.splitTextToSize(card.detail, cardW - 12);
    doc.text(descLines, x + 6, y + 40);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.8);
    doc.setTextColor(100, 116, 139);
    doc.text('Colorier la pastille : vert ou rouge', x + 6, y + cardH - 5.5);
  });

  drawKitPageFooter(doc, 2, 2);
  return doc;
}

function drawFeatherIcon(doc: jsPDF, cx: number, cy: number): void {
  doc.setFillColor(224, 242, 254);
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.6);
  doc.ellipse(cx, cy, 9, 4.5, 'FD');
  doc.line(cx - 10, cy + 2, cx + 9, cy - 1);
  doc.line(cx - 2, cy - 3.5, cx + 1, cy);
  doc.line(cx + 3, cy - 3.5, cx + 5, cy - 0.5);
}

function drawSpikyStarIcon(doc: jsPDF, cx: number, cy: number): void {
  doc.setDrawColor(225, 29, 72);
  doc.setFillColor(255, 228, 230);
  doc.setLineWidth(0.6);
  doc.circle(cx, cy, 6.5, 'FD');
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    doc.line(cx + Math.cos(a) * 6.5, cy + Math.sin(a) * 6.5, cx + Math.cos(a) * 10, cy + Math.sin(a) * 10);
  }
}

function buildS4MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: En-têtes colonnes + repères + 2 bandes vierges
  drawKitPageHeader(
    doc,
    4,
    'En-têtes « Caresse / Pique » & bandes à compléter',
    'À découper pour créer les deux colonnes du tableau et écrire les mots doux de la classe'
  );

  // Header left: Mots qui caressent
  drawCutBox(doc, MARGIN, 42, 86, 62, 4, [240, 249, 255]);
  drawFeatherIcon(doc, MARGIN + 43, 56);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(3, 105, 161);
  doc.text('MOTS QUI CARESSENT', MARGIN + 43, 73, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const cDesc = doc.splitTextToSize(
    'Paroles douces qui encouragent, rassurent et réchauffent le cœur.',
    74
  );
  doc.text(cDesc, MARGIN + 43, 82, { align: 'center' });

  // Header right: Mots qui piquent
  drawCutBox(doc, MARGIN + 94, 42, 86, 62, 4, [255, 241, 242]);
  drawSpikyStarIcon(doc, MARGIN + 137, 56);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(190, 18, 60);
  doc.text('MOTS QUI PIQUENT', MARGIN + 137, 73, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const pDesc = doc.splitTextToSize(
    'Moqueries, surnoms méchants ou paroles qui blessent et restent dans la tête.',
    74
  );
  doc.text(pDesc, MARGIN + 137, 82, { align: 'center' });

  // Classroom reminder box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.5);
  doc.roundedRect(MARGIN, 114, CONTENT_W, 56, 3, 3, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Transformer un mot qui pique en phrase respectueuse', MARGIN + 7, 126);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  const transLines = doc.splitTextToSize(
    'Quand un élève place une bande « mot qui pique », la classe cherche comment dire la même chose sans blesser (ex. au lieu de « T’es trop lent », dire « On t’attend, prends ton temps ! »). Si un mot me blesse, je dis « Stop » et je préviens un adulte.',
    CONTENT_W - 14
  );
  doc.text(transLines, MARGIN + 7, 135);

  // Two blank strips at bottom for class inventions
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(3, 105, 161);
  doc.text('2 bandes-bulles vierges à inventer avec la classe :', MARGIN, 182);

  for (let i = 0; i < 2; i++) {
    const by = 188 + i * 42;
    drawCutBox(doc, MARGIN, by, CONTENT_W, 36, 4, [255, 255, 255]);
    doc.setDrawColor(51, 65, 85);
    doc.setLineWidth(0.45);
    doc.roundedRect(MARGIN + 6, by + 5, CONTENT_W - 12, 26, 7, 7, 'S');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('Mot doux proposé par la classe :', MARGIN + 12, by + 13);
    doc.line(MARGIN + 12, by + 23, MARGIN + CONTENT_W - 12, by + 23);
  }

  drawKitPageFooter(doc, 1, 2);

  // Page 2: 8 grandes bandes-bulles à découper
  doc.addPage();
  drawKitPageHeader(
    doc,
    4,
    '8 bandes-bulles de parole à trier au tableau',
    'À découper, lire à voix haute avec les CP et placer dans la bonne colonne'
  );

  const bubbles = [
    '« Je t’aide à ramasser tes crayons. »',
    '« T’es trop lent ! »',
    '« On partage le ballon ? »',
    '« Bravo, tu as réussi ! »',
    '« T’es nul ! »',
    '« Merci beaucoup ! »',
    '« Personne ne veut de toi ! »',
    '« Ce n’est pas grave, tu peux réessayer. »',
  ];

  const bW = 86;
  const bH = 52;
  const gap = 8;
  bubbles.forEach((quote, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (bW + gap);
    const y = 41 + row * (bH + gap);

    drawCutBox(doc, x, y, bW, bH, 4, [255, 255, 255]);

    doc.setDrawColor(30, 41, 59);
    doc.setFillColor(248, 250, 252);
    doc.setLineWidth(0.55);
    doc.roundedRect(x + 5, y + 6, bW - 10, bH - 16, 7, 7, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    const lines = doc.splitTextToSize(quote, bW - 18);
    const startY = y + 23 - ((lines.length - 1) * 4.5) / 2;
    doc.text(lines, x + bW / 2, startY, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Caresse ou pique ?', x + bW / 2, y + bH - 4, { align: 'center' });
  });

  drawKitPageFooter(doc, 2, 2);
  return doc;
}

function drawOctagon(
  doc: jsPDF,
  cx: number,
  cy: number,
  r: number,
  style: 'S' | 'FD' | 'F'
): void {
  const pts: [number, number][] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 8) + (i * Math.PI) / 4;
    pts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }
  const relLines: number[][] = [];
  for (let i = 1; i < pts.length; i++) {
    relLines.push([pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]);
  }
  relLines.push([pts[0][0] - pts[7][0], pts[0][1] - pts[7][1]]);
  doc.lines(relLines, pts[0][0], pts[0][1], [1, 1], style, true);
}

function drawOpenHandVector(doc: jsPDF, cx: number, cy: number, scale = 1): void {
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(185, 28, 28);
  doc.setLineWidth(0.5);
  // Palm
  doc.roundedRect(cx - 5.5 * scale, cy - 1 * scale, 11 * scale, 10 * scale, 2.5 * scale, 2.5 * scale, 'FD');
  // 4 fingers
  const offsets = [-4.2, -1.5, 1.3, 4.0];
  const heights = [7.5, 9.2, 8.6, 6.8];
  offsets.forEach((ox, idx) => {
    doc.roundedRect(
      cx + (ox - 1.1) * scale,
      cy - heights[idx] * scale,
      2.2 * scale,
      heights[idx] * scale,
      1 * scale,
      1 * scale,
      'FD'
    );
  });
  // Thumb
  doc.roundedRect(cx - 8.2 * scale, cy + 1 * scale, 3.2 * scale, 5.5 * scale, 1 * scale, 1 * scale, 'FD');
}

function buildS5MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: 2 grands panneaux octogonaux STOP à découper
  drawKitPageHeader(
    doc,
    5,
    '2 grands panneaux « STOP ! » à découper',
    'À plier ou coller sur un bâtonnet léger pour l’entraînement calme de la classe'
  );

  [96, 206].forEach((cy) => {
    const cx = 105;
    // Outer dashed cut guide
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.45);
    doc.setLineDashPattern([2.5, 2], 0);
    drawOctagon(doc, cx, cy, 46, 'S');
    resetDash(doc);

    // Red sign
    doc.setFillColor(220, 38, 38);
    doc.setDrawColor(153, 27, 27);
    doc.setLineWidth(0.8);
    drawOctagon(doc, cx, cy, 41, 'FD');

    // White inner rim
    doc.setFillColor(220, 38, 38);
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(1.2);
    drawOctagon(doc, cx, cy, 37.5, 'S');

    drawOpenHandVector(doc, cx, cy - 11, 1.15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(26);
    doc.setTextColor(255, 255, 255);
    doc.text('STOP !', cx, cy + 16, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text('« Je n’aime pas ça »', cx, cy + 25, { align: 'center' });

    // Bottom handle tab
    drawCutBox(doc, cx - 18, cy + 44, 36, 10, 2, [248, 250, 252]);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text('Languette pour tenir', cx, cy + 50.2, { align: 'center' });
  });

  drawKitPageFooter(doc, 1, 2);

  // Page 2: Affiche murale des 4 repères corporels du Stop
  doc.addPage();
  drawKitPageHeader(
    doc,
    5,
    'Affiche murale : Les 4 repères du « STOP ! »',
    'À afficher près du tableau pour rappeler la posture calme et affirmée'
  );

  const cues = [
    {
      num: '1',
      title: 'Les deux pieds au sol',
      text: 'Je pose mes deux pieds bien stables par terre pour rester en équilibre et calme.',
      bg: [240, 249, 255] as [number, number, number],
      border: [14, 165, 233] as [number, number, number],
    },
    {
      num: '2',
      title: 'Le dos droit, tête haute',
      text: 'Je ne baisse pas la tête dans mes chaussures : je me tiens droit avec assurance.',
      bg: [236, 253, 245] as [number, number, number],
      border: [16, 185, 129] as [number, number, number],
    },
    {
      num: '3',
      title: 'Un regard calme et clair',
      text: 'Je regarde la personne calmement et je parle d’une voix posée et ferme, sans crier.',
      bg: [255, 251, 235] as [number, number, number],
      border: [245, 158, 11] as [number, number, number],
    },
    {
      num: '4',
      title: 'La main ouverte devant moi',
      text: 'Je montre ma paume ouverte comme un panneau STOP, jamais pour taper ni pousser.',
      bg: [254, 242, 242] as [number, number, number],
      border: [239, 68, 68] as [number, number, number],
    },
  ];

  const boxW = 86;
  const boxH = 78;
  const gap = 8;
  cues.forEach((cue, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (boxW + gap);
    const y = 42 + row * (boxH + gap);

    doc.setFillColor(cue.bg[0], cue.bg[1], cue.bg[2]);
    doc.setDrawColor(cue.border[0], cue.border[1], cue.border[2]);
    doc.setLineWidth(0.7);
    doc.roundedRect(x, y, boxW, boxH, 4, 4, 'FD');

    doc.setFillColor(cue.border[0], cue.border[1], cue.border[2]);
    doc.circle(x + 15, y + 15, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text(cue.num, x + 15, y + 17.5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(cue.title, boxW - 30);
    doc.text(titleLines, x + 27, y + 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(51, 65, 85);
    const textLines = doc.splitTextToSize(cue.text, boxW - 14);
    doc.text(textLines, x + 7, y + 36);
  });

  // Bottom golden box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.65);
  doc.roundedRect(MARGIN, 214, CONTENT_W, 56, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(185, 28, 28);
  doc.text('La phrase de la classe : « Stop, je n’aime pas ça ! »', PAGE_W / 2, 229, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.8);
  doc.setTextColor(15, 23, 42);
  const stopReminder = doc.splitTextToSize(
    '1. Quand un camarade dit « Stop », je m’arrête tout de suite.\n2. Si l’autre n’écoute pas mon « Stop », je recule, je m’éloigne et je préviens un adulte de l’école.',
    CONTENT_W - 16
  );
  doc.text(stopReminder, MARGIN + 8, 241);

  drawKitPageFooter(doc, 2, 2, 'Affiche murale à conserver près du coin regroupement.');
  return doc;
}

function drawS6TasteCardIllustration(
  doc: jsPDF,
  cx: number,
  cy: number,
  kind: 'pomme' | 'ballon' | 'livre' | 'pinceau' | 'velo' | 'musique'
): void {
  doc.setLineWidth(0.5);
  doc.setDrawColor(30, 41, 59);
  if (kind === 'pomme') {
    doc.setFillColor(239, 68, 68);
    doc.circle(cx - 2.2, cy + 1, 5.5, 'FD');
    doc.circle(cx + 2.2, cy + 1, 5.5, 'FD');
    doc.line(cx, cy - 4.5, cx + 1, cy - 8.5);
    doc.setFillColor(34, 197, 94);
    doc.ellipse(cx + 3.5, cy - 7, 2.8, 1.4, 'FD');
  } else if (kind === 'ballon') {
    doc.setFillColor(255, 255, 255);
    doc.circle(cx, cy, 7.5, 'FD');
    doc.setFillColor(30, 41, 59);
    doc.circle(cx, cy, 2.4, 'F');
    doc.line(cx, cy - 7.5, cx, cy - 2.4);
    doc.line(cx - 7, cy + 2, cx - 2.2, cy + 0.5);
    doc.line(cx + 7, cy + 2, cx + 2.2, cy + 0.5);
  } else if (kind === 'livre') {
    doc.setFillColor(224, 242, 254);
    doc.roundedRect(cx - 8.5, cy - 5.5, 8.5, 11, 1, 1, 'FD');
    doc.roundedRect(cx, cy - 5.5, 8.5, 11, 1, 1, 'FD');
    doc.setDrawColor(2, 132, 199);
    doc.line(cx - 6, cy - 2, cx - 2, cy - 2);
    doc.line(cx - 6, cy + 1, cx - 2, cy + 1);
    doc.line(cx + 2, cy - 2, cx + 6, cy - 2);
    doc.line(cx + 2, cy + 1, cx + 6, cy + 1);
  } else if (kind === 'pinceau') {
    doc.setFillColor(251, 191, 36);
    doc.roundedRect(cx - 8, cy - 1.5, 12, 3, 1, 1, 'FD');
    doc.setFillColor(168, 85, 247);
    doc.triangle(cx + 4, cy - 2.8, cx + 4, cy + 2.8, cx + 10.5, cy, 'FD');
  } else if (kind === 'velo') {
    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.7);
    doc.circle(cx - 6, cy + 3, 4.2, 'S');
    doc.circle(cx + 6, cy + 3, 4.2, 'S');
    doc.line(cx - 6, cy + 3, cx - 1, cy - 3);
    doc.line(cx - 1, cy - 3, cx + 4.5, cy - 3);
    doc.line(cx + 4.5, cy - 3, cx + 6, cy + 3);
    doc.line(cx - 1, cy - 3, cx + 0.5, cy + 3);
  } else {
    doc.setFillColor(217, 70, 239);
    doc.circle(cx - 4, cy + 4, 2.6, 'FD');
    doc.circle(cx + 4, cy + 2.5, 2.6, 'FD');
    doc.setLineWidth(0.75);
    doc.line(cx - 1.5, cy + 4, cx - 1.5, cy - 5.5);
    doc.line(cx + 6.5, cy + 2.5, cx + 6.5, cy - 7);
    doc.line(cx - 1.5, cy - 5.5, cx + 6.5, cy - 7);
  }
}

function buildS6MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: 6 cartes-images + 2 cartes vierges
  drawKitPageHeader(
    doc,
    6,
    'Cartes-images « Qui aime quoi ? »',
    'À découper et montrer devant les deux cercles au sol lors du jeu collectif'
  );

  const items: Array<{
    kind: 'pomme' | 'ballon' | 'livre' | 'pinceau' | 'velo' | 'musique';
    title: string;
    prompt: string;
  }> = [
    { kind: 'pomme', title: 'LA POMME', prompt: '« J’adore croquer une pomme au goûter ! »' },
    { kind: 'ballon', title: 'LE BALLON', prompt: '« J’aime courir et jouer au ballon ! »' },
    { kind: 'livre', title: 'LE LIVRE', prompt: '« J’aime lire des histoires au calme ! »' },
    { kind: 'pinceau', title: 'LE PINCEAU', prompt: '« J’aime dessiner et peindre ! »' },
    { kind: 'velo', title: 'LE VÉLO', prompt: '« J’aime faire du vélo ou de la trottinette ! »' },
    { kind: 'musique', title: 'LA MUSIQUE', prompt: '« J’aime chanter, danser ou écouter de la musique ! »' },
  ];

  const cardW = 86;
  const cardH = 52;
  const gap = 8;
  items.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cardW + gap);
    const y = 41 + row * (cardH + gap);

    drawCutBox(doc, x, y, cardW, cardH, 4, [255, 255, 255]);
    drawS6TasteCardIllustration(doc, x + 20, y + 22, item.kind);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(item.title, x + 36, y + 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(71, 85, 105);
    const promptLines = doc.splitTextToSize(item.prompt, 47.5);
    doc.text(promptLines, x + 36, y + 27);
  });

  // 2 blank taste cards
  [0, 1].forEach((col) => {
    const x = MARGIN + col * (cardW + gap);
    const y = 41 + 3 * (cardH + gap);
    drawCutBox(doc, x, y, cardW, cardH, 4, [248, 250, 252]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(3, 105, 161);
    doc.text('Carte vierge : une passion de la classe', x + cardW / 2, y + 11, { align: 'center' });
    doc.setDrawColor(148, 163, 184);
    doc.roundedRect(x + 8, y + 15, cardW - 16, 25, 2, 2, 'S');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text('Dessin ou mot : ______________________', x + cardW / 2, y + 47, { align: 'center' });
  });

  drawKitPageFooter(doc, 1, 2);

  // Page 2: Bandeaux pour les 2 cercles + Affiche Règle du respect
  doc.addPage();
  drawKitPageHeader(
    doc,
    6,
    'Repères des deux cercles & Règle du respect',
    'À poser devant les deux cercles au sol puis afficher dans la classe'
  );

  // Circle 1 & 2 floor labels
  drawCutBox(doc, MARGIN, 42, 86, 48, 4, [240, 249, 255]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(3, 105, 161);
  doc.text('CERCLE 1', MARGIN + 43, 56, { align: 'center' });
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('« J’aime bien ça ! »', MARGIN + 43, 68, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('À poser près de la première ficelle', MARGIN + 43, 80, { align: 'center' });

  drawCutBox(doc, MARGIN + 94, 42, 86, 48, 4, [254, 243, 199]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(180, 83, 9);
  doc.text('CERCLE 2', MARGIN + 137, 56, { align: 'center' });
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('« Je préfère autre chose ! »', MARGIN + 137, 68, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('À poser près de la deuxième ficelle', MARGIN + 137, 80, { align: 'center' });

  // Classroom Respect Rule Poster
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.75);
  doc.roundedRect(MARGIN, 104, CONTENT_W, 164, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(4, 120, 87);
  doc.text('NOTRE RÈGLE DU RESPECT AU CP', PAGE_W / 2, 124, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Tous pareils, tous différents, tous amis !', PAGE_W / 2, 136, { align: 'center' });

  const s6Rules = [
    {
      title: '1. Zéro moquerie',
      body: 'On ne se moque jamais des lunettes, des cheveux, des vêtements, des goûts ou de la famille d’un camarade.',
    },
    {
      title: '2. Chacun ses goûts',
      body: 'Garçons comme filles peuvent aimer le foot, le dessin, la lecture, la musique ou la cuisine. Aucun goût n’est bizarre.',
    },
    {
      title: '3. Découvrir ensemble',
      body: 'On n’a pas besoin de tout aimer pareil pour jouer ensemble, se respecter et rester de vrais amis.',
    },
    {
      title: '4. Dire « Stop ! »',
      body: 'Si quelqu’un se moque de moi ou d’un ami, je dis « Stop ! » et j’en parle à un adulte de l’école.',
    },
  ];

  s6Rules.forEach((rule, i) => {
    const ry = 148 + i * 28;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(167, 243, 208);
    doc.setLineWidth(0.45);
    doc.roundedRect(MARGIN + 8, ry, CONTENT_W - 16, 24, 3, 3, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(4, 120, 87);
    doc.text(rule.title, MARGIN + 13, ry + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    const wrapped = doc.splitTextToSize(rule.body, CONTENT_W - 26);
    doc.text(wrapped, MARGIN + 13, ry + 14.5);
  });

  drawKitPageFooter(doc, 2, 2, 'Affiche murale à conserver toute l’année dans la classe.');
  return doc;
}

function buildS8MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: Panneau question magique + 2 en-têtes + 2 cartes vierges
  drawKitPageHeader(
    doc,
    8,
    'Question magique & en-têtes de tri au tableau',
    'À afficher pour distinguer l’alerte qui protège d’une petite erreur sans danger'
  );

  // Magic Question Banner
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.75);
  doc.roundedRect(MARGIN, 42, CONTENT_W, 64, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('LA QUESTION MAGIQUE AVANT D’ALLER PARLER À UN ADULTE :', PAGE_W / 2, 55, {
    align: 'center',
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text('« Est-ce que ça protège quelqu’un ? »', PAGE_W / 2, 71, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 41, 59);
  const magicExplain = doc.splitTextToSize(
    'Si la réponse est OUI (quelqu’un a mal, a peur, est bousculé ou rejeté tous les jours), je demande vite de l’aide à un adulte. Ce n’est pas « rapporter » : c’est protéger !',
    CONTENT_W - 18
  );
  doc.text(magicExplain, PAGE_W / 2, 83, { align: 'center' });

  // Two cut-out column headers
  drawCutBox(doc, MARGIN, 118, 86, 56, 4, [236, 253, 245]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(4, 120, 87);
  doc.text('AIDER / PROTÉGER', MARGIN + 43, 134, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text(
    doc.splitTextToSize('Blessure, peur, coups, insultes ou isolement répété : j’alerte un adulte !', 74),
    MARGIN + 43,
    146,
    { align: 'center' }
  );

  drawCutBox(doc, MARGIN + 94, 118, 86, 56, 4, [255, 251, 235]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(180, 83, 9);
  doc.text('FAIRE ATTENTION', MARGIN + 137, 131, { align: 'center' });
  doc.text('PAS UN DANGER', MARGIN + 137, 138, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text(
    doc.splitTextToSize('Personne n’a mal ni peur : on peut le dire gentiment à son camarade.', 74),
    MARGIN + 137,
    148,
    { align: 'center' }
  );

  // Two blank situation cards
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(51, 65, 85);
  doc.text('2 cartes-situations vierges (exemples vécus proposés par la classe) :', MARGIN, 190);
  [0, 1].forEach((col) => {
    const x = MARGIN + col * 94;
    drawCutBox(doc, x, 196, 86, 68, 4, [255, 255, 255]);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('Situation imaginée :', x + 6, 208);
    doc.setDrawColor(203, 213, 225);
    doc.line(x + 6, 224, x + 80, 224);
    doc.line(x + 6, 238, x + 80, 238);
    doc.line(x + 6, 252, x + 80, 252);
  });

  drawKitPageFooter(doc, 1, 2);

  // Page 2: 6 cartes-situations à trier
  doc.addPage();
  drawKitPageHeader(
    doc,
    8,
    '6 cartes-situations à tirer et classer',
    'À lire à voix haute puis voter avec la classe (Vert = Aider/Protéger, Orange = Pas un danger)'
  );

  const s8Cards = [
    {
      num: 'Carte 1',
      title: 'Genou écorché dans la cour',
      detail: 'Un camarade tombe en courant, se fait mal au genou et grimace de douleur.',
    },
    {
      num: 'Carte 2',
      title: 'Bousculade et larmes',
      detail: 'Un élève se fait pousser ou insulter près du banc et commence à pleurer.',
    },
    {
      num: 'Carte 3',
      title: 'Camarade rejeté tous les jours',
      detail: 'Un enfant reste toujours tout seul et les autres lui disent de partir.',
    },
    {
      num: 'Carte 4',
      title: 'Crayon oublié sur la table',
      detail: 'Un camarade a laissé son crayon vert posé sur le bureau sans aucun danger.',
    },
    {
      num: 'Carte 5',
      title: 'Gomme tombée par terre',
      detail: 'La gomme d’un élève a roulé sous sa chaise sans faire exprès.',
    },
    {
      num: 'Carte 6',
      title: 'Menace ou coup dans le rang',
      detail: 'Un élève menace de taper un camarade plus petit pour lui prendre sa place.',
    },
  ];

  const cardW = 86;
  const cardH = 72;
  const gap = 8;
  s8Cards.forEach((card, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cardW + gap);
    const y = 41 + row * (cardH + gap);

    drawCutBox(doc, x, y, cardW, cardH, 4, [255, 255, 255]);
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(x + 5, y + 5, 24, 7.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(card.num, x + 17, y + 10.2, { align: 'center' });

    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.5);
    doc.circle(x + cardW - 11, y + 11, 5.5, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(doc.splitTextToSize(card.title, cardW - 12), x + 6, y + 26);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(doc.splitTextToSize(card.detail, cardW - 12), x + 6, y + 40);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Question magique : ça protège quelqu’un ?', x + 6, y + cardH - 5.5);
  });

  drawKitPageFooter(doc, 2, 2);
  return doc;
}

interface ChainLinkSpec {
  role: string;
  place: string;
  hint: string;
  accent: [number, number, number];
  tint: [number, number, number];
  blank?: boolean;
}

function drawChainLinkCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  item: ChainLinkSpec
): void {
  drawCutBox(doc, x, y, w, h, 6, [255, 255, 255]);

  // Decorative chain loops on left and right edges
  doc.setDrawColor(item.accent[0], item.accent[1], item.accent[2]);
  doc.setLineWidth(0.8);
  doc.circle(x + 7, y + h / 2, 4.5, 'S');
  doc.circle(x + w - 7, y + h / 2, 4.5, 'S');

  // Inner link pill
  doc.setFillColor(item.tint[0], item.tint[1], item.tint[2]);
  doc.setDrawColor(item.accent[0], item.accent[1], item.accent[2]);
  doc.setLineWidth(0.75);
  doc.roundedRect(x + 11, y + 7, w - 22, h - 14, 14, 14, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(item.accent[0], item.accent[1], item.accent[2]);
  const roleLines = doc.splitTextToSize(item.role, w - 34);
  doc.text(roleLines, x + w / 2, y + 24, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  doc.text(item.place, x + w / 2, y + 40, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  doc.text(doc.splitTextToSize(item.hint, w - 34), x + w / 2, y + 49, { align: 'center' });

  // Personalization writing area
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.35);
  doc.roundedRect(x + 16, y + 66, w - 32, 26, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(
    item.blank ? 'Rôle : _____________________' : 'Prénom(s) : _________________',
    x + 20,
    y + 75.5
  );
  doc.text('Lieu repère : _______________', x + 20, y + 86.5);
}

function buildS9MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const page1Links: ChainLinkSpec[] = [
    {
      role: 'Maîtresse / Maître',
      place: 'Dans notre classe',
      hint: 'M’écoute et règle les soucis de la classe.',
      accent: [3, 105, 161],
      tint: [240, 249, 255],
    },
    {
      role: 'ATSEM / AESH',
      place: 'Classe et couloir',
      hint: 'M’accompagne et veille sur mon bien-être.',
      accent: [4, 120, 87],
      tint: [236, 253, 245],
    },
    {
      role: 'Directeur / Directrice',
      place: 'Bureau de direction',
      hint: 'Protège tous les élèves de toute l’école.',
      accent: [109, 40, 217],
      tint: [245, 243, 255],
    },
    {
      role: 'Surveillant / Animateur',
      place: 'Dans la cour de récréation',
      hint: 'Veille sur les jeux et intervient vite dehors.',
      accent: [180, 83, 9],
      tint: [255, 251, 235],
    },
  ];

  const page2Links: ChainLinkSpec[] = [
    {
      role: 'Adulte de la cantine',
      place: 'Au réfectoire',
      hint: 'Aide et rassure pendant le temps du repas.',
      accent: [190, 18, 60],
      tint: [255, 241, 242],
    },
    {
      role: 'Infirmière / Médecin scolaire',
      place: 'À l’infirmerie',
      hint: 'Soigne les bobos et écoute les inquiétudes.',
      accent: [2, 132, 199],
      tint: [240, 249, 255],
    },
    {
      role: 'Autre adulte de confiance',
      place: 'Dans l’école',
      hint: 'Maillon à personnaliser selon notre école.',
      accent: [71, 85, 105],
      tint: [248, 250, 252],
      blank: true,
    },
    {
      role: 'Autre adulte de confiance',
      place: 'À l’école ou à la maison',
      hint: 'Maillon à personnaliser selon notre école.',
      accent: [71, 85, 105],
      tint: [248, 250, 252],
      blank: true,
    },
  ];

  drawKitPageHeader(
    doc,
    9,
    'Maillons de la chaîne des adultes (1/2)',
    'Découper chaque maillon et les accrocher sur une ficelle avec des pinces à linge'
  );
  const w = 86;
  const h = 108;
  const gap = 8;
  page1Links.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    drawChainLinkCard(doc, MARGIN + col * (w + gap), 41 + row * (h + gap), w, h, item);
  });
  drawKitPageFooter(doc, 1, 2);

  doc.addPage();
  drawKitPageHeader(
    doc,
    9,
    'Maillons de la chaîne des adultes (2/2)',
    'À compléter avec les prénoms réels des personnels présents dans votre école'
  );
  page2Links.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    drawChainLinkCard(doc, MARGIN + col * (w + gap), 41 + row * (h + gap), w, h, item);
  });
  drawKitPageFooter(doc, 2, 2);

  return doc;
}

function drawTreePosterVector(doc: jsPDF): void {
  // Ground / grass hill
  doc.setFillColor(187, 247, 208);
  doc.setDrawColor(22, 163, 74);
  doc.setLineWidth(0.6);
  doc.roundedRect(MARGIN + 8, 232, CONTENT_W - 16, 22, 6, 6, 'FD');

  // Trunk
  doc.setFillColor(180, 120, 72);
  doc.setDrawColor(120, 68, 32);
  doc.setLineWidth(0.8);
  doc.roundedRect(94, 152, 22, 86, 4, 4, 'FD');

  // Roots flare
  doc.lines(
    [
      [-14, 12],
      [18, 0],
      [0, -12],
    ],
    94,
    226,
    [1, 1],
    'FD',
    true
  );
  doc.lines(
    [
      [14, 12],
      [-18, 0],
      [0, -12],
    ],
    116,
    226,
    [1, 1],
    'FD',
    true
  );

  // Sweeping branches
  doc.setDrawColor(120, 68, 32);
  doc.setLineWidth(4.5);
  doc.line(105, 162, 58, 122);
  doc.line(105, 154, 105, 98);
  doc.line(105, 162, 152, 122);
  doc.line(82, 142, 46, 148);
  doc.line(128, 142, 164, 148);

  doc.setLineWidth(2.6);
  doc.line(58, 122, 42, 98);
  doc.line(58, 122, 76, 98);
  doc.line(105, 98, 86, 82);
  doc.line(105, 98, 124, 82);
  doc.line(152, 122, 134, 98);
  doc.line(152, 122, 168, 98);

  // Light canopy guide circles so pupils know where to glue their leaves
  doc.setDrawColor(134, 239, 172);
  doc.setLineWidth(0.5);
  doc.setLineDashPattern([2, 2], 0);
  doc.circle(105, 114, 48, 'S');
  doc.circle(64, 126, 26, 'S');
  doc.circle(146, 126, 26, 'S');
  resetDash(doc);
}

function drawLeafOutline(doc: jsPDF, cx: number, cy: number): void {
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(22, 163, 74);
  doc.setLineWidth(0.7);
  doc.ellipse(cx, cy, 34, 15.5, 'FD');
  // Subtle stem on left + delicate perimeter ribs leaving center open for drawing/writing
  doc.line(cx - 38, cy, cx - 34, cy);
  doc.setDrawColor(134, 239, 172);
  doc.setLineWidth(0.45);
  doc.line(cx - 33, cy, cx + 33, cy);
}

function drawHeartOutline(doc: jsPDF, cx: number, cy: number): void {
  doc.setFillColor(255, 241, 242);
  doc.setDrawColor(225, 29, 72);
  doc.setLineWidth(0.75);
  // Smooth bezier heart centered around (cx, cy)
  doc.lines(
    [
      [0, -10, -16, -20, -21, -5],
      [-5, 9, 9, 19, 21, 27],
    ],
    cx,
    cy - 8,
    [1, 1],
    'FD',
    false
  );
  doc.lines(
    [
      [0, -10, 16, -20, 21, -5],
      [5, 9, -9, 19, -21, 27],
    ],
    cx,
    cy - 8,
    [1, 1],
    'FD',
    false
  );
  // Soft inner fill to blend center line cleanly
  doc.setDrawColor(255, 241, 242);
  doc.setLineWidth(1.2);
  doc.line(cx, cy - 8, cx, cy + 17.5);
}

function buildS10MaterialPdf(): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Page 1: Base de l'affiche collective (bannière + tronc & branches)
  drawKitPageHeader(
    doc,
    10,
    'Base de l’affiche : Notre arbre de la gentillesse',
    'À afficher au mur (ou coller sur grand papier kraft) pour accueillir les feuilles des élèves'
  );

  // Banner title
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.7);
  doc.roundedRect(MARGIN, 41, CONTENT_W, 24, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(4, 120, 87);
  doc.text('NOTRE ARBRE DE LA GENTILLESSE', PAGE_W / 2, 52, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text('Classe de CP · Les gestes qui font du bien à toute la classe', PAGE_W / 2, 60, {
    align: 'center',
  });

  // Tree artwork frame
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(MARGIN, 70, CONTENT_W, 192, 4, 4, 'S');
  drawTreePosterVector(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(4, 120, 87);
  doc.text('Colle ici les feuilles et les cœurs de la classe !', PAGE_W / 2, 246, {
    align: 'center',
  });

  drawKitPageFooter(
    doc,
    1,
    2,
    'Astuce : vous pouvez aussi agrandir cette base en A3 ou scotcher 2 feuilles autour du tronc.'
  );

  // Page 2: Planche de 6 feuilles & 2 cœurs à découper
  doc.addPage();
  drawKitPageHeader(
    doc,
    10,
    'Gabarits de feuilles et cœurs à découper',
    'Chaque élève dessine ou écrit un geste gentil avant de le coller sur l’arbre collectif'
  );

  const cellW = 86;
  const cellH = 52;
  const gap = 8;

  for (let idx = 0; idx < 6; idx++) {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = MARGIN + col * (cellW + gap);
    const y = 41 + row * (cellH + gap);

    drawCutBox(doc, x, y, cellW, cellH, 4, [255, 255, 255]);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(4, 120, 87);
    doc.text('Mon geste gentil :', x + cellW / 2, y + 6.5, { align: 'center' });

    drawLeafOutline(doc, x + cellW / 2, y + 25.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text('Prénom : ___________________', x + cellW / 2, y + 47.5, { align: 'center' });
  }

  // Bottom row: 2 hearts
  [0, 1].forEach((col) => {
    const x = MARGIN + col * (cellW + gap);
    const y = 41 + 3 * (cellH + gap);
    drawCutBox(doc, x, y, cellW, cellH, 4, [255, 255, 255]);
    drawHeartOutline(doc, x + cellW / 2, y + 24);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(190, 18, 60);
    doc.text('Mot doux de la classe', x + cellW / 2, y + 22, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text('Prénom : ___________________', x + cellW / 2, y + 48, { align: 'center' });
  });

  drawKitPageFooter(doc, 2, 2, 'Imprimer autant d’exemplaires de cette page 2 que nécessaire selon l’effectif.');
  return doc;
}

export function createSessionMaterialPdfDoc(sessionId: SessionId): jsPDF | null {
  switch (sessionId) {
    case 'seance1':
      return buildS1MaterialPdf();
    case 'seance3':
      return buildS3MaterialPdf();
    case 'seance4':
      return buildS4MaterialPdf();
    case 'seance5':
      return buildS5MaterialPdf();
    case 'seance6':
      return buildS6MaterialPdf();
    case 'seance8':
      return buildS8MaterialPdf();
    case 'seance9':
      return buildS9MaterialPdf();
    case 'seance10':
      return buildS10MaterialPdf();
    default:
      return null;
  }
}

export function downloadSessionMaterialPdf(sessionId: SessionId): string | null {
  const info = PRINTABLE_MATERIALS_BY_SESSION[sessionId];
  const doc = createSessionMaterialPdfDoc(sessionId);
  if (!info || !doc) return null;
  const filename = buildDownloadFilename(info.filenameBase, 'pdf');
  doc.save(filename);
  return filename;
}
