import React, { useState } from 'react';
import { Bell, CheckCircle2, X } from 'lucide-react';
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
  /** Déclenche l'activation directe des notifications push sur clic « Activer ». */
  onRequestNotifications?: () => Promise<{ ok: boolean; note?: string }>;
  onEnabled?: () => void;
}

/**
 * Demande directe à l'arrivée sur l'app :
 * - Clic « Activer » → active immédiatement les rappels push et ferme proprement.
 * - Clic « Plus tard » → ferme sans bloquer et ne redemande pas pendant 14 jours.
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
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isOpen) return null;

  const sampleWidget = previewWidget || buildWidgetContent('duo_happy', { format: 'wide_4x2', streakDays });

  const handleActivate = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      let ok = false;
      let note = '';

      if (onRequestNotifications) {
        const res = await onRequestNotifications();
        ok = res.ok;
        note = res.note || '';
      } else if (typeof window !== 'undefined' && 'Notification' in window) {
        if (Notification.permission === 'granted') {
          ok = true;
          note = 'Rappels déjà actifs sur cet appareil.';
        } else {
          const perm = await Notification.requestPermission();
          ok = perm === 'granted';
          note = ok
            ? 'Rappels KONAN activés !'
            : 'Autorisation refusée par le navigateur.';
        }
      }

      if (ok) {
        writeWidgetEnabled(true);
        onEnabled?.();
        setFeedback({ ok: true, text: note || 'Activé !' });
        window.setTimeout(() => onClose(), 900);
      } else {
        setFeedback({ ok: false, text: note || 'Impossible d’activer les rappels sur ce navigateur.' });
      }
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
      aria-label="Activer les rappels KONAN & KONÉ"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-sky-400">
              Konan &amp; Koné
            </p>
            <h2 className="m-0 mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              Activer les rappels de bougie &amp; quêtes ?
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
          Reçois les rappels de Konan et Koné pour rallumer ta bougie et terminer tes quêtes du jour avant minuit.
        </p>

        {feedback && (
          <div
            className={`flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${
              feedback.ok
                ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                : 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            disabled={busy}
            onClick={() => { void handleActivate(); }}
            className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Bell className="w-4 h-4" />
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
