import React, { useState } from 'react';
import { Atom, Check, Gift, Sigma, Sparkles } from 'lucide-react';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { QUEST_LABELS, type HolidayView } from './eventConfig';
import { CoinBurst, CoinIcon } from './HolidayDecor';
import { holidayErrorText, type HolidayApi } from './eventState';
import type { NoticeTone } from '../../lib/notice';

/**
 * Quêtes du jour (remises à neuf chaque jour). Une erreur ne fait jamais reculer une quête.
 * Les quêtes Maths / Physique-Chimie n'apparaissent que si l'élève a des leçons vues dans ces matières.
 */
export const HolidayQuestsPanel: React.FC<{ view: HolidayView; api: HolidayApi; hasCategory: (c: 'maths' | 'pc') => boolean; onToast?: (m: string, tone?: NoticeTone) => void }> = ({
  view, api, hasCategory, onToast,
}) => {
  const [burst, setBurst] = useState<{ id: string; amount: number } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const quests = view.quests.filter((q) => q.cat === 'any' || hasCategory(q.cat));

  const claim = async (id: string) => {
    if (busy) return;
    unlockRaceAudio();
    setBusy(id);
    const r = await api.claimQuest(id);
    setBusy(null);
    if (r.ok && r.coinsAwarded) {
      raceSfx.found();
      setTimeout(() => raceSfx.coin(), 200);
      setBurst({ id, amount: r.coinsAwarded });
      setTimeout(() => setBurst(null), 1500);
    } else if (!r.ok) onToast?.(holidayErrorText(r.error || ''), 'info');
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
      <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">Quêtes du jour</h3>
      <p className="m-0 mt-0.5 text-[13px] text-slate-600 dark:text-slate-300">Une erreur ne fait jamais reculer une quête.</p>
      <div className="mt-3 space-y-2.5">
        {quests.map((q) => {
          const ready = q.progress >= q.target && !q.claimed;
          const Icon = q.cat === 'maths' ? Sigma : q.cat === 'pc' ? Atom : q.special ? Gift : Sparkles;
          return (
            <div key={q.id} className={`relative rounded-2xl border-2 p-3 ${
              ready ? 'border-amber-400 bg-amber-50 dark:bg-amber-400/10' : q.special ? 'border-rose-200 bg-rose-50/60 dark:border-rose-400/30 dark:bg-rose-500/10' : 'border-slate-100 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.03]'
            }`}>
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${q.special ? 'bg-rose-500 text-white' : q.cat === 'maths' ? 'bg-blue-600 text-white' : q.cat === 'pc' ? 'bg-violet-600 text-white' : 'bg-amber-400 text-slate-950'}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[14px] font-extrabold leading-snug text-slate-900 dark:text-white">{QUEST_LABELS[q.id] || q.id}</p>
                  <p className="m-0 mt-0.5 flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                    <CoinIcon size={14} /> {q.coins}{q.lantern ? ' · allume la lanterne du jour' : ''}
                  </p>
                </div>
                {q.claimed ? (
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><Check className="h-5 w-5 stroke-[3]" /></span>
                ) : ready ? (
                  <button type="button" onClick={() => claim(q.id)} disabled={busy === q.id} className="khe-pop shrink-0 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-black uppercase text-slate-950 shadow-[0_3px_0_#B45309] active:translate-y-[2px] active:shadow-none cursor-pointer">
                    Réclamer
                  </button>
                ) : (
                  <span className="shrink-0 text-sm font-black tabular-nums text-slate-500 dark:text-slate-300">{q.progress}/{q.target}</span>
                )}
              </div>
              {!q.claimed && (
                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div className={`h-full rounded-full transition-all duration-700 ${ready ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${(q.progress / q.target) * 100}%` }} />
                </div>
              )}
              {burst?.id === q.id && <CoinBurst amount={burst.amount} />}
            </div>
          );
        })}
      </div>
      {/* Pièces bonus (fondateur 2026-12-22) : 1 par bonne réponse une fois toutes les quêtes du jour finies */}
      {view.bonus && (
        <div className={`mt-3 flex items-center gap-2.5 rounded-2xl border-2 p-3 ${view.bonus.active ? 'border-amber-400 bg-amber-50 dark:bg-amber-400/10' : 'border-dashed border-slate-200 dark:border-white/10'}`}>
          <CoinIcon size={22} />
          <p className="m-0 text-[13px] font-bold leading-snug text-slate-700 dark:text-slate-200">
            {view.bonus.active
              ? view.bonus.today >= view.bonus.max
                ? `Bonus du jour gagné en entier : ${view.bonus.max} pièces. Bravo !`
                : `Quêtes finies : chaque bonne réponse te rapporte 1 pièce (${view.bonus.today}/${view.bonus.max} aujourd’hui).`
              : 'Après toutes tes quêtes du jour : 1 pièce par bonne réponse, jusqu’à 100 par jour.'}
          </p>
        </div>
      )}
    </section>
  );
};
