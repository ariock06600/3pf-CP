import React, { forwardRef } from 'react';
import s5ColoringImg from '../../assets/images/s5_coloriage_cp_1797415829327.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 5 ("Dire « Stop ! »"):
 * Determined smiling child standing upright with open hand, large "STOP !" badge, and clear speech bubble.
 */
export const StopColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Dire Stop avec sa voix et sa posture"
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

        {/* Outlined Title Banner */}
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
          strokeWidth="4.4"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="32"
          fontWeight="700"
          letterSpacing="1.5"
          fontFamily="Outfit, Arial, sans-serif"
        >
          JE SAIS DIRE « STOP ! »
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s5ColoringImg}
          x="72"
          y="170"
          width="650"
          height="867"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Crisp outlined STOP ! inside the left octagonal badge */}
        <text
          x="253"
          y="540"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="4.4"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="46"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="Outfit, Arial, sans-serif"
        >
          STOP !
        </text>

        {/* Crisp French CP phrase inside the upper-right speech bubble */}
        <text
          x="560"
          y="296"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="24"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="Outfit, Arial, sans-serif"
        >
          NON, JE
        </text>
        <text
          x="560"
          y="330"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="24"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="Outfit, Arial, sans-serif"
        >
          DIS STOP !
        </text>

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
          Je me tiens droit et je parle fermement : je colorie le badge STOP !
        </text>
      </svg>
    );
  }
);

StopColoringSheetSvg.displayName = 'StopColoringSheetSvg';
