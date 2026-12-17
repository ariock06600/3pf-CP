import React, { forwardRef } from 'react';
import s9ColoringImg from '../../assets/images/s9_coloriage_cp_1797499629944.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 9 ("La chaîne des adultes"):
 * Smiling child centered in a decorative chain of oval links and hearts connecting kind school adults below a schoolhouse and sun.
 */
export const TrustedAdultsColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Enfant souriant relié à une chaîne d’adultes bienveillants devant l’école avec un soleil et des cœurs"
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
          LA CHAÎNE DES ADULTES !
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s9ColoringImg}
          x="76"
          y="168"
          width="642"
          height="856"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Bottom instruction */}
        <text
          x="397"
          y="1052"
          textAnchor="middle"
          fill="#111827"
          fontSize="19"
          fontWeight="700"
          fontFamily="Outfit, Arial, sans-serif"
        >
          Dans l’école, une chaîne d’adultes de confiance
        </text>
        <text
          x="397"
          y="1076"
          textAnchor="middle"
          fill="#111827"
          fontSize="19"
          fontWeight="700"
          fontFamily="Outfit, Arial, sans-serif"
        >
          est toujours là pour m’écouter et m’aider !
        </text>
      </svg>
    );
  }
);

TrustedAdultsColoringSheetSvg.displayName = 'TrustedAdultsColoringSheetSvg';
