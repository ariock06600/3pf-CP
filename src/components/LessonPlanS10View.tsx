import React, { useState } from 'react';
import { CheckCircle2, Download, Scissors } from 'lucide-react';
import { LESSON_PLAN_S10 } from '../data/session10Data';
import { downloadLessonPlanS10Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { downloadSessionMaterialPdf } from '../utils/materialPdfHelpers';
import { PrintableMaterialCard } from './PrintableMaterialCard';

export const LessonPlanS10View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleDownloadPdf = () => {
    downloadLessonPlanS10Pdf();
    setConfirmation(formatExportConfirmation('La fiche pédagogique (Séance 10)', 'pdf'));
  };

  const handleDownloadMaterialPdf = () => {
    downloadSessionMaterialPdf('seance10');
    setConfirmation(formatExportConfirmation('Le matériel imprimable (Séance 10)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Fiche pédagogique de l’enseignant — Séance 10
          </h2>
          <p className="text-sm text-slate-500">
            Document A4 complet à télécharger en PDF.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadMaterialPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Scissors className="w-4 h-4" />
            Télécharger le matériel (PDF)
          </button>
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

      <article className="print-only-sheet max-w-[210mm] mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-7 text-slate-900">
        <header className="border-b border-slate-200 pb-5 space-y-2">
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            {LESSON_PLAN_S10.headerMeta} · Durée totale :{' '}
            <span className="tabular-nums font-semibold text-slate-700">
              {LESSON_PLAN_S10.durationTotal}
            </span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
            {LESSON_PLAN_S10.title}
          </h1>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 print-break-inside-avoid">
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-sky-800">Objectifs pédagogiques</h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
              {LESSON_PLAN_S10.objectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-sky-800">Compétences visées (EMC / pHARe)</h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
              {LESSON_PLAN_S10.competencies.map((comp) => (
                <li key={comp}>{comp}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3 print-break-inside-avoid">
          <h3 className="text-base font-bold text-slate-900">
            Matériel de classe simple et économique
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {LESSON_PLAN_S10.materials.map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-slate-600 text-xs mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>
          <PrintableMaterialCard sessionId="seance10" />
        </section>

        <section className="space-y-4">
          <h3 className="text-base font-bold text-sky-800">
            Déroulé détaillé et chronométré (45 minutes)
          </h3>
          <div className="space-y-3">
            {LESSON_PLAN_S10.phases.map((phase) => (
              <div
                key={phase.stepNumber}
                className="rounded-xl border border-slate-200 p-4 space-y-2 print-break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {phase.stepNumber}. {phase.title}
                  </h4>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {phase.duration} · {phase.modality}
                  </span>
                </div>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Rôle de l’enseignant :</span>{' '}
                  {phase.teacherActions}
                </p>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Activité des élèves :</span>{' '}
                  {phase.studentActions}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 print-break-inside-avoid">
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-sky-800">
              Posture enseignante et points de vigilance
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
              {LESSON_PLAN_S10.postureAndVigilance.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-sky-800">Prolongements possibles</h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
              {LESSON_PLAN_S10.extensions.map((ext) => (
                <li key={ext}>{ext}</li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
};
