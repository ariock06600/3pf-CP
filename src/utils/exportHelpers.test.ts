import test from 'node:test';
import assert from 'node:assert/strict';
import {
  A4_SAFE_MAX_BOTTOM_MM,
  buildDownloadFilename,
  formatExportConfirmation,
  WORKSHEET_A4_LAYOUT_BOUNDS,
} from './exportHelpers';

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
