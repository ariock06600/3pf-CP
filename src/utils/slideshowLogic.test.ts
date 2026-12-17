import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  nextSlideIndex,
  prevSlideIndex,
  checkEmotionMatch,
  countMatchedEmotions,
  isMatchingGameComplete,
  checkViolenceClassification,
  checkBubbleSceneClassification,
  isBubbleGameComplete,
  checkPlayVsViolenceClassification,
  isS3GameComplete,
  checkWordKindClassification,
  isS4GameComplete,
  checkPostureSceneClassification,
  isS5GameComplete,
  checkDifferenceSceneClassification,
  isS6GameComplete,
  checkCourtyardSceneClassification,
  isS7GameComplete,
  checkAlertVsTattleClassification,
  isS8GameComplete,
  checkTrustedAdultChoice,
  isS9GameComplete,
  checkKindnessTreeGesture,
  isS10GameComplete,
  TOTAL_SLIDES,
} from './slideshowLogic';

test('clampSlideIndex stays within 0 and TOTAL_SLIDES - 1', () => {
  assert.equal(clampSlideIndex(-3), 0);
  assert.equal(clampSlideIndex(0), 0);
  assert.equal(clampSlideIndex(5), 5);
  assert.equal(clampSlideIndex(99), TOTAL_SLIDES - 1);
});

test('nextSlideIndex and prevSlideIndex step safely across boundaries', () => {
  assert.equal(prevSlideIndex(0), 0);
  assert.equal(nextSlideIndex(0), 1);
  assert.equal(nextSlideIndex(TOTAL_SLIDES - 1), TOTAL_SLIDES - 1);
  assert.equal(prevSlideIndex(TOTAL_SLIDES - 1), TOTAL_SLIDES - 2);
});

test('checkEmotionMatch validates face-to-weather pairs accurately', () => {
  assert.equal(checkEmotionMatch('joie', 'joie'), true);
  assert.equal(checkEmotionMatch('colere', 'tristesse'), false);
});

test('isMatchingGameComplete requires all four CP emotions matched', () => {
  assert.equal(countMatchedEmotions({ joie: true, peur: true }), 2);
  assert.equal(isMatchingGameComplete({ joie: true, tristesse: true, colere: true }), false);
  assert.equal(
    isMatchingGameComplete({ joie: true, tristesse: true, colere: true, peur: true }),
    true
  );
});

test('checkViolenceClassification distinguishes legitimate emotion from violent acts', () => {
  const res1 = checkViolenceClassification('v1', 'emotion');
  assert.equal(res1.isCorrect, true);
  assert.ok(res1.explanation.length > 10);

  const res2 = checkViolenceClassification('v2', 'emotion');
  assert.equal(res2.isCorrect, false);

  const res3 = checkViolenceClassification('v3', 'violence');
  assert.equal(res3.isCorrect, true);
});

