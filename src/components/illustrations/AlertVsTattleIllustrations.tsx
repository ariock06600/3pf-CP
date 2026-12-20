import React from 'react';
import s8AccueilImg from '../../assets/images/s8_accueil_cp_1797418467760.jpg';
import s8ProtegerGenouImg from '../../assets/images/s8_proteger_genou_cp_1797418467941.jpg';
import s8PoussePleureImg from '../../assets/images/s8_pousse_pleure_cp_1797418471086.jpg';
import s8CrayonOublieImg from '../../assets/images/s8_crayon_oublie_cp_1797418468660.jpg';
import s8AdulteEcouteImg from '../../assets/images/s8_adulte_ecoute_cp_1797418470729.jpg';
import s8Diapo2Img from '../../assets/images/CP_S8_diapo_2_87822344.jpg';
import s8Diapo5Img from '../../assets/images/CP_S8_diapo_5_fd9a82f8.jpg';
import s8Diapo9Img from '../../assets/images/CP_S8_diapo_9_7f791c50.jpg';
import s8Diapo10Img from '../../assets/images/CP_S8_diapo_10_51364b95.jpg';

export type S8VisualScene =
  | 'accueil'
  | 'proteger_genou'
  | 'pousse_pleure'
  | 'crayon_oublie'
  | 'adulte_ecoute'
  | 'diapo2'
  | 'diapo5'
  | 'diapo9'
  | 'diapo10';

const S8_IMAGE_MAP: Record<S8VisualScene, { src: string; alt: string }> = {
  accueil: {
    src: s8AccueilImg,
    alt: 'Enfant parlant sereinement à une enseignante bienveillante accroupie à sa hauteur dans une classe lumineuse',
  },
  proteger_genou: {
    src: s8ProtegerGenouImg,
    alt: 'Élève blessé au genou dans la cour consolé par un camarade qui cherche de l’aide auprès d’une surveillante',
  },
  pousse_pleure: {
    src: s8PoussePleureImg,
    alt: 'Camarade qui pleure près du banc après avoir été poussé pendant qu’une amie reste près de lui pour prévenir un adulte',
  },
  crayon_oublie: {
    src: s8CrayonOublieImg,
    alt: 'Un simple crayon oublié sur un bureau de classe sans aucun danger pendant qu’un camarade le montre du doigt',
  },
  adulte_ecoute: {
    src: s8AdulteEcouteImg,
    alt: 'Adulte de l’école écoutant avec attention et calme une élève qui lui explique la situation dans le couloir',
  },
  diapo2: {
    src: s8Diapo2Img,
    alt: 'Protéger ≠ rapporter — Dire pour aider un ami en danger, c’est du courage (aider, protéger)',
  },
  diapo5: {
    src: s8Diapo5Img,
    alt: 'La question magique — Quelqu’un a mal ? Est-ce grave ?',
  },
  diapo9: {
    src: s8Diapo9Img,
    alt: 'Ce que fait l’adulte — Il écoute calmement, vérifie et met tout le monde en sécurité',
  },
  diapo10: {
    src: s8Diapo10Img,
    alt: 'Parler pour protéger quelqu’un, ce n’est jamais rapporter : c’est prendre soin',
  },
};

export const S8StorybookImage: React.FC<{
  scene: S8VisualScene;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const asset = S8_IMAGE_MAP[scene];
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

export const S8HeartShieldBadgeSvg: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path
      d="M32 6 L54 14 V31 C54 45 43 54 32 58 C21 54 10 45 10 31 V14 Z"
      fill="#E0F2FE"
      stroke="#0284C7"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M32 45 C32 45 20 36 20 27 C20 23 23 20 27 20 C29.5 20 31 21.5 32 23 C33 21.5 34.5 20 37 20 C41 20 44 23 44 27 C44 36 32 45 32 45 Z"
      fill="#38BDF8"
      stroke="#0F172A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);
