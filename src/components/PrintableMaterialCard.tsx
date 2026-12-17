import React, { useState } from 'react';
import { CheckCircle2, Download, Scissors } from 'lucide-react';
import type { SessionId } from './LandingView';
import { PRINTABLE_MATERIALS_BY_SESSION } from '../data/printableMaterials';
import { downloadSessionMaterialPdf } from '../utils/materialPdfHelpers';
import { formatExportConfirmation } from '../utils/exportHelpers';

interface PrintableMaterialCardProps {
  sessionId: SessionId;
}

export const PrintableMaterialCard: React.FC<PrintableMaterialCardProps> = ({ sessionId }) => {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const material = PRINTABLE_MATERIALS_BY_SESSION[sessionId];

  if (!material) {
    return null;
  }

  const handleDownload = () => {
    downloadSessionMaterialPdf(sessionId);
    setConfirmation(
      formatExportConfirmation(`Le matériel imprimable (Séance ${material.sessionNumber})`, 'pdf')
    );
  };

  return (
    <div className="no-print rounded-xl border border-sky-200 bg-sky-50/75 p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-800">
            <Scissors className="w-3.5 h-3.5" />
            <span>Matériel de classe prêt à imprimer · {material.pagesLabel}</span>
          </div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900">{material.title}</h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {material.description}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          Télécharger le matériel (PDF)
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
        {material.contents.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-sky-200/80 bg-white px-3 py-2 font-medium"
          >
            {item}
          </li>
        ))}
      </ul>

      {confirmation && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs sm:text-sm font-medium text-emerald-900"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{confirmation}</span>
        </div>
      )}
    </div>
  );
};
