import { jsPDF } from 'jspdf';
import { EMOTIONS, LESSON_PLAN, EmotionId } from '../data/sessionData';
import { BUBBLE_OBSERVATION_SCENES, LESSON_PLAN_S2 } from '../data/session2Data';
import { LESSON_PLAN_S3, S3_OBSERVATION_SCENES } from '../data/session3Data';
import { LESSON_PLAN_S4, S4_SPEECH_BUBBLES } from '../data/session4Data';
import { LESSON_PLAN_S5, S5_WORKSHEET_REFLEXES } from '../data/session5Data';
import { LESSON_PLAN_S6, S6_TASTES } from '../data/session6Data';
import {
  LESSON_PLAN_S7,
  S7_INVITATION_PHRASES,
  S7_WORKSHEET_GESTURES,
} from '../data/session7Data';
import {
  LESSON_PLAN_S8,
  S8_WORKSHEET_SITUATIONS,
} from '../data/session8Data';
import {
  LESSON_PLAN_S9,
  S9_CHAIN_LINKS,
} from '../data/session9Data';
import {
  LESSON_PLAN_S10,
  S10_WORKSHEET_GESTURES,
} from '../data/session10Data';

export const A4_HEIGHT_MM = 297;
export const A4_SAFE_MAX_BOTTOM_MM = 282;

export const WORKSHEET_A4_LAYOUT_BOUNDS = {
  seance1: { headerTop: 10, matchingStartY: 64, matchingStepY: 22, ex2Y: 155, ex3Y: 193, jeRetiensY: 226, jeRetiensH: 36 },
  seance2: { jeRetiensY: 223, jeRetiensH: 38 },
  seance3: { jeRetiensY: 235, jeRetiensH: 34 },
  seance4: { jeRetiensY: 229, jeRetiensH: 34 },
  seance5: { jeRetiensY: 228, jeRetiensH: 32 },
  seance6: { jeRetiensY: 228, jeRetiensH: 34 },
  seance7: { jeRetiensY: 228, jeRetiensH: 34 },
  seance8: { jeRetiensY: 228, jeRetiensH: 34 },
  seance9: { jeRetiensY: 228, jeRetiensH: 34 },
  seance10: { jeRetiensY: 228, jeRetiensH: 34 },
} as const;

export type ExportFormat = 'pdf' | 'png' | 'svg';

export function buildDownloadFilename(baseName: string, format: ExportFormat): string {
  const normalized = baseName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const safeBase = normalized || 'document-cp';
  return `${safeBase}.${format}`;
}

export function formatExportConfirmation(documentLabel: string, format: ExportFormat): string {
  return `${documentLabel} : fichier ${format.toUpperCase()} téléchargé avec succès.`;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function inlineSvgImages(clone: SVGSVGElement): Promise<void> {
  const imageEls = Array.from(clone.querySelectorAll('image'));
  await Promise.all(
    imageEls.map(async (el) => {
      const href = el.getAttribute('href') || el.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (!href || href.startsWith('data:')) return;
      try {
        const response = await fetch(href);
        const blob = await response.blob();
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Erreur lecture image'));
          reader.readAsDataURL(blob);
        });
        el.setAttribute('href', dataUrl);
      } catch {
        // Keep original href if fetch fails
      }
    })
  );
}

/**
 * Rasterizes an SVG element to a high-resolution white-background PNG data URL
 */
export async function svgElementToPngDataUrl(
  svgElement: SVGSVGElement,
  widthPx: number = 1654,
  heightPx: number = 2339
): Promise<string> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(widthPx));
  clone.setAttribute('height', String(heightPx));
  await inlineSvgImages(clone);

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Impossible de charger le SVG pour export.'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = widthPx;
    canvas.height = heightPx;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contexte canvas indisponible.');
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, widthPx, heightPx);
    ctx.drawImage(img, 0, 0, widthPx, heightPx);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function downloadColoringSvg(svgElement: SVGSVGElement, baseName: string): Promise<string> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  await inlineSvgImages(clone);
  const serializer = new XMLSerializer();
  const source = '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(clone);
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const filename = buildDownloadFilename(baseName, 'svg');
  triggerBlobDownload(blob, filename);
  return filename;
}

export async function downloadColoringPng(svgElement: SVGSVGElement, baseName: string): Promise<string> {
  const dataUrl = await svgElementToPngDataUrl(svgElement, 1654, 2339);
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const filename = buildDownloadFilename(baseName, 'png');
  triggerBlobDownload(blob, filename);
  return filename;
}

