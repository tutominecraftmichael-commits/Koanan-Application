import React, { useState } from 'react';
import { Bell, CheckCircle2, Smartphone, X } from 'lucide-react';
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
  /** Appelé sur clic explicite « Autoriser et ajouter » pour activer les notifications push si disponibles. */
  onRequestNotifications?: () => Promise<{ ok: boolean; note?: string }>;
  onEnabled?: () => void;
}

function detectMobileOs(): 'ios' | 'android' | 'other' {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}

/**
 * Écran d'invitation à ajouter le widget KONAN & KONÉ et activer les rappels.
 * Ne demande JAMAIS d'autorisation automatiquement au chargement : uniquement sur clic « Autoriser et ajouter ».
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
  const [step, setStep] = useState<'invite' | 'guide'>('invite');
  const [notifNote, setNotifNote] = useState('');
  const [guideOs, setGuideOs] = useState<'android' | 'ios'>(() => (detectMobileOs() === 'ios' ? 'ios' : 'android'));

  if (!isOpen) return null;

  const sampleWidget = previewWidget || buildWidgetContent('duo_happy', { format: 'wide_4x2', streakDays });

  const handleAuthorizeAndAdd = async () => {
    setBusy(true);
    setNotifNote('');
    try {
      writeWidgetEnabled(true);
      onEnabled?.();

      // Demande explicite des notifications uniquement sur ce clic utilisateur
      if (onRequestNotifications) {
        const res = await onRequestNotifications();
        if (res.note) setNotifNote(res.note);
      } else if (typeof window !== 'undefined' && 'Notification' in window) {
        if (Notification.permission === 'default') {
          const perm = await Notification.requestPermission();
          setNotifNote(
            perm === 'granted'
              ? 'Rappels activés sur cet appareil.'
              : 'Rappels non autorisés : tu pourras les activer plus tard dans les réglages.',
          );
        } else if (Notification.permission === 'granted') {
          setNotifNote('Rappels déjà actifs sur cet appareil.');
        }
      }

      // Web / PWA pure : pas de faux épinglage OS ; on affiche le guide clair en 3 étapes adapté à l'OS
      setStep('guide');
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
      aria-label="Widgets KONAN & KONÉ"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-sky-400">
              Écran d’accueil
            </p>
            <h2 className="m-0 mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              {step === 'invite' ? 'Ajoute Konan & Koné sur ton écran' : 'Comment l’ajouter sur ton téléphone'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Aperçu plat du widget */}
        <KonanWidgetCard widget={sampleWidget} streakDays={streakDays} />

        {step === 'invite' ? (
          <>
            <div className="space-y-2.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <p className="m-0">
                Garde un œil sur ta bougie et tes révisions du jour. Konan et Koné réagissent automatiquement selon ton rythme.
              </p>
              <div className="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-3 space-y-2">
                <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-100 font-semibold text-xs">
                  <Smartphone className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span>Alternance automatique carré (2×2) et large (4×2)</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-100 font-semibold text-xs">
                  <Bell className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  <span>Active aussi les rappels pour ne pas casser ta série</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => { void handleAuthorizeAndAdd(); }}
                className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold transition-colors cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Activation en cours…' : 'Autoriser et ajouter'}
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
          </>
        ) : (
          <>
            {notifNote && (
              <div className="flex items-start gap-2 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{notifNote}</span>
              </div>
            )}

            <div className="space-y-3">
              <p className="m-0 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Sur navigateur (Web / PWA), un site ne peut pas poser un widget système tout seul. Tes données de widget sont prêtes et synchronisées ; voici comment placer KONAN sur ton écran :
              </p>

              {/* Sélecteur Android / iOS */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10">
                {(['android', 'ios'] as const).map((os) => (
                  <button
                    key={os}
                    type="button"
                    onClick={() => setGuideOs(os)}
                    className={`py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      guideOs === os
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {os === 'android' ? 'Android' : 'iPhone (iOS)'}
                  </button>
                ))}
              </div>

              <ol className="m-0 pl-5 space-y-2 text-[13px] text-slate-700 dark:text-slate-200">
                {guideOs === 'android' ? (
                  <>
                    <li>Installe KONAN sur ton écran d’accueil (menu du navigateur → <strong>Ajouter à l’écran d’accueil</strong>).</li>
                    <li>Fais un <strong>appui long sur l’écran d’accueil</strong> → <strong>Widgets</strong>.</li>
                    <li>Sélectionne <strong>KONAN</strong> (format 2×2 ou 4×2) dès l’installation de la version Android.</li>
                  </>
                ) : (
                  <>
                    <li>Ouvre KONAN dans Safari → bouton <strong>Partager</strong> → <strong>Sur l’écran d’accueil</strong>.</li>
                    <li>Fais un <strong>appui long sur l’écran d’accueil</strong> puis touche <strong>+</strong> en haut.</li>
                    <li>Recherche <strong>KONAN</strong> dans les widgets (disponible sur la version iOS).</li>
                  </>
                )}
              </ol>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-sm font-extrabold cursor-pointer"
            >
              Compris
            </button>
          </>
        )}
      </div>
    </div>
  );
};
