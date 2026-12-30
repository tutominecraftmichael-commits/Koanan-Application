import React from 'react';
import { Check, Flag } from 'lucide-react';
import type { LessonLevel } from '../../lib/rendezvous';
import { Prose } from '../../components/notebook/Paper';

/** Une leçon du mur : sa place dans le chapitre, ce que l'élève en sait, et si on la travaille ce soir. */
export interface Brick { id: string; title: string; level: LessonLevel; tonight: boolean; /** La classe n'y est pas encore. */ later?: boolean }

const FILL: Record<LessonLevel, { box: string; text: string }> = {
  solide: { box: '#16A34A', text: '#FFFFFF' },
  revoir: { box: '#F97316', text: '#FFFFFF' },
  vide: { box: 'rgba(148,163,184,0.18)', text: 'currentColor' },
};
const W = 76;
const H = 34;
const GAP = 5;

/**
 * Le niveau de l'élève dans un chapitre, dessiné comme un mur : la leçon 1 est en bas, les autres tiennent dessus.
 * Vert : c'est bon. Orange : à revoir. Pointillés : pas encore travaillée. Entourée : on la fait ce soir. Aucune note.
 */
export const LessonWall: React.FC<{ bricks: Brick[] }> = ({ bricks }) => {
  // Quatre briques, puis trois décalées, en montant
  const placed: { b: Brick; n: number; x: number; row: number }[] = [];
  let row = 0;
  for (let i = 0; i < bricks.length; row++) {
    const size = row % 2 ? 3 : 4;
    bricks.slice(i, i + size).forEach((b, k) => placed.push({ b, n: i + k + 1, x: (row % 2 ? (W + GAP) / 2 : 0) + k * (W + GAP), row }));
    i += size;
  }
  const height = row * (H + GAP) + 9;
  return (
    <svg viewBox={`-3 -3 ${4 * W + 3 * GAP + 6} ${height + 3}`} className="mx-auto block w-full max-w-[400px] text-slate-600 dark:text-slate-300" role="img" aria-label={bricks.map((b, i) => `Leçon ${i + 1} : ${b.later ? 'plus tard' : b.level === 'solide' ? 'c’est bon' : b.level === 'revoir' ? 'à revoir' : 'pas encore travaillée'}`).join(', ')}>
      {placed.map(({ b, n, x, row: r }) => {
        const y = (row - 1 - r) * (H + GAP);
        const c = FILL[b.level];
        const empty = b.later || b.level === 'vide';
        return (
          <g key={b.id} opacity={b.later ? 0.45 : 1}>
            {b.tonight && <rect x={x - 2.5} y={y - 2.5} width={W + 5} height={H + 5} rx={9} fill="none" stroke="#2563EB" strokeWidth={2.6} />}
            <rect x={x + 0.8} y={y + 0.8} width={W - 1.6} height={H - 1.6} rx={6.5} fill={empty ? 'rgba(148,163,184,0.14)' : c.box} stroke={empty ? 'currentColor' : 'none'} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray={empty ? '5 4' : undefined} />
            {!empty && <rect x={x + 5} y={y + 4.5} width={W - 10} height={3.4} rx={1.7} fill="#FFFFFF" opacity={0.28} />}
            {/* Une fissure : la brique à revoir */}
            {!empty && b.level === 'revoir' && <path d={`M${x + 55} ${y + 1} l-5 9 l7 7 l-6 8 l4 8`} fill="none" stroke="#7C2D12" strokeOpacity={0.55} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />}
            <text x={x + (b.level === 'revoir' && !empty ? 28 : W / 2)} y={y + 23} fontSize={15} fontWeight={900} textAnchor="middle" fill={empty ? 'currentColor' : c.text}>{n}</text>
          </g>
        );
      })}
      <rect x={-3} y={height - 7} width={4 * W + 3 * GAP + 6} height={4} rx={2} fill="currentColor" opacity={0.25} />
    </svg>
  );
};

const LEGEND: [string, string][] = [['#16A34A', 'C’est bon'], ['#F97316', 'À revoir']];

/** Ce que veulent dire les couleurs du mur. */
export const WallLegend: React.FC<{ empty: boolean; tonight: boolean }> = ({ empty, tonight }) => (
  <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] font-bold text-slate-700 dark:text-slate-300">
    {LEGEND.map(([color, label]) => <li key={label} className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3 w-4 rounded-[4px]" style={{ background: color }} />{label}</li>)}
    {empty && <li className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3 w-4 rounded-[4px] border border-dashed border-slate-500" />Pas encore travaillée</li>}
    {tonight && <li className="flex items-center gap-1.5"><span aria-hidden="true" className="h-3 w-4 rounded-[4px] border-2" style={{ borderColor: '#2563EB' }} />Aujourd’hui</li>}
  </ul>
);

/** Les leçons de la séance, avec la raison (un fait). */
export const TonightList: React.FC<{ items: { id: string; number?: number; title: string; why: string }[] }> = ({ items }) => (
  <ol className="k-card divide-y divide-slate-100 dark:divide-white/10">
    {items.map((it, i) => (
      <li key={it.id} className="flex items-start gap-3 px-4 py-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[14px] font-black" style={{ background: '#2563EB', color: '#FFFFFF' }}>{i + 1}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15.5px] font-bold leading-snug text-slate-900 dark:text-white"><Prose text={it.title} /></span>
          <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{it.why}</span>
        </span>
      </li>
    ))}
  </ol>
);

/** Le temps qui reste avant le devoir : aujourd'hui, les rendez-vous d'ici là, le jour du devoir. */
export const HomeworkCountdown: React.FC<{ days: number; meetings: number[]; dateLabel: string; title: string }> = ({ days, meetings, dateLabel, title }) => {
  const at = (n: number) => `${Math.round((100 * n) / Math.max(1, days))}%`;
  const next = meetings.filter((n) => n > 0 && n < days);
  return (
    <section className="k-card p-4">
      <p className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{title}</p>
      <div className="relative mx-3 mt-5 h-8" aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-slate-200 dark:bg-white/10" />
        <span className="absolute left-0 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full" style={{ background: '#16A34A', color: '#FFFFFF' }}><Check className="h-4 w-4" strokeWidth={3.4} /></span>
        {next.map((n) => <span key={n} className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px]" style={{ left: at(n), borderColor: '#2563EB', background: '#FFFFFF' }} />)}
        <span className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full" style={{ background: '#F97316', color: '#FFFFFF' }}><Flag className="h-4 w-4" strokeWidth={2.8} /></span>
      </div>
      <div className="mt-1.5 flex justify-between text-[13px] font-bold text-slate-600 dark:text-slate-400"><span>Aujourd’hui</span><span>{dateLabel}</span></div>
      <p className="mt-2.5 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
        {next.length ? `Après aujourd’hui, il reste ${next.length} rendez-vous avant.` : 'C’est notre dernier rendez-vous avant : on va à l’essentiel.'}
      </p>
    </section>
  );
};