export async function downloadColoringPdf(svgElement: SVGSVGElement, baseName: string): Promise<string> {
  const dataUrl = await svgElementToPngDataUrl(svgElement, 1654, 2339);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  doc.addImage(dataUrl, 'PNG', 0, 0, 210, 297);
  const filename = buildDownloadFilename(baseName, 'pdf');
  doc.save(filename);
  return filename;
}

/**
 * Draws a crisp vector emotion face in jsPDF for the Trace Ecrite PDF
 */
function drawPdfEmotionFace(doc: jsPDF, cx: number, cy: number, r: number, id: EmotionId): void {
  const fills: Record<EmotionId, [number, number, number]> = {
    joie: [254, 243, 199],
    tristesse: [224, 242, 254],
    colere: [254, 226, 226],
    peur: [237, 233, 254],
  };
  const [fr, fg, fb] = fills[id];
  doc.setFillColor(fr, fg, fb);
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.5);
  doc.circle(cx, cy, r, 'FD');

  doc.setFillColor(30, 41, 59);
  if (id === 'peur') {
    doc.setFillColor(255, 255, 255);
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.17, 'FD');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.17, 'FD');
    doc.setFillColor(30, 41, 59);
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.06, 'F');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.06, 'F');
  } else {
    doc.circle(cx - r * 0.34, cy - r * 0.14, r * 0.09, 'F');
    doc.circle(cx + r * 0.34, cy - r * 0.14, r * 0.09, 'F');
  }

  doc.setLineWidth(0.55);
  if (id === 'joie') {
    // Smile curve
    doc.lines([[r * 0.36, r * 0.28, r * 0.72, 0, r * 0.72, 0]], cx - r * 0.36, cy + r * 0.18, [1, 1], 'S');
  } else if (id === 'tristesse') {
    // Sad mouth
    doc.lines([[r * 0.32, -r * 0.24, r * 0.64, 0, r * 0.64, 0]], cx - r * 0.32, cy + r * 0.42, [1, 1], 'S');
    // Tear drop
    doc.setFillColor(56, 189, 248);
    doc.circle(cx + r * 0.45, cy + r * 0.08, r * 0.08, 'F');
  } else if (id === 'colere') {
    // Angry eyebrows
    doc.line(cx - r * 0.5, cy - r * 0.38, cx - r * 0.15, cy - r * 0.25);
    doc.line(cx + r * 0.5, cy - r * 0.38, cx + r * 0.15, cy - r * 0.25);
    // Tense mouth
    doc.lines([[r * 0.32, -r * 0.18, r * 0.64, 0, r * 0.64, 0]], cx - r * 0.32, cy + r * 0.4, [1, 1], 'S');
  } else {
    // Raised eyebrows
    doc.line(cx - r * 0.52, cy - r * 0.36, cx - r * 0.18, cy - r * 0.42);
    doc.line(cx + r * 0.18, cy - r * 0.42, cx + r * 0.52, cy - r * 0.36);
    // O mouth
    doc.setFillColor(30, 41, 59);
    doc.ellipse(cx, cy + r * 0.35, r * 0.14, r * 0.18, 'S');
  }
}

function drawPdfWeatherIcon(doc: jsPDF, cx: number, cy: number, size: number, id: EmotionId): void {
  doc.setLineWidth(0.45);
  doc.setDrawColor(30, 41, 59);
  if (id === 'joie') {
    doc.setFillColor(251, 191, 36);
    doc.circle(cx, cy, size * 0.42, 'FD');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      doc.line(
        cx + Math.cos(a) * size * 0.55,
        cy + Math.sin(a) * size * 0.55,
        cx + Math.cos(a) * size * 0.78,
        cy + Math.sin(a) * size * 0.78
      );
    }
  } else if (id === 'tristesse') {
    doc.setFillColor(224, 242, 254);
    doc.roundedRect(cx - size * 0.65, cy - size * 0.35, size * 1.3, size * 0.55, 2.5, 2.5, 'FD');
    doc.setDrawColor(2, 132, 199);
    doc.line(cx - size * 0.35, cy + size * 0.35, cx - size * 0.42, cy + size * 0.65);
    doc.line(cx, cy + size * 0.35, cx - size * 0.07, cy + size * 0.65);
    doc.line(cx + size * 0.35, cy + size * 0.35, cx + size * 0.28, cy + size * 0.65);
  } else if (id === 'colere') {
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(cx - size * 0.65, cy - size * 0.42, size * 1.3, size * 0.52, 2.5, 2.5, 'FD');
    doc.setFillColor(239, 68, 68);
    doc.triangle(
      cx + size * 0.05,
      cy + size * 0.1,
      cx - size * 0.2,
      cy + size * 0.45,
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
      cy + size * 0.78,
      'FD'
    );
  } else {
    doc.setDrawColor(109, 40, 217);
    doc.setLineWidth(0.7);
    doc.line(cx - size * 0.6, cy - size * 0.28, cx + size * 0.45, cy - size * 0.28);
    doc.line(cx - size * 0.45, cy, cx + size * 0.65, cy);
    doc.line(cx - size * 0.55, cy + size * 0.28, cx + size * 0.35, cy + size * 0.28);
  }
}

