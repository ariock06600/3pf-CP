import React from 'react';
import s10AccueilImg from '../../assets/images/s10_accueil_cp_1797500214014.jpg';
import s10ClasseGestesImg from '../../assets/images/s10_classe_gestes_cp_1797500214722.jpg';
import s10RamasserImg from '../../assets/images/s10_ramasser_cahiers_cp_1797500215805.jpg';
import s10BousculadeImg from '../../assets/images/s10_bousculade_rang_cp_1797500216457.jpg';
import s10InviterCourImg from '../../assets/images/s10_inviter_cour_cp_1797500216664.jpg';
import s10Diapo5Img from '../../assets/images/CP_S10_diapo_5_07851e50.jpg';
import s10Diapo6RamasserImg from '../../assets/images/CP_S10_diapo_6_Aider_un__l_ve___ramasser_ses_affaires_tomb_es_eb40c5e6.jpg';
import s10Diapo6InviterImg from '../../assets/images/CP_S10_diapo_6_Dire_Tu_veux_jouer_avec_nous_86e6d9fa.jpg';
import s10Diapo7Img from '../../assets/images/CP_S10_diapo_7_2ebe0997.jpg';
import s10Diapo8Img from '../../assets/images/CP_S10_diapo_8_a530c66d.jpg';
import s10Diapo9Img from '../../assets/images/CP_S10_diapo_9_05c9ecc8.jpg';
import s10Diapo10Img from '../../assets/images/CP_S10_diapo_10_704d4eed.jpg';

export type S10VisualScene =
  | 'accueil'
  | 'classe'
  | 'ramasser'
  | 'bousculer'
  | 'inviter'
  | 'diapo5'
  | 'diapo6_ramasser'
  | 'diapo6_inviter'
  | 'diapo7'
  | 'diapo8'
  | 'diapo9'
  | 'diapo10';

const S10_IMAGE_MAP: Record<S10VisualScene, { src: string; alt: string }> = {
  accueil: {
    src: s10AccueilImg,
    alt: 'Grand arbre feuillu et lumineux rempli de feuilles colorées et de cœurs entouré d’élèves souriants de CP',
  },
  classe: {
    src: s10ClasseGestesImg,
    alt: 'Élèves de CP en classe partageant un crayon et rangeant des livres devant une affiche d’arbre collectif',
  },
  ramasser: {
    src: s10RamasserImg,
    alt: 'Camarade souriant aidant un élève à ramasser ses cahiers et crayons tombés par terre',
  },
  bousculer: {
    src: s10BousculadeImg,
    alt: 'Élève bousculant le cartable d’un camarade dans le rang dans le couloir de l’école',
  },
  inviter: {
    src: s10InviterCourImg,
    alt: 'Deux enfants souriants invitant un camarade avec son ballon à jouer dans la cour de récréation',
  },
  diapo5: {
    src: s10Diapo5Img,
    alt: 'Un arbre qui grandit chaque jour — Chaque petit geste gentil ajoute une nouvelle feuille (aider, partager, inviter)',
  },
  diapo6_ramasser: {
    src: s10Diapo6RamasserImg,
    alt: 'Élèves souriants qui s’entraident dans le couloir pour ramasser des cahiers et une trousse tombés par terre',
  },
  diapo6_inviter: {
    src: s10Diapo6InviterImg,
    alt: 'Deux camarades souriants avec un ballon s’approchent d’un élève assis sur le banc pour l’inviter à jouer',
  },
  diapo7: {
    src: s10Diapo7Img,
    alt: 'Notre affiche collective — Accrochée au mur, elle rappelle les gestes qui font du bien',
  },
  diapo8: {
    src: s10Diapo8Img,
    alt: 'Tout ce que nous avons appris — Des émotions au respect de la bulle, jusqu’à la chaîne des adultes',
  },
  diapo9: {
    src: s10Diapo9Img,
    alt: 'Notre promesse pour l’année — Veiller les uns sur les autres dans toute l’école (gentillesse, courage)',
  },
  diapo10: {
    src: s10Diapo10Img,
    alt: 'Chaque petit geste gentil ajoute une feuille sur notre arbre de classe',
  },
};

export const S10StorybookImage: React.FC<{
  scene: S10VisualScene;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const asset = S10_IMAGE_MAP[scene];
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

export const S10TreeBadgeSvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="27" y="37" width="10" height="20" rx="3" fill="#B45309" />
    <circle cx="32" cy="24" r="15" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
    <circle cx="20" cy="29" r="10" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
    <circle cx="44" cy="29" r="10" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
    <path
      d="M32 28 C29 24.5, 25 25.5, 26 29.5 C27 32, 32 35, 32 35 C32 35, 37 32, 38 29.5 C39 25.5, 35 24.5, 32 28 Z"
      fill="#FB7185"
    />
  </svg>
);
