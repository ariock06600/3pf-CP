import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { S6_TASTES, S6TasteId } from '../data/session6Data';
import { downloadWorksheetS6Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S6TasteIconSvg } from './illustrations/DifferenceIllustrations';

export const WorksheetS6View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [tasteMarks, setTasteMarks] = useState<Partial<Record<S6TasteId, 'Léo' | 'Maya'>>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS6Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 6)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 6 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec goûts à entourer/relier, phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 6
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
          Le droit à la différence
        </h1>

        {/* Exercise 1: Pair / circle different tastes for two friends */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Deux amis aiment des choses différentes : j’entoure en{' '}
            <span className="text-sky-700">BLEU</span> les goûts de Léo et en{' '}
            <span className="text-emerald-700">VERT</span> ceux de Maya.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {S6_TASTES.map((item) => {
              const picked = tasteMarks[item.id];
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 transition-colors ${
                    picked === 'Léo'
                      ? 'border-sky-500 bg-sky-50/70'
                      : picked === 'Maya'
                      ? 'border-emerald-500 bg-emerald-50/70'
                      : 'border-slate-300 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <S6TasteIconSvg taste={item.id} className="w-12 h-12 shrink-0" />
                    <div>
                      <p className="text-sm sm:text-base font-bold text-slate-900">{item.label}</p>
                      <p className="text-xs font-medium text-slate-500">Ami : {item.friend}</p>
                    </div>
                  </div>
                  <div className="no-print flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setTasteMarks((p) => ({ ...p, [item.id]: 'Léo' }))}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer"
                    >
                      Bleu (Léo)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTasteMarks((p) => ({ ...p, [item.id]: 'Maya' }))}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                    >
                      Vert (Maya)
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">amis</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">moquer</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>On peut aimer des jeux différents et rester</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>On n’a jamais le droit de se</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>d’une différence.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Tous différents, tous amis !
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
            Chacun a le droit d’être soi-même et d’avoir ses propres goûts. On ne se moque jamais d’un camarade : nos différences rendent la classe plus riche et plus joyeuse.
          </p>
        </section>
      </article>
    </div>
  );
};
