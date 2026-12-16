import React, { useState } from 'react';
import { EmotionId } from '../../data/sessionData';
import mascotImg from '../../assets/images/mascot_meteo_emotions_1797413619385.jpg';
import joieImg from '../../assets/images/emotion_joie_cp_1797413621655.jpg';
import tristesseImg from '../../assets/images/emotion_tristesse_cp_1797413622247.jpg';
import colereImg from '../../assets/images/emotion_colere_cp_1797413620589.jpg';
import peurImg from '../../assets/images/emotion_peur_cp_1797413623811.jpg';
import conceptImg from '../../assets/images/s1_concept_meteo_cp_1797416525101.jpg';
import speakUpImg from '../../assets/images/s4_demander_aide_cp_1797415473993.jpg';

const STORYBOOK_IMAGES: Record<'mascot' | 'concept' | 'speak_up' | EmotionId, { src: string; alt: string }> = {
  mascot: {
    src: mascotImg,
    alt: 'Illustration de la mascotte météo : un nuage souriant et un soleil au-dessus d’un arc-en-ciel',
  },
  concept: {
    src: conceptImg,
    alt: 'Un élève dans une prairie observe quatre ciels météo (soleil, pluie, orage, vent) comme ses émotions intérieures',
  },
  speak_up: {
    src: speakUpImg,
    alt: 'Une élève parle calmement à une adulte bienveillante dans la cour de récréation',
  },
  joie: {
    src: joieImg,
    alt: 'Deux élèves de CP souriants réussissant un puzzle ensemble sous le soleil',
  },
  tristesse: {
    src: tristesseImg,
    alt: 'Un élève triste assis près d’une fenêtre un jour de pluie avec son jouet',
  },
  colere: {
    src: colereImg,
    alt: 'Un élève en colère devant sa tour de cubes renversée avec un petit nuage d’orage au-dessus',
  },
  peur: {
    src: peurImg,
    alt: 'Un élève surpris et inquiet face à une grande bourrasque de vent par la fenêtre',
  },
};

interface FaceProps {
  emotion: EmotionId;
  className?: string;
  monochrome?: boolean;
}

export const EmotionFaceSvg: React.FC<FaceProps> = ({
  emotion,
  className = 'w-24 h-24',
  monochrome = false,
}) => {
  const palette: Record<EmotionId, { face: string; cheek: string; stroke: string }> = {
    joie: { face: '#FEF3C7', cheek: '#F59E0B', stroke: '#1E293B' },
    tristesse: { face: '#E0F2FE', cheek: '#7DD3FC', stroke: '#1E293B' },
    colere: { face: '#FEE2E2', cheek: '#F87171', stroke: '#1E293B' },
    peur: { face: '#EDE9FE', cheek: '#C4B5FD', stroke: '#1E293B' },
  };

  const colors = monochrome
    ? { face: '#FFFFFF', cheek: '#E2E8F0', stroke: '#0F172A' }
    : palette[emotion];

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={`Visage exprimant ${emotion}`}
    >
      {/* Head circle */}
      <circle
        cx="60"
        cy="60"
        r="50"
        fill={colors.face}
        stroke={colors.stroke}
        strokeWidth="4"
      />

      {/* Rosy cheeks */}
      {!monochrome && (
        <>
          <ellipse cx="32" cy="70" rx="8" ry="5" fill={colors.cheek} opacity="0.45" />
          <ellipse cx="88" cy="70" rx="8" ry="5" fill={colors.cheek} opacity="0.45" />
        </>
      )}

      {emotion === 'joie' && (
        <>
          {/* Happy arched eyes */}
          <path
            d="M34 52 Q42 42 50 52"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M70 52 Q78 42 86 52"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Big warm smile */}
          <path
            d="M36 70 Q60 94 84 70"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </>
      )}

      {emotion === 'tristesse' && (
        <>
          {/* Drooping eyebrows */}
          <path
            d="M30 44 Q40 42 48 37"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M90 44 Q80 42 72 37"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <circle cx="42" cy="54" r="5" fill={colors.stroke} />
          <circle cx="78" cy="54" r="5" fill={colors.stroke} />
          {/* Tear */}
          <path
            d="M84 62 C88 68, 88 74, 83 75 C78 75, 78 68, 84 62 Z"
            fill={monochrome ? '#CBD5E1' : '#38BDF8'}
            stroke={colors.stroke}
            strokeWidth="2"
          />
          {/* Sad mouth */}
          <path
            d="M40 84 Q60 68 80 84"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </>
      )}

      {emotion === 'colere' && (
        <>
          {/* Furrowed eyebrows */}
          <path
            d="M29 40 L50 50"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M91 40 L70 50"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Focused eyes */}
          <circle cx="42" cy="57" r="5" fill={colors.stroke} />
          <circle cx="78" cy="57" r="5" fill={colors.stroke} />
          {/* Tense frowning mouth */}
          <path
            d="M40 84 Q60 72 80 84"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </>
      )}

      {emotion === 'peur' && (
        <>
          {/* Raised eyebrows */}
          <path
            d="M30 39 Q42 30 52 38"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M68 38 Q78 30 90 39"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Wide open eyes */}
          <circle cx="42" cy="55" r="9.5" fill="#FFFFFF" stroke={colors.stroke} strokeWidth="3.5" />
          <circle cx="78" cy="55" r="9.5" fill="#FFFFFF" stroke={colors.stroke} strokeWidth="3.5" />
          <circle cx="42" cy="55" r="4" fill={colors.stroke} />
          <circle cx="78" cy="55" r="4" fill={colors.stroke} />
          {/* Small O mouth */}
          <ellipse
            cx="60"
            cy="82"
            rx="8.5"
            ry="11"
            fill="#FFFFFF"
            stroke={colors.stroke}
            strokeWidth="4"
          />
        </>
      )}
    </svg>
  );
};

