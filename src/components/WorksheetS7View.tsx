import React, { useState } from 'react';
import { Check, CheckCircle2, Download } from 'lucide-react';
import { S7_INVITATION_PHRASES, S7_WORKSHEET_GESTURES } from '../data/session7Data';
import { downloadWorksheetS7Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S7CourtyardBenchSvg } from './illustrations/PlaygroundIllustrations';

export const WorksheetS7View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [selectedPhrase, setSelectedPhrase] = useState<string | null>(null);
  const [checkedGestures, setCheckedGestures] = useState<Record<string, boolean>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS7Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 7)', 'pdf'));
  };

  const toggleGesture = (id: string) => {
    setCheckedGestures((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 7 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec invitation accueillante à entourer, gestes à cocher, phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 7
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
          Tout seul dans la cour
        </h1>

        {/* Exercise 1: Visual courtyard invitation + good gestures */}
        <section className="space-y-4 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. J’entoure la bonne phrase d’invitation et je coche les bons gestes d’accueil.
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-slate-200 bg-sky-50/40 p-4">
            <S7CourtyardBenchSvg className="w-24 h-20 shrink-0" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 w-full">
              {S7_INVITATION_PHRASES.map((phrase) => {
                const picked = selectedPhrase === phrase.id;
                return (
                  <button
                    key={phrase.id}
                    type="button"
                    onClick={() => setSelectedPhrase(phrase.id)}
                    aria-pressed={picked}
                    className={`rounded-2xl border-2 px-4 py-3 text-sm font-bold transition-colors cursor-pointer ${
                      picked
                        ? phrase.isWelcoming
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-sky-400'
                    }`}
                  >
                    {phrase.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            {S7_WORKSHEET_GESTURES.map((gesture) => {
              const checked = !!checkedGestures[gesture.id];
              return (
                <button
                  key={gesture.id}
                  type="button"
                  onClick={() => toggleGesture(gesture.id)}
                  aria-pressed={checked}
                  className={`w-full flex items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-colors cursor-pointer ${
                    checked
                      ? gesture.isGoodGesture
                        ? 'border-emerald-500 bg-emerald-50/70'
                        : 'border-rose-400 bg-rose-50/70'
                      : 'border-slate-300 bg-slate-50/60 hover:border-sky-300'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                      checked
                        ? gesture.isGoodGesture
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-4 h-4" />}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {gesture.label}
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">inviter</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">place</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Je peux</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>un camarade seul à jouer.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Je lui fais une</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>dans le jeu.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase d’accueil en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Tu veux jouer avec nous ?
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
            Dans la cour, si je vois un camarade tout seul qui voudrait jouer, je l’invite avec le sourire : « Tu veux jouer avec nous ? ». S’il préfère rester au calme, je le respecte. Si un enfant est toujours rejeté, j’en parle à un adulte.
          </p>
        </section>
      </article>
    </div>
  );
};
