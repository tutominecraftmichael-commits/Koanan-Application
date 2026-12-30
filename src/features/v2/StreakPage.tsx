import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CANDLE_EVENT,
  getBestStreak,
  getCandleHistory,
  getCandleSnapshot,
  litDays,
  type CandleSnapshot,
} from '../../lib/candle';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { soundFX } from '../../lib/audioEffects';

/**
 * Page « Série & Régularité » — Design propre à KONAN (charte Excellence : encre #0A0F1C, ardoise #131B2C,
 * bleu KONAN #38BDF8, or #F5C451).
 * Calendrier individuel par tuiles (zéro bande Duolingo) avec intensité selon le nombre de matières
 * validées chaque jour (1, 2, 3+ Grande Flamme) et inspection interactive au toucher.
 */

const MILESTONES = [3, 7, 14, 30, 50, 100, 150, 200, 365];
const MONTHS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];
const WEEK = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const KONAN_WORDS = [
  'Une mini-leçon par jour vaut mieux que dix la veille de l’examen.',
  'Ta bougie ne demande pas beaucoup : un peu de travail, chaque jour.',
  'Les meilleurs ne sont pas les plus doués : ce sont les plus réguliers.',
  'Même 5 minutes comptent. Allume ta bougie, puis continue si tu peux.',
  'Le week-end aussi, ta bougie a besoin de toi.',
  'Chaque jour allumé te rapproche de ton examen.',
];

const pad = (n: number) => String(n).padStart(2, '0');
const ymdOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

const SUBJECT_LABELS: Record<string, string> = {
  maths: 'Mathématiques',
  physique_chimie: 'Physique-Chimie',
  svt: 'SVT',
  francais: 'Français',
  histoire_geo: 'Histoire-Géo',
  philosophie: 'Philosophie',
  anglais: 'Anglais',
};
const formatSubjectName = (key: string) =>
  SUBJECT_LABELS[key] || key.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

/**
 * Grosse bougie de KONAN, bien dessinée et immobile : bougie pilier bleue, cire fondue qui coule en gouttes
 * sur les côtés, flaque de cire sur le bougeoir en laiton. Allumée : flamme bleue ; éteinte : mèche noire.
 */
