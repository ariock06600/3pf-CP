import React, { useState } from 'react';
import bulleAccueilImg from '../../assets/images/bulle_accueil_cp_1797414012111.jpg';
import bulleEspacesImg from '../../assets/images/bulle_espaces_cp_1797414012381.jpg';
import bulleProtegerImg from '../../assets/images/bulle_proteger_cp_1797414011822.jpg';
import bulleRespecterImg from '../../assets/images/bulle_respecter_cp_1797414012514.jpg';
import bulleMomentsImg from '../../assets/images/s2_bulle_moments_cp_1797416526217.jpg';
import bulleInconfortImg from '../../assets/images/s2_bulle_inconfort_cp_1797416526775.jpg';
import s2Diapo2Img from '../../assets/images/CP_S2_diapo_2_8863b7b3.jpg';
import s2Diapo6Img from '../../assets/images/CP_S2_diapo_6_8f3f1e6d.jpg';
import { BubbleSceneId } from '../../data/session2Data';

export type BubbleVisualKey =
  | 'accueil'
  | 'espaces'
  | 'proteger'
  | 'respecter'
  | 'moments'
  | 'inconfort'
  | 'diapo2'
  | 'diapo6';

const BUBBLE_STORYBOOK_ASSETS: Record<BubbleVisualKey, { src: string; alt: string }> = {
  accueil: {
    src: bulleAccueilImg,
    alt: 'Enfant souriant tranquillement dans sa bulle lumineuse dans la cour d’école',
  },
  espaces: {
    src: bulleEspacesImg,
    alt: 'Deux camarades jouant chacun dans leur propre bulle d’espace personnel',
  },
  proteger: {
    src: bulleProtegerImg,
    alt: 'Enfant tendant calmement la main ouverte pour protéger sa bulle personnelle',
  },
  respecter: {
    src: bulleRespecterImg,
    alt: 'Deux amis se demandant poliment l’accord avant de s’approcher de leur bulle',
  },
  moments: {
    src: bulleMomentsImg,
    alt: 'Un câlin voulu avec un parent dans une grande bulle dorée et deux élèves marchant dans le rang chacun dans sa bulle bleue',
  },
  inconfort: {
    src: bulleInconfortImg,
    alt: 'Une élève dans le couloir recule doucement car un camarade s’approche trop près de sa bulle',
  },
  diapo2: {
    src: s2Diapo2Img,
    alt: 'Enfants dans la cour d’école entourés chacun d’une bulle transparente qui protège leur espace personnel',
  },
  diapo6: {
    src: s2Diapo6Img,
    alt: 'Deux enfants souriants accroupis dans la cour avec un ballon, tandis que des camarades jouent paisiblement à la corde à sauter et à la marelle',
  },
};

export const BubbleWelcomeFallbackSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Enfant dans sa bulle lumineuse">
    <rect x="10" y="10" width="400" height="260" rx="28" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    <circle cx="210" cy="140" r="96" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="4" strokeDasharray="8 6" />
    <circle cx="210" cy="140" r="82" fill="#FFFFFF" opacity="0.7" />
    {/* Smiling child */}
    <circle cx="210" cy="116" r="28" fill="#FDE68A" stroke="#1E293B" strokeWidth="3.5" />
    <circle cx="201" cy="112" r="3.5" fill="#1E293B" />
    <circle cx="219" cy="112" r="3.5" fill="#1E293B" />
    <path d="M200 124 Q210 133 220 124" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="186" y="146" width="48" height="54" rx="16" fill="#38BDF8" stroke="#1E293B" strokeWidth="3.5" />
  </svg>
);

