import React from 'react';
import s9AccueilImg from '../../assets/images/s9_accueil_cp_1797499627363.jpg';
import s9AdultesEcoleImg from '../../assets/images/s9_adultes_ecole_cp_1797499627835.jpg';
import s9CourImg from '../../assets/images/s9_cour_recreation_cp_1797499628549.jpg';
import s9CantineImg from '../../assets/images/s9_cantine_cp_1797499628505.jpg';
import s9ClasseImg from '../../assets/images/s9_classe_confiance_cp_1797499630507.jpg';
import s9Diapo2Img from '../../assets/images/CP_S9_diapo_2_8c6894f3.jpg';
import s9Diapo4Img from '../../assets/images/CP_S9_diapo_4_435da2ea.jpg';
import s9Diapo8Img from '../../assets/images/CP_S9_diapo_8_be5b9a2e.jpg';
import s9Diapo10Img from '../../assets/images/CP_S9_diapo_10_52deef7d.jpg';

export type S9VisualScene =
  | 'accueil'
  | 'adultes_ecole'
  | 'cour'
  | 'cantine'
  | 'classe'
  | 'diapo2'
  | 'diapo4'
  | 'diapo8'
  | 'diapo10';

const S9_IMAGE_MAP: Record<S9VisualScene, { src: string; alt: string }> = {
  accueil: {
    src: s9AccueilImg,
    alt: 'École lumineuse entourée d’une chaîne bienveillante d’adultes et d’enfants qui se tiennent la main',
  },
  adultes_ecole: {
    src: s9AdultesEcoleImg,
    alt: 'Quatre adultes de confiance de l’école : enseignante, ATSEM ou AESH, infirmière scolaire et directrice accueillante',
  },
  cour: {
    src: s9CourImg,
    alt: 'Enfant venant parler calmement à une adulte de surveillance dans la cour pendant la récréation',
  },
  cantine: {
    src: s9CantineImg,
    alt: 'Élève exprimant une inquiétude à une animatrice attentive pendant le repas à la cantine',
  },
  classe: {
    src: s9ClasseImg,
    alt: 'Élève expliquant calmement une gêne dans la classe à son enseignante et à l’AESH à l’écoute',
  },
  diapo2: {
    src: s9Diapo2Img,
    alt: 'Un adulte de confiance — Quelqu’un qui m’écoute, me croit et agit pour me protéger (écoute, protection)',
  },
  diapo4: {
    src: s9Diapo4Img,
    alt: 'Pourquoi une chaîne ? Si le premier adulte est occupé, je passe au maillon suivant : classe, cour, cantine',
  },
  diapo8: {
    src: s9Diapo8Img,
    alt: 'À la maison aussi — Je peux aussi parler à mes parents ou aux adultes de ma famille',
  },
  diapo10: {
    src: s9Diapo10Img,
    alt: 'Maillon après maillon, des adultes de confiance veillent sur toi toute la journée',
  },
};

export const S9StorybookImage: React.FC<{
  scene: S9VisualScene;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const asset = S9_IMAGE_MAP[scene];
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

export const S9ChainBadgeSvg: React.FC<{ className?: string }> = ({
  className = 'w-14 h-12',
}) => (
  <svg viewBox="0 0 80 48" className={className} aria-hidden="true">
    <rect
      x="6"
      y="14"
      width="30"
      height="20"
      rx="10"
      fill="#E0F2FE"
      stroke="#0284C7"
      strokeWidth="3.5"
    />
    <rect
      x="26"
      y="14"
      width="28"
      height="20"
      rx="10"
      fill="#FEF3C7"
      stroke="#D97706"
      strokeWidth="3.5"
    />
    <rect
      x="44"
      y="14"
      width="30"
      height="20"
      rx="10"
      fill="#DCFCE7"
      stroke="#059669"
      strokeWidth="3.5"
    />
  </svg>
);
