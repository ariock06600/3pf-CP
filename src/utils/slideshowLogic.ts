import { EmotionId, VIOLENCE_SCENARIOS } from '../data/sessionData';
import { BUBBLE_OBSERVATION_SCENES, BubbleSceneId } from '../data/session2Data';
import { S3_OBSERVATION_SCENES, S3SceneId } from '../data/session3Data';
import { S4_SPEECH_BUBBLES, S4BubbleId } from '../data/session4Data';
import { S5_OBSERVATION_SCENES, S5PostureSceneId } from '../data/session5Data';
import { S6_OBSERVATION_SCENES, S6SceneId } from '../data/session6Data';
import { S7_OBSERVATION_SCENES, S7SceneId } from '../data/session7Data';
import { S8_OBSERVATION_SCENES, S8SceneId } from '../data/session8Data';
import {
  S9_OBSERVATION_SCENES,
  S9AdultChoiceId,
  S9SceneId,
} from '../data/session9Data';
import {
  S10_OBSERVATION_SCENES,
  S10SceneId,
  S10TreeChoice,
} from '../data/session10Data';

export const TOTAL_SLIDES = 10;

export function clampSlideIndex(index: number, total: number = TOTAL_SLIDES): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return Math.floor(index);
}

export function nextSlideIndex(current: number, total: number = TOTAL_SLIDES): number {
  return clampSlideIndex(current + 1, total);
}

export function prevSlideIndex(current: number, total: number = TOTAL_SLIDES): number {
  return clampSlideIndex(current - 1, total);
}

export function checkEmotionMatch(selectedFace: EmotionId, chosenEmotion: EmotionId): boolean {
  return selectedFace === chosenEmotion;
}

export function countMatchedEmotions(matched: Partial<Record<EmotionId, boolean>>): number {
  return Object.values(matched).filter(Boolean).length;
}

export function isMatchingGameComplete(matched: Partial<Record<EmotionId, boolean>>): boolean {
  const required: EmotionId[] = ['joie', 'tristesse', 'colere', 'peur'];
  return required.every((id) => matched[id] === true);
}

export function checkViolenceClassification(
  scenarioId: string,
  chosenCategory: 'emotion' | 'violence'
): { isCorrect: boolean; explanation: string } {
  const found = VIOLENCE_SCENARIOS.find((s) => s.id === scenarioId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.category === chosenCategory,
    explanation: found.explanation,
  };
}

export function checkBubbleSceneClassification(
  sceneId: BubbleSceneId,
  chosenStatus: 'respectee' | 'envahie'
): { isCorrect: boolean; explanation: string } {
  const found = BUBBLE_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.status === chosenStatus,
    explanation: found.explanation,
  };
}

export function isBubbleGameComplete(
  answers: Partial<Record<BubbleSceneId, { isCorrect: boolean }>>
): boolean {
  return BUBBLE_OBSERVATION_SCENES.every((scene) => answers[scene.id]?.isCorrect === true);
}

export function checkPlayVsViolenceClassification(
  sceneId: S3SceneId,
  chosenCategory: 'jeu' | 'violence'
): { isCorrect: boolean; explanation: string } {
  const found = S3_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.category === chosenCategory,
    explanation: found.explanation,
  };
}

export function isS3GameComplete(
  answers: Partial<Record<S3SceneId, { isCorrect: boolean }>>
): boolean {
  return S3_OBSERVATION_SCENES.every((scene) => answers[scene.id]?.isCorrect === true);
}

export function checkWordKindClassification(
  bubbleId: S4BubbleId,
  chosenKind: 'caresse' | 'pique'
): { isCorrect: boolean; explanation: string } {
  const found = S4_SPEECH_BUBBLES.find((b) => b.id === bubbleId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.kind === chosenKind,
    explanation: found.explanation,
  };
}

export function isS4GameComplete(
  answers: Partial<Record<S4BubbleId, { isCorrect: boolean }>>
): boolean {
  return S4_SPEECH_BUBBLES.every((b) => answers[b.id]?.isCorrect === true);
}

export function checkPostureSceneClassification(
  sceneId: S5PostureSceneId,
  chosenVerdict: 'bon_reflexe' | 'a_changer'
): { isCorrect: boolean; explanation: string } {
  const found = S5_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.verdict === chosenVerdict,
    explanation: found.explanation,
  };
}

export function isS5GameComplete(
  answers: Partial<Record<S5PostureSceneId, { isCorrect: boolean }>>
): boolean {
  return S5_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}

export function checkDifferenceSceneClassification(
  sceneId: S6SceneId,
  chosenCanBeFriends: boolean
): { isCorrect: boolean; explanation: string } {
  const found = S6_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.canBeFriends === chosenCanBeFriends,
    explanation: found.explanation,
  };
}

export function isS6GameComplete(
  answers: Partial<Record<S6SceneId, { isCorrect: boolean }>>
): boolean {
  return S6_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}

export function checkCourtyardSceneClassification(
  sceneId: S7SceneId,
  chosenVerdict: 'bon_geste' | 'a_changer'
): { isCorrect: boolean; explanation: string } {
  const found = S7_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.verdict === chosenVerdict,
    explanation: found.explanation,
  };
}

export function isS7GameComplete(
  answers: Partial<Record<S7SceneId, { isCorrect: boolean }>>
): boolean {
  return S7_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}

export function checkAlertVsTattleClassification(
  sceneId: S8SceneId,
  chosenIntent: 'proteger' | 'embeter'
): { isCorrect: boolean; explanation: string } {
  const found = S8_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.intent === chosenIntent,
    explanation: found.explanation,
  };
}

export function isS8GameComplete(
  answers: Partial<Record<S8SceneId, { isCorrect: boolean }>>
): boolean {
  return S8_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}

export function checkTrustedAdultChoice(
  sceneId: S9SceneId,
  chosenAdult: S9AdultChoiceId
): { isCorrect: boolean; explanation: string } {
  const found = S9_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.expectedAdult === chosenAdult,
    explanation: found.explanation,
  };
}

export function isS9GameComplete(
  answers: Partial<Record<S9SceneId, { isCorrect: boolean }>>
): boolean {
  return S9_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}

export function checkKindnessTreeGesture(
  sceneId: S10SceneId,
  chosenImpact: S10TreeChoice
): { isCorrect: boolean; explanation: string } {
  const found = S10_OBSERVATION_SCENES.find((s) => s.id === sceneId);
  if (!found) {
    return { isCorrect: false, explanation: '' };
  }
  return {
    isCorrect: found.expectedImpact === chosenImpact,
    explanation: found.explanation,
  };
}

export function isS10GameComplete(
  answers: Partial<Record<S10SceneId, { isCorrect: boolean }>>
): boolean {
  return S10_OBSERVATION_SCENES.every((s) => answers[s.id]?.isCorrect === true);
}




