import React, { useState } from 'react';
import s4AccueilImg from '../../assets/images/s4_accueil_cp_1797415473326.jpg';
import s4CaressentImg from '../../assets/images/s4_mots_caressent_cp_1797415474425.jpg';
import s4PiquentImg from '../../assets/images/s4_mots_piquent_cp_1797415476175.jpg';
import s4AideImg from '../../assets/images/s4_demander_aide_cp_1797415473993.jpg';
import s4Diapo2Img from '../../assets/images/CP_S4_diapo_2_f7363713.jpg';
import s4Diapo4Img from '../../assets/images/CP_S4_diapo_4_40e2d559.jpg';
import s4Diapo6Img from '../../assets/images/CP_S4_diapo_6_cc89d78d.jpg';
import s4Diapo8Img from '../../assets/images/CP_S4_diapo_8_2b6c3ecc.jpg';
import { S4BubbleId } from '../../data/session4Data';

export type S4VisualKey =
  | 'accueil'
  | 'caressent'
  | 'piquent'
  | 'aide'
  | 'diapo2'
  | 'diapo4'
  | 'diapo6'
  | 'diapo8';

const S4_STORYBOOK_ASSETS: Record<S4VisualKey, { src: string; alt: string }> = {
  accueil: {
    src: s4AccueilImg,
    alt: 'Nuage souriant, plume légère et bulles de parole douces au-dessus d’une école',
  },
  caressent: {
    src: s4CaressentImg,
    alt: 'Deux camarades de CP qui s’encouragent avec le sourire et des bulles de mots doux',
  },
  piquent: {
    src: s4PiquentImg,
    alt: 'Un enfant pensif assis sur un banc avec un petit nuage piquant au-dessus de la tête',
  },
  aide: {
    src: s4AideImg,
    alt: 'Une élève parle calmement à une adulte bienveillante dans la cour de récréation',
  },
  diapo2: {
    src: s4Diapo2Img,
    alt: 'En classe, deux élèves souriants partagent et se prêtent un crayon de couleur avec bienveillance',
  },
  diapo4: {
    src: s4Diapo4Img,
    alt: 'Dans le cœur : la douceur — enfants qui échangent des mots gentils (Tu viens ?, Bravo !, Merci) dans la cour',
  },
  diapo6: {
    src: s4Diapo6Img,
    alt: 'Un mot qui pique fait mal — élève triste sur un banc consolé avec douceur par une camarade',
  },
  diapo8: {
    src: s4Diapo8Img,
    alt: 'Des mots qui restent longtemps — élève pensif sur un banc avec un camarade bienveillant et les repères En parler et Être consolé',
  },
};

export const S4FallbackSvg: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-lg h-auto',
}) => (
  <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Bulles de mots doux et plume légère">
    <rect x="10" y="10" width="400" height="260" rx="28" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    <rect x="64" y="82" width="136" height="72" rx="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
    <text x="132" y="124" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="700" fontFamily="Outfit, sans-serif">
      Merci !
    </text>
    <rect x="220" y="126" width="136" height="72" rx="24" fill="#FFFFFF" stroke="#10B981" strokeWidth="3" />
    <text x="288" y="168" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="700" fontFamily="Outfit, sans-serif">
      Bravo !
    </text>
  </svg>
);

