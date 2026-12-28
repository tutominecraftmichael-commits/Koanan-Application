/**
 * Accueil : « Ton rythme », la règle quotidienne de l'indice de surcharge (accueil anti-burnout, lot E).
 * L'indice validé monte de 4 % par séance ratée (7 derniers jours, au plus +20 %).
 * « Rééquilibrer sans stress » répartit le rattrapage sur 3 ou 4 soirs ; la séance ratée ne compte plus que +1 %.
 * Ce soir : le créneau validé, la méthode, l'heure du coucher et le rattrapage éventuel.
 * Rythme validé depuis le 2026-12-28 (plan.follow) : aucune pénalité ; l'indice baisse avec les soirs vraiment
 * tenus (« Hier soir, tu as fini à 2 h 30 au plus tard ? »), puis on propose 30 min plus tôt.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { ZONE_STYLE, formatClock, zoneOf } from '../../lib/burnout/burnoutScore';
import { windowLabel } from '../../lib/burnout/negotiation';
import {
  HELD_GOAL, PENALTY_CAP, MISS_PENALTY, REBALANCED_PENALTY, addDaysYmd, answerEvening, applyRebalance, dailyStatus, followStatus,
  nextStep, readRebalance, saveRebalance, weekdayOfYmd,
  type FollowedPlan, type RebalanceState,
} from '../../lib/burnout/dailyRule';
import { CANDLE_EVENT, litDays } from '../../lib/candle';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { holidayOn } from '../../lib/schoolCalendar';
import type { BurnoutPlan } from '../../types';

const DAY_SHORT = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
const DAY_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const METHOD: Record<BurnoutPlan['pauseStyle'], string> = {
  pomodoro_25_5: 'blocs 25/5',
  blocks_50_10: 'blocs 50/10',
  marathon: 'sans pause',
  when_tired: 'pauses libres',
};

const isHoliday = (ymd: string) => Boolean(holidayOn(ymd));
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

/** « Hier soir, tu as fini à 2 h 30 au plus tard ? » : ce qui était demandé, en une question. */
function eveningQuestion(plan: FollowedPlan): string {
  if (plan.follow.kind === 'end') return `Hier soir, tu as fini à ${formatClock(plan.end)} au plus tard ?`;
  if (plan.follow.kind === 'bed') return `Hier soir, tu étais au lit à ${formatClock(plan.bedtime)} au plus tard ?`;
  return 'Hier soir, tu as tenu ton rythme ?';
}

