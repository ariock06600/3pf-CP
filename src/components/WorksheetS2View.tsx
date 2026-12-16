import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { BUBBLE_OBSERVATION_SCENES, BubbleSceneId } from '../data/session2Data';
import { downloadWorksheetS2Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { BubbleSceneVector } from './illustrations/BubbleIllustrations';

export const WorksheetS2View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [circledColors, setCircledColors] = useState<Partial<Record<BubbleSceneId, 'vert' | 'rouge'>>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS2Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 2)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 2 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec exercice visuel (vert/rouge), phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 2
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
          Dans ma bulle
        </h1>

        {/* Exercise 1: Green vs Red visual circling */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. J’entoure en <span className="text-emerald-700">VERT</span> quand la bulle est respectée et en{' '}
            <span className="text-rose-700">ROUGE</span> quand elle est envahie.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BUBBLE_OBSERVATION_SCENES.map((scene) => {
              const colorChoice = circledColors[scene.id];
              return (
                <div
                  key={scene.id}
                  className={`rounded-2xl border-4 p-3 flex flex-col items-center text-center gap-2 transition-colors ${
                    colorChoice === 'vert'
                      ? 'border-emerald-500 bg-emerald-50/40'
                      : colorChoice === 'rouge'
                      ? 'border-rose-500 bg-rose-50/40'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  <BubbleSceneVector sceneId={scene.id} className="w-full h-28" />
                  <p className="font-bold text-sm text-slate-900">{scene.title}</p>
                  <div className="no-print flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setCircledColors((p) => ({ ...p, [scene.id]: 'vert' }))}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                    >
                      Vert
                    </button>
                    <button
                      type="button"
                      onClick={() => setCircledColors((p) => ({ ...p, [scene.id]: 'rouge' }))}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 cursor-pointer"
                    >
                      Rouge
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">bulle</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">accord</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Personne ne touche mon corps sans mon</span>
              <span className="inline-block w-36 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Si quelqu’un s’approche trop près, je protège ma</span>
              <span className="inline-block w-32 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Recule, tu es dans ma bulle.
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
            Chacun a sa bulle invisible autour de son corps. Mon corps m’appartient : je peux dire
            « Recule s’il te plaît » avec la main ouverte. Je demande toujours l’accord des autres
            et j’accepte quand on me dit non.
          </p>
        </section>
      </article>
    </div>
  );
};
