import React from 'react';
import { ArrowRight, BookOpen, FileText, Palette, Presentation } from 'lucide-react';
import mascotImg from '../assets/images/mascot_meteo_emotions_1797413619385.jpg';
import bulleAccueilImg from '../assets/images/bulle_accueil_cp_1797414012111.jpg';
import s3AccueilImg from '../assets/images/s3_accueil_cp_1797414346452.jpg';
import s4AccueilImg from '../assets/images/s4_accueil_cp_1797415473326.jpg';
import s5AccueilImg from '../assets/images/s5_accueil_cp_1797415829085.jpg';
import s6AccueilImg from '../assets/images/s6_accueil_cp_1797417430521.jpg';
import s7AccueilImg from '../assets/images/s7_accueil_cp_1797417861008.jpg';
import s8AccueilImg from '../assets/images/s8_accueil_cp_1797418467760.jpg';
import s9AccueilImg from '../assets/images/s9_accueil_cp_1797499627363.jpg';
import s10AccueilImg from '../assets/images/s10_accueil_cp_1797500214014.jpg';

export type SessionId =
  | 'seance1'
  | 'seance2'
  | 'seance3'
  | 'seance4'
  | 'seance5'
  | 'seance6'
  | 'seance7'
  | 'seance8'
  | 'seance9'
  | 'seance10';
export type ResourceId = 'diaporama' | 'fiche' | 'trace' | 'dessin';

interface LandingViewProps {
  onSelectSession: (session: SessionId, resource?: ResourceId) => void;
}

interface SessionCardConfig {
  id: SessionId;
  meta: string;
  title: string;
  subtitle: string;
  focusPoints: string[];
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
}

