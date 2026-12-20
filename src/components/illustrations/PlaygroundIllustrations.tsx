import React from 'react';
import s7AccueilImg from '../../assets/images/s7_accueil_cp_1797417861008.jpg';
import s7SeulCourImg from '../../assets/images/s7_seul_cour_cp_1797417860223.jpg';
import s7InvitationRondeImg from '../../assets/images/s7_invitation_ronde_cp_1797417859042.jpg';
import s7GroupeEcartImg from '../../assets/images/s7_groupe_ecart_cp_1797417861690.jpg';
import s7AideAdulteImg from '../../assets/images/s7_aide_adulte_cour_cp_1797417861942.jpg';
import s7Diapo4Img from '../../assets/images/CP_S7_diapo_4_5804c275.jpg';
import s7Diapo5Img from '../../assets/images/CP_S7_diapo_5_0f98b383.jpg';
import s7Diapo6Img from '../../assets/images/CP_S7_diapo_6_4232c274.jpg';
import s7Diapo10Img from '../../assets/images/CP_S7_diapo_10_5cbb4bdd.jpg';

export type S7VisualScene =
  | 'accueil'
  | 'seul_cour'
  | 'invitation_ronde'
  | 'groupe_ecart'
  | 'aide_adulte'
  | 'diapo4'
  | 'diapo5'
  | 'diapo6'
  | 'diapo10';

const S7_IMAGE_MAP: Record<S7VisualScene, { src: string; alt: string }> = {
  accueil: {
    src: s7AccueilImg,
    alt: 'Enfant timide assis près d’un banc dans la cour tandis que deux camarades souriants s’approchent avec un ballon pour l’inviter',
  },
  seul_cour: {
    src: s7SeulCourImg,
    alt: 'Élève assis seul près du préau et d’un banc avec sa petite peluche pendant la récréation',
  },
  invitation_ronde: {
    src: s7InvitationRondeImg,
    alt: 'Deux enfants souriants ouvrant leur ronde avec un ballon pour accueillir un camarade dans le jeu',
  },
  groupe_ecart: {
    src: s7GroupeEcartImg,
    alt: 'Groupe de trois enfants s’éloignant en riant dans la cour pendant qu’un camarade reste seul près du préau',
  },
  aide_adulte: {
    src: s7AideAdulteImg,
    alt: 'Élève venant prévenir une enseignante bienveillante dans la cour en lui montrant un camarade resté isolé',
  },
  diapo4: {
    src: s7Diapo4Img,
    alt: 'Repérer un camarade isolé — Un regard attentif suffit pour remarquer celui qui reste à l’écart',
  },
  diapo5: {
    src: s7Diapo5Img,
    alt: 'Des mots simples pour inviter — Sourire et inviter un camarade à jouer',
  },
  diapo6: {
    src: s7Diapo6Img,
    alt: 'Si l’autre dit « non merci » — On respecte son besoin de calme et on garde la porte ouverte',
  },
  diapo10: {
    src: s7Diapo10Img,
    alt: 'Personne ne reste seul sur le banc : un geste simple ouvre la ronde',
  },
};

export const S7StorybookImage: React.FC<{
  scene: S7VisualScene;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const asset = S7_IMAGE_MAP[scene];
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

export const S7CourtyardBenchSvg: React.FC<{ className?: string }> = ({
  className = 'w-20 h-16',
}) => (
  <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
    <rect x="6" y="6" width="108" height="78" rx="14" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    {/* Wooden bench */}
    <rect x="20" y="54" width="80" height="8" rx="3" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" />
    <rect x="28" y="62" width="6" height="12" fill="#94A3B8" stroke="#0F172A" strokeWidth="2" />
    <rect x="86" y="62" width="6" height="12" fill="#94A3B8" stroke="#0F172A" strokeWidth="2" />
    {/* Seated child */}
    <circle cx="42" cy="36" r="10" fill="#FDBA74" stroke="#0F172A" strokeWidth="2" />
    <circle cx="39" cy="35" r="1.3" fill="#0F172A" />
    <circle cx="45" cy="35" r="1.3" fill="#0F172A" />
    <path d="M39 40 Q42 42 45 40" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
    {/* Friendly approaching child with ball */}
    <circle cx="80" cy="32" r="10" fill="#A7F3D0" stroke="#0F172A" strokeWidth="2" />
    <circle cx="77" cy="31" r="1.3" fill="#0F172A" />
    <circle cx="83" cy="31" r="1.3" fill="#0F172A" />
    <path d="M76 35 Q80 39 84 35" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="95" cy="48" r="7" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
  </svg>
);
