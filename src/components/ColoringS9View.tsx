import React, { useRef, useState } from 'react';
import { CheckCircle2, Download, FileImage } from 'lucide-react';
import {
  downloadColoringPdf,
  downloadColoringPng,
  downloadColoringSvg,
  formatExportConfirmation,
} from '../utils/exportHelpers';
import { TrustedAdultsColoringSheetSvg } from './illustrations/TrustedAdultsColoringSheetSvg';

export const ColoringS9View: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadPdf = async () => {
    if (!svgRef.current) return;
    setIsExporting(true);
    try {
      await downloadColoringPdf(svgRef.current, 'dessin-a-colorier-cp-chaine-des-adultes');
      setConfirmation(formatExportConfirmation('Le dessin à colorier (Séance 9)', 'pdf'));
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    setIsExporting(true);
    try {
      await downloadColoringPng(svgRef.current, 'dessin-a-colorier-cp-chaine-des-adultes');
      setConfirmation(formatExportConfirmation('Le dessin à colorier (Séance 9)', 'png'));
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadSvg = async () => {
    if (!svgRef.current) return;
    setIsExporting(true);
    try {
      await downloadColoringSvg(svgRef.current, 'dessin-a-colorier-cp-chaine-des-adultes');
      setConfirmation(formatExportConfirmation('Le dessin à colorier (Séance 9)', 'svg'));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Dessin à colorier — Séance 9 (planche CP)
          </h2>
          <p className="text-sm text-slate-500">
            Enfant souriant au centre d’une chaîne de maillons reliés aux adultes bienveillants devant l’école, avec un soleil et des cœurs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isExporting}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileImage className="w-4 h-4" />
            Télécharger PNG
          </button>
          <button
            type="button"
            disabled={isExporting}
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Télécharger SVG
          </button>
          <button
            type="button"
            disabled={isExporting}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Télécharger PDF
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

      <div className="print-only-sheet max-w-[210mm] mx-auto rounded-2xl border border-slate-200 bg-white p-3 sm:p-6">
        <TrustedAdultsColoringSheetSvg ref={svgRef} className="w-full h-auto" />
      </div>
    </div>
  );
};
