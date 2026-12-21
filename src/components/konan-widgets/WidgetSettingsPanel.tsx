import React, { useMemo, useState } from 'react';
import { Bell, LayoutGrid, Plus, Smartphone } from 'lucide-react';
import { KonanWidgetCard } from './KonanWidgetCard';
import { WidgetPermissionModal } from './WidgetPermissionModal';
import { WidgetPreviewGallery } from './WidgetPreviewGallery';
import {
  computeWidgetSnapshot,
  DEFAULT_RESUME_LESSON,
  hoursSinceLastWidgetActivity,
  readWidgetEnabled,
  readWidgetLayoutPreference,
  saveWidgetSnapshot,
  writeWidgetEnabled,
  writeWidgetLayoutPreference,
} from './widgetEngine';
import type { WidgetLayoutPreference, WidgetResumeLesson } from './widgetTypes';

export interface WidgetSettingsPanelProps {
  streakDays: number;
  dailyGoalPercent: number;
  lessonsRemainingToday: number;
  resumeLesson?: WidgetResumeLesson;
  onRequestNotifications?: () => Promise<{ ok: boolean; note?: string }>;
  onWidgetAction?: (deepLink: string) => void;
}

/**
 * Écran `Profil → Widgets & Rappels` :
 * - Activer / désactiver le système de widgets
 * - Choisir le format : Alternance auto / Carré / Large
 * - Bouton « Ajouter le widget & activer les rappels » (ouvre WidgetPermissionModal)
 * - Guide d'ajout Android / iOS
 * - Galerie d'aperçu interactive des 15 états et de l'alternance
 */
export const WidgetSettingsPanel: React.FC<WidgetSettingsPanelProps> = ({
  streakDays,
  dailyGoalPercent,
  lessonsRemainingToday,
  resumeLesson = DEFAULT_RESUME_LESSON,
  onRequestNotifications,
  onWidgetAction,
}) => {
  const [enabled, setEnabled] = useState<boolean>(() => readWidgetEnabled());
  const [layoutMode, setLayoutMode] = useState<WidgetLayoutPreference>(() => readWidgetLayoutPreference());
  const [modalOpen, setModalOpen] = useState(false);
  const [guideOs, setGuideOs] = useState<'android' | 'ios'>('android');

  const snapshot = useMemo(() => {
    const snap = computeWidgetSnapshot({
      streakDays,
      dailyGoalPercent,
      lessonsRemainingToday,
      hoursSinceLastSession: hoursSinceLastWidgetActivity(),
      resumeLesson,
      enabled,
      layoutPreference: layoutMode,
    });
    saveWidgetSnapshot(snap);
    return snap;
  }, [streakDays, dailyGoalPercent, lessonsRemainingToday, resumeLesson, enabled, layoutMode]);

  const toggleEnabled = () => {
    const next = !enabled;
    setEnabled(next);
    writeWidgetEnabled(next);
  };

  const changeLayout = (next: WidgetLayoutPreference) => {
    setLayoutMode(next);
    writeWidgetLayoutPreference(next);
  };

  return (
    <div className="space-y-5">
      {/* Widget actif en ce moment */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Widget actuel
            </p>
            <p className="m-0 text-sm font-extrabold text-slate-900 dark:text-white">
              Konan &amp; Koné en direct
            </p>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
              enabled
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
            }`}
          >
            {enabled ? 'Actif' : 'Désactivé'}
          </span>
        </div>

        <div className={snapshot.currentWidget.format === 'square_2x2' ? 'max-w-[220px] mx-auto' : ''}>
          <KonanWidgetCard
            widget={snapshot.currentWidget}
            streakDays={snapshot.streakDays}
            progressPercent={snapshot.resumeLesson?.progressPercent}
            onAction={onWidgetAction}
          />
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="w-full py-2.5 px-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter le widget &amp; activer les rappels</span>
        </button>
      </div>

      {/* Réglages essentiels (aucun sélecteur doux/intense : cycle complet d'office) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] divide-y divide-slate-100 dark:divide-white/[0.06]">
        <div className="flex items-center justify-between gap-3 px-4 py-4">
          <div className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-slate-900 dark:text-white">
              Activer le widget d’écran d’accueil
            </span>
            <span className="block text-xs text-slate-600 dark:text-slate-400">
              Synchronise ta bougie, ta série et le cycle complet d’émotions de Konan &amp; Koné.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Activer le widget d'écran d'accueil"
            onClick={toggleEnabled}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              enabled ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="px-4 py-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            <span className="text-[15px] font-bold text-slate-900 dark:text-white">Format préféré</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              ['auto', 'Alternance auto'],
              ['square_2x2', 'Carré (2×2)'],
              ['wide_4x2', 'Large (4×2)'],
            ] as const).map(([value, label]) => {
              const active = layoutMode === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => changeLayout(value)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 dark:bg-white/[0.04] dark:text-slate-200 dark:border-white/10'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="m-0 text-xs text-slate-500 dark:text-slate-400">
            En mode Alternance auto : reprise large en journée, rappel carré l’après-midi et alerte large le soir si ta série est en danger.
          </p>
        </div>
      </div>

      {/* Guide d'ajout Android / iOS */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">Guide d’ajout</span>
          </div>
          <div className="inline-flex p-0.5 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10">
            {(['android', 'ios'] as const).map((os) => (
              <button
                key={os}
                type="button"
                onClick={() => setGuideOs(os)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                  guideOs === os
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {os === 'android' ? 'Android' : 'iOS'}
              </button>
            ))}
          </div>
        </div>
        <ol className="m-0 pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {guideOs === 'android' ? (
            <>
              <li>Fais un <strong>appui long sur l’écran d’accueil</strong> de ton téléphone.</li>
              <li>Touche <strong>Widgets</strong> puis recherche <strong>KONAN</strong>.</li>
              <li>Choisis le format <strong>2×2</strong> ou <strong>4×2</strong> et valide.</li>
            </>
          ) : (
            <>
              <li>Fais un <strong>appui long sur l’écran d’accueil</strong> puis touche <strong>+</strong>.</li>
              <li>Recherche <strong>KONAN</strong> dans la liste des widgets.</li>
              <li>Choisis le format <strong>Carré</strong> ou <strong>Large</strong> puis touche <strong>Ajouter le widget</strong>.</li>
            </>
          )}
        </ol>
        <p className="m-0 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5 shrink-0" />
          <span>Version Web / PWA : les rappels push fonctionnent dès maintenant ; le widget natif OS est prêt pour l’app mobile.</span>
        </p>
      </div>

      {/* Galerie d'aperçu interactive */}
      <div className="space-y-2.5">
        <p className="m-0 px-1 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Galerie d’aperçu interactive
        </p>
        <WidgetPreviewGallery
          streakDays={streakDays}
          resumeLesson={resumeLesson}
          onWidgetAction={onWidgetAction}
        />
      </div>

      <WidgetPermissionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        streakDays={streakDays}
        previewWidget={snapshot.currentWidget}
        onRequestNotifications={onRequestNotifications}
        onEnabled={() => setEnabled(true)}
      />
    </div>
  );
};