interface WeatherIconProps {
  emotion: EmotionId;
  className?: string;
}

export const WeatherIconSvg: React.FC<WeatherIconProps> = ({
  emotion,
  className = 'w-20 h-20',
}) => {
  if (emotion === 'joie') {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Soleil">
        <g stroke="#F59E0B" strokeWidth="6" strokeLinecap="round">
          <line x1="60" y1="12" x2="60" y2="24" />
          <line x1="60" y1="96" x2="60" y2="108" />
          <line x1="12" y1="60" x2="24" y2="60" />
          <line x1="96" y1="60" x2="108" y2="60" />
          <line x1="26" y1="26" x2="35" y2="35" />
          <line x1="85" y1="85" x2="94" y2="94" />
          <line x1="94" y1="26" x2="85" y2="35" />
          <line x1="35" y1="85" x2="26" y2="94" />
        </g>
        <circle cx="60" cy="60" r="28" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" />
      </svg>
    );
  }

  if (emotion === 'tristesse') {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Nuage et pluie">
        <path
          d="M32 68 H88 C98 68 104 60 104 51 C104 42 97 35 88 35 C85 22 73 14 60 14 C46 14 35 24 34 38 C24 39 18 47 18 55 C18 63 24 68 32 68 Z"
          fill="#BAE6FD"
          stroke="#0369A1"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <g stroke="#0284C7" strokeWidth="5" strokeLinecap="round">
          <line x1="40" y1="80" x2="35" y2="98" />
          <line x1="60" y1="80" x2="55" y2="102" />
          <line x1="80" y1="80" x2="75" y2="98" />
        </g>
      </svg>
    );
  }

  if (emotion === 'colere') {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Nuage d'orage et éclair">
        <path
          d="M30 62 H90 C99 62 105 55 105 46 C105 38 98 31 89 31 C86 19 74 11 60 11 C46 11 35 21 34 34 C24 35 17 42 17 50 C17 57 23 62 30 62 Z"
          fill="#CBD5E1"
          stroke="#334155"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polygon
          points="63,56 44,82 59,82 51,108 79,74 63,74"
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Vent et brouillard">
      <g fill="none" stroke="#7C3AED" strokeWidth="5.5" strokeLinecap="round">
        <path d="M18 42 H76 C86 42 92 35 92 27 C92 19 85 14 78 14 C72 14 68 18 68 23" />
        <path d="M14 64 H94 C103 64 108 71 108 78 C108 86 101 91 93 91 C87 91 83 87 83 82" />
        <path d="M24 88 H66" />
      </g>
    </svg>
  );
};

export const MascotWeatherScene: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-md h-auto',
}) => (
  <svg viewBox="0 0 420 260" className={className} role="img" aria-label="Mascotte météo des émotions">
    {/* Soft daylight sky backdrop */}
    <rect x="10" y="10" width="400" height="240" rx="28" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2.5" />
    {/* Gentle rainbow arc */}
    <path d="M70 195 A140 140 0 0 1 350 195" fill="none" stroke="#FDE68A" strokeWidth="14" strokeLinecap="round" />
    <path d="M88 195 A122 122 0 0 1 332 195" fill="none" stroke="#BAE6FD" strokeWidth="14" strokeLinecap="round" />
    {/* Smiling sun mascot on left */}
    <g transform="translate(88, 72)">
      <circle cx="0" cy="0" r="34" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" />
      <circle cx="-10" cy="-5" r="3.5" fill="#1E293B" />
      <circle cx="10" cy="-5" r="3.5" fill="#1E293B" />
      <path d="M-12 8 Q0 20 12 8" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    </g>
    {/* Friendly central cloud mascot */}
    <g transform="translate(210, 128)">
      <path
        d="M-66 28 H66 C84 28 96 15 96 -2 C96 -18 83 -31 66 -31 C60 -55 37 -71 10 -71 C-16 -71 -38 -53 -42 -28 C-62 -26 -78 -11 -78 7 C-78 19 -72 28 -66 28 Z"
        fill="#FFFFFF"
        stroke="#0284C7"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="-28" cy="-4" rx="7" ry="4" fill="#FDBA74" opacity="0.7" />
      <ellipse cx="28" cy="-4" rx="7" ry="4" fill="#FDBA74" opacity="0.7" />
      <circle cx="-18" cy="-16" r="4.5" fill="#0F172A" />
      <circle cx="18" cy="-16" r="4.5" fill="#0F172A" />
      <path d="M-16 0 Q0 14 16 0" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
    </g>
    {/* Rolling soft hills */}
    <path d="M10 220 Q120 175 230 212 T410 205 L410 238 Q410 250 398 250 L22 250 Q10 250 10 238 Z" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="2.5" />
  </svg>
);

