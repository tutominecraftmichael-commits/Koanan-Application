/**
 * Montée au classement (fondateur, 2026-12-21) : quand l'élève dépasse un ou plusieurs adversaires de sa
 * ligue en finissant une leçon, on montre le classement AVANT l'accueil : sa ligne monte au-dessus des élèves
 * dépassés (qui descendent d'une place), ses XP grimpent, puis « Continuer » ouvre l'accueil.
 *
 * Les deux classements (avant / après la leçon) viennent du serveur de la ligue : rien n'est inventé ici.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { LeagueBoard, LeagueRow } from '../../services/leagueApi';
import { DIVISION_STYLES } from '../../services/leagueApi';
import { LeagueAvatar } from '../../components/konan-holiday-event/LeagueAvatar';
import { isTitleId } from '../../components/konan-holiday-event/eventConfig';
import { ProfileTitleBadge } from '../../components/konan-holiday-event/ProfileCosmetics';
import { FitText } from './FitText';
import { DivisionBadge } from './LeagueView';
import { raceSfx } from '../../lib/sound/raceSounds';

const PROMOTE_COUNT = 10; // comme le serveur : les 10 premiers montent (groupes de 17)
const MAX_PASSED_SHOWN = 3;
const ROW_H = 58;
const ordinal = (n: number) => (n === 1 ? '1re' : `${n}e`);

export interface LeagueClimbData {
  division: number;
  divisionName: string;
  fromRank: number;
  toRank: number;
  fromXp: number;
  toXp: number;
  /** Tous les élèves dépassés (pour la phrase), du mieux classé au moins bien classé avant la leçon. */
  passed: string[];
  /** Entre dans la zone de montée (ou de maintien en Perle) grâce à cette leçon. */
  enteredPromotion: boolean;
  /** Lignes montrées, dans l'ordre d'AVANT : [élève juste au-dessus ?, dépassés…, moi]. */
  rows: Array<{ key: string; before: LeagueRow; after: LeagueRow; me: boolean; passed: boolean }>;
}

const keyOf = (r: LeagueRow) => (r.me ? '__me' : r.konanId || `${r.name}|${r.classLabel}`);

/** Compare le classement d'avant et celui d'après : null si l'élève n'a dépassé personne. */
export function computeLeagueClimb(before: LeagueBoard | null, after: LeagueBoard | null): LeagueClimbData | null {
  if (!before?.eligible || !after?.eligible) return null;
  if (before.weekId !== after.weekId || before.division !== after.division) return null;
  const meB = before.rows.find((r) => r.me);
  const meA = after.rows.find((r) => r.me);
  if (!meB || !meA || meA.rank >= meB.rank) return null;
  const beforeByKey = new Map(before.rows.map((r) => [keyOf(r), r]));
  const passedRows = after.rows
    .filter((r) => !r.me && r.rank > meA.rank)
    .map((r) => ({ after: r, before: beforeByKey.get(keyOf(r)) }))
    .filter((x): x is { after: LeagueRow; before: LeagueRow } => Boolean(x.before && x.before.rank < meB.rank))
    .sort((a, b) => a.before.rank - b.before.rank);
  if (!passedRows.length) return null;

  // Les dépassés les plus proches de la place gagnée (si l'élève en a dépassé beaucoup)
  const shown = passedRows.slice(0, MAX_PASSED_SHOWN);
  const rows: LeagueClimbData['rows'] = [];
  // L'élève juste au-dessus de la nouvelle place : il reste devant (repère)
  const aboveA = after.rows.find((r) => r.rank === meA.rank - 1 && !r.me);
  const aboveB = aboveA ? beforeByKey.get(keyOf(aboveA)) : undefined;
  if (aboveA && aboveB) rows.push({ key: keyOf(aboveA), before: aboveB, after: aboveA, me: false, passed: false });
  for (const p of shown) rows.push({ key: keyOf(p.after), before: p.before, after: p.after, me: false, passed: true });
  rows.push({ key: '__me', before: meB, after: meA, me: true, passed: false });

  const limit = Math.max(after.promoteCount || 0, after.keepCount || 0) || PROMOTE_COUNT;
  return {
    division: after.division,
    divisionName: after.divisionName || DIVISION_STYLES[after.division]?.name || '',
    fromRank: meB.rank,
    toRank: meA.rank,
    fromXp: meB.xp,
    toXp: meA.xp,
    passed: passedRows.map((p) => p.after.name),
    enteredPromotion: meB.rank > limit && meA.rank <= limit,
    rows,
  };
}

function passedSentence(names: string[]): string {
  if (names.length === 1) return `Tu as dépassé ${names[0]} !`;
  if (names.length === 2) return `Tu as dépassé ${names[0]} et ${names[1]} !`;
  return `Tu as dépassé ${names.length} élèves !`;
}

