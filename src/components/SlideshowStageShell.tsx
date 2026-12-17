import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, MonitorPlay } from 'lucide-react';
import { ThemeSwitcher } from './ThemeSwitcher';

export interface SlideSummaryItem {
  id: string | number;
  title: string;
}

interface SlideshowStageShellProps {
  sessionLabel: string;
  slides: SlideSummaryItem[];
  currentIndex: number;
  isProjectionMode: boolean;
  onToggleProjection: () => void;
  onExitProjection: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
  teacherPrompt: string;
  stageTestId: string;
  selectorAriaLabel: string;
  children: React.ReactNode;
}

export const SlideshowStageShell: React.FC<SlideshowStageShellProps> = ({
  sessionLabel,
  slides,
  currentIndex,
  isProjectionMode,
  onToggleProjection,
  onExitProjection,
  onPrev,
  onNext,
  onSelectSlide,
  teacherPrompt,
  stageTestId,
  selectorAriaLabel,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wasFullscreenRef = useRef(false);

  const totalSlides = slides.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalSlides) * 100);

  // Sync browser native Fullscreen API with projection mode state
  useEffect(() => {
    const syncFullscreen = async () => {
      try {
        if (isProjectionMode && containerRef.current && !document.fullscreenElement) {
          if (containerRef.current.requestFullscreen) {
            await containerRef.current.requestFullscreen();
            wasFullscreenRef.current = true;
          }
        } else if (!isProjectionMode && document.fullscreenElement) {
          wasFullscreenRef.current = false;
          await document.exitFullscreen();
        }
      } catch {
        // Fallback gracefully to CSS full-viewport projection overlay
      }
    };
    void syncFullscreen();
  }, [isProjectionMode]);

  useEffect(() => {
    const handleFsChange = () => {
      if (document.fullscreenElement) {
        wasFullscreenRef.current = true;
      } else if (wasFullscreenRef.current) {
        wasFullscreenRef.current = false;
        if (isProjectionMode) {
          onExitProjection();
        }
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, [isProjectionMode, onExitProjection]);

  if (isProjectionMode) {
    return (
      <div
        ref={containerRef}
        data-testid="projection-overlay"
        className="projection-backdrop fixed inset-0 z-50 flex flex-col justify-between overflow-hidden"
      >
        {/* Top Projection HUD */}
        <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-3 sm:pt-4 pb-2 shrink-0">
          <div className="projection-hud rounded-2xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sky-600 text-white shrink-0">
                <MonitorPlay className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {sessionLabel}
                </p>
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  Diapositive {currentIndex + 1} sur {totalSlides}
                </p>
              </div>
            </div>

            {/* Smooth Progress Bar */}
            <div className="hidden lg:flex items-center gap-3 flex-1 max-w-xs mx-4">
              <div
                role="progressbar"
                aria-valuenow={currentIndex + 1}
                aria-valuemin={1}
                aria-valuemax={totalSlides}
                aria-label="Progression du diaporama"
                className="w-full h-2 rounded-full bg-slate-100 overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-600 tabular-nums shrink-0">
                {progressPercent}%
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <ThemeSwitcher compact />
              <button
                type="button"
                onClick={onToggleProjection}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Minimize2 className="w-4 h-4" />
                <span>Quitter</span>
              </button>
            </div>
          </div>
        </header>

        {/* Centered Widescreen Projection Stage */}
        <main className="w-full max-w-7xl mx-auto flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 py-2">
          <section
            aria-live="polite"
            data-testid={stageTestId}
            className="projection-card projection-stage-content relative w-full max-h-full overflow-y-auto rounded-[2rem] border p-6 sm:p-10 lg:px-14 lg:py-11 flex flex-col justify-center"
          >
            <div
              key={currentIndex}
              className="projection-slide-enter w-full"
            >
              {children}
            </div>
          </section>
        </main>

        {/* Bottom Projection Dock */}
        <footer className="w-full max-w-7xl mx-auto px-4 sm:px-8 pb-3 sm:pb-4 pt-2 shrink-0">
          <div className="projection-hud rounded-2xl border px-3 sm:px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-5 h-5" />
              Précédent
            </button>

            <nav
              aria-label={selectorAriaLabel}
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {slides.map((slide, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => onSelectSlide(idx)}
                    aria-label={`Diapositive ${idx + 1} : ${slide.title}`}
                    aria-current={active ? 'step' : undefined}
                    className={`w-9 h-9 text-sm font-bold rounded-xl transition-all tabular-nums cursor-pointer ${
                      active
                        ? 'bg-sky-600 text-white shadow-sm scale-105'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </nav>

            <div className="w-full sm:w-auto flex items-center justify-end gap-3">
              <span className="hidden xl:inline text-xs font-medium text-slate-500 whitespace-nowrap">
                ← / → · Échap
              </span>
              <button
                type="button"
                onClick={onNext}
                disabled={currentIndex === totalSlides - 1}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                Suivant
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-5">
      {/* Slideshow standard top bar controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-900 tabular-nums">
            Diapositive {currentIndex + 1} / {totalSlides}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-sm text-slate-500 hidden sm:inline">
            Raccourcis clavier : flèches gauche / droite
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleProjection}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Maximize2 className="w-4 h-4 text-sky-600" />
          Plein écran / Projection classe
        </button>
      </div>

      {/* Main Slide Canvas */}
      <section
        aria-live="polite"
        data-testid={stageTestId}
        className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-10 flex flex-col justify-center min-h-[460px]"
      >
        {children}
      </section>

      {/* Navigation bar: Prev / 1..10 selector / Next */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          Précédent
        </button>

        <nav
          aria-label={selectorAriaLabel}
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {slides.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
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
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          Suivant
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Discreet teacher guidance note (hidden in full classroom projection) */}
      <aside className="rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4">
        <p className="text-xs font-semibold text-slate-500">
          Repère pour l’enseignant · Diapositive {currentIndex + 1}
        </p>
        <p className="text-sm text-slate-700 mt-1">{teacherPrompt}</p>
      </aside>
    </div>
  );
};
