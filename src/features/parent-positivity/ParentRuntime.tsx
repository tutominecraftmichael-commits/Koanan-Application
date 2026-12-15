import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { senderLine } from '../../../api/_parentRules.js';
import type { ParentEncouragement } from './parentTypes';
import { PARENT_TOAST_EVENT, getParentState, startParentRuntime, subscribeParent } from './parentStore';

/** État de « La Positivité » (encouragements reçus, non lus, lien) pour la cloche et le Profil. */
export function useParentInbox() {
  return useSyncExternalStore(subscribeParent, getParentState, getParentState);
}

/**
 * Monté une fois dans l'appli (élève connecté) : surveille les encouragements et affiche le bandeau
 * chaleureux 4 secondes en haut de l'écran quand un nouvel encouragement arrive.
 */
export const ParentRuntime: React.FC<{ uid: string }> = ({ uid }) => {
  const { config } = useParentInbox();
  const hasLink = Boolean(config);
  const [toast, setToast] = useState<ParentEncouragement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => (uid ? startParentRuntime(uid) : undefined), [uid, hasLink]);

  useEffect(() => {
    let hide = 0;
    let clear = 0;
    const on = (e: Event) => {
      const enc = (e as CustomEvent<ParentEncouragement>).detail;
      if (!enc) return;
      window.clearTimeout(hide);
      window.clearTimeout(clear);
      setToast(enc);
      requestAnimationFrame(() => setShown(true));
      hide = window.setTimeout(() => setShown(false), 4000);
      clear = window.setTimeout(() => setToast(null), 4300);
    };
    window.addEventListener(PARENT_TOAST_EVENT, on);
    return () => { window.removeEventListener(PARENT_TOAST_EVENT, on); window.clearTimeout(hide); window.clearTimeout(clear); };
  }, []);

  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[120] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]" role="status" aria-live="polite">
      <div
        className={`pointer-events-auto w-full max-w-md rounded-2xl border border-amber-200 bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(217,119,6,0.45)] transition-[transform,opacity] duration-[250ms] ease-out motion-reduce:transition-none dark:border-amber-400/30 dark:bg-[#1E293B] ${shown ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
      >
        <p className="text-[13px] font-extrabold text-amber-700 dark:text-amber-300">💛 {senderLine(toast.senderRole)}{toast.test ? ' (test)' : ''}</p>
        <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-slate-900 dark:text-white">« {toast.generatedMessage} »</p>
      </div>
    </div>
  );
};

/** Liste des encouragements dans la cloche (panneau ordinateur et page téléphone). */
export const ParentEncouragementList: React.FC<{ items: ParentEncouragement[] }> = ({ items }) => {
  if (!items.length) return null;
  return (
    <div className="space-y-2">
      {items.slice(0, 10).map((e) => (
        <div
          key={e.id}
          className={`rounded-xl border p-3 text-left ${e.isRead
            ? 'border-slate-200 bg-white dark:border-white/10 dark:bg-[#1E293B]'
            : 'border-amber-300 bg-amber-50 dark:border-amber-400/30 dark:bg-amber-400/10'}`}
        >
          <p className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
            💛 {senderLine(e.senderRole)}{e.test ? ' · test' : ''}
          </p>
          <p className="mt-1 text-[13.5px] font-semibold leading-snug text-slate-900 dark:text-white">« {e.generatedMessage} »</p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{new Date(e.createdAt).toLocaleString('fr-FR', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      ))}
    </div>
  );
};
