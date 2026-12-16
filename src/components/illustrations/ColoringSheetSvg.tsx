import React, { forwardRef } from 'react';
import coloringImg from '../../assets/images/s1_coloriage_meteo_v2_1797416524555.jpg';

/**
 * Full-page A4 vector-framed coloring sheet combining the Nanobanana CP coloring illustration
 * with crisp Prénom/Date fields, smooth hollow coloring title, and non-overlapping emotion labels
 * placed inside the four dedicated blank label banners.
 */
export const ColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : La météo des émotions"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <rect x="0" y="0" width="794" height="1123" fill="#FFFFFF" />

        {/* Outer gentle frame */}
        <rect
          x="28"
          y="28"
          width="738"
          height="1067"
          rx="26"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="4"
        />

        {/* Top header bar: Prénom & Date */}
        <text
          x="56"
          y="72"
          fill="#111827"
          fontSize="21"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        >
          Prénom :
        </text>
        <line x1="154" y1="74" x2="475" y2="74" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
        <text
          x="505"
          y="72"
          fill="#111827"
          fontSize="21"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        >
          Date :
        </text>
        <line x1="575" y1="74" x2="736" y2="74" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />

        {/* Smooth hollow coloring-book title banner */}
        <rect
          x="64"
          y="94"
          width="666"
          height="66"
          rx="20"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.5"
        />
        <text
          x="397"
          y="140"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="4.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="35"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="Outfit, Arial, sans-serif"
        >
          LA MÉTÉO DES ÉMOTIONS
        </text>

        {/* Nanobanana CP Coloring Book Illustration (dedicated blank banners below each face) */}
        <image
          href={coloringImg}
          x="72"
          y="170"
          width="650"
          height="867"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* French CP Emotion Labels centered cleanly inside the four blank banners (no boxes covering drawings) */}
        <g
          fontFamily="Outfit, Arial, sans-serif"
          fontWeight="700"
          fontSize="27"
          letterSpacing="1.2"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
        >
          <text x="239" y="553">LA JOIE</text>
          <text x="555" y="553">LA TRISTESSE</text>
          <text x="239" y="955">LA COLÈRE</text>
          <text x="555" y="955">LA PEUR</text>
        </g>

        {/* Bottom instruction */}
        <text
          x="397"
          y="1068"
          textAnchor="middle"
          fill="#111827"
          fontSize="21"
          fontWeight="700"
          fontFamily="Outfit, Arial, sans-serif"
        >
          Je colorie chaque ciel, chaque visage et les mots des émotions !
        </text>
      </svg>
    );
  }
);

ColoringSheetSvg.displayName = 'ColoringSheetSvg';
