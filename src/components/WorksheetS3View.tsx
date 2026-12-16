import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { S3_OBSERVATION_SCENES, S3SceneId } from '../data/session3Data';
import { downloadWorksheetS3Pdf, formatExportConfirmation } from '../utils/exportHelpers';
import { S3SceneVector } from './illustrations/PlayVsViolenceIllustrations';

export const WorksheetS3View: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [dotColors, setDotColors] = useState<Partial<Record<S3SceneId, 'vert' | 'rouge'>>>({});

  const handleDownloadPdf = () => {
    downloadWorksheetS3Pdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP (Séance 3)', 'pdf'));
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable — Séance 3 (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec pastilles à colorier (vert/rouge), phrase à trous et encadré « Je retiens ».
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
            CP · Vivre-ensemble (pHARe / EMC) · Séance 3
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
          Pour de vrai ou pour de faux ?
        </h1>

        {/* Exercise 1: Colorable green/red dots */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je colorie la pastille en <span className="text-emerald-700">VERT</span> si c’est un jeu sans danger, ou en{' '}
            <span className="text-rose-700">ROUGE</span> si ça fait mal.
          </h3>

          <div className="space-y-3">
            {S3_OBSERVATION_SCENES.map((scene) => {
              const colorChoice = dotColors[scene.id];
              return (
                <div
                  key={scene.id}
                  className="rounded-2xl border border-slate-300 bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-label={`Pastille pour ${scene.title}`}
                      className={`w-10 h-10 rounded-full border-2 border-slate-900 shrink-0 transition-colors ${
                        colorChoice === 'vert'
                          ? 'bg-emerald-500'
                          : colorChoice === 'rouge'
                          ? 'bg-rose-500'
                          : 'bg-white'
                      }`}
                    />
                    <S3SceneVector sceneId={scene.id} className="w-24 h-14 shrink-0 hidden sm:block" />
                    <div>
                      <p className="font-bold text-sm sm:text-base text-slate-900">{scene.title}</p>
                      <p className="text-xs sm:text-sm text-slate-600">{scene.description}</p>
                    </div>
                  </div>

                  <div className="no-print flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDotColors((p) => ({ ...p, [scene.id]: 'vert' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                    >
                      Vert
                    </button>
                    <button
                      type="button"
                      onClick={() => setDotColors((p) => ({ ...p, [scene.id]: 'rouge' }))}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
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
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">mal</span>{' '}
            ·{' '}
            <span className="underline decoration-sky-400 decoration-2 underline-offset-4">deux</span>
          </h3>
          <div className="rounded-xl border border-slate-300 p-4 space-y-4 text-base font-medium text-slate-900">
            <p className="flex flex-wrap items-end gap-2">
              <span>Un vrai jeu rend content à</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>.</span>
            </p>
            <p className="flex flex-wrap items-end gap-2">
              <span>Si ça fait</span>
              <span className="inline-block w-28 border-b-2 border-slate-500 h-5" />
              <span>ou peur, ce n’est plus un jeu.</span>
            </p>
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris la phrase de la classe en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèle : Stop, ça fait mal !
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
            Un jeu est réussi quand tout le monde est d’accord et rit ensemble. Dès que quelqu’un a mal,
            a peur ou dit « Stop », on s’arrête tout de suite. « C’était pour rire » n’est pas une excuse.
          </p>
        </section>
      </article>
    </div>
  );
};
