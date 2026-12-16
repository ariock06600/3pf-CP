import React, { forwardRef } from 'react';
import s3ColoringImg from '../../assets/images/s3_coloriage_cp_1797414348054.jpg';

/**
 * Full-page A4 vector-framed coloring sheet for Séance 3 ("Pour de vrai ou pour de faux ?"):
 * Two cheerful kids pretending to be friendly robots/superheroes under a "JEU DOUX & RESPECT" sign.
 */
export const PlayColoringSheetSvg = forwardRef<SVGSVGElement, { className?: string }>(
  ({ className = 'w-full h-auto' }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 794 1123"
        className={className}
        role="img"
        aria-label="Planche de dessin à colorier : Jeu doux et respect"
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
          fontSize="31"
          fontWeight="700"
          letterSpacing="1.5"
          fontFamily="Outfit, Arial, sans-serif"
        >
          POUR DE VRAI OU POUR DE FAUX ?
        </text>

        {/* Nanobanana CP Coloring Artwork */}
        <image
          href={s3ColoringImg}
          x="72"
          y="170"
          width="650"
          height="867"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Crisp French CP sign text centered inside the blank wooden signboard */}
        <text
          x="397"
          y="413"
          textAnchor="middle"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          paintOrder="stroke fill"
          fontSize="26"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="Outfit, Arial, sans-serif"
        >
          JEU DOUX &amp; RESPECT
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
          Un vrai jeu rend content à deux : je colorie les deux amis !
        </text>
      </svg>
    );
  }
);

PlayColoringSheetSvg.displayName = 'PlayColoringSheetSvg';
