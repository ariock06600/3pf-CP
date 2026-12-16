import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import {
  S7_OBSERVATION_SCENES,
  S7SceneId,
  SLIDES_S7,
} from '../data/session7Data';
import {
  checkCourtyardSceneClassification,
  isS7GameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  S7StorybookImage,
  S7VisualScene,
} from './illustrations/PlaygroundIllustrations';

export const SlideshowS7View: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  const [sceneAnswers, setSceneAnswers] = useState<
    Partial<
      Record<
        S7SceneId,
        { choice: 'bon_geste' | 'a_changer'; isCorrect: boolean; explanation: string }
      >
    >
  >({});

  const stageRef = useRef<HTMLDivElement>(null);
  const currentSlide = SLIDES_S7[currentIndex];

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
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S7.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S7.length));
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

  const handleClassifyScene = (
    sceneId: S7SceneId,
    choice: 'bon_geste' | 'a_changer'
  ) => {
    const res = checkCourtyardSceneClassification(sceneId, choice);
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
            <S7StorybookImage scene="accueil" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_observation') {
      const completed = isS7GameComplete(sceneAnswers);
      const sceneVisualMap: Record<S7SceneId, S7VisualScene> = {
        eleve_seul_preau: 'seul_cour',
        enfants_invitent: 'invitation_ronde',
        groupe_eloigne: 'groupe_ecart',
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
              Bravo la classe ! Vous savez repérer un camarade seul, l’inviter et ne laisser personne de côté.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {S7_OBSERVATION_SCENES.map((scene) => {
              const answer = sceneAnswers[scene.id];
              return (
                <div
                  key={scene.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <S7StorybookImage
                      scene={sceneVisualMap[scene.id]}
                      className="w-full aspect-[4/3]"
                    />
                    <h3 className="text-base font-bold text-slate-900">{scene.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug">{scene.description}</p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'bon_geste')}
                        className={`px-2.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'bon_geste'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50/70 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        Bon geste d’accueil
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'a_changer')}
                        className={`px-2.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          answer?.choice === 'a_changer'
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-rose-50/70 text-rose-900 border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        À changer / Inviter !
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
                        {answer.isCorrect ? answer.explanation : `Observons bien : ${answer.explanation}`}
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
              <HeartHandshake className="w-4 h-4" />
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
            <S7StorybookImage scene="accueil" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    // Standard content slides (2, 3, 4, 5, 6, 8, 9)
    const contentVisualMap: Partial<Record<typeof currentSlide.kind, S7VisualScene>> = {
      lonely_feelings: 'seul_cour',
      choice_vs_excluded: 'seul_cour',
      how_to_spot: 'seul_cour',
      how_to_invite: 'accueil',
      respect_if_no: 'invitation_ronde',
      make_room: 'invitation_ronde',
      ask_adult: 'aide_adulte',
    };
    const visualScene: S7VisualScene = contentVisualMap[currentSlide.kind] || 'accueil';
    const isSensitiveTone =
      currentSlide.kind === 'lonely_feelings' || currentSlide.kind === 'ask_adult';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className={`text-sm font-semibold ${isSensitiveTone ? 'text-amber-700' : 'text-sky-700'}`}>
            {currentSlide.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
          <p className="text-lg font-semibold text-slate-700">{currentSlide.subtitle}</p>
          <ul className="space-y-3 text-base sm:text-lg text-slate-700">
            {currentSlide.bodyLines.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span
                  className={`mt-2 h-2 w-2 rounded-full shrink-0 ${
                    isSensitiveTone ? 'bg-amber-500' : 'bg-sky-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          {currentSlide.highlightText && (
            <div
              className={`rounded-2xl border px-5 py-4 text-base font-bold ${
                isSensitiveTone
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-sky-200 bg-sky-50 text-sky-900'
              }`}
            >
              {currentSlide.highlightText}
            </div>
          )}
        </div>
        <div className="lg:col-span-6 flex justify-center">
          <S7StorybookImage scene={visualScene} className="w-full max-w-lg aspect-[4/3]" />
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
            Diapositive {currentIndex + 1} / {SLIDES_S7.length}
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
        data-testid="slide-stage-s7"
        className={`rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-10 flex flex-col justify-center ${
          isProjectionMode ? 'flex-1 my-4' : 'min-h-[460px]'
        }`}
      >
        {renderSlideVisual()}
      </section>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S7.length))}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <nav aria-label="Sélecteur de diapositives Séance 7" className="flex flex-wrap items-center justify-center gap-1.5">
          {SLIDES_S7.map((slide, idx) => {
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
          onClick={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S7.length))}
          disabled={currentIndex === SLIDES_S7.length - 1}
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