test('checkBubbleSceneClassification validates respected vs invaded personal space scenes', () => {
  const okHug = checkBubbleSceneClassification('calin_demande', 'respectee');
  assert.equal(okHug.isCorrect, true);
  assert.ok(okHug.explanation.includes('respectée'));

  const badPush = checkBubbleSceneClassification('bousculade_rang', 'respectee');
  assert.equal(badPush.isCorrect, false);

  const okPush = checkBubbleSceneClassification('bousculade_rang', 'envahie');
  assert.equal(okPush.isCorrect, true);

  assert.equal(
    isBubbleGameComplete({
      calin_demande: { isCorrect: true },
      bousculade_rang: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isBubbleGameComplete({
      calin_demande: { isCorrect: true },
      bousculade_rang: { isCorrect: true },
      jeu_distance: { isCorrect: true },
    }),
    true
  );
});

test('checkPlayVsViolenceClassification distinguishes pretend play from hurting', () => {
  const okPlay = checkPlayVsViolenceClassification('superheros_riant', 'jeu');
  assert.equal(okPlay.isCorrect, true);

  const badTrip = checkPlayVsViolenceClassification('croche_pied', 'jeu');
  assert.equal(badTrip.isCorrect, false);

  const okCry = checkPlayVsViolenceClassification('camarade_pleure', 'violence');
  assert.equal(okCry.isCorrect, true);

  assert.equal(
    isS3GameComplete({
      superheros_riant: { isCorrect: true },
      croche_pied: { isCorrect: true },
      camarade_pleure: { isCorrect: true },
    }),
    true
  );
});

test('checkWordKindClassification validates caressing vs prickly words accurately', () => {
  const okHelp = checkWordKindClassification('ramasser_crayons', 'caresse');
  assert.equal(okHelp.isCorrect, true);

  const badSlow = checkWordKindClassification('trop_lent', 'caresse');
  assert.equal(badSlow.isCorrect, false);

  const okShare = checkWordKindClassification('partage_ballon', 'caresse');
  assert.equal(okShare.isCorrect, true);

  assert.equal(
    isS4GameComplete({
      ramasser_crayons: { isCorrect: true },
      trop_lent: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS4GameComplete({
      ramasser_crayons: { isCorrect: true },
      trop_lent: { isCorrect: true },
      partage_ballon: { isCorrect: true },
    }),
    true
  );
});

test('checkPostureSceneClassification validates good Stop posture vs ineffective/violent reactions', () => {
  const badWhisper = checkPostureSceneClassification('tete_basse', 'bon_reflexe');
  assert.equal(badWhisper.isCorrect, false);

  const okNoHit = checkPostureSceneClassification('taper_repondre', 'a_changer');
  assert.equal(okNoHit.isCorrect, true);

  const okFirm = checkPostureSceneClassification('droit_ferme', 'bon_reflexe');
  assert.equal(okFirm.isCorrect, true);

  assert.equal(
    isS5GameComplete({
      tete_basse: { isCorrect: true },
      taper_repondre: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS5GameComplete({
      tete_basse: { isCorrect: true },
      taper_repondre: { isCorrect: true },
      droit_ferme: { isCorrect: true },
    }),
    true
  );
});

test('checkDifferenceSceneClassification validates staying friends despite differences', () => {
  const okSnack = checkDifferenceSceneClassification('gouter_different', true);
  assert.equal(okSnack.isCorrect, true);

  const badGlasses = checkDifferenceSceneClassification('lunettes_court_vite', false);
  assert.equal(badGlasses.isCorrect, false);

  const okCalm = checkDifferenceSceneClassification('calme_vs_saute', true);
  assert.equal(okCalm.isCorrect, true);

  assert.equal(
    isS6GameComplete({
      gouter_different: { isCorrect: true },
      lunettes_court_vite: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS6GameComplete({
      gouter_different: { isCorrect: true },
      lunettes_court_vite: { isCorrect: true },
      calme_vs_saute: { isCorrect: true },
    }),
    true
  );
});

test('checkCourtyardSceneClassification validates playground inclusion vs exclusion scenes', () => {
  const badAlone = checkCourtyardSceneClassification('eleve_seul_preau', 'bon_geste');
  assert.equal(badAlone.isCorrect, false);

  const okInvite = checkCourtyardSceneClassification('enfants_invitent', 'bon_geste');
  assert.equal(okInvite.isCorrect, true);

  const okExclude = checkCourtyardSceneClassification('groupe_eloigne', 'a_changer');
  assert.equal(okExclude.isCorrect, true);

  assert.equal(
    isS7GameComplete({
      eleve_seul_preau: { isCorrect: true },
      enfants_invitent: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS7GameComplete({
      eleve_seul_preau: { isCorrect: true },
      enfants_invitent: { isCorrect: true },
      groupe_eloigne: { isCorrect: true },
    }),
    true
  );
});

test('checkAlertVsTattleClassification distinguishes protecting alert from non-dangerous tattling', () => {
  const okKnee = checkAlertVsTattleClassification('genou_blesse', 'proteger');
  assert.equal(okKnee.isCorrect, true);

  const badPush = checkAlertVsTattleClassification('pousse_pleure', 'embeter');
  assert.equal(badPush.isCorrect, false);

  const okPencil = checkAlertVsTattleClassification('crayon_oublie', 'embeter');
  assert.equal(okPencil.isCorrect, true);

  assert.equal(
    isS8GameComplete({
      genou_blesse: { isCorrect: true },
      pousse_pleure: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS8GameComplete({
      genou_blesse: { isCorrect: true },
      pousse_pleure: { isCorrect: true },
      crayon_oublie: { isCorrect: true },
    }),
    true
  );
});

test('checkTrustedAdultChoice matches school-day situations to nearest trusted adult', () => {
  const okYard = checkTrustedAdultChoice('souci_cour', 'surveillant_cour');
  assert.equal(okYard.isCorrect, true);

  const badCanteen = checkTrustedAdultChoice('inquietude_cantine', 'enseignant_aesh');
  assert.equal(badCanteen.isCorrect, false);

  const okClass = checkTrustedAdultChoice('gene_classe', 'enseignant_aesh');
  assert.equal(okClass.isCorrect, true);

  assert.equal(
    isS9GameComplete({
      souci_cour: { isCorrect: true },
      inquietude_cantine: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS9GameComplete({
      souci_cour: { isCorrect: true },
      inquietude_cantine: { isCorrect: true },
      gene_classe: { isCorrect: true },
    }),
    true
  );
});

test('checkKindnessTreeGesture distinguishes kind acts making the tree grow from pushing', () => {
  const okPickUp = checkKindnessTreeGesture('aider_ramasser', 'pousse');
  assert.equal(okPickUp.isCorrect, true);

  const badPush = checkKindnessTreeGesture('bousculer_rang', 'pousse');
  assert.equal(badPush.isCorrect, false);

  const okInvite = checkKindnessTreeGesture('inviter_cour', 'pousse');
  assert.equal(okInvite.isCorrect, true);

  assert.equal(
    isS10GameComplete({
      aider_ramasser: { isCorrect: true },
      bousculer_rang: { isCorrect: true },
    }),
    false
  );
  assert.equal(
    isS10GameComplete({
      aider_ramasser: { isCorrect: true },
      bousculer_rang: { isCorrect: true },
      inviter_cour: { isCorrect: true },
    }),
    true
  );
});




