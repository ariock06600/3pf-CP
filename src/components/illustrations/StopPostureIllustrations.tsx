import React, { useState } from 'react';
import s5AccueilImg from '../../assets/images/s5_accueil_cp_1797415829085.jpg';
import s5PostureImg from '../../assets/images/s5_posture_cp_1797415829371.jpg';
import s5EcouteImg from '../../assets/images/s5_ecoute_stop_cp_1797415829469.jpg';
import s5AdulteImg from '../../assets/images/s5_adulte_cp_1797415830935.jpg';
import s5VoixFermeImg from '../../assets/images/s5_voix_ferme_cp_1797416527322.jpg';
import s5Diapo3Img from '../../assets/images/CP_S5_diapo_3_9a90d9e6.jpg';
import s5Diapo5Img from '../../assets/images/CP_S5_diapo_5_906ef10d.jpg';
import s5Diapo6Img from '../../assets/images/CP_S5_Diapo_6_55c3de48.jpg';
import { S5PostureSceneId } from '../../data/session5Data';

export type S5VisualKey =
  | 'accueil'
  | 'posture'
  | 'ecoute'
  | 'adulte'
  | 'voix_ferme'
  | 'diapo3'
  | 'diapo5'
  | 'diapo6';

const S5_STORYBOOK_ASSETS: Record<S5VisualKey, { src: string; alt: string }> = {
  accueil: {
    src: s5AccueilImg,
    alt: 'Enfant calme et souriant debout dans la cour montrant la paume ouverte pour dire Stop',
  },
  posture: {
    src: s5PostureImg,
    alt: 'Élève debout avec les deux pieds posés au sol, le dos droit et la main ouverte à hauteur de poitrine',
  },
  ecoute: {
    src: s5EcouteImg,
    alt: 'Un élève dit calmement Stop avec la main ouverte et son camarade s’arrête aussitôt pour écouter',
  },
  adulte: {
    src: s5AdulteImg,
    alt: 'Un élève s’éloigne calmement et va prévenir une adulte bienveillante dans la cour',
  },
  voix_ferme: {
    src: s5VoixFermeImg,
    alt: 'Élève droit et calme dans la cour à côté d’un panneau octogonal rouge symbolisant une limite claire',
  },
  diapo3: {
    src: s5Diapo3Img,
    alt: 'Ferme sans taper — Mes mots et ma posture suffisent pour poser une limite (mains libres, voix posée)',
  },
  diapo5: {
    src: s5Diapo5Img,
    alt: 'Comparer une voix toute petite qui chuchote stop et une voix claire et ferme qui dit STOP !',
  },
  diapo6: {
    src: s5Diapo6Img,
    alt: 'Quand dire Stop ? Quand on me pousse, quand on se moque ou quand j’ai peur',
  },
};

export const S5FallbackSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Badge STOP et posture calme">
    <rect x="10" y="10" width="400" height="260" rx="28" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    <polygon
      points="175,66 245,66 286,107 286,177 245,218 175,218 134,177 134,107"
      fill="#FEF2F2"
      stroke="#DC2626"
      strokeWidth="5"
    />
    <text x="210" y="154" textAnchor="middle" fill="#B91C1C" fontSize="34" fontWeight="700" fontFamily="Outfit, sans-serif">
      STOP !
    </text>
  </svg>
);

