import React, { useState } from 'react';
import { Check, CheckCircle2, Download } from 'lucide-react';
import { S9_CHAIN_LINKS } from '../data/session9Data';
import { downloadWorksheetS9Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S9ChainBadgeSvg } from './illustrations/TrustedAdultsIllustrations';

export const WorksheetS9View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [coloredLinks, setColoredLinks] = useState<Record<string, boolean>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS9Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 9)', 'pdf'));
  };

  const toggleLink = (id: string) => {
    setColoredLinks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 9 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec les maillons de confiance de l’école à colorier/relier, phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 9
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
          <S9ChainBadgeSvg className="w-14 h-10 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-sky-800">
            La chaîne des adultes
          </h1>
        </div>

        {/* Exercise 1: Color / link the chain of trusted adults */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je colorie et je relie les maillons des adultes de confiance de mon école :
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {S9_CHAIN_LINKS.map((link) => {
              const active = !!coloredLinks[link.id];
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => toggleLink(link.id)}
                  aria-pressed={active}
                  className={`flex items-center justify-between gap-3 rounded-full border-2 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-50 text-sky-950'
                      : 'border-slate-300 bg-slate-50/60 hover:border-sky-400'
                  }`}
                >
                  <div>
                    <p className="text-sm sm:text-base font-bold text-slate-900">{link.roleLabel}</p>
                    <p className="text-xs font-medium text-slate-500">{link.placeHint}</p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      active
                        ? 'border-sky-600 bg-sky-600 text-white'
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">chaîne</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">confiance</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>À l’école, les adultes forment une</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>pour m’aider.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Je peux parler à un adulte de</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>quand j’ai un souci.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Je parle à un adulte de l’école.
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
            À l’école, plusieurs adultes de confiance sont là pour m’écouter et me protéger : en classe, dans la cour, à la cantine et à la direction. Si l’un est occupé, je vais voir un autre maillon et j’en parle aussi à la maison.
          </p>
        </section>
      </article>
    </div>
  );
};
