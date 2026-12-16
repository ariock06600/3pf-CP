import React, { forwardRef } from 'react';
import s4ColoringImg from '../../assets/images/s4_coloriage_cp_1797415475566.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 4 ("Les mots qui caressent, les mots qui piquent"):
 * Two cheerful kids exchanging gentle speech bubbles with stars, hearts and a light feather.
 */
export const WordsColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Les mots qui caressent"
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
          LES MOTS QUI CARESSENT
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s4ColoringImg}
          x="72"
          y="170"
          width="650"
          height="867"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Kind words inside the two empty speech bubbles of the artwork */}
        <text
          x="232"
          y="315"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="32"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="Outfit, Arial, sans-serif"
        >
          MERCI !
        </text>
        <text
          x="552"
          y="298"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.4"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="26"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="Outfit, Arial, sans-serif"
        >
          TU VEUX
        </text>
        <text
          x="552"
          y="333"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.4"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="26"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="Outfit, Arial, sans-serif"
        >
          JOUER ?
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
          Les mots doux font sourire : je colorie les deux amis et la plume !
        </text>
      </svg>
    );
  }
);

WordsColoringSheetSvg.displayName = 'WordsColoringSheetSvg';
