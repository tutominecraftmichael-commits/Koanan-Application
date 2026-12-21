import React, { useMemo, useState } from 'react';
import { Code2 } from 'lucide-react';
import { KonanWidgetCard } from './KonanWidgetCard';
import {
  ALL_WIDGET_STATES,
  buildWidgetContent,
  computeWidgetSnapshot,
  DEFAULT_RESUME_LESSON,
  WIDGET_STATE_DEFS,
} from './widgetEngine';
import type { WidgetCategory, WidgetFormat, WidgetLayoutPreference, WidgetResumeLesson } from './widgetTypes';

export interface WidgetPreviewGalleryProps {
  streakDays?: number;
  resumeLesson?: WidgetResumeLesson;
  onWidgetAction?: (deepLink: string) => void;
}

type GalleryTab = 'alternance' | 'all' | 'simulator';

/**
 * Galerie d'aperçu interactive des widgets 2×2 et 4×2 :
 * - Onglet « Alternance » : enchaînement fidèle large → 2 carrés → large
 * - Onglet « Tous les états » : les 15 états émotionnels filtrables + bascule 2×2 / 4×2 sur les états mixtes
 * - Onglet « Simulateur » : teste le moteur automatique (heure, série, objectif, inactivité) et le JSON WidgetSnapshot
 */
