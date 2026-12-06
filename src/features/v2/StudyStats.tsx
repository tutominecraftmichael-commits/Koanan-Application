import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Clock, Sparkles } from 'lucide-react';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { getMinutesBySubject, getSubjectMinutes } from '../../lib/studyChrono';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { SubjectGlyph } from './SubjectGlyph';

/** « 35 min », « 1 h », « 1 h 05 ». */
export function formatMinutes(min: number): string {
  const m = Math.max(0, Math.round(min));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}

const WEEKDAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
function dayLabel(ymd: string, today: string): string {
  if (ymd === today) return 'Auj.';
  const [y, m, d] = ymd.split('-').map(Number);
  return WEEKDAYS[new Date(y, m - 1, d).getDay()];
}
function dayLong(ymd: string, today: string): string {
  if (ymd === today) return "Aujourd'hui";
  const [y, m, d] = ymd.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

/** Pas de graduation lisible : 15, 30, 60, 120… minutes. */
function niceMax(max: number): { top: number; step: number } {
  const steps = [5, 10, 15, 30, 60, 120, 180, 240];
  for (const step of steps) if (max <= step * 3) return { top: step * 3, step };
  const step = Math.ceil(max / 3 / 60) * 60;
  return { top: step * 3, step };
}

const W = 320;
const H = 168;
const PAD = { l: 44, r: 14, t: 18, b: 26 };

/** Courbe du temps d'étude jour par jour (une seule série : pas de légende, le titre la nomme). */
export const MinutesLineChart: React.FC<{ points: { ymd: string; min: number }[]; color: string; label: string }> = ({ points, color, label }) => {
  const today = localYmd();
  const [hover, setHover] = useState<number | null>(null);
  const { top, step } = niceMax(Math.max(...points.map((p) => p.min), 1));
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (points.length > 1 ? (i * iw) / (points.length - 1) : iw / 2);
  const y = (v: number) => PAD.t + ih - (v / top) * ih;
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.min).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${(PAD.t + ih).toFixed(1)} L${x(0).toFixed(1)},${(PAD.t + ih).toFixed(1)} Z`;
  const ticks = [0, step, step * 2, step * 3];
  const last = points.length - 1;
  const shown = hover ?? last;
  const colW = points.length > 1 ? iw / (points.length - 1) : iw;

  return (
    <figure className="m-0">
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label} onMouseLeave={() => setHover(null)}>
          {/* Grille discrète */}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth={1} />
              <text x={PAD.l - 6} y={y(t) + 3.5} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize={9.5} fontWeight={600}>
                {t === 0 ? '0' : formatMinutes(t)}
              </text>
            </g>
          ))}
          <path d={area} fill={color} opacity={0.1} />
          <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {/* Repère du jour survolé */}
          <line x1={x(shown)} x2={x(shown)} y1={PAD.t} y2={PAD.t + ih} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth={1} strokeDasharray="3 3" />
          {points.map((p, i) => (
            <circle
              key={p.ymd}
              cx={x(i)}
              cy={y(p.min)}
              r={i === shown ? 5 : 4}
              fill={color}
              className="stroke-white dark:stroke-slate-900"
              strokeWidth={2}
            />
          ))}
          {points.map((p, i) => (
            <text key={`l${p.ymd}`} x={x(i)} y={H - 8} textAnchor="middle" fontSize={9.5} fontWeight={i === last ? 800 : 600} className={i === last ? 'fill-slate-800 dark:fill-slate-100' : 'fill-slate-500 dark:fill-slate-400'}>
              {dayLabel(p.ymd, today)}
            </text>
          ))}
          {/* Zones de survol / toucher plus larges que les points */}
          {points.map((p, i) => (
            <rect
              key={`h${p.ymd}`}
              x={x(i) - colW / 2}
              y={0}
              width={colW}
              height={H}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onClick={() => setHover(i)}
              className="cursor-pointer"
            />
          ))}
        </svg>
        {/* Infobulle */}
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11.5px] font-bold text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          style={{ left: `${(Math.min(Math.max(x(shown), 60), W - 60) / W) * 100}%` }}
        >
          <span className="font-semibold text-slate-500 dark:text-slate-400">{dayLong(points[shown].ymd, today)} · </span>
          {formatMinutes(points[shown].min)}
        </div>
      </div>
      {/* Vue tableau pour les lecteurs d'écran */}
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {points.map((p) => (
            <tr key={p.ymd}><th scope="row">{dayLong(p.ymd, today)}</th><td>{formatMinutes(p.min)}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
};

const BackButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button type="button" onClick={onClick} className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-[13px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer">
    <ArrowLeft className="h-4 w-4" /> {label}
  </button>
);

/** Statistiques d'une matière : courbe des heures (Maths = Numérique + Géométrie) et XP gagnés au total. */
export const SubjectStatsView: React.FC<{ userId: string; card: SubjectCardModel; xp: number; onBack: () => void }> = ({ userId, card, xp, onBack }) => {
  const points = useMemo(() => getSubjectMinutes(userId, card.key, 7), [userId, card.key]);
  const today = points[points.length - 1].min;
  const yesterday = points[points.length - 2]?.min ?? 0;
  const week = points.reduce((a, p) => a + p.min, 0);
  const diff = today - yesterday;
  const compare = !today && !yesterday
    ? 'Pas encore de temps compté hier ni aujourd’hui'
    : diff > 0 ? `${formatMinutes(diff)} de plus qu’hier` : diff < 0 ? `${formatMinutes(-diff)} de moins qu’hier` : 'Autant qu’hier';

  return (
    <div>
      <BackButton label="Matières" onClick={onBack} />
      <header className="mb-3 flex items-center gap-3">
        <SubjectGlyph glyph={card.glyph} color={card.color} />
        <div className="min-w-0">
          <h1 className="truncate text-[19px] font-extrabold text-slate-900 dark:text-white">Statistiques · {card.title}</h1>
          {card.tracks.length > 1 && (
            <p className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">{card.tracks.map((t) => t.name).join(' + ')}</p>
          )}
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white">Temps d’étude · 7 derniers jours</h2>
            <p className="mt-0.5 text-[22px] font-black leading-tight tabular-nums text-slate-900 dark:text-white">{formatMinutes(today)} <span className="text-[13px] font-bold text-slate-500 dark:text-slate-400">aujourd’hui</span></p>
            <p className={`text-[12.5px] font-bold ${diff > 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>{compare}</p>
          </div>
          {/* XP gagnés au total dans la matière, à côté de la courbe */}
          <div className="shrink-0 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center dark:border-amber-400/30 dark:bg-amber-400/10">
            <p className="flex items-center justify-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300"><Sparkles className="h-3 w-3" />XP gagnés</p>
            <p className="text-[22px] font-black leading-tight tabular-nums text-slate-900 dark:text-white">{xp}</p>
            <p className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">au total</p>
          </div>
        </div>
        <div className="mt-3">
          <MinutesLineChart points={points} color={card.color} label={`Temps d’étude en ${card.title}, 7 derniers jours`} />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5" /> {formatMinutes(week)} cette semaine · seul le temps où tu travailles vraiment est compté
        </p>
      </section>
    </div>
  );
};