export const WeatherConceptIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-md h-auto',
}) => (
  <svg viewBox="0 0 420 260" className={className} role="img" aria-label="Nos émotions changent comme le ciel">
    <rect x="10" y="10" width="400" height="240" rx="28" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2.5" />
    {/* Four mini weather quadrants */}
    <g transform="translate(88, 76)">
      <circle cx="0" cy="0" r="32" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="14" fill="#FBBF24" />
    </g>
    <g transform="translate(332, 76)">
      <circle cx="0" cy="0" r="32" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="2.5" />
      <path d="M-14 4 H14 C18 4 20 0 20 -4 C20 -8 17 -11 13 -11 C11 -17 6 -21 0 -21 C-6 -21 -11 -16 -12 -10 C-16 -9 -19 -6 -19 -2 C-19 2 -17 4 -14 4 Z" fill="#38BDF8" />
    </g>
    <g transform="translate(88, 184)">
      <circle cx="0" cy="0" r="32" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2.5" />
      <polygon points="3,-14 -8,2 0,2 -4,16 10,-2 2,-2" fill="#EF4444" />
    </g>
    <g transform="translate(332, 184)">
      <circle cx="0" cy="0" r="32" fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="2.5" />
      <path d="M-15 -5 H10 M-12 4 H16 M-8 12 H8" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
    </g>
    {/* Central heart compass */}
    <circle cx="210" cy="130" r="56" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
    <path
      d="M210 154 C210 154 182 136 182 118 C182 108 190 101 199 101 C204 101 208 104 210 108 C212 104 216 101 221 101 C230 101 238 108 238 118 C238 136 210 154 210 154 Z"
      fill="#FCA5A5"
      stroke="#DC2626"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const SpeakUpIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-md h-auto',
}) => (
  <svg viewBox="0 0 420 250" className={className} role="img" aria-label="Oser parler à un adulte de confiance">
    <rect x="10" y="10" width="400" height="230" rx="28" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2.5" />
    {/* Child raising hand */}
    <g transform="translate(120, 145)">
      <circle cx="0" cy="-35" r="24" fill="#FDE68A" stroke="#1E293B" strokeWidth="3.5" />
      <circle cx="-7" cy="-38" r="3" fill="#1E293B" />
      <circle cx="7" cy="-38" r="3" fill="#1E293B" />
      <path d="M-7 -27 Q0 -21 7 -27" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <rect x="-20" y="-8" width="40" height="58" rx="14" fill="#38BDF8" stroke="#1E293B" strokeWidth="3.5" />
      {/* Raised arm */}
      <path d="M20 4 L42 -42" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
      <circle cx="44" cy="-46" r="7" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
    </g>
    {/* Speech bubble */}
    <g transform="translate(210, 56)">
      <rect x="-46" y="-28" width="110" height="52" rx="16" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
      <text x="9" y="-4" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
        Je ressens...
      </text>
      <text x="9" y="14" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        J’ai besoin d’aide
      </text>
    </g>
    {/* Reassuring adult listening */}
    <g transform="translate(315, 132)">
      <circle cx="0" cy="-38" r="26" fill="#FED7AA" stroke="#1E293B" strokeWidth="3.5" />
      <circle cx="-8" cy="-41" r="3" fill="#1E293B" />
      <circle cx="8" cy="-41" r="3" fill="#1E293B" />
      <path d="M-8 -28 Q0 -21 8 -28" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <rect x="-26" y="-8" width="52" height="72" rx="16" fill="#34D399" stroke="#1E293B" strokeWidth="3.5" />
    </g>
  </svg>
);

export const StorybookSceneImage: React.FC<{
  scene: 'mascot' | 'concept' | 'speak_up' | EmotionId;
  className?: string;
}> = ({ scene, className = 'w-full max-w-lg aspect-[4/3]' }) => {
  const [hasError, setHasError] = useState(false);
  const asset = STORYBOOK_IMAGES[scene];

  if (hasError) {
    if (scene === 'mascot') {
      return <MascotWeatherScene className={className} />;
    }
    if (scene === 'concept') {
      return <WeatherConceptIllustration className={className} />;
    }
    if (scene === 'speak_up') {
      return <SpeakUpIllustration className={className} />;
    }
    return (
      <div className="flex items-center justify-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8">
        <WeatherIconSvg emotion={scene} className="w-24 h-24" />
        <EmotionFaceSvg emotion={scene} className="w-24 h-24" />
      </div>
    );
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

