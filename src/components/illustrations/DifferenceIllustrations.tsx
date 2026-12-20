import React from 'react';
import s6AccueilImg from '../../assets/images/s6_accueil_cp_1797417430521.jpg';
import s6GoutsImg from '../../assets/images/s6_gouts_differents_cp_1797417431477.jpg';
import s6MoquerieImg from '../../assets/images/s6_moquerie_triste_cp_1797417431922.jpg';
import s6AmisGouterImg from '../../assets/images/s6_amis_gouter_cp_1797417431904.jpg';
import s6LunettesCourseImg from '../../assets/images/s6_lunettes_course_cp_1797417433632.jpg';
import s6Diapo2Img from '../../assets/images/CP_S6_diapo_2_a6b3522e.jpg';
import s6Diapo6Img from '../../assets/images/CP_S6_diapo_6_2cc84be1.jpg';
import s6Diapo9Img from '../../assets/images/CP_S6_diapo_9_1efdadd9.jpg';
import { S6TasteId } from '../../data/session6Data';

export type S6VisualScene =
  | 'accueil'
  | 'gouts'
  | 'moquerie'
  | 'gouter'
  | 'lunettes_course'
  | 'diapo2'
  | 'diapo6'
  | 'diapo9';

const S6_IMAGE_MAP: Record<S6VisualScene, { src: string; alt: string }> = {
  accueil: {
    src: s6AccueilImg,
    alt: 'Quatre élèves de CP variés souriant ensemble dans la cour avec leurs passions différentes',
  },
  gouts: {
    src: s6GoutsImg,
    alt: 'Camarades jouant chacun selon ses goûts dans la cour : lecture calme, marelle et ballon',
  },
  moquerie: {
    src: s6MoquerieImg,
    alt: 'Enfant à lunettes triste sur un banc après une moquerie de camarades à l’arrière-plan',
  },
  gouter: {
    src: s6AmisGouterImg,
    alt: 'Deux meilleures amies souriantes partageant le goûter avec une pomme et une banane',
  },
  lunettes_course: {
    src: s6LunettesCourseImg,
    alt: 'Élève portant des lunettes courant joyeusement et vite sous les encouragements de son amie',
  },
  diapo2: {
    src: s6Diapo2Img,
    alt: 'Pareils et différents — Tous uniques, tous égaux dans la même classe',
  },
  diapo6: {
    src: s6Diapo6Img,
    alt: 'Se moquer fait reculer — Quand on rit d’une différence, l’autre n’ose plus participer (peine cachée, oser protéger)',
  },
  diapo9: {
    src: s6Diapo9Img,
    alt: 'La règle d’or du respect — On découvre les autres avec curiosité, jamais avec moquerie (écouter, rester amis)',
  },
};

export const S6StorybookImage: React.FC<{
  scene: S6VisualScene;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const asset = S6_IMAGE_MAP[scene];
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm ${className}`}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export const S6TasteIconSvg: React.FC<{ taste: S6TasteId; className?: string }> = ({
  taste,
  className = 'w-12 h-12',
}) => {
  if (taste === 'pinceau') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.5" />
        <path
          d="M20 44 L38 26 L44 32 L26 50 Z"
          fill="#F59E0B"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M38 26 C40 18 48 16 50 18 C52 20 50 28 44 32 Z"
          fill="#EC4899"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (taste === 'ballon') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#DCFCE7" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <polygon points="32,24 38,29 36,37 28,37 26,29" fill="#0F172A" />
        <line x1="32" y1="24" x2="32" y2="16" stroke="#0F172A" strokeWidth="2" />
        <line x1="38" y1="29" x2="46" y2="26" stroke="#0F172A" strokeWidth="2" />
        <line x1="26" y1="29" x2="18" y2="26" stroke="#0F172A" strokeWidth="2" />
      </svg>
    );
  }
  if (taste === 'livre') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" />
        <path
          d="M16 22 Q24 19 32 24 L32 46 Q24 41 16 44 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M48 22 Q40 19 32 24 L32 46 Q40 41 48 44 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="20" y1="29" x2="27" y2="29" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        <line x1="37" y1="29" x2="44" y2="29" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#F3E8FF" stroke="#0F172A" strokeWidth="2.5" />
      <path
        d="M26 42 L26 21 L44 17 L44 38"
        fill="none"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="43" r="5" fill="#A855F7" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="40" cy="39" r="5" fill="#A855F7" stroke="#0F172A" strokeWidth="2.5" />
    </svg>
  );
};