/** Statistiques de toutes les matières : heures passées dans chaque matière. */
export const AllSubjectsStatsView: React.FC<{
  userId: string;
  cards: SubjectCardModel[];
  onBack: () => void;
  onOpenSubject: (key: string) => void;
}> = ({ userId, cards, onBack, onOpenSubject }) => {
  const [period, setPeriod] = useState<7 | 0>(7);
  const minutes = useMemo(() => getMinutesBySubject(userId, period), [userId, period]);
  const rows = cards
    .map((c) => ({ card: c, min: minutes[c.key] || 0 }))
    .sort((a, b) => b.min - a.min);
  const max = Math.max(1, ...rows.map((r) => r.min));
  const total = rows.reduce((a, r) => a + r.min, 0);

  return (
    <div>
      <BackButton label="Matières" onClick={onBack} />
      <header className="mb-3 flex items-end justify-between gap-3 px-1">
        <div>
          <h1 className="text-[20px] font-extrabold tracking-tight text-slate-900 dark:text-white">Mes statistiques</h1>
          <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">Heures passées dans chaque matière</p>
        </div>
        <div role="tablist" aria-label="Période" className="flex shrink-0 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/70">
          {([7, 0] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={period === p}
              onClick={() => setPeriod(p)}
              className={`rounded-lg px-2.5 py-1 text-[12px] font-extrabold cursor-pointer ${period === p ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
            >
              {p ? '7 jours' : 'Depuis le début'}
            </button>
          ))}
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">
          Total : <span className="font-black tabular-nums text-slate-900 dark:text-white">{formatMinutes(total)}</span>
        </p>
        {total === 0 && (
          <p className="mt-2 text-[12.5px] leading-snug text-slate-500 dark:text-slate-400">Fais une mini-leçon : le temps où tu travailles vraiment s’ajoute ici, matière par matière.</p>
        )}
        <ul className="mt-3 space-y-1">
          {rows.map(({ card, min }) => (
            <li key={card.key}>
              <button type="button" onClick={() => onOpenSubject(card.key)} className="group flex w-full items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer" aria-label={`${card.title} : ${formatMinutes(min)}`}>
                <span className="w-[86px] shrink-0 truncate text-[12.5px] font-bold text-slate-700 dark:text-slate-200">{card.title}</span>
                <span className="relative h-3.5 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                  {min > 0 && (
                    <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.max(3, (min / max) * 100)}%`, backgroundColor: card.color }} />
                  )}
                </span>
                <span className="w-[52px] shrink-0 text-right text-[12.5px] font-extrabold tabular-nums text-slate-800 dark:text-slate-100">{formatMinutes(min)}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-500 dark:text-slate-600" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] font-semibold text-slate-500 dark:text-slate-400">Touche une matière pour voir sa courbe et ses XP.</p>
      </section>
    </div>
  );
};
