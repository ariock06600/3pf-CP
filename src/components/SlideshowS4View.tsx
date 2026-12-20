import React, { useEffect, useState } from 'react';
import {
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SlideshowStageShell } from './SlideshowStageShell';
import {
  S4_SPEECH_BUBBLES,
  S4BubbleId,
  SLIDES_S4,
} from '../data/session4Data';
import {
  checkWordKindClassification,
  isS4GameComplete,
  nextSlideIndex,
  prevSlideIndex,
} from '../utils/slideshowLogic';
import {
  S4BubbleSceneVector,
  S4StorybookImage,
} from './illustrations/WordsImpactIllustrations';

export const SlideshowS4View: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProjectionMode, setIsProjectionMode] = useState(false);

  const [bubbleAnswers, setBubbleAnswers] = useState<
    Partial<
      Record<
        S4BubbleId,
        { choice: 'caresse' | 'pique'; isCorrect: boolean; explanation: string }
      >
    >
  >({});

  const currentSlide = SLIDES_S4[currentIndex];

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
        setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S4.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S4.length));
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

  const handleClassifyBubble = (bubbleId: S4BubbleId, choice: 'caresse' | 'pique') => {
    const res = checkWordKindClassification(bubbleId, choice);
    setBubbleAnswers((prev) => ({
      ...prev,
      [bubbleId]: { choice, ...res },
    }));
  };

  const resetObservationGame = () => {
    setBubbleAnswers({});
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
            <S4StorybookImage scene="accueil" className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'caressing_words' ||
      currentSlide.kind === 'what_to_do'
    ) {
      const visualKey = currentSlide.kind === 'caressing_words' ? 'caressent' : 'aide';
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
            <S4StorybookImage scene={visualKey} className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'power_of_words' ||
      currentSlide.kind === 'caressing_feeling'
    ) {
      const visualKey = currentSlide.kind === 'power_of_words' ? 'diapo2' : 'diapo4';
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-emerald-700">{currentSlide.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{currentSlide.title}</h2>
            <p className="text-lg font-semibold text-emerald-800">{currentSlide.subtitle}</p>
            <ul className="space-y-3 text-base sm:text-lg text-slate-700">
              {currentSlide.bodyLines.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {currentSlide.highlightText && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-base font-bold text-emerald-900">
                {currentSlide.highlightText}
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <S4StorybookImage
              scene={visualKey}
              className="w-full max-w-lg aspect-[4/3]"
            />
          </div>
        </div>
      );
    }

    if (
      currentSlide.kind === 'prickly_words' ||
      currentSlide.kind === 'prickly_feeling' ||
      currentSlide.kind === 'words_stay_head'
    ) {
      const visualKey =
        currentSlide.kind === 'prickly_feeling'
          ? 'diapo6'
          : currentSlide.kind === 'words_stay_head'
            ? 'diapo8'
            : 'piquent';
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
            <S4StorybookImage scene={visualKey} className="w-full max-w-lg aspect-[4/3]" />
          </div>
        </div>
      );
    }

    if (currentSlide.kind === 'game_observation') {
      const completed = isS4GameComplete(bubbleAnswers);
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
              Bravo la classe ! Vous savez reconnaître les mots qui caressent et les mots qui piquent.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {S4_SPEECH_BUBBLES.map((bubble) => {
              const answer = bubbleAnswers[bubble.id];
              return (
                <div
                  key={bubble.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <S4BubbleSceneVector bubbleId={bubble.id} className="w-full h-32" />
                    <h3 className="text-base font-bold text-slate-900">{bubble.quote}</h3>
                  </div>

                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleClassifyBubble(bubble.id, 'caresse')}
                        className={`inline-flex items-center justify-center px-2.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                          answer?.choice === 'caresse'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        Mot qui caresse
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassifyBubble(bubble.id, 'pique')}
                        className={`inline-flex items-center justify-center px-2.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                          answer?.choice === 'pique'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        Mot qui pique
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
                        {answer.isCorrect ? 'Exact ! ' : 'Écoute encore : '}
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
                Repère {idx + 1}
              </span>
              <p className="text-base font-semibold text-slate-900 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-4 max-w-3xl mx-auto">
          <ShieldCheck className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
          <p className="text-base font-medium text-slate-800">
            Si un mot te pique et reste dans ta tête, ne reste jamais seul avec ta peine : dis stop et parle tout de suite à un adulte de l’école ou à ta famille.
          </p>
        </div>
      </div>
    );
  };

  return (
    <SlideshowStageShell
      sessionLabel="Séance 4 — Les mots qui caressent, les mots qui piquent"
      slides={SLIDES_S4}
      currentIndex={currentIndex}
      isProjectionMode={isProjectionMode}
      onToggleProjection={toggleProjectionMode}
      onExitProjection={() => setIsProjectionMode(false)}
      onPrev={() => setCurrentIndex((prev) => prevSlideIndex(prev, SLIDES_S4.length))}
      onNext={() => setCurrentIndex((prev) => nextSlideIndex(prev, SLIDES_S4.length))}
      onSelectSlide={setCurrentIndex}
      teacherPrompt={currentSlide.teacherPrompt}
      stageTestId="slide-stage-s4"
      selectorAriaLabel="Sélecteur de diapositives Séance 4"
    >
      {renderSlideVisual()}
    </SlideshowStageShell>
  );
};