export function downloadWorksheetPdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s1Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance1;

  // Header metadata & Prénom / Date
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, s1Layout.headerTop, contentWidth, 21, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 1', margin + 5, s1Layout.headerTop + 6.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, s1Layout.headerTop + 15.5);
  doc.text('Date : _____________________', margin + 108, s1Layout.headerTop + 15.5);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(3, 105, 161);
  doc.text('La météo de mes émotions', pageWidth / 2, 41, { align: 'center' });

  // Section 1: Matching exercise
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Je relie chaque visage au bon mot et à sa météo.', margin, 51);

  const matchingRows: { faceId: EmotionId; word: string; weatherId: EmotionId }[] = [
    { faceId: 'joie', word: 'LA TRISTESSE', weatherId: 'colere' },
    { faceId: 'tristesse', word: 'LA PEUR', weatherId: 'joie' },
    { faceId: 'colere', word: 'LA JOIE', weatherId: 'peur' },
    { faceId: 'peur', word: 'LA COLÈRE', weatherId: 'tristesse' },
  ];

  let y = s1Layout.matchingStartY;
  matchingRows.forEach((row) => {
    drawPdfEmotionFace(doc, margin + 18, y, 8.2, row.faceId);
    // Dot left
    doc.setFillColor(15, 23, 42);
    doc.circle(margin + 36, y, 1.3, 'F');

    // Middle word box + dots
    doc.circle(margin + 66, y, 1.3, 'F');
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.35);
    doc.roundedRect(margin + 72, y - 5.5, 46, 11, 2, 2, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(row.word, margin + 95, y + 1.3, { align: 'center' });
    doc.setFillColor(15, 23, 42);
    doc.circle(margin + 124, y, 1.3, 'F');

    // Right weather dot + icon
    doc.circle(margin + 146, y, 1.3, 'F');
    drawPdfWeatherIcon(doc, margin + 166, y, 8.5, row.weatherId);

    y += s1Layout.matchingStepY;
  });

  // Section 2: Check today's weather & CP writing lines
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Aujourd’hui, quelle est ma météo ? Je coche une case.', margin, s1Layout.ex2Y - 6);

  const cardY = s1Layout.ex2Y;
  const colW = contentWidth / 4 - 2;
  EMOTIONS.forEach((emo, idx) => {
    const x = margin + idx * (colW + 2.6);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, cardY, colW, 21, 2, 2, 'S');
    // Checkbox
    doc.rect(x + 3.5, cardY + 3.5, 4.8, 4.8, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(emo.label, x + 10.5, cardY + 7.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(emo.weatherName, x + 3.5, cardY + 16);
  });

  // Section 3: CP writing practice
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('3. J’écris un mot d’émotion en m’appliquant :', margin, s1Layout.ex3Y - 6);

  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = s1Layout.ex3Y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('la joie   ·   la peur   ·   je parle à un adulte', margin + 3, s1Layout.ex3Y + 4.3);

  // Section 4: Je retiens box (guaranteed <= 262mm on A4 297mm)
  const keepY = s1Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s1Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const keepText = doc.splitTextToSize(
    'Toutes les émotions sont normales. J’ai le droit d’être en colère ou triste, mais je n’ai jamais le droit de taper ni de blesser avec des mots. Si quelque chose ne va pas, j’ose parler à un adulte.',
    contentWidth - 12
  );
  doc.text(keepText, margin + 6, keepY + 15);

  const filename = buildDownloadFilename('trace-ecrite-cp-meteo-emotions', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanPdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  // Header
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN.headerMeta} · Durée : ${LESSON_PLAN.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  // Déroulé
  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-meteo-emotions', 'pdf');
  doc.save(filename);
  return filename;
}

function drawPdfBubbleMiniScene(doc: jsPDF, x: number, y: number, w: number, h: number, kind: 'calin' | 'pousser' | 'distance'): void {
  doc.setDrawColor(148, 163, 184);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(x, y, w, h, 3, 3, 'FD');

  const cy = y + h * 0.45;
  const cx1 = x + w * 0.32;
  const cx2 = x + w * 0.68;

  if (kind === 'calin') {
    doc.setDrawColor(14, 165, 233);
    doc.setLineWidth(0.5);
    doc.circle(cx1, cy, 8, 'S');
    doc.circle(cx2, cy, 8, 'S');
    doc.setFillColor(253, 230, 138);
    doc.setDrawColor(30, 41, 59);
    doc.circle(cx1, cy - 1, 3.5, 'FD');
    doc.circle(cx2, cy - 1, 3.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(3, 105, 161);
    doc.text('« Tu veux bien ? »', x + w / 2, y + 7, { align: 'center' });
  } else if (kind === 'pousser') {
    doc.setDrawColor(239, 68, 68);
    doc.setLineWidth(0.5);
    doc.circle(x + w * 0.48, cy, 9, 'S');
    doc.setFillColor(254, 202, 202);
    doc.setDrawColor(30, 41, 59);
    doc.circle(x + w * 0.43, cy, 3.5, 'FD');
    doc.circle(x + w * 0.56, cy, 3.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(185, 28, 28);
    doc.text('Bousculade !', x + w / 2, y + 7, { align: 'center' });
  } else {
    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.5);
    doc.circle(x + w * 0.28, cy, 8.5, 'S');
    doc.circle(x + w * 0.72, cy, 8.5, 'S');
    doc.setFillColor(209, 250, 229);
    doc.setDrawColor(30, 41, 59);
    doc.circle(x + w * 0.28, cy - 1, 3.5, 'FD');
    doc.circle(x + w * 0.72, cy - 1, 3.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(4, 120, 87);
    doc.text('Jeu calme', x + w / 2, y + 7, { align: 'center' });
  }
}

export function downloadWorksheetS2Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 2', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Dans ma bulle', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Green/Red circle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. J’entoure en VERT quand la bulle est respectée et en ROUGE quand elle est envahie.',
    contentWidth
  );
  doc.text(ex1Title, margin, 60);

  const cardW = (contentWidth - 8) / 3;
  const kinds: ('calin' | 'pousser' | 'distance')[] = ['calin', 'pousser', 'distance'];
  BUBBLE_OBSERVATION_SCENES.forEach((scene, idx) => {
    const cx = margin + idx * (cardW + 4);
    drawPdfBubbleMiniScene(doc, cx, 72, cardW, 44, kinds[idx]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    const labelLines = doc.splitTextToSize(scene.title, cardW - 4);
    doc.text(labelLines, cx + cardW / 2, 105, { align: 'center' });
  });

  // Exercise 2: Fill in the blank sentence
  let y = 128;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète la phrase avec les mots :   bulle   ·   accord', margin, y);

  y += 10;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Personne ne touche mon corps sans mon ______________________ .', margin + 6, y + 9);
  doc.text('Si quelqu’un s’approche trop près, je protège ma __________________ .', margin + 6, y + 19);

  // Exercise 3: Wide CP writing line
  y += 34;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 7;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Recule, tu es dans ma bulle.', margin, y);
  y += 6;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 15;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 6, margin + contentWidth, lineY + 6);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 9, margin + contentWidth, lineY + 9);
  }

  // Je retiens box
  y += 38;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 38, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Chacun a sa bulle invisible autour de son corps. Mon corps m’appartient : je peux dire « Recule s’il te plaît » avec la main ouverte. Je demande toujours l’accord des autres et j’accepte quand on me dit non.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, y + 15);

  const filename = buildDownloadFilename('trace-ecrite-cp-dans-ma-bulle', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS2Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S2.headerMeta} · Durée : ${LESSON_PLAN_S2.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S2.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S2.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S2.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S2.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S2.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S2.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S2.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-dans-ma-bulle', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS3Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 3', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Pour de vrai ou pour de faux ?', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Color dot green or red
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Je colorie la pastille en VERT si c’est un jeu sans danger, ou en ROUGE si ça fait mal.',
    contentWidth
  );
  doc.text(ex1Title, margin, 60);

  let y = 74;
  S3_OBSERVATION_SCENES.forEach((scene) => {
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, 20, 3, 3, 'FD');

    // Empty circle dot to color
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.6);
    doc.circle(margin + 10, y + 10, 5.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(scene.title, margin + 20, y + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(71, 85, 105);
    doc.text(scene.description, margin + 20, y + 15);

    y += 24;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète la phrase avec les mots :   mal   ·   deux', margin, y);

  y += 8;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Un vrai jeu rend content à ______________________ .', margin + 6, y + 9);
  doc.text('Si ça fait ______________________ ou peur, ce n’est plus un jeu.', margin + 6, y + 19);

  // Exercise 3: Wide CP writing line
  y += 32;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Stop, ça fait mal !', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 14;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 6, margin + contentWidth, lineY + 6);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 9, margin + contentWidth, lineY + 9);
  }

  // Je retiens box
  y += 34;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 34, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Un jeu est réussi quand tout le monde est d’accord et rit ensemble. Dès que quelqu’un a mal, a peur ou dit « Stop », on s’arrête tout de suite. « C’était pour rire » n’est pas une excuse.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, y + 15);

  const filename = buildDownloadFilename('trace-ecrite-cp-pour-de-vrai-ou-pour-de-faux', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS3Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S3.headerMeta} · Durée : ${LESSON_PLAN_S3.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S3.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S3.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S3.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S3.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S3.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S3.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S3.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-pour-de-vrai-ou-pour-de-faux', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS4Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 4', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(3, 105, 161);
  doc.text('Les mots qui caressent, les mots qui piquent', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Color speech bubbles
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Je colorie la bulle en BLEU ou VERT si le mot caresse, ou en ROSE ou ORANGE s’il pique.',
    contentWidth
  );
  doc.text(ex1Title, margin, 60);

  let y = 74;
  S4_SPEECH_BUBBLES.forEach((bubble) => {
    doc.setDrawColor(30, 41, 59);
    doc.setFillColor(255, 255, 255);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin + 6, y, contentWidth - 12, 17, 6, 6, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(bubble.quote, pageWidth / 2, y + 10.5, { align: 'center' });

    y += 22;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   doux   ·   mal', margin, y);

  y += 8;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Les mots ______________________ font sourire et réchauffent le cœur.', margin + 6, y + 9);
  doc.text('Les mots qui piquent font ______________________ à l’intérieur.', margin + 6, y + 19);

  // Exercise 3: Wide CP writing lines
  y += 32;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris une phrase douce de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Merci ! Tu veux jouer ?', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 14;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 6, margin + contentWidth, lineY + 6);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 9, margin + contentWidth, lineY + 9);
  }

  // Je retiens box
  y += 34;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 34, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Les mots ont un grand pouvoir : certains caressent et font grandir, d’autres piquent et restent dans la tête. Si un mot me blesse, je dis « Stop » et j’en parle à un adulte.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, y + 15);

  const filename = buildDownloadFilename('trace-ecrite-cp-mots-qui-caressent-mots-qui-piquent', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS4Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S4.headerMeta} · Durée : ${LESSON_PLAN_S4.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S4.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S4.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S4.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S4.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S4.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S4.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S4.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-mots-qui-caressent-mots-qui-piquent', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS5Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 5', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Dire « Stop ! »', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Check good reflexes vs cross out bad ones
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Je coche les bons réflexes du « Stop » et je barre ce qu’il ne faut pas faire.',
    contentWidth
  );
  doc.text(ex1Title, margin, 60);

  let y = 70;
  S5_WORKSHEET_REFLEXES.forEach((item) => {
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, 12.5, 2.5, 2.5, 'FD');

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.45);
    doc.rect(margin + 5, y + 3.2, 6, 6, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(item.label, margin + 15, y + 8);

    y += 15;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   droit   ·   ferme', margin, y);

  y += 7;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 23, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('Pour dire « Stop », je me tiens ______________________ .', margin + 6, y + 8.5);
  doc.text('J’utilise une voix calme et ______________________ .', margin + 6, y + 18);

  // Exercise 3: Wide CP writing lines
  y += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase du « Stop » en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Stop, je n’aime pas ça !', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  y += 31;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 32, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.3);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Pour poser une limite, je me tiens droit, je tends ma main ouverte et je dis « Stop ! » avec une voix ferme, sans frapper. Si l’autre n’écoute pas, je m’éloigne et je préviens un adulte.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, y + 14.5);

  const filename = buildDownloadFilename('trace-ecrite-cp-dire-stop', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS5Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S5.headerMeta} · Durée : ${LESSON_PLAN_S5.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S5.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S5.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S5.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S5.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S5.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S5.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S5.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-dire-stop', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS6Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s6Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance6;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 6', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Le droit à la différence', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Link each friend to their tastes
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Deux amis aiment des choses différentes : je relie ou j’entoure en BLEU les goûts de Léo et en VERT ceux de Maya.',
    contentWidth
  );
  doc.text(ex1Title, margin, 59);

  let y = 74;
  S6_TASTES.forEach((taste) => {
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, 14, 2.5, 2.5, 'FD');

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.45);
    doc.circle(margin + 9, y + 7, 4.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(taste.label, margin + 18, y + 8.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(`(${taste.friend})`, margin + contentWidth - 6, y + 8.5, { align: 'right' });

    y += 17;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   amis   ·   moquer', margin, y);

  y += 7;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 23, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('On peut aimer des jeux différents et rester ______________________ .', margin + 6, y + 8.5);
  doc.text('On n’a jamais le droit de se ______________________ d’une différence.', margin + 6, y + 18);

  // Exercise 3: Wide CP writing lines
  y += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Tous différents, tous amis !', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  const keepY = s6Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s6Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.3);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Chacun a le droit d’être soi-même et d’avoir ses propres goûts. On ne se moque jamais d’un camarade : nos différences rendent la classe plus riche et plus joyeuse.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, keepY + 15);

  const filename = buildDownloadFilename('trace-ecrite-cp-droit-a-la-difference', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS6Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S6.headerMeta} · Durée : ${LESSON_PLAN_S6.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S6.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S6.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S6.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S6.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S6.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S6.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S6.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-droit-a-la-difference', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS7Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s7Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance7;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 7', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Tout seul dans la cour', pageWidth / 2, 47, { align: 'center' });

  // Exercise 1: Circle good invitation phrase + check welcoming gestures
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(
    '1. J’entoure la bonne phrase d’invitation et je coche les bons gestes d’accueil.',
    margin,
    57
  );

  // Part A: 2 invitation phrase boxes side-by-side
  const phraseW = (contentWidth - 6) / 2;
  S7_INVITATION_PHRASES.forEach((phrase, idx) => {
    const px = margin + idx * (phraseW + 6);
    doc.setDrawColor(148, 163, 184);
    doc.setFillColor(240, 249, 255);
    doc.roundedRect(px, 61, phraseW, 13, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(phrase.label, px + phraseW / 2, 69, { align: 'center' });
  });

  // Part B: 4 welcoming gesture checkboxes
  let y = 78;
  S7_WORKSHEET_GESTURES.forEach((gesture) => {
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, 11, 2.5, 2.5, 'FD');

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.45);
    doc.rect(margin + 5, y + 2.7, 5.5, 5.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(gesture.label, margin + 14.5, y + 7);

    y += 13;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   inviter   ·   place', margin, y);

  y += 6.5;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 22, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('Je peux ______________________ un camarade seul à jouer.', margin + 6, y + 8.5);
  doc.text('Je lui fais une ______________________ dans le jeu.', margin + 6, y + 17.5);

  // Exercise 3: Wide CP writing lines
  y += 29;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase d’accueil en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Tu veux jouer avec nous ?', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  const keepY = s7Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s7Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Dans la cour, si je vois un camarade tout seul qui voudrait jouer, je l’invite avec le sourire : « Tu veux jouer avec nous ? ». S’il préfère rester au calme, je le respecte. Si un enfant est toujours rejeté, j’en parle à un adulte.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, keepY + 14.5);

  const filename = buildDownloadFilename('trace-ecrite-cp-tout-seul-dans-la-cour', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS7Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S7.headerMeta} · Durée : ${LESSON_PLAN_S7.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S7.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S7.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S7.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S7.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S7.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S7.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S7.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-tout-seul-dans-la-cour', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS8Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s8Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance8;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 8', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Rapporter ou demander de l’aide ?', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Check or color green situations needing help to protect
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Je coche ou colorie en VERT les situations où l’on demande de l’aide pour protéger un camarade.',
    contentWidth
  );
  doc.text(ex1Title, margin, 58);

  let y = 70;
  S8_WORKSHEET_SITUATIONS.forEach((sit) => {
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, 12, 2.5, 2.5, 'FD');

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.45);
    doc.rect(margin + 5, y + 3.2, 5.5, 5.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(sit.label, margin + 14.5, y + 7.5);

    y += 14.5;
  });

  // Exercise 2: Fill in the blank sentence
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   aide   ·   protéger', margin, y);

  y += 6.5;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 22, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('Quand quelqu’un a mal ou a peur, je demande de l’______________________ .', margin + 6, y + 8.5);
  doc.text('Parler à un adulte pour ______________________ n’est jamais « rapporter ».', margin + 6, y + 17.5);

  // Exercise 3: Wide CP writing lines
  y += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Je demande de l’aide pour protéger.', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  const keepY = s8Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s8Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Je me pose la question magique : « Est-ce que ça protège quelqu’un ? ». Demander de l’aide à un adulte quand quelqu’un a mal, a peur ou est rejeté n’est jamais être rapporteur : c’est un geste courageux pour protéger.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, keepY + 14.5);

  const filename = buildDownloadFilename('trace-ecrite-cp-rapporter-ou-demander-de-l-aide', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS8Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S8.headerMeta} · Durée : ${LESSON_PLAN_S8.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S8.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S8.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S8.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S8.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S8.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S8.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S8.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-rapporter-ou-demander-de-l-aide', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS9Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s9Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance9;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 9', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('La chaîne des adultes', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Color / link the trusted adults chain links
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. Je colorie et je relie les maillons des adultes de confiance de mon école :',
    contentWidth
  );
  doc.text(ex1Title, margin, 58);

  const colGap = 6;
  const colW = (contentWidth - colGap) / 2;
  const cardH = 18;
  const rowGap = 5;
  const gridStartY = 67;

  // Subtle horizontal chain connector between left & right links on each row
  doc.setDrawColor(125, 211, 252);
  doc.setLineWidth(0.7);
  doc.line(margin + colW, gridStartY + cardH / 2, margin + colW + colGap, gridStartY + cardH / 2);
  doc.line(
    margin + colW,
    gridStartY + cardH + rowGap + cardH / 2,
    margin + colW + colGap,
    gridStartY + cardH + rowGap + cardH / 2
  );

  S9_CHAIN_LINKS.forEach((link, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + col * (colW + colGap);
    const cy = gridStartY + row * (cardH + rowGap);

    doc.setDrawColor(56, 189, 248);
    doc.setFillColor(248, 250, 252);
    doc.setLineWidth(0.5);
    doc.roundedRect(cx, cy, colW, cardH, 8, 8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(link.roleLabel, cx + 6, cy + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    doc.text(link.placeHint, cx + 6, cy + 13.5);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.45);
    doc.circle(cx + colW - 8, cy + cardH / 2, 3.2, 'FD');
  });

  // Exercise 2: Fill in the blank sentence
  let y = 120;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   chaîne   ·   confiance', margin, y);

  y += 6.5;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentWidth, 22, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('À l’école, les adultes forment une ______________________ pour m’aider.', margin + 6, y + 8.5);
  doc.text('Je peux parler à un adulte de ______________________ quand j’ai un souci.', margin + 6, y + 17.5);

  // Exercise 3: Wide CP writing lines
  y += 33;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Je parle à un adulte de l’école.', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  const keepY = s9Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s9Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'À l’école, plusieurs adultes de confiance sont là pour m’écouter et me protéger : en classe, dans la cour, à la cantine et à la direction. Si l’un est occupé, je vais voir un autre maillon et j’en parle aussi à la maison.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, keepY + 14.5);

  const filename = buildDownloadFilename('trace-ecrite-cp-la-chaine-des-adultes', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS9Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S9.headerMeta} · Durée : ${LESSON_PLAN_S9.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S9.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S9.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S9.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S9.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S9.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S9.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S9.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-la-chaine-des-adultes', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadWorksheetS10Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const s10Layout = WORKSHEET_A4_LAYOUT_BOUNDS.seance10;

  // Header box
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, 12, contentWidth, 24, 3, 3, 'S');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('CP · Vivre-ensemble (pHARe / EMC) · Séance 10', margin + 5, 19);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Prénom : ____________________________', margin + 5, 29);
  doc.text('Date : _____________________', margin + 108, 29);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(3, 105, 161);
  doc.text('Notre arbre de la gentillesse', pageWidth / 2, 48, { align: 'center' });

  // Exercise 1: Circle or color kind gestures (aider, partager, inviter)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  const ex1Title = doc.splitTextToSize(
    '1. J’entoure ou je colorie les gestes qui font grandir notre arbre de la gentillesse :',
    contentWidth
  );
  doc.text(ex1Title, margin, 58);

  const colGap = 6;
  const colW = (contentWidth - colGap) / 2;
  const cardH = 20;
  const rowGap = 5;
  const gridStartY = 67;

  S10_WORKSHEET_GESTURES.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + col * (colW + colGap);
    const cy = gridStartY + row * (cardH + rowGap);

    doc.setDrawColor(148, 163, 184);
    doc.setFillColor(248, 250, 252);
    doc.setLineWidth(0.45);
    doc.roundedRect(cx, cy, colW, cardH, 3.5, 3.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(15, 23, 42);
    doc.text(item.label, cx + 5, cy + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    const detailLines = doc.splitTextToSize(item.detail, colW - 18);
    doc.text(detailLines, cx + 5, cy + 13);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.45);
    doc.circle(cx + colW - 7.5, cy + cardH / 2, 3.2, 'FD');
  });

  // Exercise 2: Fill in the blank sentence
  let y = 123;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Je complète les phrases avec les mots :   gentil   ·   arbre', margin, y);

  y += 6.5;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentWidth, 22, 3, 3, 'S');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  doc.setTextColor(15, 23, 42);
  doc.text('Chaque jour, je peux faire un petit geste ______________________ .', margin + 6, y + 8.5);
  doc.text('Ce geste aide à faire pousser l’______________________ de notre classe.', margin + 6, y + 17.5);

  // Exercise 3: Wide CP writing lines
  y += 32.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. J’écris la phrase de la classe en m’appliquant :', margin, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Modèle : Un geste gentil fait du bien à la classe.', margin, y);
  y += 5;
  for (let lineIdx = 0; lineIdx < 2; lineIdx++) {
    const lineY = y + lineIdx * 13;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY, margin + contentWidth, lineY);
    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(0.5);
    doc.line(margin, lineY + 5.5, margin + contentWidth, lineY + 5.5);
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(margin, lineY + 8.5, margin + contentWidth, lineY + 8.5);
  }

  // Je retiens box
  const keepY = s10Layout.jeRetiensY;
  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(14, 165, 233);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, keepY, contentWidth, s10Layout.jeRetiensH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(3, 105, 161);
  doc.text('Je retiens', margin + 6, keepY + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(15, 23, 42);
  const keepLines = doc.splitTextToSize(
    'Ensemble, chaque petit geste qui aide, partage ou invite fait grandir notre arbre de la gentillesse. En respectant les émotions, les bulles et les différences, nous faisons de notre classe un endroit sûr et joyeux.',
    contentWidth - 12
  );
  doc.text(keepLines, margin + 6, keepY + 14.5);

  const filename = buildDownloadFilename('trace-ecrite-cp-notre-arbre-de-la-gentillesse', 'pdf');
  doc.save(filename);
  return filename;
}

export function downloadLessonPlanS10Pdf(): string {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  };

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${LESSON_PLAN_S10.headerMeta} · Durée : ${LESSON_PLAN_S10.durationTotal}`, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(LESSON_PLAN_S10.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 3;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 7;

  const addBulletSection = (heading: string, items: string[]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(3, 105, 161);
    doc.text(heading, margin, y);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    items.forEach((item) => {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 4);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.6 + 1.5;
    });
    y += 3;
  };

  addBulletSection('Objectifs pédagogiques', LESSON_PLAN_S10.objectives);
  addBulletSection('Compétences visées (EMC / pHARe)', LESSON_PLAN_S10.competencies);
  addBulletSection(
    'Matériel de classe simple et économique',
    LESSON_PLAN_S10.materials.map((m) => `${m.name} — ${m.detail}`)
  );

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(3, 105, 161);
  doc.text('Déroulé détaillé de la séance (45 min)', margin, y);
  y += 6;

  LESSON_PLAN_S10.phases.forEach((phase) => {
    const teacherLines = doc.splitTextToSize(`Enseignant : ${phase.teacherActions}`, contentWidth - 8);
    const studentLines = doc.splitTextToSize(`Élèves : ${phase.studentActions}`, contentWidth - 8);
    const boxH = 11 + (teacherLines.length + studentLines.length) * 4.5 + 4;
    ensureSpace(boxH + 4);

    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${phase.stepNumber}. ${phase.title}`, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${phase.duration} · ${phase.modality}`, margin + contentWidth - 4, y + 6, { align: 'right' });

    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(teacherLines, margin + 4, y + 12);
    doc.text(studentLines, margin + 4, y + 12 + teacherLines.length * 4.5 + 1);

    y += boxH + 4;
  });

  y += 2;
  addBulletSection('Posture enseignante et points de vigilance', LESSON_PLAN_S10.postureAndVigilance);
  addBulletSection('Prolongements en classe', LESSON_PLAN_S10.extensions);

  const filename = buildDownloadFilename('fiche-pedagogique-cp-notre-arbre-de-la-gentillesse', 'pdf');
  doc.save(filename);
  return filename;
}




