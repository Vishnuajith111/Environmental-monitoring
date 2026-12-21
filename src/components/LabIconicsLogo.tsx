import React, { useId } from 'react';

interface LabIconicsLogoProps {
  className?: string;
  size?: number;
}

/**
 * Exact vector recreation of the Lab Iconics 4-quadrant L mark.
 */
export const LabIconicsLogo: React.FC<LabIconicsLogoProps> = ({
  className,
  size,
}) => {
  const uid = useId().replace(/:/g, '');
  const idOrange = `${uid}-o`;
  const idGreen = `${uid}-g`;
  const idSteel = `${uid}-s`;
  const idBlue = `${uid}-b`;
  const idLetter = `${uid}-l`;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Lab Iconics logo"
    >
      <defs>
        <linearGradient id={idOrange} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8a14d" />
          <stop offset="100%" stopColor="#ee842c" />
        </linearGradient>
        <linearGradient id={idGreen} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a0c766" />
          <stop offset="100%" stopColor="#82ac48" />
        </linearGradient>
        <linearGradient id={idSteel} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#88b1c0" />
          <stop offset="100%" stopColor="#6a95a6" />
        </linearGradient>
        <linearGradient id={idBlue} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1ca2d9" />
          <stop offset="100%" stopColor="#0a83ba" />
        </linearGradient>
        <linearGradient id={idLetter} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#357f9e" />
          <stop offset="100%" stopColor="#1d5b76" />
        </linearGradient>
      </defs>

      {/* Top-left orange L-quadrant */}
      <path d="M4 4 H48.5 V26 H26 V48.5 H4 Z" fill={`url(#${idOrange})`} />
      {/* Top-right olive green L-quadrant */}
      <path d="M51.5 4 H96 V48.5 H74 V26 H51.5 Z" fill={`url(#${idGreen})`} />
      {/* Bottom-left steel blue-gray L-quadrant */}
      <path d="M4 51.5 H26 V74 H48.5 V96 H4 Z" fill={`url(#${idSteel})`} />
      {/* Bottom-right cerulean blue L-quadrant */}
      <path d="M74 51.5 H96 V96 H51.5 V74 H74 Z" fill={`url(#${idBlue})`} />

      {/* Crisp white inner square cutout */}
      <rect x="28" y="28" width="44" height="44" fill="#ffffff" />

      {/* Centered dark slate-teal L */}
      <path d="M40 37 H45.2 V57.8 H61 V63 H40 Z" fill={`url(#${idLetter})`} />
    </svg>
  );
};
