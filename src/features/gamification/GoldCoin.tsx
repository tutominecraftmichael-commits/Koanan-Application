import React from 'react';

/** Pièce d'or avec le symbole « K » au centre (nette en mode jour comme en mode nuit). */
export const GoldCoinIcon: React.FC<{ size?: number; className?: string }> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <defs>
      <linearGradient id="konanGoldOuter" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="45%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="konanGoldInner" x1="5" y1="4" x2="19" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="55%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10.2" fill="url(#konanGoldOuter)" />
    <circle cx="12" cy="12" r="7.7" fill="url(#konanGoldInner)" stroke="#FEF9C3" strokeWidth="0.9" strokeOpacity="0.9" />
    {/* Symbole K net et centré */}
    <path
      d="M8.7 7.2H10.85V11.05L14.2 7.2H16.85L13.1 11.45L17.1 16.8H14.45L11.55 12.8L10.85 13.55V16.8H8.7V7.2Z"
      fill="#78350F"
      fillOpacity="0.95"
    />
  </svg>
);
