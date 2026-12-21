import React, { useState } from 'react';
import { CheckCircle2, LayoutGrid, X } from 'lucide-react';
import { KonanWidgetCard } from './KonanWidgetCard';
import {
  buildWidgetContent,
  markWidgetPromptDismissed,
  writeWidgetEnabled,
} from './widgetEngine';
import type { WidgetSnapshot } from './widgetTypes';

export interface WidgetPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakDays?: number;
  previewWidget?: WidgetSnapshot['currentWidget'];
  /** Déclenche aussi l'activation des notifications push si pas encore accordées. */
  onRequestNotifications?: () => Promise<{ ok: boolean; note?: string }>;
  onEnabled?: () => void;
}

/**
 * Demande automatique à l'arrivée pour tout utilisateur qui n'a pas encore activé le widget :
 * - Clic « Activer » → active immédiatement le widget KONAN & KONÉ (affiché en direct sur l'accueil)
 *   ET propose/active les notifications push si nécessaire.
 * - Clic « Plus tard » → ferme proprement sans bloquer.
 */
export const WidgetPermissionModal: React.FC<WidgetPermissionModalProps> = ({
  isOpen,
  onClose,
  streakDays = 6,
  previewWidget,
  onRequestNotifications,
  onEnabled,
}) => {
  const [busy, setBusy] = useState(false);
  const [doneText, setDoneText] = useState('');

  if (!isOpen) return null;

  const sampleWidget = previewWidget || buildWidgetContent('duo_happy', { format: 'wide_4x2', streakDays });

  const handleActivate = async () => {
    setBusy(true);
    setDoneText('');
    try {
      // 1. Active le widget immédiatement (visible sur l'accueil dès la fermeture)
      writeWidgetEnabled(true);
      onEnabled?.();

      // 2. Active aussi les notifications push si elles ne sont pas encore accordées
      let notifNote = '';
      if (onRequestNotifications) {
        try {
          const res = await onRequestNotifications();
          if (res.ok && res.note) notifNote = res.note;
        } catch {
          // non bloquant : le widget reste activé
        }
      }

      setDoneText(notifNote || 'Widget KONAN & KONÉ activé sur ton accueil !');
      window.setTimeout(() => onClose(), 750);
    } finally {
      setBusy(false);
    }
  };

  const handleLater = () => {
    markWidgetPromptDismissed();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[105] flex items-end sm:items-center justify-center bg-slate-950/65 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Activer le widget KONAN & KONÉ"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-sky-400">
              Widget KONAN &amp; KONÉ
            </p>
            <h2 className="m-0 mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              Activer le widget Konan &amp; Koné ?
            </h2>
          </div>
          <button
            type="button"
            onClick={handleLater}
            aria-label="Fermer"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <KonanWidgetCard widget={sampleWidget} streakDays={streakDays} />

        <p className="m-0 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
          Konan et Koné s’affichent sur ton accueil et réagissent automatiquement à ta bougie, ta série et tes quêtes du jour.
        </p>

        {doneText && (
          <div className="flex items-start gap-2 rounded-2xl border bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{doneText}</span>
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            disabled={busy}
            onClick={() => { void handleActivate(); }}
            className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>{busy ? 'Activation…' : 'Activer'}</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleLater}
            className="w-full py-2.5 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-bold transition-colors cursor-pointer"
          >
            Plus tard
          </button>
        </div>
      </div>
    </div>
  );
};
