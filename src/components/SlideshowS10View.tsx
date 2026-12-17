import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  S10_OBSERVATION_SCENES,
  S10SceneId,
  S10TreeChoice,
  SLIDES_S10,
} from '../data/session10Data';
import {
  checkKindnessTreeGesture,
  isS10GameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  S10StorybookImage,
  S10VisualScene,
} from './illustrations/KindnessTreeIllustrations';

export const SlideshowS10View: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  const [sceneAnswers, setSceneAnswers] = useState<
    Partial<
      Record<
        S10SceneId,
        { choice: S10TreeChoice; isCorrect: boolean; explanation: string }
      >
    >
  >({});

  const stageRef = useRef<HTMLDivElement>(null);
  const currentSlide = SLIDES_S10[currentIndex];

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
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S10.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S10.length));
      } else if (event.key === 'Escape' && isProjectionMode) {
        setIsProjectionMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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

  const handleClassifyGesture = (sceneId: S10SceneId, choice: S10TreeChoice) => {
    const res = checkKindnessTreeGesture(sceneId, choice);
    setSceneAnswers((prev) => ({
      ...prev,
      [sceneId]: { choice, ...res },
    }));
  };

  const resetObservationGame = () => {
    setSceneAnswers({});
  };

  const renderSlideVisual = () => {
    if (currentSlide.kind === 'intro') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              {currentSlide.title}
            </h2>
            <p className="text-lg sm:text-xl font-medium text-slate-700 leading-relaxed">
              {currentSlide.subtitle}
            </p>
            <div className="space-y-3 pt-1">
              {currentSlide.bodyLines.map((line) => (
                <p key={line} className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <S10StorybookImage scene="accueil" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_observation') {
      const completed = isS10GameComplete(sceneAnswers);
      const sceneVisualMap: Record<S10SceneId, S10VisualScene> = {
        aider_ramasser: 'ramasser',
        bousculer_rang: 'bousculer',
        inviter_cour: 'inviter',
      };
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{currentSlide.title}</h2>
              <p className="text-base text-slate-600">{currentSlide.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={resetObservationGame}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Recommencer
            </button>
          </div>

          {completed && (
            <div
              role="status"
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-emerald-900 font-semibold text-center"
            >
              Bravo la classe ! Grâce à ces gestes attentifs, notre grand arbre de la gentillesse pousse de plus en plus haut !
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {S10_OBSERVATION_SCENES.map((scene) => {
              const answer = sceneAnswers[scene.id];
              return (
                <div
                  key={scene.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <S10StorybookImage
                      scene={sceneVisualMap[scene.id]}
                      className="w-full aspect-[4/3]"
                    />
                    <h3 className="text-base font-bold text-slate-900">{scene.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug">{scene.description}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleClassifyGesture(scene.id, 'pousse')}
                        className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'pousse'
                            ? answer.isCorrect
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-amber-600 text-white border-amber-600'
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                        }`}
                      >
                        Fait pousser l’arbre
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassifyGesture(scene.id, 'ne_pousse_pas')}
                        className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'ne_pousse_pas'
                            ? answer.isCorrect
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-amber-600 text-white border-amber-600'
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-rose-50 hover:border-rose-300'
                        }`}
                      >
                        À changer
                      </button>
                    </div>

                    {answer && (
                      <p
                        className={`text-xs font-medium rounded-xl px-3 py-2 border ${
                          answer.isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        {answer.isCorrect
                          ? answer.explanation
                          : `Regardons ce que ressent l’autre : ${answer.explanation}`}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'summary') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
              <Sparkles className="w-4 h-4" />
              <span>{currentSlide.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
            <p className="text-lg font-medium text-slate-600">{currentSlide.subtitle}</p>
            <div className="space-y-3">
              {currentSlide.bodyLines.map((line, i) => (
                <div
                  key={line}
                  className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3.5"
                >
                  <span className="w-7 h-7 rounded-full bg-sky-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-base sm:text-lg font-medium text-slate-900">{line}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <S10StorybookImage scene="accueil" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    // Standard content slides (2, 3, 4, 5, 7, 8, 9)
    const contentVisualMap: Partial<Record<typeof currentSlide.kind, S10VisualScene>> = {
      kind_gesture: 'ramasser',
      class_gestures: 'classe',
      yard_gestures: 'inviter',
      growing_tree: 'accueil',
      class_poster: 'classe',
      cp_recap: 'accueil',
      year_promise: 'accueil',
    };
    const visualScene: S10VisualScene = contentVisualMap[currentSlide.kind] || 'accueil';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
          <p className="text-lg font-semibold text-slate-700">{currentSlide.subtitle}</p>
          <ul className="space-y-3 text-base sm:text-lg text-slate-700">
            {currentSlide.bodyLines.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-sky-500 shrink-0" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          {currentSlide.highlightText && (
            <div className="rounded-2xl border border-sky-200 bg-sky-50 px-5 py-4 text-base font-bold text-sky-900">
              {currentSlide.highlightText}
            </div>
          )}
        </div>
        <div className="lg:col-span-6 flex justify-center">
          <S10StorybookImage scene={visualScene} className="w-full max-w-lg aspect-[4/3]" />
        </div>
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className={
        isProjectionMode
          ? 'fixed inset-0 z-50 bg-slate-50 flex flex-col justify-between p-6 sm:p-10 overflow-y-auto'
          : 'space-y-5'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-900 tabular-nums">
            Diapositive {currentIndex + 1} / {SLIDES_S10.length}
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

      <section
        aria-live="polite"
        data-testid="slide-stage-s10"
        className={`rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-10 flex flex-col justify-center ${
          isProjectionMode ? 'flex-1 my-4' : 'min-h-[460px]'
        }`}
      >
        {renderSlideVisual()}
      </section>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S10.length))}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <nav aria-label="Sélecteur de diapositives Séance 10" className="flex flex-wrap items-center justify-center gap-1.5">
          {SLIDES_S10.map((slide, idx) => {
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
          onClick={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S10.length))}
          disabled={currentIndex === SLIDES_S10.length - 1}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          Suivant
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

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
