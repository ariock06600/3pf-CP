import React, { useState } from 'react';
import { Check, CheckCircle2, Download } from 'lucide-react';
import { S10_WORKSHEET_GESTURES } from '../data/session10Data';
import { downloadWorksheetS10Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S10TreeBadgeSvg } from './illustrations/KindnessTreeIllustrations';

export const WorksheetS10View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [selectedGestures, setSelectedGestures] = useState<Record<string, boolean>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS10Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 10)', 'pdf'));
  };

  const toggleGesture = (id: string) => {
    setSelectedGestures((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 10 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec gestes de gentillesse à entourer/colorier, engagement de classe et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 10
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

        <div className="flex items-center justify-center gap-3">
          <S10TreeBadgeSvg className="w-12 h-12 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-sky-800">
            Notre arbre de la gentillesse
          </h1>
        </div>

        {/* Exercise 1: Circle or color kind gestures */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. J’entoure ou je colorie les gestes qui font grandir notre arbre de la gentillesse :
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {S10_WORKSHEET_GESTURES.map((item) => {
              const active = !!selectedGestures[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleGesture(item.id)}
                  aria-pressed={active}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-emerald-500 bg-emerald-50/70'
                      : 'border-slate-300 bg-slate-50/60 hover:border-sky-400'
                  }`}
                >
                  <div>
                    <p className="text-sm sm:text-base font-bold text-slate-900">{item.label}</p>
                    <p className="text-xs font-medium text-slate-500">{item.detail}</p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Exercise 2: Fill in the blank sentence */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            2. Je complète les phrases avec les mots :{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">gentil</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">arbre</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Chaque jour, je peux faire un petit geste</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Ce geste aide à faire pousser l’</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>de notre classe.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Un geste gentil fait du bien à la classe.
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
            Ensemble, chaque petit geste qui aide, partage ou invite fait grandir notre arbre de la gentillesse. En respectant les émotions, les bulles et les différences, nous faisons de notre classe un endroit sûr et joyeux.
          </p>
        </section>
      </article>
    </div>
  );
};
