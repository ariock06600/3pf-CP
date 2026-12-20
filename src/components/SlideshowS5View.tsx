import React, { useEffect, useState } from 'react';
import {
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SlideshowStageShell } from './SlideshowStageShell';
import {
  S5_OBSERVATION_SCENES,
  S5PostureSceneId,
  SLIDES_S5,
} from '../data/session5Data';
import {
  checkPostureSceneClassification,
  isS5GameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  S5PostureSceneVector,
  S5StorybookImage,
} from './illustrations/StopPostureIllustrations';

export const SlideshowS5View: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  const [sceneAnswers, setSceneAnswers] = useState<
    Partial<
      Record<
        S5PostureSceneId,
        { choice: 'bon_reflexe' | 'a_changer'; isCorrect: boolean; explanation: string }
      >
    >
  >({});

  const currentSlide = SLIDES_S5[currentIndex];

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
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S5.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S5.length));
      } else if (event.key === 'Escape' && isProjectionMode) {
        setIsProjectionMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProjectionMode]);

  const toggleProjectionMode = () => {
    setIsProjectionMode((prev) => !prev);
  };

  const handleClassifyScene = (
    sceneId: S5PostureSceneId,
    choice: 'bon_reflexe' | 'a_changer'
  ) => {
    const res = checkPostureSceneClassification(sceneId, choice);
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
            <S5StorybookImage
              scene="accueil"
              className="w-full max-w-lg aspect-[4/3]"
            />
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'why_stop' ||
      currentSlide.kind === 'firm_without_hitting' ||
      currentSlide.kind === 'whisper_vs_firm' ||
      currentSlide.kind === 'when_to_say_stop'
    ) {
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
            {currentSlide.kind === 'why_stop' ? (
              <S5StorybookImage scene="voix_ferme" className="w-full max-w-lg aspect-[4/3]" />
            ) : currentSlide.kind === 'firm_without_hitting' ? (
              <S5StorybookImage scene="diapo3" className="w-full max-w-lg aspect-[4/3]" />
            ) : currentSlide.kind === 'whisper_vs_firm' ? (
              <S5StorybookImage scene="diapo5" className="w-full max-w-lg aspect-[4/3]" />
            ) : (
              <S5StorybookImage scene="diapo6" className="w-full max-w-lg aspect-[4/3]" />
            )}
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'stop_posture' ||
      currentSlide.kind === 'when_not_heard' ||
      currentSlide.kind === 'respect_others_stop'
    ) {
      const visualKey =
        currentSlide.kind === 'stop_posture'
          ? 'posture'
          : currentSlide.kind === 'when_not_heard'
          ? 'adulte'
          : 'ecoute';
      const isAlertSlide = currentSlide.kind === 'when_not_heard';
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p
              className={`text-sm font-semibold ${
                isAlertSlide ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              {currentSlide.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
            <p
              className={`text-lg font-semibold ${
                isAlertSlide ? 'text-slate-700' : 'text-emerald-800'
              }`}
            >
              {currentSlide.subtitle}
            </p>
            <ul className="space-y-3 text-base sm:text-lg text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span
                    className={`mt-2 h-2 w-2 rounded-full shrink-0 ${
                      isAlertSlide ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {currentSlide.highlightText && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-base font-bold text-amber-900">
                {currentSlide.highlightText}
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <S5StorybookImage scene={visualKey} className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_observation') {
      const completed = isS5GameComplete(sceneAnswers);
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
              Bravo la classe ! Vous connaissez maintenant la posture droite et la voix ferme pour dire « Stop ! ».
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {S5_OBSERVATION_SCENES.map((scene) => {
              const answer = sceneAnswers[scene.id];
              return (
                <div
                  key={scene.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <S5PostureSceneVector sceneId={scene.id} className="w-full h-32" />
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900">{scene.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600">{scene.description}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'bon_reflexe')}
                        className={`inline-flex items-center justify-center px-2.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                          answer?.choice === 'bon_reflexe'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        Bon réflexe
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassifyScene(scene.id, 'a_changer')}
                        className={`inline-flex items-center justify-center px-2.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                          answer?.choice === 'a_changer'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        À changer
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

    // Slide 10: Summary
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
                Geste {idx + 1}
              </span>
              <p className="text-base font-semibold text-slate-900 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-4 max-w-3xl mx-auto">
          <ShieldCheck className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-base font-medium text-slate-800">
            Si ton « Stop » n’est pas écouté, tu recules, tu t’éloignes et tu préviens aussitôt un adulte de l’école : tu n’as jamais à gérer cela seul.
          </p>
        </div>
      </div>
    );
  };

  return (
    <SlideshowStageShell
      sessionLabel="Séance 5 — Dire « Stop ! »"
      slides={SLIDES_S5}
      currentIndex={currentIndex}
      isProjectionMode={isProjectionMode}
      onToggleProjection={toggleProjectionMode}
      onExitProjection={() => setIsProjectionMode(false)}
      onPrev={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S5.length))}
      onNext={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S5.length))}
      onSelectSlide={setCurrentIndex}
      teacherPrompt={currentSlide.teacherPrompt}
      stageTestId="slide-stage-s5"
      selectorAriaLabel="Sélecteur de diapositives Séance 5"
    >
      {renderSlideVisual()}
    </SlideshowStageShell>
  );
};