export const BubbleStorybookImage: React.FC<{
  scene: BubbleVisualKey;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const [hasError, setHasError] = useState(false);
  const asset = BUBBLE_STORYBOOK_ASSETS[scene];

  if (hasError) {
    return <BubbleWelcomeFallbackSvg className={className} />;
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

export const BubbleSizeComparisonSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 260" className={className} role="img" aria-label="La bulle change selon les moments">
    <rect x="10" y="10" width="400" height="240" rx="24" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2.5" />
    {/* Left: small shared bubble (câlin voulu) */}
    <g transform="translate(110, 124)">
      <circle cx="0" cy="0" r="66" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
      <circle cx="-18" cy="-10" r="18" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
      <circle cx="18" cy="-4" r="16" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
      <path d="M-24 -12 Q-18 -6 -12 -12" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 -6 Q18 0 24 -6" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <text x="0" y="92" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700" fontFamily="Outfit, sans-serif">
        Câlin voulu (proche)
      </text>
    </g>
    {/* Right: larger distinct bubbles in line/courtyard */}
    <g transform="translate(305, 124)">
      <circle cx="-38" cy="0" r="42" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
      <circle cx="-38" cy="-4" r="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
      <circle cx="42" cy="0" r="42" fill="#DCFCE7" stroke="#059669" strokeWidth="3" />
      <circle cx="42" cy="-4" r="14" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
      <text x="2" y="92" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="700" fontFamily="Outfit, sans-serif">
        Dans le rang (à distance)
      </text>
    </g>
  </svg>
);

export const BubbleSignalSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 260" className={className} role="img" aria-label="Signal d’inconfort quand la bulle est envahie">
    <rect x="10" y="10" width="400" height="240" rx="24" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2.5" />
    {/* Compressed red-tinted bubble */}
    <ellipse cx="210" cy="130" rx="92" ry="78" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3.5" strokeDasharray="7 5" />
    {/* Uncomfortable child */}
    <g transform="translate(185, 132)">
      <circle cx="0" cy="-26" r="24" fill="#FDE68A" stroke="#1E293B" strokeWidth="3.5" />
      <circle cx="-8" cy="-29" r="3" fill="#1E293B" />
      <circle cx="8" cy="-29" r="3" fill="#1E293B" />
      <path d="M-8 -16 Q0 -21 8 -16" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <rect x="-20" y="2" width="40" height="48" rx="14" fill="#FCA5A5" stroke="#1E293B" strokeWidth="3.5" />
    </g>
    {/* Intruding arrow / too close */}
    <g transform="translate(278, 132)">
      <circle cx="0" cy="-22" r="21" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
      <rect x="-17" y="4" width="34" height="44" rx="12" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
    </g>
    <text x="210" y="232" textAnchor="middle" fill="#B91C1C" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
      Trop près sans accord : mon corps dit attention !
    </text>
  </svg>
);

export const BubbleSceneVector: React.FC<{
  sceneId: BubbleSceneId;
  className?: string;
}> = ({ sceneId, className = 'w-full h-36' }) => {
  if (sceneId === 'calin_demande') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Demander avant un câlin">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
        <circle cx="82" cy="84" r="42" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="178" cy="84" r="42" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="82" cy="78" r="18" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        <circle cx="76" cy="75" r="2.5" fill="#1E293B" />
        <circle cx="88" cy="75" r="2.5" fill="#1E293B" />
        <path d="M76 84 Q82 90 88 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="178" cy="78" r="18" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
        <circle cx="172" cy="75" r="2.5" fill="#1E293B" />
        <circle cx="184" cy="75" r="2.5" fill="#1E293B" />
        <path d="M172 84 Q178 90 184 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="66" y="14" width="128" height="26" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        <text x="130" y="31" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          « Tu veux bien ? »
        </text>
      </svg>
    );
  }

  if (sceneId === 'bousculade_rang') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Bousculade dans le rang">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2" />
        <ellipse cx="130" cy="86" rx="58" ry="44" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Child pushed */}
        <circle cx="110" cy="78" r="18" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        <circle cx="104" cy="75" r="2.5" fill="#1E293B" />
        <circle cx="116" cy="75" r="2.5" fill="#1E293B" />
        <path d="M104 88 Q110 82 116 88" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Child crowding too close */}
        <circle cx="148" cy="78" r="18" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
        <circle cx="142" cy="75" r="2.5" fill="#1E293B" />
        <circle cx="154" cy="75" r="2.5" fill="#1E293B" />
        <path d="M142 86 L154 86" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <text x="130" y="28" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          Trop serré dans le rang !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Jouer à distance confortable">
      <rect x="4" y="4" width="252" height="142" rx="18" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
      <circle cx="74" cy="84" r="42" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
      <circle cx="186" cy="84" r="42" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
      <circle cx="74" cy="78" r="18" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
      <circle cx="68" cy="75" r="2.5" fill="#1E293B" />
      <circle cx="80" cy="75" r="2.5" fill="#1E293B" />
      <path d="M68 84 Q74 90 80 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="186" cy="78" r="18" fill="#FED7AA" stroke="#1E293B" strokeWidth="3" />
      <circle cx="180" cy="75" r="2.5" fill="#1E293B" />
      <circle cx="192" cy="75" r="2.5" fill="#1E293B" />
      <path d="M180 84 Q186 90 192 84" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      {/* Little ball between them */}
      <circle cx="130" cy="108" r="11" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.5" />
      <text x="130" y="28" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
        Chacun sa place pour jouer
      </text>
    </svg>
  );
};
