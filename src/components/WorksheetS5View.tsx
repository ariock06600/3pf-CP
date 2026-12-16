import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { S5_WORKSHEET_REFLEXES } from '../data/session5Data';
import { downloadWorksheetS5Pdf, formatExportConfirmation } from '../utils/exportHelpers';

export const WorksheetS5View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [reflexMarks, setReflexMarks] = useState<Record<string, 'check' | 'cross'>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS5Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 5)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 5 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec réflexes du « Stop » à cocher ou barrer, phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 5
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
          Dire « Stop ! »
        </h1>

        {/* Exercise 1: Check good reflexes vs cross out bad ones */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je <span className="text-emerald-700">coche (✓)</span> les bons réflexes du « Stop » et je{' '}
            <span className="text-rose-700">barre (✗)</span> ce qu’il ne faut pas faire.
          </h3>

          <div className="space-y-2.5">
            {S5_WORKSHEET_REFLEXES.map((item) => {
              const mark = reflexMarks[item.id];
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-md border-2 flex items-center justify-center font-bold text-base shrink-0 ${
                        mark === 'check'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                          : mark === 'cross'
                          ? 'border-rose-600 bg-rose-50 text-rose-700'
                          : 'border-slate-700 bg-white text-transparent'
                      }`}
                    >
                      {mark === 'check' ? '✓' : mark === 'cross' ? '✗' : ''}
                    </div>
                    <p
                      className={`text-sm sm:text-base font-semibold ${
                        mark === 'cross'
                          ? 'line-through text-slate-500'
                          : 'text-slate-900'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>

                  <div className="no-print flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setReflexMarks((p) => ({ ...p, [item.id]: 'check' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                    >
                      Cocher (Bon)
                    </button>
                    <button
                      type="button"
                      onClick={() => setReflexMarks((p) => ({ ...p, [item.id]: 'cross' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                    >
                      Barrer (À éviter)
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">droit</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">ferme</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Pour dire « Stop », je me tiens</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>J’utilise une voix calme et</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase du « Stop » en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Stop, je n’aime pas ça !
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
            Pour poser une limite, je me tiens droit, je tends ma main ouverte et je dis « Stop ! » avec une voix ferme, sans frapper. Si l’autre n’écoute pas, je m’éloigne et je préviens un adulte.
          </p>
        </section>
      </article>
    </div>
  );
};
