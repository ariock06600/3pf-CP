import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { EMOTIONS, EmotionId } from '../data/sessionData';
import { downloadWorksheetPdf, formatExportConfirmation } from '../utils/exportHelpers';
import { EmotionFaceSvg, WeatherIconSvg } from './illustrations/EmotionIllustrations';

const WORKSHEET_FACES: EmotionId[] = ['joie', 'tristesse', 'colere', 'peur'];
const WORKSHEET_WORDS: { id: EmotionId; word: string }[] = [
  { id: 'tristesse', word: 'LA TRISTESSE' },
  { id: 'peur', word: 'LA PEUR' },
  { id: 'joie', word: 'LA JOIE' },
  { id: 'colere', word: 'LA COLÈRE' },
];
const WORKSHEET_WEATHERS: EmotionId[] = ['colere', 'joie', 'peur', 'tristesse'];

export const WorksheetView: React.FC = () => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [checkedToday, setCheckedToday] = useState<EmotionId | null>(null);

  const handleDownloadPdf = () => {
    downloadWorksheetPdf();
    setConfirmation(formatExportConfirmation('La trace écrite CP', 'pdf'));
  };

  return (
    <div className="space-y-6">
      {/* Toolbar hidden on print */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Trace écrite imprimable (élève CP)
          </h2>
          <p className="text-sm text-slate-500">
            Fiche A4 avec lignes d’écriture larges, consignes courtes et encadré « Je retiens ».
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

      {/* Printable A4 Student Worksheet */}
      <article className="print-only-sheet max-w-[210mm] mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 text-slate-900">
        {/* Prénom / Date box */}
        <header className="rounded-xl border border-slate-300 p-4 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            CP · Vivre-ensemble (pHARe / EMC) · Séance 1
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
          La météo de mes émotions
        </h1>

        {/* Exercise 1: Matching faces - words - weather */}
        <section className="space-y-4 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            1. Je relie chaque visage au bon mot et à sa météo.
          </h3>

          <div className="grid grid-cols-3 gap-4 items-center">
            {/* Left column: Faces */}
            <div className="space-y-4">
              {WORKSHEET_FACES.map((faceId) => (
                <div key={faceId} className="flex items-center justify-between gap-2 h-20">
                  <EmotionFaceSvg emotion={faceId} className="w-16 h-16 shrink-0" monochrome />
                  <span className="w-3 h-3 rounded-full bg-slate-800 shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* Center column: Words */}
            <div className="space-y-4">
              {WORKSHEET_WORDS.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 h-20">
                  <span className="w-3 h-3 rounded-full bg-slate-800 shrink-0" aria-hidden="true" />
                  <span className="flex-1 text-center py-2 px-2 rounded-xl border-2 border-slate-300 font-bold text-sm sm:text-base tracking-wide text-slate-900">
                    {item.word}
                  </span>
                  <span className="w-3 h-3 rounded-full bg-slate-800 shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* Right column: Weather Icons */}
            <div className="space-y-4">
              {WORKSHEET_WEATHERS.map((weatherId) => (
                <div key={weatherId} className="flex items-center justify-between gap-2 h-20">
                  <span className="w-3 h-3 rounded-full bg-slate-800 shrink-0" aria-hidden="true" />
                  <WeatherIconSvg emotion={weatherId} className="w-16 h-16 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Exercise 2: Check today's mood */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            2. Aujourd’hui, quelle est ma météo ? Je coche une case.
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {EMOTIONS.map((emo) => {
              const selected = checkedToday === emo.id;
              return (
                <button
                  key={emo.id}
                  type="button"
                  onClick={() => setCheckedToday(emo.id)}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 text-center transition-colors cursor-pointer ${
                    selected
                      ? 'border-sky-600 bg-sky-50'
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <span
                      className={`w-6 h-6 rounded border-2 flex items-center justify-center text-sm font-bold ${
                        selected
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-500 bg-white'
                      }`}
                    >
                      {selected ? '✓' : ''}
                    </span>
                    <WeatherIconSvg emotion={emo.id} className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-sm text-slate-900">{emo.label}</p>
                  <p className="text-xs text-slate-600">{emo.syllables}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Exercise 3: Wide CP writing lines */}
        <section className="space-y-3 print-break-inside-avoid">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            3. J’écris un mot d’émotion en m’appliquant :
          </h3>
          <p className="text-sm text-slate-500 italic">
            Modèles : la joie · la peur · je parle à un adulte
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
            Toutes les émotions sont normales. J’ai le droit d’être en colère ou triste, mais je n’ai
            jamais le droit de taper ni de blesser avec des mots. Si quelque chose ne va pas, j’ose
            parler à un adulte.
          </p>
        </section>
      </article>
    </div>
  );
};
