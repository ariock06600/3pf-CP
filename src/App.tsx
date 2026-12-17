import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Download, FileText, Palette, Presentation } from 'lucide-react';
import { LandingView, ResourceId, SessionId } from './components/LandingView';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { PRINTABLE_MATERIALS_BY_SESSION } from './data/printableMaterials';
import { downloadSessionMaterialPdf } from './utils/materialPdfHelpers';
import { formatExportConfirmation } from './utils/exportHelpers';
import { SlideshowView } from './components/SlideshowView';
import { LessonPlanView } from './components/LessonPlanView';
import { WorksheetView } from './components/WorksheetView';
import { ColoringView } from './components/ColoringView';
import { SlideshowS2View } from './components/SlideshowS2View';
import { LessonPlanS2View } from './components/LessonPlanS2View';
import { WorksheetS2View } from './components/WorksheetS2View';
import { ColoringS2View } from './components/ColoringS2View';
import { SlideshowS3View } from './components/SlideshowS3View';
import { LessonPlanS3View } from './components/LessonPlanS3View';
import { WorksheetS3View } from './components/WorksheetS3View';
import { ColoringS3View } from './components/ColoringS3View';
import { SlideshowS4View } from './components/SlideshowS4View';
import { LessonPlanS4View } from './components/LessonPlanS4View';
import { WorksheetS4View } from './components/WorksheetS4View';
import { ColoringS4View } from './components/ColoringS4View';
import { SlideshowS5View } from './components/SlideshowS5View';
import { LessonPlanS5View } from './components/LessonPlanS5View';
import { WorksheetS5View } from './components/WorksheetS5View';
import { ColoringS5View } from './components/ColoringS5View';
import { SlideshowS6View } from './components/SlideshowS6View';
import { LessonPlanS6View } from './components/LessonPlanS6View';
import { WorksheetS6View } from './components/WorksheetS6View';
import { ColoringS6View } from './components/ColoringS6View';
import { SlideshowS7View } from './components/SlideshowS7View';
import { LessonPlanS7View } from './components/LessonPlanS7View';
import { WorksheetS7View } from './components/WorksheetS7View';
import { ColoringS7View } from './components/ColoringS7View';
import { SlideshowS8View } from './components/SlideshowS8View';
import { LessonPlanS8View } from './components/LessonPlanS8View';
import { WorksheetS8View } from './components/WorksheetS8View';
import { ColoringS8View } from './components/ColoringS8View';
import { SlideshowS9View } from './components/SlideshowS9View';
import { LessonPlanS9View } from './components/LessonPlanS9View';
import { WorksheetS9View } from './components/WorksheetS9View';
import { ColoringS9View } from './components/ColoringS9View';
import { SlideshowS10View } from './components/SlideshowS10View';
import { LessonPlanS10View } from './components/LessonPlanS10View';
import { WorksheetS10View } from './components/WorksheetS10View';
import { ColoringS10View } from './components/ColoringS10View';

type AppPage = 'landing' | SessionId;