export const S5StorybookImage: React.FC<{
  scene: S5VisualKey;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const [hasError, setHasError] = useState(false);
  const asset = S5_STORYBOOK_ASSETS[scene];

  if (hasError) {
    return <S5FallbackSvg className={className} />;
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

export const S5VoiceCompareSvg: React.FC<{
  mode: 'sign' | 'voice' | 'when';
  className?: string;
}> = ({ mode, className = 'w-full max-w-md h-auto' }) => {
  if (mode === 'sign') {
    return (
      <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Panneau STOP clair sans violence">
        <rect x="8" y="8" width="364" height="224" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
        <polygon
          points="155,36 225,36 262,73 262,143 225,180 155,180 118,143 118,73"
          fill="#FEE2E2"
          stroke="#DC2626"
          strokeWidth="5"
        />
        <text x="190" y="118" textAnchor="middle" fill="#B91C1C" fontSize="30" fontWeight="700" fontFamily="Outfit, sans-serif">
          STOP
        </text>
        <text x="190" y="212" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          Clair et ferme, sans crier ni frapper
        </text>
      </svg>
    );
  }

  if (mode === 'voice') {
    return (
      <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Comparer voix chuchotée et voix ferme">
        <rect x="8" y="8" width="364" height="224" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
        {/* Whisper */}
        <rect x="24" y="34" width="154" height="126" rx="18" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="2.5" />
        <text x="101" y="92" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="600" fontFamily="Outfit, sans-serif">
          stop…
        </text>
        <text x="101" y="136" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="700" fontFamily="Outfit, sans-serif">
          Voix toute petite
        </text>

        {/* Firm clear voice */}
        <rect x="202" y="34" width="154" height="126" rx="18" fill="#ECFDF5" stroke="#34D399" strokeWidth="2.5" />
        <text x="279" y="92" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="700" fontFamily="Outfit, sans-serif">
          STOP !
        </text>
        <text x="279" y="136" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="700" fontFamily="Outfit, sans-serif">
          Voix claire et ferme
        </text>

        <text x="190" y="204" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          On parle assez fort pour être entendu !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Quand dire Stop">
      <rect x="8" y="8" width="364" height="224" rx="22" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
      <rect x="34" y="38" width="312" height="42" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
      <text x="190" y="64" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        Pas envie d’un câlin ou d’un jeu
      </text>
      <rect x="34" y="94" width="312" height="42" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
      <text x="190" y="120" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        Jeu trop brusque ou bousculade
      </text>
      <rect x="34" y="150" width="312" height="42" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
      <text x="190" y="176" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        Parole qui pique ou malaise
      </text>
    </svg>
  );
};

export const S5PostureSceneVector: React.FC<{
  sceneId: S5PostureSceneId;
  className?: string;
}> = ({ sceneId, className = 'w-full h-36' }) => {
  if (sceneId === 'tete_basse') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Élève tête baissée qui chuchote">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
        <circle cx="110" cy="84" r="22" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        <path d="M102 90 Q110 84 118 90" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="104" cy="82" r="2" fill="#1E293B" />
        <circle cx="116" cy="82" r="2" fill="#1E293B" />
        <text x="166" y="88" fill="#92400E" fontSize="12" fontWeight="600" fontFamily="Outfit, sans-serif">
          « stop… »
        </text>
        <text x="130" y="28" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          Tête baissée, voix trop basse
        </text>
      </svg>
    );
  }

  if (sceneId === 'taper_repondre') {
    return (
      <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Taper pour répondre : geste interdit">
        <rect x="4" y="4" width="252" height="142" rx="18" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2" />
        <circle cx="96" cy="78" r="21" fill="#FEE2E2" stroke="#1E293B" strokeWidth="3" />
        <line x1="86" y1="68" x2="94" y2="73" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="106" y1="68" x2="98" y2="73" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M88 89 Q96 82 104 89" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="176" cy="78" r="22" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4" />
        <line x1="162" y1="64" x2="190" y2="92" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        <text x="130" y="28" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
          Frapper pour répondre : non !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Posture droite et voix ferme">
      <rect x="4" y="4" width="252" height="142" rx="18" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
      <circle cx="92" cy="76" r="22" fill="#DCFCE7" stroke="#1E293B" strokeWidth="3" />
      <circle cx="85" cy="72" r="2.5" fill="#1E293B" />
      <circle cx="99" cy="72" r="2.5" fill="#1E293B" />
      <path d="M84 85 Q92 90 100 85" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="132" y="54" width="104" height="44" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
      <text x="184" y="81" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        STOP !
      </text>
      <text x="130" y="28" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
        Dos droit, main ouverte, voix ferme
      </text>
    </svg>
  );
};