export const S4StorybookImage: React.FC<{
  scene: S4VisualKey;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const [hasError, setHasError] = useState(false);
  const asset = S4_STORYBOOK_ASSETS[scene];

  if (hasError) {
    return <S4FallbackSvg className={className} />;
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

export const S4SpeechCompareSvg: React.FC<{
  mode: 'caresse' | 'pique' | 'power';
  className?: string;
}> = ({ mode, className = 'w-full max-w-md h-auto' }) => {
  if (mode === 'power') {
    return (
      <svg viewBox="0 0 380 250" className={className} role="img" aria-label="Les mots qui caressent et les mots qui piquent">
        <rect x="8" y="8" width="364" height="234" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
        {/* Feather / Soft word */}
        <rect x="28" y="34" width="150" height="118" rx="18" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2.5" />
        <path d="M74 112 C94 64 128 52 134 52 C126 78 106 106 74 112 Z" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
        <line x1="70" y1="116" x2="128" y2="56" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
        <text x="103" y="138" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
          Doux comme une plume
        </text>

        {/* Prickly leaf / Hurtful word */}
        <rect x="202" y="34" width="150" height="118" rx="18" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" />
        <polygon points="277,52 290,72 314,68 302,88 318,106 293,108 282,126 268,108 242,106 256,88 245,68 267,72" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="277" y="138" textAnchor="middle" fill="#C2410C" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
          Piquant comme une ortie
        </text>

        <text x="190" y="206" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          Nos mots touchent le cœur de l’autre !
        </text>
      </svg>
    );
  }

  if (mode === 'caresse') {
    return (
      <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Cœur léger et sourire">
        <rect x="8" y="8" width="364" height="224" rx="22" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
        {/* Smiling child face */}
        <circle cx="122" cy="112" r="42" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3.5" />
        <path d="M104 104 Q111 94 118 104" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <path d="M126 104 Q133 94 140 104" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <path d="M104 122 Q122 138 140 122" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        {/* Floating feather & hearts */}
        <path d="M235 95 C235 79 258 79 258 95 C258 109 235 123 235 123 C235 123 212 109 212 95 C212 79 235 79 235 95 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2.5" />
        <path d="M292 78 C292 68 306 68 306 78 C306 87 292 96 292 96 C292 96 278 87 278 78 C278 68 292 68 292 78 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        <text x="190" y="202" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
          Le cœur est léger et joyeux !
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 240" className={className} role="img" aria-label="Un mot qui pique reste parfois dans la tête">
      <rect x="8" y="8" width="364" height="224" rx="22" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2.5" />
      <circle cx="122" cy="118" r="40" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3.5" />
      <circle cx="109" cy="110" r="3.5" fill="#1E293B" />
      <circle cx="135" cy="110" r="3.5" fill="#1E293B" />
      <path d="M106 134 Q122 122 138 134" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      {/* Persistent thought bubble */}
      <circle cx="176" cy="84" r="6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
      <circle cx="195" cy="70" r="9" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
      <rect x="212" y="38" width="138" height="72" rx="22" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
      <polygon points="281,52 290,64 304,61 297,74 306,86 291,87 281,98 271,87 256,86 265,74 258,61 272,64" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
      <text x="190" y="202" textAnchor="middle" fill="#C2410C" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
        Le mot reste parfois dans la tête…
      </text>
    </svg>
  );
};

export const S4BubbleSceneVector: React.FC<{
  bubbleId: S4BubbleId;
  className?: string;
}> = ({ bubbleId, className = 'w-full h-32' }) => {
  if (bubbleId === 'ramasser_crayons') {
    return (
      <svg viewBox="0 0 260 130" className={className} role="img" aria-label="Bulle de parole : Je t'aide à ramasser tes crayons">
        <rect x="8" y="8" width="244" height="96" rx="24" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
        <polygon points="62,104 48,122 84,104" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="60" y1="104" x2="86" y2="104" stroke="#F0F9FF" strokeWidth="4" />
        <text x="130" y="48" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
          « Je t’aide à ramasser
        </text>
        <text x="130" y="70" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
          tes crayons »
        </text>
      </svg>
    );
  }

  if (bubbleId === 'trop_lent') {
    return (
      <svg viewBox="0 0 260 130" className={className} role="img" aria-label="Bulle de parole : T'es trop lent">
        <rect x="8" y="8" width="244" height="96" rx="24" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" />
        <polygon points="184,104 198,122 162,104" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="160" y1="104" x2="188" y2="104" stroke="#FFF7ED" strokeWidth="4" />
        <text x="130" y="61" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif">
          « T’es trop lent »
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 130" className={className} role="img" aria-label="Bulle de parole : On partage le ballon ?">
      <rect x="8" y="8" width="244" height="96" rx="24" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
      <polygon points="62,104 48,122 84,104" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="60" y1="104" x2="86" y2="104" stroke="#ECFDF5" strokeWidth="4" />
      <text x="130" y="48" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        « On partage
      </text>
      <text x="130" y="70" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        le ballon ? »
      </text>
    </svg>
  );
};