const SESSION_CARDS: SessionCardConfig[] = [
  {
    id: 'seance1',
    meta: 'Séance 1 · CP · 45 min · 4 supports inclus',
    title: 'La météo des émotions',
    subtitle: 'Nommer la joie, la tristesse, la colère et la peur sur des visages.',
    focusPoints: [
      'Associer chaque ressenti à une image météo familière (soleil, pluie, orage, vent).',
      'Distinguer une émotion légitime d’un geste violent interdit.',
      'Oser dire ce que l’on ressent et demander de l’aide à un adulte.',
    ],
    imageSrc: mascotImg,
    imageAlt: 'Mascotte météo des émotions pour la Séance 1 CP',
    ctaLabel: 'Ouvrir la Séance 1',
  },
  {
    id: 'seance2',
    meta: 'Séance 2 · CP · 45 min · 4 supports inclus',
    title: 'Dans ma bulle',
    subtitle: 'Comprendre la notion d’espace personnel et le respect du corps de l’autre.',
    focusPoints: [
      'Visualiser sa bulle invisible et comprendre que son corps appartient à chacun.',
      'Distinguer un jeu partagé d’une bousculade ou d’une intrusion.',
      'Dire calmement « Recule s’il te plaît » et respecter le « non » des autres.',
    ],
    imageSrc: bulleAccueilImg,
    imageAlt: 'Enfant souriant dans sa bulle lumineuse pour la Séance 2 CP',
    ctaLabel: 'Ouvrir la Séance 2',
  },
  {
    id: 'seance3',
    meta: 'Séance 3 · CP · 45 min · 4 supports inclus',
    title: 'Pour de vrai ou pour de faux ?',
    subtitle: 'Différencier la bagarre pour jouer de la bagarre qui fait mal.',
    focusPoints: [
      'Repérer les indices d’un vrai jeu joyeux et les signes que ça dérape.',
      'Comprendre que « c’était pour rire » n’est pas une excuse quand l’autre a mal.',
      'Dire « Stop, ça fait mal ! », prévenir un adulte ou s’excuser et réparer.',
    ],
    imageSrc: s3AccueilImg,
    imageAlt: 'Deux camarades de CP souriants jouant calmement ensemble pour la Séance 3 CP',
    ctaLabel: 'Ouvrir la Séance 3',
  },
  {
    id: 'seance4',
    meta: 'Séance 4 · CP · 45 min · 4 supports inclus',
    title: 'Les mots qui caressent, les mots qui piquent',
    subtitle: 'Prendre conscience de l’impact des paroles sur les ressentis.',
    focusPoints: [
      'Découvrir que nos mots peuvent faire du bien comme une plume ou blesser comme une ortie.',
      'Trier les paroles douces et les paroles qui piquent et savoir pourquoi elles restent dans la tête.',
      'Ne pas croire les mots méchants, dire stop et en parler à un adulte.',
    ],
    imageSrc: s4AccueilImg,
    imageAlt: 'Nuage souriant, plume légère et bulles de parole douces pour la Séance 4 CP',
    ctaLabel: 'Ouvrir la Séance 4',
  },
  {
    id: 'seance5',
    meta: 'Séance 5 · CP · 45 min · 4 supports inclus',
    title: 'Dire « Stop ! »',
    subtitle: 'S’entraîner à dire non fermement avec sa voix et sa posture.',
    focusPoints: [
      'Adopter les 4 repères corporels du Stop : pieds au sol, dos droit, regard calme et main ouverte.',
      'Parler avec une voix claire et ferme sans crier méchamment ni frapper.',
      'Respecter le Stop d’un camarade et prévenir un adulte si l’autre n’écoute pas.',
    ],
    imageSrc: s5AccueilImg,
    imageAlt: 'Élève calme et droit montrant la paume de la main ouverte pour dire Stop lors de la Séance 5 CP',
    ctaLabel: 'Ouvrir la Séance 5',
  },
  {
    id: 'seance6',
    meta: 'Séance 6 · CP · 45 min · 4 supports inclus',
    title: 'Le droit à la différence',
    subtitle: 'Découvrir qu’on peut aimer des choses différentes et rester amis.',
    focusPoints: [
      'Comprendre que chacun a ses goûts, ses passions et des différences visibles ou invisibles.',
      'Voir pourquoi les moqueries blessent et poser la règle ferme du respect de chacun.',
      'Découvrir de nouvelles idées grâce aux autres et rester amis malgré nos différences.',
    ],
    imageSrc: s6AccueilImg,
    imageAlt: 'Quatre élèves de CP variés souriant ensemble avec leurs passions différentes pour la Séance 6 CP',
    ctaLabel: 'Ouvrir la Séance 6',
  },
  {
    id: 'seance7',
    meta: 'Séance 7 · CP · 45 min · 4 supports inclus',
    title: 'Tout seul dans la cour',
    subtitle: 'Repérer un camarade isolé et apprendre à l’inviter à jouer.',
    focusPoints: [
      'Distinguer une solitude choisie pour se calmer d’un isolement ou d’une mise à l’écart.',
      'Inviter avec douceur (« Tu veux jouer avec nous ? ») et faire une place dans la ronde.',
      'Respecter si l’autre préfère attendre et demander l’aide d’un adulte en cas de rejet.',
    ],
    imageSrc: s7AccueilImg,
    imageAlt: 'Enfant près d’un banc dans la cour accueilli par deux camarades souriants avec un ballon pour la Séance 7 CP',
    ctaLabel: 'Ouvrir la Séance 7',
  },
  {
    id: 'seance8',
    meta: 'Séance 8 · CP · 45 min · 4 supports inclus',
    title: 'Rapporter ou demander de l’aide ?',
    subtitle: 'Distinguer la délation (pour embêter) de l’alerte (pour protéger).',
    focusPoints: [
      'Comprendre la différence entre prévenir pour embêter et alerter pour protéger quelqu’un.',
      'Utiliser la question magique : « Est-ce que ça protège quelqu’un ? ».',
      'Oser expliquer calmement à un adulte bienveillant si quelqu’un a mal ou a peur.',
    ],
    imageSrc: s8AccueilImg,
    imageAlt: 'Enfant parlant sereinement à une enseignante bienveillante dans la classe pour la Séance 8 CP',
    ctaLabel: 'Ouvrir la Séance 8',
  },
  {
    id: 'seance9',
    meta: 'Séance 9 · CP · 45 min · 4 supports inclus',
    title: 'La chaîne des adultes',
    subtitle: 'Identifier tous les adultes de confiance dans l’école.',
    focusPoints: [
      'Connaître tous les adultes ressources : classe, cour, cantine, direction et soin.',
      'Comprendre que chaque adulte est un maillon relié aux autres si l’un est occupé.',
      'Oser demander de l’aide à l’école avec des phrases simples et en parler à la maison.',
    ],
    imageSrc: s9AccueilImg,
    imageAlt: 'École lumineuse entourée d’une chaîne bienveillante d’adultes et d’enfants pour la Séance 9 CP',
    ctaLabel: 'Ouvrir la Séance 9',
  },
  {
    id: 'seance10',
    meta: 'Séance 10 · CP · 45 min · 4 supports inclus',
    title: 'Notre arbre de la gentillesse',
    subtitle: 'Créer une affiche collective des gestes qui font du bien à la classe.',
    focusPoints: [
      'Identifier des gestes simples en classe et dans la cour (aider, partager, écouter, inviter).',
      'Fabriquer l’affiche collective de l’arbre de la gentillesse avec une feuille par élève.',
      'Synthétiser tout le parcours CP (émotions, bulle, Stop, adultes de confiance) pour toute l’année.',
    ],
    imageSrc: s10AccueilImg,
    imageAlt: 'Grand arbre feuillu rempli de feuilles colorées et de cœurs entouré d’élèves de CP pour la Séance 10',
    ctaLabel: 'Ouvrir la Séance 10',
  },
];

const QUICK_RESOURCES: { id: ResourceId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'diaporama', label: 'Diaporama', icon: Presentation },
  { id: 'fiche', label: 'Fiche pédagogique', icon: BookOpen },
  { id: 'trace', label: 'Trace écrite', icon: FileText },
  { id: 'dessin', label: 'Dessin', icon: Palette },
];

export const LandingView: React.FC<LandingViewProps> = ({ onSelectSession }) => {
  return (
    <div className="space-y-8">
      {/* Clean hero header */}
      <section className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-sky-700">
          École élémentaire · Niveau CP · Programme pHARe / EMC
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
          Prévention primaire et vivre-ensemble au CP
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Choisis une séance clé en main pour projeter le diaporama de 10 diapositives, consulter le déroulé enseignant et télécharger la trace écrite et le dessin des élèves au format A4.
        </p>
      </section>

      {/* Six session cards */}
      <section
        aria-label="Choisir une séance"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        {SESSION_CARDS.map((card) => (
          <article
            key={card.id}
            className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {card.meta}
                </p>
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    {card.title}
                  </h2>
                  <p className="text-base font-medium text-slate-700">
                    {card.subtitle}
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-slate-600 pt-1">
                  {card.focusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-7 sm:pb-7 space-y-4 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
                {QUICK_RESOURCES.map((res) => {
                  const Icon = res.icon;
                  return (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => onSelectSession(card.id, res.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50/80 text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Icon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span className="truncate">{res.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onSelectSession(card.id, 'diaporama')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold rounded-2xl bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