interface NavResourceItem {
  id: ResourceId;
  buttonLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const RESOURCE_TABS: NavResourceItem[] = [
  {
    id: 'diaporama',
    buttonLabel: 'Diaporama (10 diapositives)',
    icon: Presentation,
  },
  {
    id: 'fiche',
    buttonLabel: 'Fiche pédagogique',
    icon: BookOpen,
  },
  {
    id: 'trace',
    buttonLabel: 'Trace écrite imprimable',
    icon: FileText,
  },
  {
    id: 'dessin',
    buttonLabel: 'Dessin imprimable',
    icon: Palette,
  },
];

const SESSION_HEADERS: Record<SessionId, { meta: string; title: string }> = {
  seance1: {
    meta: 'CP · Programme pHARe / EMC · Séance 1 : Comprendre ses ressentis, distinguer le jeu de la violence et oser parler',
    title: 'Séance 1 — La météo des émotions',
  },
  seance2: {
    meta: 'CP · Programme pHARe / EMC · Séance 2 : Comprendre l’espace personnel et le respect du corps de l’autre',
    title: 'Séance 2 — Dans ma bulle',
  },
  seance3: {
    meta: 'CP · Programme pHARe / EMC · Séance 3 : Différencier la bagarre pour jouer de la bagarre qui fait mal',
    title: 'Séance 3 — Pour de vrai ou pour de faux ?',
  },
  seance4: {
    meta: 'CP · Programme pHARe / EMC · Séance 4 : Prendre conscience de l’impact des paroles',
    title: 'Séance 4 — Les mots qui caressent, les mots qui piquent',
  },
  seance5: {
    meta: 'CP · Programme pHARe / EMC · Séance 5 : S’entraîner à dire non fermement avec sa voix et sa posture',
    title: 'Séance 5 — Dire « Stop ! »',
  },
  seance6: {
    meta: 'CP · Programme pHARe / EMC · Séance 6 : Découvrir qu’on peut aimer des choses différentes et rester amis',
    title: 'Séance 6 — Le droit à la différence',
  },
  seance7: {
    meta: 'CP · Programme pHARe / EMC · Séance 7 : Repérer un camarade isolé et apprendre à l’inviter à jouer',
    title: 'Séance 7 — Tout seul dans la cour',
  },
  seance8: {
    meta: 'CP · Programme pHARe / EMC · Séance 8 : Distinguer la délation (pour embêter) de l’alerte (pour protéger)',
    title: 'Séance 8 — Rapporter ou demander de l’aide ?',
  },
  seance9: {
    meta: 'CP · Programme pHARe / EMC · Séance 9 : Identifier tous les adultes de confiance dans l’école',
    title: 'Séance 9 — La chaîne des adultes',
  },
  seance10: {
    meta: 'CP · Programme pHARe / EMC · Séance 10 : Créer une affiche collective des gestes qui font du bien à la classe',
    title: 'Séance 10 — Notre arbre de la gentillesse',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('landing');
  const [activeResource, setActiveResource] = useState<ResourceId>('diaporama');
  const [materialNotice, setMaterialNotice] = useState<string | null>(null);

  const openSession = (session: SessionId, resource: ResourceId = 'diaporama') => {
    setActivePage(session);
    setActiveResource(resource);
    setMaterialNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadSessionMaterial = (session: SessionId) => {
    const mat = PRINTABLE_MATERIALS_BY_SESSION[session];
    if (!mat) return;
    downloadSessionMaterialPdf(session);
    setMaterialNotice(
      formatExportConfirmation(`Le matériel imprimable (Séance ${mat.sessionNumber})`, 'pdf')
    );
  };

  const handleHeaderAction = () => {
    if (activePage === 'landing') {
      openSession('seance10', 'diaporama');
    } else if (activeResource === 'diaporama') {
      setActiveResource('fiche');
    } else {
      setActiveResource('diaporama');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* 3-zone Top Bar (hidden on print) */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActivePage('landing')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Parcours pHARe · CP
          </button>

          <nav
            aria-label="Navigation entre les séances"
            className="hidden xl:flex items-center gap-2.5 text-[13px] font-medium"
          >
            <button
              type="button"
              onClick={() => setActivePage('landing')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'landing'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Accueil
            </button>
            <button
              type="button"
              onClick={() => openSession('seance1', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance1'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 1
            </button>
            <button
              type="button"
              onClick={() => openSession('seance2', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance2'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 2
            </button>
            <button
              type="button"
              onClick={() => openSession('seance3', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance3'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 3
            </button>
            <button
              type="button"
              onClick={() => openSession('seance4', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance4'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 4
            </button>
            <button
              type="button"
              onClick={() => openSession('seance5', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance5'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 5
            </button>
            <button
              type="button"
              onClick={() => openSession('seance6', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance6'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 6
            </button>
            <button
              type="button"
              onClick={() => openSession('seance7', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance7'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 7
            </button>
            <button
              type="button"
              onClick={() => openSession('seance8', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance8'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 8
            </button>
            <button
              type="button"
              onClick={() => openSession('seance9', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance9'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 9
            </button>
            <button
              type="button"
              onClick={() => openSession('seance10', 'diaporama')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'seance10'
                  ? 'border-sky-600 text-sky-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Séance 10
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderAction}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activePage === 'landing' ? (
                <>
                  <Presentation className="w-4 h-4" />
                  <span>Ouvrir Séance 10</span>
                </>
              ) : activeResource === 'diaporama' ? (
                <>
                  <BookOpen className="w-4 h-4" />
                  <span>Préparer la séance</span>
                </>
              ) : (
                <>
                  <Presentation className="w-4 h-4" />
                  <span>Projeter le diaporama</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {activePage === 'landing' ? (
          <>
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                10 séances progressives · Diaporamas, fiches et supports élèves
              </span>
              <ThemeSwitcher />
            </div>
            <LandingView onSelectSession={openSession} />
          </>
        ) : (
          <>
            {/* Session Header + 4 Direct-Access Resource Buttons (hidden on print) */}
            <section className="no-print space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActivePage('landing')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Toutes les séances
                </button>

                <div className="flex items-center gap-3 ml-auto">
                  <ThemeSwitcher />
                </div>

                <div className="w-full flex flex-wrap items-center gap-2 xl:hidden">
                  <button
                    type="button"
                    onClick={() => openSession('seance1', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance1'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 1
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance2', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance2'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 2
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance3', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance3'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 3
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance4', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance4'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 4
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance5', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance5'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 5
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance6', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance6'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 6
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance7', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance7'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 7
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance8', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance8'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 8
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance9', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance9'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 9
                  </button>
                  <button
                    type="button"
                    onClick={() => openSession('seance10', activeResource)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                      activePage === 'seance10'
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Séance 10
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-slate-500">
                    {SESSION_HEADERS[activePage].meta}
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    {SESSION_HEADERS[activePage].title}
                  </h1>
                </div>

                {PRINTABLE_MATERIALS_BY_SESSION[activePage] && (
                  <button
                    type="button"
                    onClick={() => handleDownloadSessionMaterial(activePage)}
                    title={PRINTABLE_MATERIALS_BY_SESSION[activePage]?.title}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Télécharger le matériel (PDF)</span>
                  </button>
                )}
              </div>

              {materialNotice && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{materialNotice}</span>
                </div>
              )}

              <div
                role="tablist"
                aria-label="Choisir une ressource de la séance"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {RESOURCE_TABS.map((item) => {
                  const Icon = item.icon;
                  const active = activeResource === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveResource(item.id)}
                      className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300 hover:bg-sky-50/40'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          active ? 'text-white' : 'text-sky-600'
                        }`}
                      />
                      <span className="text-sm font-semibold whitespace-nowrap truncate">
                        {item.buttonLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Active Session & Resource View */}
            {activePage === 'seance1' && (
              <>
                {activeResource === 'diaporama' && <SlideshowView />}
                {activeResource === 'fiche' && <LessonPlanView />}
                {activeResource === 'trace' && <WorksheetView />}
                {activeResource === 'dessin' && <ColoringView />}
              </>
            )}

            {activePage === 'seance2' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS2View />}
                {activeResource === 'fiche' && <LessonPlanS2View />}
                {activeResource === 'trace' && <WorksheetS2View />}
                {activeResource === 'dessin' && <ColoringS2View />}
              </>
            )}

            {activePage === 'seance3' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS3View />}
                {activeResource === 'fiche' && <LessonPlanS3View />}
                {activeResource === 'trace' && <WorksheetS3View />}
                {activeResource === 'dessin' && <ColoringS3View />}
              </>
            )}

            {activePage === 'seance4' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS4View />}
                {activeResource === 'fiche' && <LessonPlanS4View />}
                {activeResource === 'trace' && <WorksheetS4View />}
                {activeResource === 'dessin' && <ColoringS4View />}
              </>
            )}

            {activePage === 'seance5' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS5View />}
                {activeResource === 'fiche' && <LessonPlanS5View />}
                {activeResource === 'trace' && <WorksheetS5View />}
                {activeResource === 'dessin' && <ColoringS5View />}
              </>
            )}

            {activePage === 'seance6' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS6View />}
                {activeResource === 'fiche' && <LessonPlanS6View />}
                {activeResource === 'trace' && <WorksheetS6View />}
                {activeResource === 'dessin' && <ColoringS6View />}
              </>
            )}

            {activePage === 'seance7' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS7View />}
                {activeResource === 'fiche' && <LessonPlanS7View />}
                {activeResource === 'trace' && <WorksheetS7View />}
                {activeResource === 'dessin' && <ColoringS7View />}
              </>
            )}

            {activePage === 'seance8' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS8View />}
                {activeResource === 'fiche' && <LessonPlanS8View />}
                {activeResource === 'trace' && <WorksheetS8View />}
                {activeResource === 'dessin' && <ColoringS8View />}
              </>
            )}

            {activePage === 'seance9' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS9View />}
                {activeResource === 'fiche' && <LessonPlanS9View />}
                {activeResource === 'trace' && <WorksheetS9View />}
                {activeResource === 'dessin' && <ColoringS9View />}
              </>
            )}

            {activePage === 'seance10' && (
              <>
                {activeResource === 'diaporama' && <SlideshowS10View />}
                {activeResource === 'fiche' && <LessonPlanS10View />}
                {activeResource === 'trace' && <WorksheetS10View />}
                {activeResource === 'dessin' && <ColoringS10View />}
              </>
            )}
          </>
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Parcours CP · Prévention pHARe / EMC · Séances 1 à 10</span>
          <span>Supports téléchargeables au format A4</span>
        </div>
      </footer>
    </div>
  );
}
