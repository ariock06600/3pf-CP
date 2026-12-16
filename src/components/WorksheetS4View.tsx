import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { S4_SPEECH_BUBBLES, S4BubbleId } from '../data/session4Data';
import { downloadWorksheetS4Pdf, formatExportConfirmation } from '../utils/exportHelpers';

export const WorksheetS4View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [bubbleColors, setBubbleColors] = useState<Partial<Record<S4BubbleId, 'doux' | 'pique'>>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS4Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 4)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 4 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec bulles de parole à colorier, phrase à trous et encadré « Je retiens ».
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Télécharger en PDF
          </button>
        </div>
      </div>

      {confirmation && (
        <div
          role="status"
          className="no-print flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{confirmation}</span>
        </div>
      )}

      <article className="print-only-sheet max-w-[210mm] mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 text-slate-900">
        <header className="rounded-xl border border-slate-300 p-4 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            CP · Vivre-ensemble (pHARe / EMC) · Séance 4
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base font-semibold text-slate-900">
            <div className="flex items-end gap-2">
              <span className="whitespace-nowrap">Prénom :</span>
              <span className="flex-1 border-b-2 border-slate-400 h-5" />
            </div>
            <div className="flex items-end gap-2">
              <span className="whitespace-nowrap">Date :</span>
              <span className="flex-1 border-b-2 border-slate-400 h-5" />
            </div>
          </div>
        </header>

        <h1 className="text-2xl sm:text-3xl font-bold text-center text-sky-800">
          Les mots qui caressent, les mots qui piquent
        </h1>

        {/* Exercise 1: Color speech bubbles */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je colorie la bulle en <span className="text-sky-700">BLEU / VERT</span> si le mot caresse, ou en{' '}
            <span className="text-amber-700">ROSE / ORANGE</span> s’il pique.
          </h3>

          <div className="space-y-3">
            {S4_SPEECH_BUBBLES.map((bubble) => {
              const colorChoice = bubbleColors[bubble.id];
              return (
                <div
                  key={bubble.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div
                    className={`flex-1 rounded-3xl border-2 px-5 py-3.5 text-base font-bold transition-colors ${
                      colorChoice === 'doux'
                        ? 'border-sky-500 bg-sky-100 text-sky-950'
                        : colorChoice === 'pique'
                        ? 'border-amber-500 bg-amber-100 text-amber-950'
                        : 'border-slate-800 bg-white text-slate-900'
                    }`}
                  >
                    {bubble.quote}
                  </div>

                  <div className="no-print flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setBubbleColors((p) => ({ ...p, [bubble.id]: 'doux' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
                    >
                      Bleu / Vert
                    </button>
                    <button
                      type="button"
                      onClick={() => setBubbleColors((p) => ({ ...p, [bubble.id]: 'pique' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                    >
                      Rose / Orange
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Exercise 2: Fill in the blank sentence */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            2. Je complète les phrases avec les mots :{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">doux</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">mal</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Les mots</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>font sourire et réchauffent le cœur.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Les mots qui piquent font</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>à l’intérieur.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris une phrase douce de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Merci ! Tu veux jouer ?
          </p>
          <div className="space-y-5 pt-1">
            {[0, 1].map((lineIdx) => (
              <div key={lineIdx} className="relative h-10 flex flex-col justify-between">
                <div className="border-b border-slate-300" />
                <div className="border-b-2 border-sky-500" />
                <div className="border-b border-slate-300" />
              </div>
            ))}
          </div>
        </section>

        {/* Je retiens box */}
        <section className="rounded-2xl border-2 border-sky-400 bg-sky-50/70 p-5 space-y-2 print-break-inside-avoid">
          <h3 className="text-lg font-bold text-sky-900">Je retiens</h3>
          <p className="text-base text-slate-800 leading-relaxed">
            Les mots ont un grand pouvoir : certains caressent et font grandir, d’autres piquent et
            restent parfois longtemps dans la tête. Si un mot me blesse, je dis « Stop » et j’en parle à un adulte.
          </p>
        </section>
      </article>
    </div>
  );
};
