import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { getMinutesBySubject, getSubjectMinutes } from '../../lib/studyChrono';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { ClassSlot, Subject } from '../../types';
import { classDaysByCard } from '../../lib/dailyQuests';

/** « 35 min », « 1 h », « 1 h 05 ». */
export function formatMinutes(min: number): string {
  const m = Math.max(0, Math.round(min));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}

const WEEK_SHORT = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
const WEEK_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const LAST_WEEK_COLOR = '#94A3B8'; // gris : la semaine dernière sert de repère

/** Graduation lisible : 15, 30, 60, 120… minutes. */
function niceMax(max: number): { top: number; step: number } {
  const steps = [5, 10, 15, 30, 60, 120, 180, 240];
  for (const step of steps) if (max <= step * 3) return { top: step * 3, step };
  const step = Math.ceil(max / 3 / 60) * 60;
  return { top: step * 3, step };
}

/** Minutes d'une matière, lundi → dimanche : semaine en cours (jusqu'à aujourd'hui) et semaine dernière. */
export function weekComparison(userId: string, subjectKey: string, today: string = localYmd()): { thisWeek: number[]; lastWeek: number[]; todayIdx: number } {
  const [y, m, d] = today.split('-').map(Number);
  const todayIdx = (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = lundi
  const days = getSubjectMinutes(userId, subjectKey, 7 + todayIdx + 1, today).map((p) => p.min);
  return { lastWeek: days.slice(0, 7), thisWeek: days.slice(7), todayIdx };
}

const W = 320;
const H = 176;
const PAD = { l: 44, r: 14, t: 34, b: 26 };

/** Courbe de la semaine : cette semaine (couleur de la matière) contre la semaine dernière (gris). */
export const WeekCompareChart: React.FC<{ thisWeek: number[]; lastWeek: number[]; todayIdx: number; color: string; label: string }> = ({ thisWeek, lastWeek, todayIdx, color, label }) => {
  const [hover, setHover] = useState<number | null>(null);
  const { top, step } = niceMax(Math.max(...thisWeek, ...lastWeek, 1));
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (i * iw) / 6;
  const y = (v: number) => PAD.t + ih - (v / top) * ih;
  const line = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const shown = hover ?? todayIdx;
  const ticks = [0, step, step * 2, step * 3];

  return (
    <figure className="m-0">
      {/* Légende (2 séries) */}
      <div className="mb-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-bold text-slate-700 dark:text-slate-200">
        <span className="inline-flex items-center gap-1.5"><span className="h-[3px] w-4 rounded-full" style={{ backgroundColor: color }} />Cette semaine</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-[3px] w-4 rounded-full" style={{ backgroundColor: LAST_WEEK_COLOR }} />Semaine dernière</span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label} onMouseLeave={() => setHover(null)}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth={1} />
              <text x={PAD.l - 6} y={y(t) + 3.5} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize={9.5} fontWeight={600}>
                {t === 0 ? '0' : formatMinutes(t)}
              </text>
            </g>
          ))}
          <line x1={x(shown)} x2={x(shown)} y1={PAD.t} y2={PAD.t + ih} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth={1} strokeDasharray="3 3" />
          {/* Semaine dernière : en dessous, en gris */}
          <path d={line(lastWeek)} fill="none" stroke={LAST_WEEK_COLOR} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {lastWeek.map((v, i) => (
            <circle key={`p${i}`} cx={x(i)} cy={y(v)} r={3.5} fill={LAST_WEEK_COLOR} className="stroke-white dark:stroke-slate-900" strokeWidth={2} />
          ))}
          {/* Cette semaine : jusqu'à aujourd'hui */}
          <path d={line(thisWeek)} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          {thisWeek.map((v, i) => (
            <circle key={`c${i}`} cx={x(i)} cy={y(v)} r={i === todayIdx ? 5.5 : 4} fill={color} className="stroke-white dark:stroke-slate-900" strokeWidth={2} />
          ))}
          {WEEK_SHORT.map((d, i) => (
            <text key={d} x={x(i)} y={H - 8} textAnchor="middle" fontSize={9.5} fontWeight={i === todayIdx ? 800 : 600} className={i === todayIdx ? 'fill-slate-800 dark:fill-slate-100' : 'fill-slate-500 dark:fill-slate-400'}>
              {i === todayIdx ? 'Auj.' : d}
            </text>
          ))}
          {WEEK_SHORT.map((d, i) => (
            <rect key={`h${d}`} x={x(i) - iw / 12} y={0} width={iw / 6} height={H} fill="transparent" onMouseEnter={() => setHover(i)} onClick={() => setHover(i)} className="cursor-pointer" />
          ))}
        </svg>
        {/* Infobulle : les deux semaines pour le jour choisi */}
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11.5px] font-bold text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          style={{ left: `${(Math.min(Math.max(x(shown), 80), W - 80) / W) * 100}%` }}
        >
          <span className="capitalize text-slate-500 dark:text-slate-400">{shown === todayIdx ? "aujourd'hui" : WEEK_LONG[shown]} · </span>
          {shown <= todayIdx ? formatMinutes(thisWeek[shown]) : '—'}
          <span className="font-semibold text-slate-500 dark:text-slate-400"> (sem. dern. {formatMinutes(lastWeek[shown])})</span>
        </div>
      </div>
      {/* Tableau pour les lecteurs d'écran : masqué dans un bloc (un <caption> échappe au masquage posé sur le tableau) */}
      <div className="sr-only">
        <table aria-label={label}>
          <thead><tr><th scope="col">Jour</th><th scope="col">Cette semaine</th><th scope="col">Semaine dernière</th></tr></thead>
          <tbody>
            {WEEK_LONG.map((d, i) => (
              <tr key={d}><th scope="row">{d}</th><td>{i <= todayIdx ? formatMinutes(thisWeek[i]) : '—'}</td><td>{formatMinutes(lastWeek[i])}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
};

const RW = 340;
const RH = 300;
const CX = RW / 2;
const CY = RH / 2 + 4;
const RADIUS = 92;
const shortName = (s: string) => (s.length > 14 ? `${s.slice(0, 13)}…` : s);

/**
 * Toutes les matières sur une figure à N côtés (6 matières = hexagone, 8 = octogone) :
 * chaque pointe est une matière, la forme remplie montre les heures passées.
 */
export const SubjectRadarChart: React.FC<{ items: { key: string; title: string; color: string; min: number }[]; onPick: (key: string) => void; label: string }> = ({ items, onPick, label }) => {
  const n = items.length;
  // Bord de la figure : la valeur ronde juste au-dessus de la matière la plus travaillée (la forme remplit bien)
  const max = Math.max(...items.map((i) => i.min), 1);
  const top = [15, 30, 60, 90, 120, 180, 240, 300, 360, 480, 600].find((v) => v >= max) ?? Math.ceil(max / 120) * 120;
  const angle = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;
  const pt = (i: number, r: number) => [CX + r * Math.cos(angle(i)), CY + r * Math.sin(angle(i))] as const;
  const ring = (f: number) => items.map((_, i) => pt(i, RADIUS * f).map((v) => v.toFixed(1)).join(',')).join(' ');
  const data = items.map((it, i) => pt(i, RADIUS * Math.min(1, it.min / top)).map((v) => v.toFixed(1)).join(',')).join(' ');
  const empty = items.every((i) => i.min === 0);

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${RW} ${RH}`} className="mx-auto block h-auto w-full max-w-[420px]" role="img" aria-label={label}>
        {/* Grille : la figure à N côtés, en 3 anneaux */}
        {[1 / 3, 2 / 3, 1].map((f) => (
          <polygon key={f} points={ring(f)} fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />
        ))}
        {items.map((it, i) => {
          const [ex, ey] = pt(i, RADIUS);
          return <line key={`a${it.key}`} x1={CX} y1={CY} x2={ex} y2={ey} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />;
        })}
        <text x={CX + 4} y={CY - RADIUS + 11} fontSize={8.5} fontWeight={600} className="fill-slate-400 dark:fill-slate-500">{formatMinutes(top)}</text>
        {/* Les heures de l'élève : la forme remplie */}
        {!empty && <polygon points={data} fill="#2563EB" fillOpacity={0.22} stroke="#2563EB" strokeWidth={2} strokeLinejoin="round" />}
        {items.map((it, i) => {
          const [px, py] = pt(i, RADIUS * Math.min(1, it.min / top));
          return <circle key={`d${it.key}`} cx={px} cy={py} r={4} fill={it.color} className="stroke-white dark:stroke-slate-900" strokeWidth={2} />;
        })}
        {/* Nom et temps de chaque matière, à chaque pointe (touchable) */}
        {items.map((it, i) => {
          const [lx, ly] = pt(i, RADIUS + 16);
          const cos = Math.cos(angle(i));
          const anchor = Math.abs(cos) < 0.25 ? 'middle' : cos > 0 ? 'start' : 'end';
          const dy = Math.sin(angle(i)) < -0.5 ? -8 : Math.sin(angle(i)) > 0.5 ? 8 : 0;
          return (
            <g key={`l${it.key}`} onClick={() => onPick(it.key)} className="cursor-pointer">
              <text x={lx} y={ly + dy - 2} textAnchor={anchor} fontSize={10.5} fontWeight={800} className="fill-slate-800 dark:fill-slate-100">{shortName(it.title)}</text>
              <text x={lx} y={ly + dy + 10} textAnchor={anchor} fontSize={9.5} fontWeight={700} className="fill-slate-500 dark:fill-slate-400">{formatMinutes(it.min)}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
};

const BackButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button type="button" onClick={onClick} className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-[13px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer">
    <ArrowLeft className="h-4 w-4" /> {label}
  </button>
);

/** Statistiques d'une matière : courbe de la semaine (Maths = Numérique + Géométrie) et XP gagnés au total. */
export const SubjectStatsView: React.FC<{ userId: string; card: SubjectCardModel; xp: number; onBack: () => void; backLabel?: string }> = ({ userId, card, xp, onBack, backLabel = 'Matières' }) => {
  const { thisWeek, lastWeek, todayIdx } = useMemo(() => weekComparison(userId, card.key), [userId, card.key]);
  const total = thisWeek.reduce((a, v) => a + v, 0);
  // Comparaison juste : la semaine dernière jusqu'au même jour
  const lastSamePeriod = lastWeek.slice(0, todayIdx + 1).reduce((a, v) => a + v, 0);
  const diff = total - lastSamePeriod;
  const compare = !total && !lastSamePeriod
    ? 'Fais une mini-leçon : ton temps s’affiche ici'
    : diff > 0 ? `${formatMinutes(diff)} de plus que la semaine dernière` : diff < 0 ? `${formatMinutes(-diff)} de moins que la semaine dernière` : 'Autant que la semaine dernière';

  return (
    <div>
      <BackButton label={backLabel} onClick={onBack} />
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
            <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white">Temps d’étude cette semaine</h2>
            <p className="mt-0.5 text-[24px] font-black leading-tight tabular-nums text-slate-900 dark:text-white">{formatMinutes(total)}</p>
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
          <WeekCompareChart thisWeek={thisWeek} lastWeek={lastWeek} todayIdx={todayIdx} color={card.color} label={`Temps d’étude en ${card.title} : cette semaine et la semaine dernière`} />
        </div>
        <p className="mt-2 text-[12px] font-semibold text-slate-500 dark:text-slate-400">Seul le temps où tu travailles vraiment est compté.</p>
      </section>
    </div>
  );
};

/** Statistiques de toutes les matières : figure à N côtés (une pointe par matière) + liste détaillée. */
export const AllSubjectsStatsView: React.FC<{
  userId: string;
  cards: SubjectCardModel[];
  /** Absent : page Statistiques du menu (pas de retour). */
  onBack?: () => void;
  onOpenSubject: (key: string) => void;
  /** Cartes déjà réduites aux matières de l'emploi du temps importé. */
  fromTimetable?: boolean;
}> = ({ userId, cards, onBack, onOpenSubject, fromTimetable = false }) => {
  const [period, setPeriod] = useState<7 | 0>(7);
  const minutes = useMemo(() => getMinutesBySubject(userId, period), [userId, period]);
  const all = cards.map((c) => ({ key: c.key, title: c.title, color: c.color, min: minutes[c.key] || 0 }));
  // Fondateur, 2026-12-12 : sans emploi du temps, la figure prenait TOUTES les matières de la classe (26 en LMD,
  // toutes filières) → illisible. Sans emploi du temps : seulement les matières travaillées.
  // Dans tous les cas, au plus 10 pointes (les plus travaillées) ; le détail complet reste dans la liste.
  const shown = fromTimetable ? all : all.filter((i) => i.min > 0);
  const ranked = [...shown].sort((a, b) => b.min - a.min);
  const radarKeys = new Set(ranked.slice(0, 10).map((r) => r.key));
  const items = shown.filter((i) => radarKeys.has(i.key));
  const total = shown.reduce((a, r) => a + r.min, 0);

  return (
    <div>
      {onBack && <BackButton label="Matières" onClick={onBack} />}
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
        {items.length >= 3 && (
          <div className="mt-1">
            <SubjectRadarChart items={items} onPick={onOpenSubject} label={`Heures passées dans chaque matière (${period ? '7 derniers jours' : 'depuis le début'})`} />
          </div>
        )}
        {total === 0 && (
          <p className="mt-1 text-center text-[12.5px] leading-snug text-slate-500 dark:text-slate-400">Fais une mini-leçon : la figure se remplit avec le temps passé dans chaque matière.</p>
        )}
        {!fromTimetable && (
          <p className="mt-2 rounded-xl bg-sky-50 px-3 py-2 text-center text-[12.5px] font-semibold leading-snug text-sky-800 dark:bg-sky-400/10 dark:text-sky-300">
            Importe ton emploi du temps (onglet EDT) : la figure montrera toutes tes matières, même celles pas encore travaillées.
          </p>
        )}
        {/* Détail (et vue lisible sans la figure) */}
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {ranked.map((r) => (
            <li key={r.key}>
              <button type="button" onClick={() => onOpenSubject(r.key)} className="group flex w-full items-center gap-2.5 px-1 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: r.color }} aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-slate-800 dark:text-slate-100">{r.title}</span>
                <span className="shrink-0 text-[13px] font-extrabold tabular-nums text-slate-800 dark:text-slate-100">{formatMinutes(r.min)}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-500 dark:text-slate-600" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        {ranked.length > 0 && <p className="mt-2 text-[12px] font-semibold text-slate-500 dark:text-slate-400">Touche une matière pour voir sa courbe et ses XP.</p>}
      </section>
    </div>
  );
};

/**
 * Page « Statistiques » (menu Plus) : la figure de toutes les matières, puis la courbe et les XP
 * de la matière touchée. Remplace l'ancien tableau « Progression & Analytics d'Étude ».
 */
export const StatsPageV2: React.FC<{
  userId: string;
  grade: CurriculumGradeLevel | null;
  xpBySubject?: Record<string, number>;
  /** Emploi du temps importé : la figure ne montre QUE ses matières (fondateur, 2026-12-12, LMD). */
  subjects?: Subject[];
  classSlots?: ClassSlot[];
}> = ({ userId, grade, xpBySubject, subjects, classSlots }) => {
  const { cards: allCards, failed } = useSubjectCards(userId, grade);
  const { cards, fromTimetable } = useMemo(() => {
    if (!allCards || !subjects?.length || !classSlots?.length) return { cards: allCards, fromTimetable: false };
    const keep = new Set(Object.keys(classDaysByCard(allCards, subjects, classSlots, grade)));
    return keep.size ? { cards: allCards.filter((c) => keep.has(c.key)), fromTimetable: true } : { cards: allCards, fromTimetable: false };
  }, [allCards, subjects, classSlots, grade]);
  const [key, setKey] = useState<string | null>(null);
  const card = key ? cards?.find((c) => c.key === key) || null : null;
  const box = 'mx-auto mt-10 max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center text-[13.5px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400';
  if (!grade) return <p className={box}>Indique ta classe dans ton profil pour voir tes statistiques.</p>;
  if (failed) return <p className={box}>Connexion trop faible : reviens ici dans un instant.</p>;
  if (!cards) return <div className="mx-auto h-[420px] w-full max-w-xl animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" aria-busy="true" />;
  return (
    <div className="mx-auto w-full max-w-xl pb-28">
      {card ? (
        <SubjectStatsView userId={userId} card={card} xp={xpBySubject?.[card.key] || 0} backLabel="Statistiques" onBack={() => setKey(null)} />
      ) : (
        <AllSubjectsStatsView userId={userId} cards={cards} fromTimetable={fromTimetable} onOpenSubject={setKey} />
      )}
    </div>
  );
};