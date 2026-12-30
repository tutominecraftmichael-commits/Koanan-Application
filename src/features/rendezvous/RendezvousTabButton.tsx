import React from 'react';
import { useScreenShape } from '../../lib/useScreenShape';

interface Props {
  /** Heure du rendez-vous d'aujourd'hui (« 17 h »). */
  time?: string;
  /** C'est l'heure, ou une séance attend d'être finie. */
  dot?: boolean;
  active?: boolean;
  /** Prochain rendez-vous, lu par les lecteurs d'écran. */
  said?: string;
  /** Absent pendant le chargement : le bouton garde sa place. */
  onClick?: () => void;
}

const Cube: React.FC<{ size: number; dot?: boolean }> = ({ size, dot }) => (
  <span className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
    <img src="/konan-char/cube.webp" alt="" width={size} height={size} draggable={false} className="select-none" />
    {dot && <span className="absolute -right-1 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-orange-500 dark:border-[#0E1830]" />}
  </span>
);

/**
 * Le bouton seul (tête-cube de KONAN), léger : il est déjà là pendant que le reste arrive.
 * Barre du bas (téléphone), barre fine (téléphone couché) ou menu de gauche (ordinateur).
 */
export const RendezvousTabButton: React.FC<Props> = ({ time, dot, active = false, said, onClick }) => {
  const shape = useScreenShape();
  const common = { type: 'button' as const, onClick, 'aria-haspopup': 'dialog' as const, 'aria-label': `Rendez-vous avec KONAN${said ? `, ${said}` : ''}` };
  if (shape === 'wide') {
    return (
      <button {...common} className={`flex min-h-[48px] items-center gap-2 rounded-2xl pl-2.5 pr-3 text-left font-display text-[16px] transition-colors cursor-pointer ${active
        ? 'bg-blue-100 font-black text-blue-700 dark:bg-blue-500/25 dark:text-blue-200'
        : 'font-extrabold text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'}`}>
        <Cube size={32} dot={dot} />
        <span className="flex-1 whitespace-nowrap">Rendez-vous</span>
        {time && <span className="shrink-0 text-[14px] font-black tabular-nums text-blue-600 dark:text-blue-300">{time}</span>}
      </button>
    );
  }
  if (shape === 'flat') {
    return (
      <button {...common} className={`flex min-h-0 flex-col items-center justify-center gap-0.5 rounded-2xl font-display text-[11.5px] leading-none cursor-pointer active:scale-95 transition-transform ${active
        ? 'bg-blue-100 font-black text-blue-700 dark:bg-blue-500/25 dark:text-blue-200'
        : time ? 'font-black text-blue-600 dark:text-blue-300' : 'font-bold text-slate-600 dark:text-slate-400'}`}>
        <Cube size={27} dot={dot} />
        <span className="whitespace-nowrap tabular-nums">{time || 'RDV'}</span>
      </button>
    );
  }
  return (
    <button {...common} className={`relative flex flex-col items-center justify-center gap-1 w-full h-full cursor-pointer transition-colors active:scale-95 ${active || time ? 'text-blue-600 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}>
      <span className="relative flex h-8 items-center justify-center"><Cube size={36} dot={dot} /></span>
      <span className={`whitespace-nowrap font-display text-[11px] leading-none tabular-nums ${active || time ? 'font-black' : 'font-bold'}`}>{time || 'RDV'}</span>
    </button>
  );
};