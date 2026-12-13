/**
 * Accueil : « Ton rythme », la règle quotidienne de l'indice de surcharge (accueil anti-burnout, lot E).
 * L'indice validé monte de 4 % par séance ratée (7 derniers jours, au plus +20 %).
 * « Rééquilibrer sans stress » répartit le rattrapage sur 3 ou 4 soirs ; la séance ratée ne compte plus que +1 %.
 * Ce soir : le créneau validé, la méthode, l'heure du coucher et le rattrapage éventuel.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { ZONE_STYLE, formatClock, zoneOf } from '../../lib/burnout/burnoutScore';
import { windowLabel } from '../../lib/burnout/negotiation';
import {
  PENALTY_CAP, MISS_PENALTY, REBALANCED_PENALTY, applyRebalance, dailyStatus, readRebalance, saveRebalance, weekdayOfYmd,
  type RebalanceState,
} from '../../lib/burnout/dailyRule';
import { CANDLE_EVENT, litDays } from '../../lib/candle';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import type { BurnoutPlan } from '../../types';

const DAY_SHORT = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
const DAY_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const METHOD: Record<BurnoutPlan['pauseStyle'], string> = {
  pomodoro_25_5: 'blocs 25/5',
  blocks_50_10: 'blocs 50/10',
  marathon: 'sans pause',
  when_tired: 'pauses libres',
};

const nowMinutes = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };

/** Se recalcule quand la bougie change, quand l'appli revient au premier plan, et toutes les 5 min. */
function useTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(CANDLE_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = window.setInterval(refresh, 5 * 60_000);
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(timer);
    };
  }, []);
  return tick;
}

export const RhythmCard: React.FC<{ userId: string; plan: BurnoutPlan }> = ({ userId, plan }) => {
  const tick = useTick();
  const [rebalance, setRebalance] = useState<RebalanceState | null>(() => readRebalance(userId));
  useEffect(() => { setRebalance(readRebalance(userId)); }, [userId]);

  const today = localYmd();
  const status = useMemo(
    () => dailyStatus(plan, litDays(userId), rebalance, today, nowMinutes()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan, userId, rebalance, today, tick],
  );
  const zone = ZONE_STYLE[zoneOf(status.score)];
  const weekend = weekdayOfYmd(today) >= 5;
  const tonightCatchUp = status.catchUp.find((c) => c.ymd === today)?.minutes || 0;
  const laterCatchUp = status.catchUp.filter((c) => c.ymd > today);

  const doRebalance = () => {
    const next = applyRebalance(rebalance, status.pending, plan, today, nowMinutes());
    saveRebalance(userId, next);
    setRebalance(next);
  };

  const n = status.pending.length;
  const r = status.rebalanced.length;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900" aria-label="Ton rythme">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Ton rythme</p>
        <p className="text-[13px] text-slate-600 dark:text-slate-400">
          Indice de surcharge{' '}
          <strong className="text-[16px] font-bold tabular-nums" style={{ color: zone.color }}>{status.score} %</strong>
        </p>
      </div>

      {/* Ce soir */}
      <p className="mt-2 text-[15px] font-semibold text-slate-900 dark:text-white">
        {weekend
          ? 'Week-end : reprends tes questions ratées, sans forcer'
          : `Ce soir : ${windowLabel(plan.start, plan.end)}`}
      </p>
      <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">
        {weekend ? `Coucher vers ${formatClock(plan.bedtime)}` : `${METHOD[plan.pauseStyle]} · coucher ${formatClock(plan.bedtime)}`}
        {tonightCatchUp > 0 && !weekend && <span className="font-semibold text-blue-600 dark:text-blue-400"> · +{tonightCatchUp} min de rattrapage</span>}
      </p>

      {/* Séances ratées */}
      {n > 0 && (
        <div className="mt-3 rounded-lg bg-red-50 px-3 py-2.5 dark:bg-red-950/40">
          <p className="text-[13.5px] font-medium text-red-700 dark:text-red-300">
            +{status.penalty} % : {n} séance{n > 1 ? 's' : ''} ratée{n > 1 ? 's' : ''} cette semaine ({status.pending.map((d) => DAY_LONG[weekdayOfYmd(d)]).join(', ')})
          </p>
          <button
            type="button"
            onClick={doRebalance}
            className="mt-2.5 w-full rounded-lg bg-blue-600 py-2.5 text-[14.5px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Rééquilibrer sans stress
          </button>
          <p className="mt-1.5 text-[12px] leading-snug text-slate-600 dark:text-slate-400">
            Le rattrapage est réparti sur {n > 2 ? 4 : 3} soirs, et chaque séance ratée ne compte plus que +{REBALANCED_PENALTY} %.
          </p>
        </div>
      )}
      {n === 0 && r > 0 && (
        <p className="mt-3 text-[13px] text-slate-600 dark:text-slate-400">
          +{status.penalty} % : {r} séance{r > 1 ? 's' : ''} rééquilibrée{r > 1 ? 's' : ''} en douceur.
        </p>
      )}
      {laterCatchUp.length > 0 && (
        <p className="mt-1.5 text-[13px] text-slate-600 dark:text-slate-400">
          Rattrapage : {laterCatchUp.map((c) => `${DAY_SHORT[weekdayOfYmd(c.ymd)]} +${c.minutes} min`).join(' · ')}
        </p>
      )}
      {status.missed.length === 0 && (
        <p className="mt-3 text-[12.5px] text-slate-500 dark:text-slate-400">
          Chaque séance ratée ajoute {MISS_PENALTY} % (au plus +{PENALTY_CAP} % sur 7 jours).
        </p>
      )}
    </section>
  );
};
