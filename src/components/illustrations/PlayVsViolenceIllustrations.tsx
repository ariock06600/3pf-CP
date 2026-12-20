import React, { useState } from 'react';
import s3AccueilImg from '../../assets/images/s3_accueil_cp_1797414346452.jpg';
import s3SuperherosImg from '../../assets/images/s3_superheros_cp_1797414348824.jpg';
import s3IndicesDerapeImg from '../../assets/images/s3_indices_derape_cp_1797414347618.jpg';
import s3DireStopImg from '../../assets/images/s3_dire_stop_cp_1797414350434.jpg';
import s3CrochePiedImg from '../../assets/images/s3_croche_pied_cp_1797416526584.jpg';
import s3Diapo4Img from '../../assets/images/CP_S3_diapo_4_ada15817.jpg';
import s3Diapo6Img from '../../assets/images/CP_S3_diapo_6_933b4c53.jpg';
import s3Diapo9Img from '../../assets/images/CP_S3_diapo_9_5e80de90.jpg';
import { S3SceneId } from '../../data/session3Data';

export type S3VisualKey =
  | 'accueil'
  | 'superheros'
  | 'indices_derape'
  | 'dire_stop'
  | 'croche_pied'
  | 'diapo4'
  | 'diapo6'
  | 'diapo9';

const S3_STORYBOOK_ASSETS: Record<S3VisualKey, { src: string; alt: string }> = {
  accueil: {
    src: s3AccueilImg,
    alt: 'Deux camarades de CP souriants jouant calmement ensemble aux cubes',
  },
  superheros: {
    src: s3SuperherosImg,
    alt: 'Deux amis qui rient en faisant semblant d’être des super-héros sans se toucher',
  },
  indices_derape: {
    src: s3IndicesDerapeImg,
    alt: 'Un camarade s’arrête et vient s’excuser quand son ami est triste sur le banc',
  },
  dire_stop: {
    src: s3DireStopImg,
    alt: 'Une élève fait le geste stop et va prévenir une adulte de confiance dans la cour',
  },
  croche_pied: {
    src: s3CrochePiedImg,
    alt: 'Un élève assis par terre après un croche-pied se tient le genou avec tristesse',
  },
  diapo4: {
    src: s3Diapo4Img,
    alt: 'Enfants joyeux qui jouent ensemble dans la cour de récréation sous le regard bienveillant d’une adulte',
  },
  diapo6: {
    src: s3Diapo6Img,
    alt: 'Un élève triste assis sur un banc consolé par une camarade et une amie qui lui tend un dessin',
  },
  diapo9: {
    src: s3Diapo9Img,
    alt: 'Une élève tend la main ouverte pour arrêter un jeu tandis qu’un camarade s’arrête devant elle sous le regard d’une adulte bienveillante',
  },
};

export const S3FallbackSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Deux amis jouant calmement">
    <rect x="10" y="10" width="400" height="260" rx="28" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    <circle cx="150" cy="128" r="32" fill="#FDE68A" stroke="#1E293B" strokeWidth="3.5" />
    <path d="M138 136 Q150 148 162 136" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="270" cy="128" r="32" fill="#FED7AA" stroke="#1E293B" strokeWidth="3.5" />
    <path d="M258 136 Q270 148 282 136" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const S3StorybookImage: React.FC<{
  scene: S3VisualKey;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const [hasError, setHasError] = useState(false);
  const asset = S3_STORYBOOK_ASSETS[scene];

  if (hasError) {
    return <S3FallbackSvg className={className} />;
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export const S3CluesCompareSvg: React.FC<{
  mode: 'good' | 'bad';
  className?: string;
}> = ({ mode, className = 'w-full max-w-md h-auto' }) => {
  if (mode === 'good') {
    return (
      <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Les indices d’un jeu qui reste un jeu">
        <rect x="8" y="8" width="364" height="224" rx="22" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2.5" />
        <g transform="translate(115, 118)">
          <circle cx="0" cy="0" r="38" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M-16 -6 Q-10 -14 -4 -6" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M4 -6 Q10 -14 16 -6" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M-16 10 Q0 24 16 10" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g transform="translate(265, 118)">
          <circle cx="0" cy="0" r="38" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M-16 -6 Q-10 -14 -4 -6" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M4 -6 Q10 -14 16 -6" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M-16 10 Q0 24 16 10" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <text x="190" y="206" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          On sourit à deux, personne n’est bloqué !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Les indices que le jeu dérape">
      <rect x="8" y="8" width="364" height="224" rx="22" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2.5" />
      <g transform="translate(120, 114)">
        <circle cx="0" cy="0" r="38" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3.5" />
        <path d="M-18 -10 Q-10 -12 -4 -16" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 -10 Q10 -12 4 -16" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-11" cy="-2" r="3.5" fill="#1E293B" />
        <circle cx="11" cy="-2" r="3.5" fill="#1E293B" />
        <path d="M18 6 C22 14 22 20 18 22 C14 22 14 14 18 6 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
        <path d="M-15 18 Q0 6 15 18" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g transform="translate(260, 114)">
        <rect x="-42" y="-26" width="88" height="44" rx="14" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
        <text x="2" y="2" textAnchor="middle" fill="#B91C1C" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          STOP !
        </text>
      </g>
      <text x="190" y="206" textAnchor="middle" fill="#B91C1C" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
        Des larmes ou la peur = on arrête tout !
      </text>
    </svg>
  );
};

export const S3SceneVector: React.FC<{
  sceneId: S3SceneId;
  className?: string;
}> = ({ sceneId, className = 'w-full h-36' }) => {
  if (sceneId === 'superheros_riant') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Super-héros qui rient ensemble">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
        <circle cx="84" cy="78" r="22" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        <path d="M75 84 Q84 94 93 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="77" cy="73" r="2.5" fill="#1E293B" />
        <circle cx="91" cy="73" r="2.5" fill="#1E293B" />
        <circle cx="176" cy="78" r="22" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
        <path d="M167 84 Q176 94 185 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="169" cy="73" r="2.5" fill="#1E293B" />
        <circle cx="183" cy="73" r="2.5" fill="#1E293B" />
        <text x="130" y="28" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          On rit à deux sans se toucher
        </text>
      </svg>
    );
  }

  if (sceneId === 'croche_pied') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Croche-pied dangereux dans la cour">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2" />
        <circle cx="96" cy="74" r="20" fill="#FEE2E2" stroke="#1E293B" strokeWidth="3" />
        <circle cx="90" cy="70" r="2.5" fill="#1E293B" />
        <circle cx="102" cy="70" r="2.5" fill="#1E293B" />
        <ellipse cx="96" cy="83" rx="5" ry="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        {/* Warning triangle */}
        <polygon points="184,54 158,98 210,98" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
        <text x="184" y="90" textAnchor="middle" fill="#991B1B" fontSize="20" fontWeight="700">!</text>
        <text x="130" y="28" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          Croche-pied : danger !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Camarade qui pleure après bousculade">
      <rect x="4" y="4" width="252" height="142" rx="18" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2" />
      <circle cx="130" cy="78" r="24" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
      <circle cx="122" cy="72" r="2.5" fill="#1E293B" />
      <circle cx="138" cy="72" r="2.5" fill="#1E293B" />
      <path d="M142 78 C146 84 146 89 142 90 C138 90 138 84 142 78 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
      <path d="M118 89 Q130 79 142 89" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <text x="130" y="28" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
        Quelqu’un pleure : stop !
      </text>
    </svg>
  );
};
