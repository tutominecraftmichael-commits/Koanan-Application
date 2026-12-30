import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/** Affiché par-dessus toute la page (hors des cartes qui ont leur propre animation). */
export const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => (typeof document === 'undefined' ? <>{children}</> : createPortal(children, document.body));

/**
 * Petite feuille qui monte du bas (choix « Un cours / Un devoir », matière du devoir, rendez-vous avec KONAN).
 * Voile en couleur directe : en mode jour, les classes slate-900 deviennent blanches et cachaient toute la page.
 */
export const BottomSheet: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => (
  <Layer>
  <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
    <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 cursor-default" style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }} />
    <div className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl dark:bg-slate-900 sm:rounded-2xl">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[17px] font-bold text-slate-900 dark:text-white">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"><X className="h-5 w-5" /></button>
      </div>
      {children}
    </div>
  </div>
  </Layer>
);
