import test from 'node:test';
import assert from 'node:assert/strict';
import {
  A4_SAFE_MAX_BOTTOM_MM,
  buildDownloadFilename,
  formatExportConfirmation,
  WORKSHEET_A4_LAYOUT_BOUNDS,
} from './exportHelpers';
import { PRINTABLE_MATERIALS_BY_SESSION } from '../data/printableMaterials';
import { createSessionMaterialPdfDoc, hasPrintableMaterial } from './materialPdfHelpers';
import type { SessionId } from '../components/LandingView';

test('buildDownloadFilename normalizes accents and spaces into clean relative filenames', () => {
  assert.equal(
    buildDownloadFilename('Fiche pédagogique CP — Météo des émotions', 'pdf'),
    'fiche-pedagogique-cp-meteo-des-emotions.pdf'
  );
  assert.equal(
    buildDownloadFilename('Dessin à colorier (CP)', 'png'),
    'dessin-a-colorier-cp.png'
  );
  assert.equal(buildDownloadFilename('   ', 'svg'), 'document-cp.svg');
});

test('formatExportConfirmation returns a clear user-facing confirmation string', () => {
  assert.equal(
    formatExportConfirmation('La fiche pédagogique', 'pdf'),
    'La fiche pédagogique : fichier PDF téléchargé avec succès.'
  );
  assert.equal(
    formatExportConfirmation('Le dessin à colorier', 'png'),
    'Le dessin à colorier : fichier PNG téléchargé avec succès.'
  );
});

test('all worksheet PDF layouts fit within A4 safe bottom margin without clipping Je retiens', () => {
  Object.entries(WORKSHEET_A4_LAYOUT_BOUNDS).forEach(([session, bounds]) => {
    const bottomMm = bounds.jeRetiensY + bounds.jeRetiensH;
    assert.ok(
      bottomMm <= A4_SAFE_MAX_BOTTOM_MM,
      `${session} Je retiens bottom (${bottomMm}mm) exceeds safe A4 limit (${A4_SAFE_MAX_BOTTOM_MM}mm)`
    );
  });
});

test('printable classroom material covers the exact 8 sessions requiring printed props and builds valid 2-page A4 PDFs', () => {
  const expectedWithMaterial: SessionId[] = [
    'seance1',
    'seance3',
    'seance4',
    'seance5',
    'seance6',
    'seance8',
    'seance9',
    'seance10',
  ];
  const expectedWithoutMaterial: SessionId[] = ['seance2', 'seance7'];

  expectedWithoutMaterial.forEach((sessionId) => {
    assert.equal(hasPrintableMaterial(sessionId), false);
    assert.equal(createSessionMaterialPdfDoc(sessionId), null);
  });

  expectedWithMaterial.forEach((sessionId) => {
    assert.equal(hasPrintableMaterial(sessionId), true);
    const info = PRINTABLE_MATERIALS_BY_SESSION[sessionId];
    assert.ok(info, `Missing printable material metadata for ${sessionId}`);
    const doc = createSessionMaterialPdfDoc(sessionId);
    assert.ok(doc, `Failed to build PDF doc for ${sessionId}`);
    assert.equal(doc.getNumberOfPages(), 2);
    const bytes = doc.output('arraybuffer');
    assert.ok(bytes.byteLength > 2000, `PDF output unexpectedly small for ${sessionId}`);
  });
});
