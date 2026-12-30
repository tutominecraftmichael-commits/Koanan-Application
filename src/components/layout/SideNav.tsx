import React from 'react';
import { MessageCircleQuestion } from 'lucide-react';

/**
 * Menu de gauche (fondateur, 2026-12-28) : sur ordinateur, une vraie barre avec de grands mots ; sur téléphone
 * couché, une barre fine avec les icônes. Il remplace la barre du bas, qui couvrait la page.
 */
export interface SideNavItem {
  id: string;
  label: string;
  /** Mot court pour la barre fine (« EDT »). */
  short?: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  active: boolean;
  /** Absent de la barre fine (la ligue est dans Profil, comme sur le téléphone debout). */
  wideOnly?: boolean;
  onSelect: () => void;
  /** Bouton complet à la place (rendez-vous avec KONAN). */
  node?: React.ReactNode;
}

export const SideNav: React.FC<{ kind: 'wide' | 'flat'; items: SideNavItem[]; onHome: () => void; onAskKone?: () => void }> = ({ kind, items, onHome, onAskKone }) => {
  if (kind === 'flat') {
    return (
      <nav
        aria-label="Navigation principale"
        className="fixed inset-y-0 left-0 z-50 grid w-[var(--k-side)] auto-rows-fr gap-0.5 border-r border-slate-200 bg-white py-1.5 pl-[calc(6px+env(safe-area-inset-left))] pr-1.5 dark:border-white/10 dark:bg-[#0C1730]"
      >
        {items.filter((i) => !i.wideOnly).map(({ id, label, short, icon: Icon, active, onSelect, node }) => (node ? <React.Fragment key={id}>{node}</React.Fragment> : (
          <button
            key={id}
            type="button"
            onClick={onSelect}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-0 flex-col items-center justify-center gap-1 rounded-2xl font-display text-[11.5px] leading-none cursor-pointer active:scale-95 transition-transform ${active
              ? 'bg-blue-100 font-black text-blue-700 dark:bg-blue-500/25 dark:text-blue-200'
              : 'font-bold text-slate-600 dark:text-slate-400'}`}
          >
            <Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2.4 : 2} />
            {short || label}
          </button>
        )))}
      </nav>
    );
  }
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-y-0 left-0 z-50 flex w-[var(--k-side)] flex-col gap-1 overflow-y-auto border-r border-slate-200 bg-white px-3.5 pb-5 pt-5 dark:border-white/10 dark:bg-[#0C1730]"
    >
      <button type="button" onClick={onHome} aria-label="KONAN, retour à l’accueil" className="mb-5 flex items-center gap-3 px-2 text-left cursor-pointer">
        <img src="/icons/konan-icon-192.png" alt="" width={42} height={42} className="rounded-xl" />
        <span className="font-display text-[22px] font-black tracking-[0.03em] text-slate-900 dark:text-white">KONAN</span>
      </button>
      {items.map(({ id, label, icon: Icon, active, onSelect, node }) => (node ? <React.Fragment key={id}>{node}</React.Fragment> : (
        <button
          key={id}
          type="button"
          onClick={onSelect}
          aria-current={active ? 'page' : undefined}
          className={`flex min-h-[48px] items-center gap-3.5 rounded-2xl px-3.5 text-left font-display text-[16px] transition-colors cursor-pointer ${active
            ? 'bg-blue-100 font-black text-blue-700 dark:bg-blue-500/25 dark:text-blue-200'
            : 'font-extrabold text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'}`}
        >
          <span className="flex w-6 shrink-0 justify-center"><Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 2.1} /></span>
          {label}
        </button>
      )))}
      {onAskKone && (
        <button
          type="button"
          onClick={onAskKone}
          className="mt-auto flex items-start gap-3 rounded-2xl bg-violet-100 p-3.5 text-left hover:bg-violet-200/70 dark:bg-violet-500/20 dark:hover:bg-violet-500/30 cursor-pointer"
        >
          <MessageCircleQuestion className="mt-0.5 h-5 w-5 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
          <span>
            <span className="block font-display text-[15.5px] font-black leading-tight text-slate-900 dark:text-white">Demander à KONÉ</span>
            <span className="mt-0.5 block text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">Une question sur un cours</span>
          </span>
        </button>
      )}
    </nav>
  );
};
