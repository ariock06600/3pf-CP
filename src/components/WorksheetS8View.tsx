import React, { useState } from 'react';
import { Check, CheckCircle2, Download } from 'lucide-react';
import { S8_WORKSHEET_SITUATIONS } from '../data/session8Data';
import { downloadWorksheetS8Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S8HeartShieldBadgeSvg } from './illustrations/AlertVsTattleIllustrations';

export const WorksheetS8View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS8Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 8)', 'pdf'));
  };

  const toggleSituation = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 8 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec situations d’alerte à cocher/colorier, phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 8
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
          <S8HeartShieldBadgeSvg className="w-11 h-11 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-sky-800">
            Rapporter ou demander de l’aide ?
          </h1>
        </div>

        {/* Exercise 1: Check or color green when asking for help to protect */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je coche ou colorie en{' '}
            <span className="text-emerald-700">VERT</span> les situations où l’on demande de l’aide pour protéger un camarade.
          </h3>

          <div className="space-y-2.5">
            {S8_WORKSHEET_SITUATIONS.map((sit) => {
              const checked = !!checkedIds[sit.id];
              return (
                <button
                  key={sit.id}
                  type="button"
                  onClick={() => toggleSituation(sit.id)}
                  aria-pressed={checked}
                  className={`w-full flex items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-colors cursor-pointer ${
                    checked
                      ? sit.needsAlertToProtect
                        ? 'border-emerald-500 bg-emerald-50/70'
                        : 'border-amber-400 bg-amber-50/70'
                      : 'border-slate-300 bg-slate-50/60 hover:border-sky-300'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                      checked
                        ? sit.needsAlertToProtect
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-amber-600 bg-amber-600 text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-4 h-4" />}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {sit.label}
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">aide</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">protéger</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Quand quelqu’un a mal ou a peur, je demande de l’</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Parler à un adulte pour</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>n’est jamais « rapporter ».</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Je demande de l’aide pour protéger.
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
            Je me pose la question magique : « Est-ce que ça protège quelqu’un ? ». Demander de l’aide à un adulte quand quelqu’un a mal, a peur ou est rejeté n’est jamais être rapporteur : c’est un geste courageux pour protéger.
          </p>
        </section>
      </article>
    </div>
  );
};
