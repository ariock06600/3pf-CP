import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  BUBBLE_OBSERVATION_SCENES,
  BubbleSceneId,
  SLIDES_S2,
} from '../data/session2Data';
import {
  checkBubbleSceneClassification,
  isBubbleGameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  BubbleStorybookImage,
  BubbleVisualKey,
} from './illustrations/BubbleIllustrations';

export const SlideshowS2View: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  const [sceneAnswers, setSceneAnswers] = useState<
    Partial<
      Record<
        BubbleSceneId,
        { choice: 'respectee' | 'envahie'; isCorrect: boolean; explanation: string }
      >
    >
  >({});

  const stageRef = useRef<HTMLDivElement>(null);
  const currentSlide = SLIDES_S2[currentIndex];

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
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S2.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S2.length));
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

  const handleClassifyScene = (sceneId: BubbleSceneId, choice: 'respectee' | 'envahie') => {
    const res = checkBubbleSceneClassification(sceneId, choice);
    setSceneAnswers((prev) => ({
      ...prev,
      [sceneId]: { choice, ...res },
    }));
  };

  const resetObservationGame = () => {
    setSceneAnswers({});
  };

  const renderSlideVisual = () => {
    if (currentSlide.kind === 'intro' || currentSlide.kind === 'concept') {
      const visualKey = currentSlide.kind === 'intro' ? 'accueil' : 'espaces';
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
            <BubbleStorybookImage scene={visualKey} className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'body_ownership' ||
      currentSlide.kind === 'protect_bubble' ||
      currentSlide.kind === 'respect_other'
    ) {
      const visualMap = {
        body_ownership: 'espaces',
        protect_bubble: 'proteger',
        respect_other: 'respecter',
      } as const;
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
            <p className="text-lg font-semibold text-sky-800">{currentSlide.subtitle}</p>
            <ul className="space-y-3 text-base sm:text-lg text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-sky-500 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {currentSlide.highlightText && (
              <div className="rounded-2xl border border-sky-200 bg-sky-50 px-5 py-4 text-base sm:text-lg font-bold text-sky-900">
                {currentSlide.highlightText}
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <BubbleStorybookImage
              scene={visualMap[currentSlide.kind]}
              className="w-full max-w-lg aspect-[4/3]"
            />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'variable_size') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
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
            <BubbleStorybookImage scene="moments" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'discomfort_signal' || currentSlide.kind === 'game_or_push') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-amber-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
            <p className="text-lg font-semibold text-slate-700">{currentSlide.subtitle}</p>
            <ul className="space-y-3 text-base sm:text-lg text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {currentSlide.highlightText && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-base font-bold text-rose-900">
                {currentSlide.highlightText}
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <BubbleStorybookImage scene="inconfort" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_observation') {
      const completed = isBubbleGameComplete(sceneAnswers);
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
              Bravo la classe ! Vous savez reconnaître quand la bulle est respectée ou envahie.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BUBBLE_OBSERVATION_SCENES.map((scene) => {
              const answer = sceneAnswers[scene.id];
              const visualMap: Record<BubbleSceneId, BubbleVisualKey> = {
                calin_demande: 'respecter',
                bousculade_rang: 'inconfort',
                jeu_distance: 'espaces',
              };
              return (
                <div
                  key={scene.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <BubbleStorybookImage
                      scene={visualMap[scene.id]}
                      className="w-full aspect-[4/3]"
                    />
                    <h3 className="text-base font-bold text-slate-900">{scene.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug">{scene.description}</p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'respectee')}
                        className={`px-2.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'respectee'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        Bulle respectée
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'envahie')}
                        className={`px-2.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'envahie'
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        Bulle envahie
                      </button>
                    </div>

                    {answer && (
                      <div
                        className={`rounded-xl px-3 py-2 text-xs sm:text-sm font-medium ${
                          answer.isCorrect
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        {answer.isCorrect ? 'Exact ! ' : 'Regarde encore : '}
                        {answer.explanation}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Slide 10: Summary (3 golden rules)
    return (
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-sm font-semibold text-sky-700">{currentSlide.kicker}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
          <p className="text-base sm:text-lg text-slate-600">{currentSlide.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentSlide.bodyLines.map((rule, idx) => (
            <div
              key={rule}
              className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 flex flex-col justify-between gap-3"
            >
              <span className="text-sm font-bold text-sky-700 tabular-nums">
                Règle d’or {idx + 1}
              </span>
              <p className="text-base font-semibold text-slate-900 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-4 max-w-3xl mx-auto">
          <ShieldCheck className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-base font-medium text-slate-800">
            Si quelqu’un ne respecte pas ton corps ou continue d’entrer dans ta bulle après ton « Stop », tu as toujours le droit et le courage d’en parler immédiatement à un adulte de l’école.
          </p>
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-900 tabular-nums">
            Diapositive {currentIndex + 1} / {SLIDES_S2.length}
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
        data-testid="slide-stage-s2"
        className={`rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-10 flex flex-col justify-center ${
          isProjectionMode ? 'flex-1 my-4' : 'min-h-[460px]'
        }`}
      >
        {renderSlideVisual()}
      </section>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S2.length))}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <nav aria-label="Sélecteur de diapositives Séance 2" className="flex flex-wrap items-center justify-center gap-1.5">
          {SLIDES_S2.map((slide, idx) => {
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
          onClick={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S2.length))}
          disabled={currentIndex === SLIDES_S2.length - 1}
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