/** Le suivi honnête : la question du matin, les soirs tenus, puis le pas suivant. */
const FollowBlock: React.FC<{ plan: BurnoutPlan & FollowedPlan; today: string; now: number; onChange: (plan: BurnoutPlan) => void }> = ({ plan, today, now, onChange }) => {
  const f = followStatus(plan, today, now, isHoliday);
  if (plan.follow.kind === 'none') return null;
  const gain = plan.score < plan.initialScore;
  const saidNo = plan.follow.missed.includes(addDaysYmd(today, -1));
  const next = f.reached && !plan.follow.stay ? nextStep(plan) : null;
  return (
    <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      {f.ask && (
        <div className="mb-3">
          <p className="text-[15px] font-semibold text-slate-900 dark:text-white">{eveningQuestion(plan)}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => onChange(answerEvening(plan, f.ask!, true))} className="min-h-[44px] rounded-xl bg-blue-600 text-[15px] font-bold text-white hover:bg-blue-700 cursor-pointer">Oui</button>
            <button type="button" onClick={() => onChange(answerEvening(plan, f.ask!, false))} className="min-h-[44px] rounded-xl border border-slate-300 bg-white text-[15px] font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer">Pas cette fois</button>
          </div>
        </div>
      )}
      <div className="flex items-center gap-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: HELD_GOAL }, (_, i) => (
            <span key={i} className={`h-3 w-3 rounded-full ${i < f.held ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
          ))}
        </span>
        <p className="text-[13.5px] font-medium text-slate-700 dark:text-slate-300">
          {f.held} soir{f.held > 1 ? 's' : ''} tenu{f.held > 1 ? 's' : ''} sur {HELD_GOAL}{gain && !f.reached ? ` · objectif ${plan.score} %` : ''}
        </p>
      </div>
      {isHoliday(today) ? (
        <p className="mt-1.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">C’est les vacances : on reprend ensemble à la rentrée.</p>
      ) : !f.reached && !f.ask && (
        <p className="mt-1.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">
          {saidNo
            ? 'C’est noté, merci de ta franchise. Ce soir, tu peux réessayer.'
            : gain ? 'Chaque soir tenu fait baisser ton indice.' : 'Premier pas : ton indice baissera quand on avancera encore un peu.'}
        </p>
      )}
      {f.reached && (
        next ? (
          <div className="mt-3 rounded-xl bg-emerald-50 px-3.5 py-3 dark:bg-emerald-500/10">
            <p className="text-[14.5px] font-semibold text-emerald-900 dark:text-emerald-200">
              Semaine tenue, bravo ! On avance encore de 30 min ? {next.follow.kind === 'end' ? `Fin à ${formatClock(next.end)}.` : `Au lit à ${formatClock(next.bedtime)}.`}
            </p>
            <button type="button" onClick={() => onChange(next)} className="mt-2.5 min-h-[44px] w-full rounded-xl bg-blue-600 px-3 text-[15px] font-bold text-white hover:bg-blue-700 cursor-pointer">30 min plus tôt</button>
            <button type="button" onClick={() => onChange({ ...plan, follow: { ...plan.follow, stay: true } })} className="mt-1 min-h-[44px] w-full rounded-xl px-3 text-[14px] font-semibold text-slate-700 hover:underline dark:text-slate-200 cursor-pointer">Rester comme ça</button>
          </div>
        ) : (
          <p className="mt-1.5 text-[13px] font-medium text-emerald-700 dark:text-emerald-400">Semaine tenue, bravo ! Garde ce rythme.</p>
        )
      )}
    </div>
  );
};

export const RhythmCard: React.FC<{ userId: string; plan: BurnoutPlan; onChange?: (plan: BurnoutPlan) => void }> = ({ userId, plan, onChange }) => {
  const tick = useTick();
  const [rebalance, setRebalance] = useState<RebalanceState | null>(() => readRebalance(userId));
  useEffect(() => { setRebalance(readRebalance(userId)); }, [userId]);

  const today = localYmd();
  const status = useMemo(
    () => dailyStatus(plan, litDays(userId), rebalance, today, nowMinutes(), isHoliday),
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
  // Une seule chose à la fois : le rattrapage attend la réponse du matin, ou le choix du pas suivant
  const follow = plan.follow && onChange ? followStatus(plan as BurnoutPlan & FollowedPlan, today, nowMinutes(), isHoliday) : null;
  const asking = Boolean(follow && (follow.ask || (follow.reached && !plan.follow!.stay && nextStep(plan as BurnoutPlan & FollowedPlan))));

  return (
    <section className="k-card p-5" aria-label="Ton rythme">
      <div className="flex items-baseline justify-between gap-3">
        <p className="k-label">Ton rythme</p>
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

      {plan.follow && onChange && <FollowBlock plan={plan as BurnoutPlan & FollowedPlan} today={today} now={nowMinutes()} onChange={onChange} />}

      {/* Séances pas faites (suivi honnête) : le rattrapage reste proposé, sans pénalité */}
      {plan.follow && n > 0 && !asking && !isHoliday(today) && (
        <div className="mt-3 rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/60">
          <p className="text-[13.5px] text-slate-700 dark:text-slate-300">
            {n} séance{n > 1 ? 's' : ''} pas faite{n > 1 ? 's' : ''} cette semaine ({status.pending.map((d) => DAY_LONG[weekdayOfYmd(d)]).join(', ')}).
          </p>
          <button type="button" onClick={doRebalance} className="mt-1 min-h-[40px] text-[14.5px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">Rattraper sans stress</button>
          <p className="text-[12px] leading-snug text-slate-600 dark:text-slate-400">Réparti sur {n > 2 ? 4 : 3} soirs, un peu chaque soir.</p>
        </div>
      )}

      {/* Séances ratées (rythme validé avant le 2026-12-28) */}
      {!plan.follow && n > 0 && (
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
      {!plan.follow && n === 0 && r > 0 && (
        <p className="mt-3 text-[13px] text-slate-600 dark:text-slate-400">
          +{status.penalty} % : {r} séance{r > 1 ? 's' : ''} rééquilibrée{r > 1 ? 's' : ''} en douceur.
        </p>
      )}
      {laterCatchUp.length > 0 && (
        <p className="mt-1.5 text-[13px] text-slate-600 dark:text-slate-400">
          Rattrapage : {laterCatchUp.map((c) => `${DAY_SHORT[weekdayOfYmd(c.ymd)]} +${c.minutes} min`).join(' · ')}
        </p>
      )}
      {!plan.follow && status.missed.length === 0 && (
        <p className="mt-3 text-[12.5px] text-slate-500 dark:text-slate-400">
          Chaque séance ratée ajoute {MISS_PENALTY} % (au plus +{PENALTY_CAP} % sur 7 jours).
        </p>
      )}
    </section>
  );
};
