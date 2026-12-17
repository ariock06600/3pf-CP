import React, { forwardRef } from 'react';
import s10ColoringImg from '../../assets/images/s10_coloriage_cp_1797500217083.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 10 ("Notre arbre de la gentillesse"):
 * Sturdy, open-branched tree surrounded by large leaves, hearts, and stars with generous blank space for CP pupils to color or draw inside.
 */
export const KindnessTreeColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Grand arbre accueillant entouré de grandes feuilles, de cœurs et d’étoiles"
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
          x="54"
          y="94"
          width="686"
          height="66"
          rx="20"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.5"
        />
        <text
          x="397"
          y="138"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="4.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="28"
          fontWeight="700"
          letterSpacing="1.2"
          fontFamily="Outfit, Arial, sans-serif"
        >
          NOTRE ARBRE DE LA GENTILLESSE !
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s10ColoringImg}
          x="76"
          y="168"
          width="642"
          height="856"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Bottom instruction cleanly fitted inside the frame */}
        <text
          x="397"
          y="1052"
          textAnchor="middle"
          fill="#111827"
          fontSize="19"
          fontWeight="700"
          fontFamily="Outfit, Arial, sans-serif"
        >
          Colorie ou dessine dans les feuilles un geste gentil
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
          qui fait du bien à toute notre classe !
        </text>
      </svg>
    );
  }
);

KindnessTreeColoringSheetSvg.displayName = 'KindnessTreeColoringSheetSvg';
