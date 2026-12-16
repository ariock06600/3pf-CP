import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  EMOTIONS,
  EmotionId,
  SLIDES,
  VIOLENCE_SCENARIOS,
} from '../data/sessionData';
import {
  checkEmotionMatch,
  checkViolenceClassification,
  countMatchedEmotions,
  isMatchingGameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  EmotionFaceSvg,
  StorybookSceneImage,
  WeatherIconSvg,
} from './illustrations/EmotionIllustrations';

const FACE_ORDER_GAME: EmotionId[] = ['colere', 'joie', 'peur', 'tristesse'];
const TARGET_ORDER_GAME: EmotionId[] = ['joie', 'tristesse', 'colere', 'peur'];

export const SlideshowView: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  // Slide 7 interactive matching state
  const [selectedFace, setSelectedFace] = useState<EmotionId | null>(null);
  const [matchedEmotions, setMatchedEmotions] = useState<Partial<Record<EmotionId, boolean>>>({});
  const [matchFeedback, setMatchFeedback] = useState<{
    type: 'success' | 'hint';
    text: string;
  } | null>(null);

  // Slide 8 interactive sorting state
  const [scenarioAnswers, setScenarioAnswers] = useState<
    Record<string, { choice: 'emotion' | 'violence'; isCorrect: boolean; explanation: string }>
  >({});

  const stageRef = useRef<HTMLDivElement>(null);
  const currentSlide = SLIDES[currentIndex];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES.length));
      } else if (event.key === 'Escape' && isProjectionMode) {
        setIsProjectionMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProjectionMode]);

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && isProjectionMode) {
        // Keep projection overlay or sync gracefully if exited via browser Esc
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, [isProjectionMode]);

  const toggleProjectionMode = async () => {
    const next = !isProjectionMode;
    setIsProjectionMode(next);
    try {
      if (next && stageRef.current && stageRef.current.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback to CSS full-viewport projection overlay automatically
    }
  };

  const handleSelectTargetWeather = (targetEmotion: EmotionId) => {
    if (!selectedFace) {
      setMatchFeedback({
        type: 'hint',
        text: 'Choisis d’abord un visage dans la colonne de gauche.',
      });
      return;
    }

    const ok = checkEmotionMatch(selectedFace, targetEmotion);
    const emoInfo = EMOTIONS.find((e) => e.id === targetEmotion);
    if (ok && emoInfo) {
      setMatchedEmotions((prev) => ({ ...prev, [selectedFace]: true }));
      setSelectedFace(null);
      setMatchFeedback({
        type: 'success',
        text: `Bravo ! ${emoInfo.label} va bien avec ${emoInfo.weatherName.toLowerCase()}.`,
      });
    } else {
      setMatchFeedback({
        type: 'hint',
        text: 'Regarde bien les yeux, les sourcils et la bouche, puis essaie un autre mot.',
      });
    }
  };

  const resetMatchingGame = () => {
    setSelectedFace(null);
    setMatchedEmotions({});
    setMatchFeedback(null);
  };

  const handleSortScenario = (scenarioId: string, choice: 'emotion' | 'violence') => {
    const result = checkViolenceClassification(scenarioId, choice);
    setScenarioAnswers((prev) => ({
      ...prev,
      [scenarioId]: { choice, ...result },
    }));
  };

  const resetSortingGame = () => {
    setScenarioAnswers({});
  };

  const renderSlideVisual = () => {
    if (currentSlide.kind === 'intro') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">
              {currentSlide.kicker}
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              {currentSlide.title}
            </h2>
            <p className="text-lg sm:text-xl font-medium text-slate-700 leading-relaxed">
              {currentSlide.subtitle}
            </p>
            <div className="space-y-3 pt-2">
              {currentSlide.bodyLines.map((line) => (
                <p key={line} className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <StorybookSceneImage scene="mascot" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'concept') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              {currentSlide.title}
            </h2>
            <p className="text-lg font-semibold text-sky-800">{currentSlide.subtitle}</p>
            <ul className="space-y-3 text-base sm:text-lg text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-sky-500 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <StorybookSceneImage scene="concept" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'emotion' && currentSlide.emotionId) {
      const emo = EMOTIONS.find((e) => e.id === currentSlide.emotionId)!;
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold" style={{ color: emo.colorHex }}>
              {currentSlide.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              {currentSlide.title}
            </h2>
            <p className="text-lg font-semibold text-slate-700">{currentSlide.subtitle}</p>
            <div
              className="rounded-2xl border p-5 space-y-3"
              style={{ backgroundColor: emo.bgTintHex, borderColor: emo.borderHex }}
            >
              <p className="text-base sm:text-lg font-semibold text-slate-900">
                « {emo.shortPhrase} »
              </p>
              <p className="text-sm sm:text-base text-slate-700">
                <span className="font-semibold">Situation en classe :</span> {emo.classroomExample}
              </p>
            </div>
            <ul className="space-y-2.5 text-base text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: emo.borderHex }}
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4">
            <StorybookSceneImage scene={emo.id} className="w-full aspect-[4/3]" />
            <div className="w-full flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <WeatherIconSvg emotion={emo.id} className="w-11 h-11 shrink-0" />
                <EmotionFaceSvg emotion={emo.id} className="w-11 h-11 shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 text-right leading-snug">
                {emo.faceCue}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_match') {
      const matchedCount = countMatchedEmotions(matchedEmotions);
      const completed = isMatchingGameComplete(matchedEmotions);

      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {currentSlide.title}
              </h2>
              <p className="text-base text-slate-600">{currentSlide.subtitle}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-700 tabular-nums">
                {matchedCount} / 4 trouvés
              </span>
              <button
                type="button"
                onClick={resetMatchingGame}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                Recommencer
              </button>
            </div>
          </div>

          {matchFeedback && (
            <div
              role="status"
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm sm:text-base font-medium ${
                matchFeedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {matchFeedback.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <span>{matchFeedback.text}</span>
            </div>
          )}

          {completed && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-emerald-900 font-semibold text-center">
              Bravo la classe ! Les 4 visages ont retrouvé leur météo.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-500">1. Je choisis un visage</h3>
              <div className="grid grid-cols-2 gap-3">
                {FACE_ORDER_GAME.map((faceId, idx) => {
                  const isMatched = Boolean(matchedEmotions[faceId]);
                  const isSelected = selectedFace === faceId;
                  return (
                    <button
                      key={faceId}
                      type="button"
                      disabled={isMatched}
                      onClick={() => {
                        setSelectedFace(faceId);
                        setMatchFeedback(null);
                      }}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all cursor-pointer ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300 opacity-75 cursor-default'
                          : isSelected
                          ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <EmotionFaceSvg emotion={faceId} className="w-20 h-20" />
                      <span className="text-sm font-semibold text-slate-800">
                        Visage {idx + 1} {isMatched ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-500">
                2. Je clique sur sa météo et son nom
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {TARGET_ORDER_GAME.map((emoId) => {
                  const emo = EMOTIONS.find((e) => e.id === emoId)!;
                  const isMatched = Boolean(matchedEmotions[emoId]);
                  return (
                    <button
                      key={emoId}
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleSelectTargetWeather(emoId)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all cursor-pointer ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                      }`}
                    >
                      <WeatherIconSvg emotion={emoId} className="w-16 h-16" />
                      <span className="text-base font-bold text-slate-900">{emo.label}</span>
                      <span className="text-xs text-slate-500">{emo.weatherName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_violence') {
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {currentSlide.title}
              </h2>
              <p className="text-base text-slate-700 font-medium">
                On a le droit de ressentir une émotion. On n’a jamais le droit de taper ni de blesser.
              </p>
            </div>
            <button
              type="button"
              onClick={resetSortingGame}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Réinitialiser
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VIOLENCE_SCENARIOS.map((item) => {
              const answer = scenarioAnswers[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <p className="text-base font-semibold text-slate-900 leading-snug">
                    « {item.text} »
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSortScenario(item.id, 'emotion')}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                        answer?.choice === 'emotion'
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      Émotion (autorisée)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSortScenario(item.id, 'violence')}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                        answer?.choice === 'violence'
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
                      }`}
                    >
                      Violence (interdite)
                    </button>
                  </div>
                  {answer && (
                    <div
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        answer.isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {answer.isCorrect ? 'Exact ! ' : 'Attention : '}
                      {answer.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'speak_up') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              {currentSlide.title}
            </h2>
            <p className="text-lg font-semibold text-sky-800">{currentSlide.subtitle}</p>
            <div className="space-y-3">
              {currentSlide.bodyLines.map((line) => (
                <div
                  key={line}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 font-medium"
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-sky-800 pt-1">
              <MessageCircle className="w-5 h-5 text-sky-600" />
              Phrase de classe : « Stop, je n’aime pas ça ! »
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <StorybookSceneImage scene="speak_up" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    // Slide 10: Summary
    return (
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            {currentSlide.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">{currentSlide.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {EMOTIONS.map((emo) => (
            <div
              key={emo.id}
              className="rounded-2xl border p-4 flex flex-col items-center text-center gap-3"
              style={{ backgroundColor: emo.bgTintHex, borderColor: emo.borderHex }}
            >
              <div className="flex items-center gap-2">
                <WeatherIconSvg emotion={emo.id} className="w-14 h-14" />
                <EmotionFaceSvg emotion={emo.id} className="w-14 h-14" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">{emo.label}</p>
                <p className="text-xs font-medium text-slate-700">{emo.weatherName}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 flex items-start gap-4 max-w-3xl mx-auto">
          <ShieldCheck className="w-7 h-7 text-sky-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            {currentSlide.bodyLines.map((line) => (
              <p key={line} className="text-base font-medium text-slate-800">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className={
        isProjectionMode
          ? 'fixed inset-0 z-50 bg-[#F8FAFC] flex flex-col justify-between p-4 sm:p-8 overflow-y-auto'
          : 'space-y-5'
      }
    >
      {/* Slideshow top bar controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-900 tabular-nums">
            Diapositive {currentIndex + 1} / {SLIDES.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-sm text-slate-500 hidden sm:inline">
            Raccourcis clavier : flèches gauche / droite
          </span>
        </div>

        <button
          type="button"
          onClick={toggleProjectionMode}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          {isProjectionMode ? (
            <>
              <Minimize2 className="w-4 h-4" />
              Quitter la projection
            </>
          ) : (
            <>
              <Maximize2 className="w-4 h-4" />
              Plein écran / Projection classe
            </>
          )}
        </button>
      </div>

      {/* Main Slide Canvas */}
      <section
        aria-live="polite"
        data-testid="slide-stage"
        className={`rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-10 flex flex-col justify-center ${
          isProjectionMode ? 'flex-1 my-4' : 'min-h-[460px]'
        }`}
      >
        {renderSlideVisual()}
      </section>

      {/* Navigation bar: Prev / 1..10 selector / Next */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES.length))}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <nav aria-label="Sélecteur de diapositives" className="flex flex-wrap items-center justify-center gap-1.5">
          {SLIDES.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Diapositive ${idx + 1} : ${slide.title}`}
                aria-current={active ? 'step' : undefined}
                className={`w-9 h-9 text-sm font-bold rounded-lg transition-colors tabular-nums cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES.length))}
          disabled={currentIndex === SLIDES.length - 1}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          Suivant
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Discreet teacher guidance note (hidden in full classroom projection) */}
      {!isProjectionMode && (
        <aside className="rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4">
          <p className="text-xs font-semibold text-slate-500">
            Repère pour l’enseignant · Diapositive {currentIndex + 1}
          </p>
          <p className="text-sm text-slate-700 mt-1">{currentSlide.teacherPrompt}</p>
        </aside>
      )}
    </div>
  );
};
