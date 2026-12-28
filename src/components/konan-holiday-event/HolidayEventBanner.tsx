import React from 'react';

/**
 * Bandeau de l'Événement Fêtes en haut de l'accueil et de « Mes matières » (fondateur 2026-12-26).
 * Avant : un bouton collé sur le bord droit, à mi-hauteur, qui cachait les « % » des matières.
 * Maintenant il prend sa place dans la page et ne cache rien.
 */
export const HolidayEventBanner: React.FC<{
  /** « Événement Noël », « Nouvel An »… (habillage de la phase, donné par le serveur) */
  label: string;
  /** Une récompense attend (cadeau du jour, quête finie, cadre à prendre) */
  ready: boolean;
  onOpen: () => void;
  /** Place du bandeau (par défaut : centré en haut de la page) */
  className?: string;
}> = ({ label, ready, onOpen, className = 'mx-auto mb-3 max-w-xl' }) => (
  <div className={`keep-dark w-full ${className}`}>
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ouvrir l’${label}`}
      className="k-press relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-rose-900/30 px-3.5 py-2.5 text-left shadow-[0_8px_20px_-10px_rgba(185,28,28,0.7)] cursor-pointer"
      style={{ background: 'linear-gradient(120deg, #E11D48 0%, #DC2626 45%, #B91C1C 100%)', borderBottomColor: '#7F1D1D' }}
    >
      {/* Petits flocons de décor */}
      <span aria-hidden="true" className="pointer-events-none absolute right-24 top-1 text-[10px] text-white/50">✦</span>
      <span aria-hidden="true" className="pointer-events-none absolute right-32 bottom-1.5 text-[8px] text-white/40">✦</span>
      <span className="relative shrink-0" aria-hidden="true">
        <svg viewBox="0 0 48 48" width={34} height={34}>
          <rect x="7" y="20" width="34" height="23" rx="3" fill="#FFFFFF" />
          <rect x="21" y="20" width="6" height="23" fill="#F59E0B" />
          <rect x="4" y="13" width="40" height="9" rx="3" fill="#F1F5F9" />
          <rect x="21" y="13" width="6" height="9" fill="#F59E0B" />
          <path d="M24 13 C 18 4, 10 6, 13 11 C 15 14, 21 13, 24 13 Z M24 13 C 30 4, 38 6, 35 11 C 33 14, 27 13, 24 13 Z" fill="#F59E0B" />
        </svg>
        {ready && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-300" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[15.5px] font-black leading-tight" style={{ color: '#FFFFFF' }}>{label}</span>
        <span className="block text-[12.5px] font-semibold leading-snug" style={{ color: 'rgba(255,255,255,0.88)' }}>
          {ready ? 'Une récompense t’attend !' : 'Quêtes et cadeaux des Fêtes'}
        </span>
      </span>
      <span className="shrink-0 rounded-xl bg-white px-3.5 py-1.5 font-display text-[14px] font-black text-rose-700 shadow-[0_3px_0_rgba(127,29,29,0.45)]">
        Ouvrir
      </span>
    </button>
  </div>
);