export const BigCandle: React.FC<{ lit: boolean; height?: number }> = ({ lit, height = 190 }) => {
  const id = React.useId().replace(/:/g, '');
  const u = (n: string) => `url(#${n}${id})`;
  const wax = lit ? ['#38BDF8', '#BAE6FD', '#F0F9FF', '#7DD3FC', '#1D4ED8'] : ['#CBD5E1', '#E2E8F0', '#F8FAFC', '#CBD5E1', '#94A3B8'];
  const drip = lit ? '#E0F2FE' : '#F1F5F9';
  const dripShade = lit ? '#93C5FD' : '#CBD5E1';
  const outline = lit ? '#1E3A8A' : '#94A3B8';
  return (
    <svg width={(height * 120) / 190} height={height} viewBox="0 0 120 190" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={wax[0]} /><stop offset="0.25" stopColor={wax[1]} /><stop offset="0.42" stopColor={wax[2]} />
          <stop offset="0.75" stopColor={wax[3]} /><stop offset="1" stopColor={wax[4]} />
        </linearGradient>
        <linearGradient id={`d${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={drip} /><stop offset="1" stopColor={dripShade} />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={lit ? '#B45309' : '#94A3B8'} /><stop offset="0.35" stopColor={lit ? '#FCD34D' : '#E2E8F0'} />
          <stop offset="0.6" stopColor={lit ? '#F59E0B' : '#CBD5E1'} /><stop offset="1" stopColor={lit ? '#92400E' : '#64748B'} />
        </linearGradient>
        <linearGradient id={`f${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1E40AF" /><stop offset="0.4" stopColor="#2563EB" /><stop offset="0.8" stopColor="#38BDF8" /><stop offset="1" stopColor="#BAE6FD" />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#38BDF8" stopOpacity="0.5" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {lit && <circle cx="60" cy="34" r="40" fill={u('g')} />}
      {lit && (
        <g>
          <path d="M61 4 C56 14 70 22 74 32 C78 42 72 54 60 54 C48 54 43 45 45 36 C46.5 29 51 25 53 20 C54 25 56 28 59 29 C56 21 56 12 61 4 Z" fill={u('f')} stroke={outline} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M60 22 C58 30 67 34 67 42 C67 48 64 51 60 51 C55 51 52 47 53 42 C54 38 57 36 58 33 C59 35 60 36 61 36 C59 31 59 26 60 22 Z" fill="#BAE6FD" />
          <path d="M60 36 C63 40 64 43 63.5 46 C63 48.5 61.6 49.5 60 49.5 C58.4 49.5 57 48.5 56.5 46 C56 43 57 40 60 36 Z" fill="#FFFFFF" />
        </g>
      )}
      {!lit && (
        <g fill="none" strokeLinecap="round" stroke="#CBD5E1" strokeWidth="2.5" opacity="0.8">
          <path d="M61 46 C57 40 65 36 60 30 C56 25 62 21 60 16" />
        </g>
      )}
      <path d="M60 64 Q58.5 58 61 52" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

      <ellipse cx="60" cy="180" rx="54" ry="8" fill="#0F172A" opacity="0.12" />
      <path d="M8 168 Q8 160 60 160 Q112 160 112 168 L108 174 Q104 180 60 180 Q16 180 12 174 Z" fill={u('b')} stroke={outline} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="60" cy="164" rx="48" ry="7" fill={lit ? '#FDE68A' : '#E2E8F0'} stroke={outline} strokeWidth="2" />

      <path d="M22 165 Q20 160 30 160 L90 160 Q101 160 98 165 Q94 169 84 167 Q78 170 70 167 Q60 171 50 167 Q40 170 34 167 Q24 169 22 165 Z" fill={u('d')} stroke={outline} strokeWidth="2" strokeLinejoin="round" />

      <path d="M30 70 V158 Q30 164 60 164 Q90 164 90 158 V70 Z" fill={u('w')} stroke={outline} strokeWidth="3" strokeLinejoin="round" />
      <rect x="40" y="92" width="5" height="56" rx="2.5" fill="#FFFFFF" opacity="0.55" />

      <path
        d="M28 70 Q28 62 60 62 Q92 62 92 70
           L92 84 Q92 90 89 90 Q86 90 86 84 L86 78
           Q84 77 82 78 L82 104 Q82 110 78.5 110 Q75 110 75 104 L75 79
           Q70 80 66 79 L66 88 Q66 92 63.5 92 Q61 92 61 88 L61 80
           Q52 80 46 79 L46 118 Q46 124 42.5 124 Q39 124 39 118 L39 79
           Q35 78 34 77 L34 90 Q34 95 31 95 Q28 95 28 90 Z"
        fill={u('d')}
        stroke={outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M42.5 131 Q45.5 135 45.5 137.5 Q45.5 140.5 42.5 140.5 Q39.5 140.5 39.5 137.5 Q39.5 135 42.5 131 Z" fill={u('d')} stroke={outline} strokeWidth="2" />
      <path d="M78.5 116 Q81 119.5 81 121.5 Q81 124 78.5 124 Q76 124 76 121.5 Q76 119.5 78.5 116 Z" fill={u('d')} stroke={outline} strokeWidth="2" />
      <path d="M41 84 V114" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M77.5 84 V102" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="60" cy="68" rx="24" ry="4.5" fill={lit ? '#BFDBFE' : '#E2E8F0'} stroke={outline} strokeWidth="2" />
      {lit && <ellipse cx="60" cy="67" rx="16" ry="2.4" fill="#FFFFFF" opacity="0.7" />}
    </svg>
  );
};

/**
 * Calendrier KONAN « Journal de Régularité » :
 * - Tuiles individuelles (aucune bande continue façon Duolingo)
 * - Intensité visuelle liée au nombre de matières travaillées (1, 2, 3+ Grande Flamme or & bleu)
 * - Sélection d'un jour pour voir le détail exact de l'activité
 */
const KonanStreakCalendar: React.FC<{
  lit: Set<string>;
  history: Record<string, string[]>;
}> = ({ lit, history }) => {
  const today = localYmd();
  const [ty, tm, td] = today.split('-').map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 });
  const [selectedYmd, setSelectedYmd] = useState<string>(today);

  const first = new Date(view.y, view.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);

  const canNext = view.y < ty || (view.y === ty && view.m < tm - 1);
  const elapsedDaysInMonth =
    view.y === ty && view.m === tm - 1
      ? td
      : view.y < ty || (view.y === ty && view.m < tm - 1)
        ? days
        : 0;
  const litCount = Array.from({ length: days }, (_, i) => i + 1).filter((d) =>
    lit.has(ymdOf(view.y, view.m, d)),
  ).length;
  const regularityPct = elapsedDaysInMonth > 0 ? Math.min(100, Math.round((litCount / elapsedDaysInMonth) * 100)) : 0;

  const move = (k: number) => {
    click();
    setView(({ y, m }) => {
      const n = new Date(y, m + k, 1);
      return { y: n.getFullYear(), m: n.getMonth() };
    });
  };

  const selectedSubjects = history[selectedYmd] || [];
  const selectedLit = lit.has(selectedYmd);
  const selectedDateLabel = useMemo(() => {
    const [sy, sm, sd] = selectedYmd.split('-').map(Number);
    if (!sy || !sm || !sd) return selectedYmd;
    return `${sd} ${MONTHS[sm - 1]} ${sy}`;
  }, [selectedYmd]);

  return (
    <div className="konan-hairline rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
      {/* En-tête du mois + métriques de régularité */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Mois précédent"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
            <p className="text-[17px] font-black tracking-tight text-slate-900 dark:text-white">
              {MONTHS[view.m]} {view.y}
            </p>
          </div>
          <div className="mt-1 flex items-center justify-center gap-2 text-[11px] font-bold">
            <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
              {litCount} jour{litCount > 1 ? 's' : ''} allumé{litCount > 1 ? 's' : ''}
            </span>
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[#8A5A00] dark:bg-[#F5C451]/15 dark:text-[#F5C451]">
              Régularité {regularityPct} %
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => canNext && move(1)}
          disabled={!canNext}
          aria-label="Mois suivant"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-30 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-default transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Jours de la semaine */}
      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center">
        {WEEK.map((w, i) => (
          <span
            key={i}
            className={`text-[11px] font-extrabold uppercase tracking-wider ${
              i >= 5 ? 'text-[#8A5A00]/80 dark:text-[#F5C451]/70' : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {w}
          </span>
        ))}
      </div>

      {/* Grille de tuiles architecturales KONAN */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((d, i) => {
          if (d === null) {
            return <div key={i} className="h-11 rounded-xl" aria-hidden="true" />;
          }
          const ymd = ymdOf(view.y, view.m, d);
          const isLit = lit.has(ymd);
          const subjectsCount = (history[ymd] || []).length;
          const level = isLit ? Math.max(1, Math.min(3, subjectsCount)) : 0;
          const isToday = ymd === today;
          const isFuture = ymd > today;
          const isSelected = ymd === selectedYmd;

          let tileStyle =
            'border-slate-200/70 bg-slate-50/90 text-slate-500 hover:border-slate-300 dark:border-white/[0.06] dark:bg-slate-950/55 dark:text-slate-400 dark:hover:border-white/15';
          if (isFuture) {
            tileStyle =
              'border-transparent bg-slate-50/40 text-slate-300 dark:bg-white/[0.02] dark:text-slate-700 cursor-default';
          } else if (level >= 3) {
            tileStyle =
              'border-[#F5C451]/80 bg-gradient-to-br from-sky-500/25 via-sky-500/15 to-[#F5C451]/25 text-slate-950 shadow-[0_2px_10px_rgba(245,196,81,0.18)] dark:border-[#F5C451]/70 dark:from-[#38BDF8]/25 dark:via-[#0284C7]/25 dark:to-[#F5C451]/25 dark:text-white';
          } else if (level === 2) {
            tileStyle =
              'border-sky-400 bg-sky-500/20 text-sky-950 shadow-[0_2px_8px_rgba(56,189,248,0.16)] dark:border-[#38BDF8]/70 dark:bg-[#38BDF8]/20 dark:text-white';
          } else if (level === 1) {
            tileStyle =
              'border-sky-300/90 bg-sky-500/10 text-sky-900 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/12 dark:text-sky-100';
          }

          return (
            <button
              key={i}
              type="button"
              disabled={isFuture}
              onClick={() => {
                click();
                setSelectedYmd(ymd);
              }}
              aria-label={`${d} ${MONTHS[view.m]} ${view.y}${isLit ? ' — Bougie allumée' : ''}`}
              aria-pressed={isSelected}
              className={`relative flex h-11 flex-col items-center justify-center rounded-xl border transition-all ${
                isFuture ? '' : 'cursor-pointer active:scale-95'
              } ${tileStyle} ${
                isToday ? 'ring-2 ring-[#F5C451] ring-offset-1 ring-offset-white dark:ring-offset-slate-900' : ''
              } ${isSelected && !isToday ? 'ring-2 ring-sky-400 dark:ring-[#38BDF8]' : ''}`}
            >
              <span className="text-[13px] font-black tabular-nums leading-none">{d}</span>

              {/* Indicateur d'intensité KONAN sous le chiffre (1, 2 ou 3 points / flamme or) */}
              {!isFuture && (
                <span className="mt-1 flex items-center gap-0.5" aria-hidden="true">
                  {level === 0 ? (
                    <span className="h-1 w-1 rounded-full bg-slate-300/70 dark:bg-slate-700" />
                  ) : level >= 3 ? (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451]" />
                    </>
                  ) : (
                    Array.from({ length: level }).map((_, idx) => (
                      <span key={idx} className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8]" />
                    ))
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Détail du jour sélectionné */}
      <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-white/[0.07] dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black text-slate-800 dark:text-slate-100">
            {selectedYmd === today ? `Aujourd’hui · ${selectedDateLabel}` : selectedDateLabel}
          </span>
          {selectedLit ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10.5px] font-extrabold text-sky-700 dark:text-[#38BDF8]">
              <Flame className="h-3 w-3" />
              Bougie allumée
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              Repos / aucune séance
            </span>
          )}
        </div>
        {selectedSubjects.length > 0 ? (
          <p className="mt-1 text-[11.5px] font-semibold text-slate-600 dark:text-slate-300">
            Matières travaillées :{' '}
            <span className="font-bold text-slate-900 dark:text-white">
              {selectedSubjects.map(formatSubjectName).join(' · ')}
            </span>
          </p>
        ) : selectedLit ? (
          <p className="mt-1 text-[11.5px] font-semibold text-slate-600 dark:text-slate-300">
            Journée validée dans ta série officielle KONAN.
          </p>
        ) : null}
      </div>

      {/* Légende compacte */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8]" />
          </span>
          1 matière
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8]" />
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8]" />
          </span>
          2 matières
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451]" />
          </span>
          3+ Grande flamme
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm ring-2 ring-[#F5C451]" />
          Aujourd’hui
        </span>
      </div>
    </div>
  );
};

export const StreakPage: React.FC<{ uid: string; onClose: () => void; onStartLesson: () => void }> = ({
  uid,
  onClose,
  onStartLesson,
}) => {
  const [snap, setSnap] = useState<CandleSnapshot>(() => getCandleSnapshot(uid));
  useEffect(() => {
    const update = () => setSnap(getCandleSnapshot(uid));
    window.addEventListener(CANDLE_EVENT, update);
    return () => window.removeEventListener(CANDLE_EVENT, update);
  }, [uid]);

  const best = getBestStreak(uid);
  const lit = useMemo(() => litDays(uid), [uid, snap.streak, snap.litToday]);
  const history = useMemo(() => getCandleHistory(uid), [uid, snap.streak, snap.litToday, snap.subjectsToday]);

  const nextMilestone = MILESTONES.find((m) => m > snap.streak) ?? snap.streak + 100;
  const prevMilestone = [...MILESTONES].reverse().find((m) => m <= snap.streak) ?? 0;
  const progress = Math.round((100 * (snap.streak - prevMilestone)) / Math.max(1, nextMilestone - prevMilestone));
  const word = KONAN_WORDS[Number(localYmd().replace(/-/g, '')) % KONAN_WORDS.length];
  const levelLabel =
    snap.level >= 3
      ? 'Grande flamme (×3)'
      : snap.level === 2
        ? 'Flamme vive (×2)'
        : snap.level === 1
          ? 'Étincelle allumée'
          : 'En attente aujourd’hui';

  const share = async () => {
    click();
    const text = `${snap.streak} jour${snap.streak > 1 ? 's' : ''} d’affilée sur KONAN : ma bougie est allumée !`;
    try {
      if (navigator.share) await navigator.share({ title: 'Ma série KONAN', text });
      else await navigator.clipboard?.writeText(text);
    } catch { /* partage annulé */ }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-[#F9FAFB] dark:bg-[#0A0F1C]"
      role="dialog"
      aria-modal="true"
      aria-label="Régularité et Bougie KONAN"
    >
      {/* Barre supérieure sobre aux couleurs KONAN */}
      <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#F9FAFB]/95 pt-[env(safe-area-inset-top)] backdrop-blur-md dark:border-white/[0.07] dark:bg-[#0A0F1C]/95">
        <header className="mx-auto flex h-14 max-w-xl items-center justify-between px-3">
          <button
            type="button"
            onClick={() => { click(); onClose(); }}
            aria-label="Fermer"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="text-center">
            <span className="konan-kicker block">Carnet d’étude</span>
            <h1 className="text-[16px] font-black leading-tight text-slate-900 dark:text-white">
              Bougie &amp; Régularité
            </h1>
          </div>
          <button
            type="button"
            onClick={share}
            aria-label="Partager ma série"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </header>
      </div>

      <div className="mx-auto max-w-xl space-y-5 px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-4">
        {/* Carte héro KONAN Excellence (remplace l'ancien bloc façon Duolingo) */}
        <section className="konan-hairline relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131B2C]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl"
            style={{
              background: snap.litToday
                ? 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(245,196,81,0.10) 55%, transparent 75%)'
                : 'radial-gradient(circle, rgba(148,163,184,0.14) 0%, transparent 70%)',
            }}
          />

          <div className="relative flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <span className="konan-kicker">La bougie de KONAN</span>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums text-slate-900 dark:text-white">
                    {snap.streak}
                  </span>
                  <span className="text-lg font-extrabold text-sky-700 dark:text-[#38BDF8]">
                    jour{snap.streak > 1 ? 's' : ''} d’affilée
                  </span>
                </div>
              </div>

              {/* 2 indicateurs clés KONAN : Record + Puissance du jour */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200/80 bg-amber-50/90 px-2.5 py-1 text-[11px] font-extrabold text-[#8A5A00] dark:border-[#F5C451]/30 dark:bg-[#F5C451]/10 dark:text-[#F5C451]">
                  <Award className="h-3.5 w-3.5" />
                  Record : {best} j
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200/80 bg-sky-50/90 px-2.5 py-1 text-[11px] font-extrabold text-sky-800 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {levelLabel}
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <BigCandle lit={snap.litToday} height={158} />
            </div>
          </div>

          {/* Statut du jour */}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-3 dark:border-white/[0.07] dark:bg-[#0A0F1C]/75">
            <div className="flex items-start gap-2.5 min-w-0">
              {snap.litToday ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-[#38BDF8]" />
              ) : (
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#A16207] dark:text-[#F5C451]" />
              )}
              <p className="text-xs sm:text-[13px] font-semibold leading-snug text-slate-700 dark:text-slate-200">
                {snap.litToday
                  ? `Bougie allumée aujourd’hui (${snap.subjectsToday} matière${snap.subjectsToday > 1 ? 's' : ''}). Reviens demain pour passer à ${snap.streak + 1} jours.`
                  : 'Termine une mini-leçon aujourd’hui pour allumer ta bougie et prolonger ta série.'}
              </p>
            </div>
            {!snap.litToday && (
              <button
                type="button"
                onClick={() => { click(); onStartLesson(); }}
                className="konan-btn shrink-0 px-3.5 py-2 text-xs"
              >
                Allumer
              </button>
            )}
          </div>
        </section>

        {/* Calendrier KONAN propre */}
        <section>
          <div className="mb-2.5 flex items-baseline justify-between px-1">
            <h2 className="text-[17px] font-black tracking-tight text-slate-900 dark:text-white">
              Calendrier de régularité
            </h2>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Touche un jour pour voir les détails
            </span>
          </div>
          <KonanStreakCalendar lit={lit} history={history} />
        </section>

        {/* Prochain palier d'excellence */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#131B2C]">
          <div className="flex items-baseline justify-between">
            <span className="konan-kicker">Prochain palier</span>
            <span className="text-xs font-black text-sky-700 dark:text-[#38BDF8]">
              Objectif {nextMilestone} jours
            </span>
          </div>
          <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-[#0A0F1C]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#F5C451]"
              style={{ width: `max(${progress}%, ${snap.streak > prevMilestone ? 14 : 0}px)` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
            <span>
              Encore {nextMilestone - snap.streak} jour{nextMilestone - snap.streak > 1 ? 's' : ''} avant le palier {nextMilestone} j
            </span>
            <span className="tabular-nums font-extrabold text-slate-700 dark:text-slate-200">{progress} %</span>
          </div>
        </section>

        {/* Le mot de KONAN */}
        <section className="flex items-start gap-3 rounded-3xl border border-sky-200/90 bg-sky-50/80 p-4 dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10">
          <img src="/konan-logo.webp" alt="" className="h-10 w-10 shrink-0 rounded-full bg-[#091427] object-contain" />
          <div className="min-w-0">
            <p className="konan-kicker">Le mot de KONAN</p>
            <p className="mt-1 text-[13.5px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
              {word}
            </p>
          </div>
        </section>
      </div>
    </div>,
    document.body,
  );
};

export default StreakPage;