export const WidgetPreviewGallery: React.FC<WidgetPreviewGalleryProps> = ({
  streakDays = 6,
  resumeLesson = DEFAULT_RESUME_LESSON,
  onWidgetAction,
}) => {
  const [tab, setTab] = useState<GalleryTab>('alternance');
  const [category, setCategory] = useState<'all' | WidgetCategory>('all');
  const [zenFormat, setZenFormat] = useState<WidgetFormat>('wide_4x2');
  const [lakeFormat, setLakeFormat] = useState<WidgetFormat>('wide_4x2');

  // État du simulateur
  const [simHour, setSimHour] = useState(21);
  const [simStreak, setSimStreak] = useState(streakDays);
  const [simGoalDone, setSimGoalDone] = useState(false);
  const [simInactive48h, setSimInactive48h] = useState(false);
  const [simPref, setSimPref] = useState<WidgetLayoutPreference>('auto');
  const [showJson, setShowJson] = useState(false);

  const simSnapshot = useMemo(() => {
    const simulatedDate = new Date();
    simulatedDate.setHours(simHour, 15, 0, 0);
    return computeWidgetSnapshot({
      now: simulatedDate,
      streakDays: simStreak,
      dailyGoalPercent: simGoalDone ? 100 : 35,
      lessonsRemainingToday: simGoalDone ? 0 : 2,
      hoursSinceLastSession: simInactive48h ? 56 : 5,
      resumeLesson,
      enabled: true,
      layoutPreference: simPref,
    });
  }, [simHour, simStreak, simGoalDone, simInactive48h, simPref, resumeLesson]);

  const filteredStates = useMemo(
    () => ALL_WIDGET_STATES.filter((k) => category === 'all' || WIDGET_STATE_DEFS[k].category === category),
    [category],
  );

  return (
    <div className="space-y-4">
      {/* Onglets de la galerie */}
      <div className="grid grid-cols-3 p-1 rounded-2xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10">
        {([
          ['alternance', 'Alternance'],
          ['all', '15 états'],
          ['simulator', 'Simulateur'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
              tab === id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. Alternance fidèle : large → 2 carrés → large */}
      {tab === 'alternance' && (
        <div className="space-y-5">
          <div className="space-y-3">
            <p className="m-0 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Mode Alerte &amp; Reprise (large → 2 carrés → large)
            </p>
            <KonanWidgetCard
              widget={buildWidgetContent('duo_alert', { format: 'wide_4x2', streakDays })}
              streakDays={streakDays}
              caption="Format large — Alerte"
              onAction={onWidgetAction}
            />
            <div className="grid grid-cols-2 gap-3">
              <KonanWidgetCard
                widget={buildWidgetContent('alert_konan_night', { format: 'square_2x2', streakDays })}
                caption="Alerte nuit"
                onAction={onWidgetAction}
              />
              <KonanWidgetCard
                widget={buildWidgetContent('alert_konan_flames', { format: 'square_2x2', streakDays })}
                caption="Série critique"
                onAction={onWidgetAction}
              />
            </div>
            <KonanWidgetCard
              widget={buildWidgetContent('duo_resume', { format: 'wide_4x2', streakDays, resumeLesson })}
              progressPercent={resumeLesson.progressPercent}
              caption="Format large — Reprise"
              onAction={onWidgetAction}
            />
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-white/10">
            <p className="m-0 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Joie, absence &amp; agacement (2 carrés → large → 2 carrés)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <KonanWidgetCard
                widget={buildWidgetContent('happy_kone', { format: 'square_2x2', streakDays })}
                streakDays={streakDays}
                caption="Série validée"
                onAction={onWidgetAction}
              />
              <KonanWidgetCard
                widget={buildWidgetContent('sad_konan', { format: 'square_2x2', streakDays })}
                caption="Absence"
                onAction={onWidgetAction}
              />
            </div>
            <KonanWidgetCard
              widget={buildWidgetContent('duo_annoyed', { format: 'wide_4x2', streakDays })}
              caption="Format large — Agacement"
              onAction={onWidgetAction}
            />
            <div className="grid grid-cols-2 gap-3">
              <KonanWidgetCard
                widget={buildWidgetContent('annoyed_kone', { format: 'square_2x2', streakDays })}
                caption="Koné agacé"
                onAction={onWidgetAction}
              />
              <KonanWidgetCard
                widget={buildWidgetContent('angry_kone', { format: 'square_2x2', streakDays })}
                caption="Koné fâché"
                onAction={onWidgetAction}
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. Tous les 15 états */}
      {tab === 'all' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {([
              ['all', 'Tous (15)'],
              ['positive', 'Positifs & reprise'],
              ['zen_sad', 'Zen & tristes'],
              ['alert', 'Agacement & alertes'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  category === id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredStates.map((stateKey) => {
              const def = WIDGET_STATE_DEFS[stateKey];
              const dual = def.supportedFormats.length > 1;
              const chosenFormat: WidgetFormat =
                stateKey === 'zen_konan'
                  ? zenFormat
                  : stateKey === 'sad_kone_lake'
                    ? lakeFormat
                    : def.defaultFormat;
              const widget = buildWidgetContent(stateKey, { format: chosenFormat, streakDays, resumeLesson });
              const isWide = widget.format === 'wide_4x2';

              return (
                <div key={stateKey} className={isWide ? 'col-span-2 space-y-1.5' : 'space-y-1.5'}>
                  {dual && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          const next: WidgetFormat = chosenFormat === 'wide_4x2' ? 'square_2x2' : 'wide_4x2';
                          if (stateKey === 'zen_konan') setZenFormat(next);
                          if (stateKey === 'sad_kone_lake') setLakeFormat(next);
                        }}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        Format : {isWide ? 'Large 4×2 → Passer en 2×2' : 'Carré 2×2 → Passer en 4×2'}
                      </button>
                    </div>
                  )}
                  <KonanWidgetCard
                    widget={widget}
                    streakDays={streakDays}
                    progressPercent={stateKey === 'duo_resume' ? resumeLesson.progressPercent : undefined}
                    caption={def.galleryCaption}
                    onAction={onWidgetAction}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Simulateur moteur automatique + JSON WidgetSnapshot */}
      {tab === 'simulator' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sim-hour" className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Heure locale : <span className="font-mono">{simHour}h15</span>
              </label>
              <input
                id="sim-hour"
                type="range"
                min={6}
                max={23}
                value={simHour}
                onChange={(e) => setSimHour(Number(e.target.value))}
                className="w-40 accent-blue-600"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <label htmlFor="sim-streak" className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Série actuelle : <span className="font-mono">{simStreak} j</span>
              </label>
              <input
                id="sim-streak"
                type="range"
                min={0}
                max={30}
                value={simStreak}
                onChange={(e) => setSimStreak(Number(e.target.value))}
                className="w-40 accent-blue-600"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setSimGoalDone((v) => !v); if (!simGoalDone) setSimInactive48h(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  simGoalDone
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
                }`}
              >
                Objectif du jour : {simGoalDone ? 'Atteint' : 'En cours'}
              </button>
              <button
                type="button"
                onClick={() => { setSimInactive48h((v) => !v); if (!simInactive48h) setSimGoalDone(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  simInactive48h
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
                }`}
              >
                Inactivité ≥ 48 h : {simInactive48h ? 'Oui' : 'Non'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {([
                ['auto', 'Auto'],
                ['square_2x2', 'Carré 2×2'],
                ['wide_4x2', 'Large 4×2'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSimPref(id)}
                  className={`py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    simPref === id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className={simSnapshot.currentWidget.format === 'square_2x2' ? 'max-w-[220px] mx-auto' : ''}>
            <KonanWidgetCard
              widget={simSnapshot.currentWidget}
              streakDays={simSnapshot.streakDays}
              progressPercent={simSnapshot.resumeLesson?.progressPercent}
              caption={`État sélectionné : ${simSnapshot.currentWidget.stateKey} (${simSnapshot.currentWidget.format})`}
              onAction={onWidgetAction}
            />
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowJson((v) => !v)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                Contrat JSON partagé (WidgetSnapshot)
              </span>
              <span>{showJson ? 'Masquer' : 'Voir'}</span>
            </button>
            {showJson && (
              <pre className="m-0 px-4 pb-3 pt-1 text-[11px] font-mono text-slate-600 dark:text-slate-300 overflow-x-auto border-t border-slate-100 dark:border-white/10">
                {JSON.stringify(simSnapshot, null, 2)}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