export const LeagueClimb: React.FC<{ data: LeagueClimbData; onClose: () => void }> = ({ data, onClose }) => {
  const reduced = useMemo(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches), []);
  // 0 = classement d'avant, 1 = la ligne monte, 2 = terminé (phrase + bouton)
  const [phase, setPhase] = useState<0 | 1 | 2>(reduced ? 2 : 0);
  const [xp, setXp] = useState(reduced ? data.toXp : data.fromXp);

  useEffect(() => {
    if (reduced) return;
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    timers.push(setTimeout(() => { setPhase(1); raceSfx.whoosh(); }, 900));
    // Un petit « pas » à chaque élève dépassé, pendant la montée
    const passedCount = data.rows.filter((r) => r.passed).length;
    for (let i = 0; i < passedCount; i++) timers.push(setTimeout(() => raceSfx.step(), 1050 + i * (700 / Math.max(1, passedCount))));
    timers.push(setTimeout(() => { setPhase(2); raceSfx.found(); }, 2100));
    return () => timers.forEach(clearTimeout);
  }, [reduced, data]);

  // Les XP de l'élève comptent jusqu'au nouveau total pendant la montée
  useEffect(() => {
    if (phase === 2) { setXp(data.toXp); return; }
    if (phase !== 1 || data.toXp === data.fromXp) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 1000);
      setXp(Math.round(data.fromXp + (data.toXp - data.fromXp) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, data]);

  const moved = phase >= 1;
  const n = data.rows.length;
  const meIndexAfter = data.rows[0] && !data.rows[0].me && !data.rows[0].passed ? 1 : 0;
  const slotOf = (i: number, me: boolean, passed: boolean) => {
    if (!moved) return i;
    if (me) return meIndexAfter;
    return passed ? i + 1 : i;
  };

  return (
    <div className="fixed inset-0 z-[115] flex flex-col overflow-y-auto bg-white px-5 py-6 dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-label="Montée au classement">
      <style>{`
        @keyframes klc-in { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
        @keyframes klc-pop { 0% { transform: scale(.85) } 60% { transform: scale(1.06) } 100% { transform: scale(1) } }
        .klc-in { animation: klc-in .35s ease-out both }
        .klc-pop { animation: klc-pop .45s cubic-bezier(.2,1.3,.4,1) both }
        @media (prefers-reduced-motion: reduce) { .klc-in, .klc-pop { animation: none } }
      `}</style>
      <div className="m-auto w-full max-w-md">
        <div className="flex flex-col items-center text-center">
          <DivisionBadge division={data.division} size={60} />
          <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Division {data.divisionName}</p>
          <h1 className="mt-1 text-[24px] font-bold leading-tight text-slate-900 dark:text-white">
            {moved ? <span key="up" className="klc-pop inline-block">Tu montes à la {ordinal(data.toRank)} place !</span> : <>Tu es {ordinal(data.fromRank)}…</>}
          </h1>
        </div>

        {/* Le classement : la ligne de l'élève glisse au-dessus des élèves dépassés */}
        <ol className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900" style={{ height: n * ROW_H }}>
          {data.rows.map((row, i) => {
            const slot = slotOf(i, row.me, row.passed);
            const r = moved ? row.after : row.before;
            return (
              <li
                key={row.key}
                className={`absolute inset-x-0 flex items-center gap-3 px-3.5 ${row.me ? 'z-10 bg-blue-50 shadow-[0_6px_18px_rgba(37,99,235,.22)] ring-2 ring-blue-500 dark:bg-blue-950 dark:ring-blue-400' : 'border-b border-slate-100 bg-white dark:border-white/[0.06] dark:bg-slate-900'}`}
                style={{
                  height: ROW_H,
                  top: 0,
                  transform: `translateY(${slot * ROW_H}px) scale(${row.me && phase === 1 ? 1.03 : 1})`,
                  transition: reduced ? 'none' : `transform ${row.me ? 1000 : 700}ms cubic-bezier(.3,.9,.3,1) ${row.me ? 0 : 150}ms`,
                }}
              >
                <span className={`flex w-8 shrink-0 justify-center text-[15px] font-semibold tabular-nums ${row.me ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}`}>{r.rank}</span>
                <LeagueAvatar name={r.name} src={r.avatar} frame={r.frame} size={40} />
                <span className="min-w-0 flex-1">
                  {/* Nom entier, plus petit s'il le faut (jamais « … ») ; titre porté à côté */}
                  <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <FitText text={`${r.name}${row.me ? ' (moi)' : ''}`} max={15} className="font-medium text-slate-900 dark:text-slate-100" />
                    {isTitleId(r.title) && <ProfileTitleBadge titleId={r.title} small />}
                  </span>
                  {r.classLabel && <span className="block text-[12px] leading-tight text-slate-500 dark:text-slate-400">{r.classLabel}</span>}
                </span>
                {row.me && moved && <ArrowUp className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />}
                <span className={`shrink-0 text-[14px] font-semibold tabular-nums ${row.me ? 'text-blue-600 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'}`}>
                  {row.me ? xp : r.xp} XP
                </span>
              </li>
            );
          })}
        </ol>
        {data.passed.length > MAX_PASSED_SHOWN && (
          <p className="mt-2 text-center text-[12px] text-slate-500 dark:text-slate-400">
            + {data.passed.length - MAX_PASSED_SHOWN} autre{data.passed.length - MAX_PASSED_SHOWN > 1 ? 's' : ''} élève{data.passed.length - MAX_PASSED_SHOWN > 1 ? 's' : ''} dépassé{data.passed.length - MAX_PASSED_SHOWN > 1 ? 's' : ''}
          </p>
        )}

        <div className="mt-4 min-h-[52px] text-center">
          {phase === 2 && (
            <div className="klc-in">
              <p className="text-[16px] font-semibold text-slate-800 dark:text-slate-100">{passedSentence(data.passed)}</p>
              {data.enteredPromotion && (
                <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <ArrowUp className="h-4 w-4" />
                  {data.division === 5 ? 'Tu entres dans la zone de maintien' : 'Tu entres dans la zone de montée'}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 -mx-1 bg-white px-1 pb-1 pt-2 dark:bg-[#0B1120]">
        <button
          type="button"
          onClick={onClose}
          className={`w-full rounded-2xl bg-[#2563EB] py-4 text-[16px] font-bold text-white shadow-[0_4px_0_#1E40AF] transition-opacity active:translate-y-[2px] active:shadow-none ${phase === 2 ? 'opacity-100' : 'opacity-60'}`}
        >
          Continuer
        </button>
        </div>
      </div>
    </div>
  );
};

export default LeagueClimb;
