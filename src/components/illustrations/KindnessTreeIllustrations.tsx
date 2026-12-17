import React from 'react';
import s10AccueilImg from '../../assets/images/s10_accueil_cp_1797500214014.jpg';
import s10ClasseGestesImg from '../../assets/images/s10_classe_gestes_cp_1797500214722.jpg';
import s10RamasserImg from '../../assets/images/s10_ramasser_cahiers_cp_1797500215805.jpg';
import s10BousculadeImg from '../../assets/images/s10_bousculade_rang_cp_1797500216457.jpg';
import s10InviterCourImg from '../../assets/images/s10_inviter_cour_cp_1797500216664.jpg';

export type S10VisualScene =
  | 'accueil'
  | 'classe'
  | 'ramasser'
  | 'bousculer'
  | 'inviter';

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
