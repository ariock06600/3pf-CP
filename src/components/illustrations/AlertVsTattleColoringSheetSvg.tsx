import React, { forwardRef } from 'react';
import s8ColoringImg from '../../assets/images/s8_coloriage_cp_1797418469131.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 8 ("Rapporter ou demander de l'aide ?"):
 * Smiling child extending a hand toward a kind adult near a tree and sun with a heart-shield badge.
 */
export const AlertVsTattleColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Enfant souriant tendant la main vers un adulte bienveillant près d’un arbre et d’un soleil avec un écusson-cœur"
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
          AIDER &amp; PROTÉGER
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s8ColoringImg}
          x="72"
          y="170"
          width="650"
          height="867"
          preserveAspectRatio="xMidYMid meet"
        />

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
          Je parle à un adulte pour aider et protéger : ce n’est jamais être rapporteur !
        </text>
      </svg>
    );
  }
);

AlertVsTattleColoringSheetSvg.displayName = 'AlertVsTattleColoringSheetSvg';
