import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Share2, Users, X } from 'lucide-react';
import { CANDLE_EVENT, getBestStreak, getCandleSnapshot, litDays, type CandleSnapshot } from '../../lib/candle';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { soundFX } from '../../lib/audioEffects';
import { AnimatedAvatar } from '../avatar/AnimatedAvatar';
import { CandleIcon } from './CandleIcon';
import type { FriendCard } from '../../services/friendsApi';

/**
 * Page « Série » (fondateur, 2026-12-10) : on touche la bougie en haut de l'écran.
 * - Personnelle : grande bougie de KONAN dessinée (cire qui coule, SANS animation), nombre de jours d'affilée,
 *   carte « allume ta bougie aujourd'hui », palier suivant, le mot de KONAN, calendrier du mois (jours allumés
 *   reliés en bandes bleues).
 * - Entre amis : les amis classés par série (envoyée par le serveur).
 */

const MILESTONES = [3, 7, 14, 30, 50, 100, 150, 200, 365];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const WEEK = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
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

/**
 * Grosse bougie de KONAN, bien dessinée et immobile : bougie pilier bleue, cire fondue qui coule en gouttes
 * sur les côtés, flaque de cire sur le bougeoir en laiton. Allumée : flamme bleue ; éteinte : mèche noire.
 */
export const BigCandle: React.FC<{ lit: boolean; height?: number }> = ({ lit, height = 190 }) => {
  const id = React.useId().replace(/:/g, '');
  const u = (n: string) => `url(#${n}${id})`;
  // Éteinte : mêmes formes, couleurs passées (comme la flamme grise d'une série pas encore prolongée)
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

      {/* Halo et flamme (allumée) */}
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
      {/* Mèche */}
      <path d="M60 64 Q58.5 58 61 52" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Bougeoir en laiton */}
      <ellipse cx="60" cy="180" rx="54" ry="8" fill="#0F172A" opacity="0.12" />
      <path d="M8 168 Q8 160 60 160 Q112 160 112 168 L108 174 Q104 180 60 180 Q16 180 12 174 Z" fill={u('b')} stroke={outline} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="60" cy="164" rx="48" ry="7" fill={lit ? '#FDE68A' : '#E2E8F0'} stroke={outline} strokeWidth="2" />

      {/* Flaque de cire au pied */}
      <path d="M22 165 Q20 160 30 160 L90 160 Q101 160 98 165 Q94 169 84 167 Q78 170 70 167 Q60 171 50 167 Q40 170 34 167 Q24 169 22 165 Z" fill={u('d')} stroke={outline} strokeWidth="2" strokeLinejoin="round" />

      {/* Corps de la bougie */}
      <path d="M30 70 V158 Q30 164 60 164 Q90 164 90 158 V70 Z" fill={u('w')} stroke={outline} strokeWidth="3" strokeLinejoin="round" />
      {/* Reflet */}
      <rect x="40" y="92" width="5" height="56" rx="2.5" fill="#FFFFFF" opacity="0.55" />

      {/* Dessus fondu, puis la cire qui coule en gouttes sur les côtés */}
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
      {/* Gouttes détachées, plus bas sur le corps */}
      <path d="M42.5 131 Q45.5 135 45.5 137.5 Q45.5 140.5 42.5 140.5 Q39.5 140.5 39.5 137.5 Q39.5 135 42.5 131 Z" fill={u('d')} stroke={outline} strokeWidth="2" />
      <path d="M78.5 116 Q81 119.5 81 121.5 Q81 124 78.5 124 Q76 124 76 121.5 Q76 119.5 78.5 116 Z" fill={u('d')} stroke={outline} strokeWidth="2" />
      {/* Petits reflets sur les coulures */}
      <path d="M41 84 V114" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M77.5 84 V102" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Cuvette de cire fondue autour de la mèche */}
      <ellipse cx="60" cy="68" rx="24" ry="4.5" fill={lit ? '#BFDBFE' : '#E2E8F0'} stroke={outline} strokeWidth="2" />
      {lit && <ellipse cx="60" cy="67" rx="16" ry="2.4" fill="#FFFFFF" opacity="0.7" />}
    </svg>
  );
};

/** Calendrier du mois : jours allumés reliés en bandes bleues (par semaine), aujourd'hui entouré. */
const StreakCalendar: React.FC<{ lit: Set<string> }> = ({ lit }) => {
  const today = localYmd();
  const [ty, tm] = today.split('-').map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 });
  const first = new Date(view.y, view.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array.from({ length: offset }, () => null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const isLit = (d: number | null) => d !== null && lit.has(ymdOf(view.y, view.m, d));
  const canNext = view.y < ty || (view.y === ty && view.m < tm - 1);
  const litCount = Array.from({ length: days }, (_, i) => i + 1).filter((d) => isLit(d)).length;
  const move = (k: number) => { click(); setView(({ y, m }) => { const n = new Date(y, m + k, 1); return { y: n.getFullYear(), m: n.getMonth() }; }); };

  return (
    <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="Mois précédent" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"><ChevronLeft className="h-6 w-6" /></button>
        <div className="text-center">
          <p className="text-[17px] font-black text-slate-900 dark:text-white">{MONTHS[view.m]} {view.y}</p>
          <p className="text-[12px] font-bold text-slate-500 dark:text-slate-400">{litCount} jour{litCount > 1 ? 's' : ''} allumé{litCount > 1 ? 's' : ''}</p>
        </div>
        <button type="button" onClick={() => canNext && move(1)} disabled={!canNext} aria-label="Mois suivant" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-default"><ChevronRight className="h-6 w-6" /></button>
      </div>
      <div className="grid grid-cols-7 text-center">
        {WEEK.map((w, i) => <span key={i} className="pb-2 text-[13px] font-extrabold text-slate-400 dark:text-slate-500">{w}</span>)}
        {cells.map((d, i) => {
          const on = isLit(d);
          const col = i % 7;
          const prev = col > 0 && isLit(cells[i - 1]);
          const next = col < 6 && isLit(cells[i + 1]);
          const isToday = d !== null && ymdOf(view.y, view.m, d) === today;
          return (
            <div key={i} className="relative flex h-11 items-center justify-center">
              {on && (
                <span
                  className="absolute inset-y-1 bg-gradient-to-b from-sky-400 to-blue-600"
                  style={{
                    left: prev ? 0 : 4, right: next ? 0 : 4,
                    borderTopLeftRadius: prev ? 0 : 999, borderBottomLeftRadius: prev ? 0 : 999,
                    borderTopRightRadius: next ? 0 : 999, borderBottomRightRadius: next ? 0 : 999,
                  }}
                  aria-hidden="true"
                />
              )}
              {!on && isToday && <span className="absolute h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden="true" />}
              {d !== null && (
                <span className={`relative text-[15px] font-black tabular-nums ${on ? 'text-white' : isToday ? 'text-slate-800 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                  {d}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Onglet « Entre amis » : séries des amis (et la mienne), de la plus longue à la plus courte. */
const FriendsStreaks: React.FC<{ myStreak: number; myLit: boolean }> = ({ myStreak, myLit }) => {
  const [friends, setFriends] = useState<FriendCard[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      const api = await import('../../services/friendsApi');
      const r = await api.fetchFriends();
      if (!alive) return;
      if (r.ok) setFriends(r.data.friends || []); else setFailed(true);
    })();
    return () => { alive = false; };
  }, []);
  if (failed) return <p className="px-2 py-10 text-center text-[14px] font-semibold text-slate-500 dark:text-slate-400">Pas de connexion : les séries de tes amis s’afficheront plus tard.</p>;
  if (!friends) return <div className="mt-4 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/60" />)}</div>;
  const rows = [...friends.map((f) => ({ key: f.konanId, name: f.name, card: f, streak: f.streak || 0, lit: Boolean(f.litToday), me: false })),
    { key: 'me', name: 'Moi', card: null as FriendCard | null, streak: myStreak, lit: myLit, me: true }]
    .sort((a, b) => b.streak - a.streak);
  return (
    <div className="mt-4">
      {friends.length === 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-2xl border-2 border-dashed border-sky-300 px-4 py-3 dark:border-sky-700">
          <Users className="h-6 w-6 shrink-0 text-sky-600 dark:text-sky-300" />
          <p className="text-[13.5px] font-semibold text-slate-600 dark:text-slate-300">Ajoute des amis pour comparer vos bougies : la plus longue série gagne !</p>
        </div>
      )}
      <ol className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {rows.map((r, i) => (
          <li key={r.key} className={`flex items-center gap-3 px-3 py-2.5 ${r.me ? 'bg-sky-50 dark:bg-sky-500/10' : ''}`}>
            <span className="w-6 shrink-0 text-center text-[15px] font-black text-slate-500 dark:text-slate-400">{i + 1}</span>
            {r.card ? (
              <AnimatedAvatar config={r.card.avatarConfig || undefined} seed={r.card.konanId || r.name} size={40} alt={r.name} />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-[13px] font-black text-white">Moi</span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-black text-slate-900 dark:text-white">{r.name}</span>
              <span className="block text-[12px] font-bold text-slate-500 dark:text-slate-400">{r.lit ? 'Bougie allumée aujourd’hui' : 'Pas encore allumée aujourd’hui'}</span>
            </span>
            <span className={`flex items-center gap-1 text-[17px] font-black tabular-nums ${r.lit ? 'text-sky-600 dark:text-sky-300' : 'text-slate-400 dark:text-slate-500'}`}>
              <CandleIcon level={r.lit ? 2 : 0} size={26} still />
              {r.streak}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const StreakPage: React.FC<{ uid: string; onClose: () => void; onStartLesson: () => void }> = ({ uid, onClose, onStartLesson }) => {
  const [tab, setTab] = useState<'me' | 'friends'>('me');
  const [snap, setSnap] = useState<CandleSnapshot>(() => getCandleSnapshot(uid));
  useEffect(() => {
    const update = () => setSnap(getCandleSnapshot(uid));
    window.addEventListener(CANDLE_EVENT, update);
    return () => window.removeEventListener(CANDLE_EVENT, update);
  }, [uid]);
  const best = getBestStreak(uid);
  const lit = useMemo(() => litDays(uid), [uid, snap.streak, snap.litToday]);
  const nextMilestone = MILESTONES.find((m) => m > snap.streak) ?? snap.streak + 100;
  const prevMilestone = [...MILESTONES].reverse().find((m) => m <= snap.streak) ?? 0;
  const progress = Math.round((100 * (snap.streak - prevMilestone)) / Math.max(1, nextMilestone - prevMilestone));
  const word = KONAN_WORDS[Number(localYmd().replace(/-/g, '')) % KONAN_WORDS.length];
  const accent = snap.litToday ? '#0284C7' : '#94A3B8';

  const share = async () => {
    click();
    const text = `${snap.streak} jour${snap.streak > 1 ? 's' : ''} d’affilée sur KONAN : ma bougie est allumée !`;
    try {
      if (navigator.share) await navigator.share({ title: 'Ma série KONAN', text });
      else await navigator.clipboard?.writeText(text);
    } catch { /* partage annulé */ }
  };

  return createPortal(
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-white dark:bg-slate-950" role="dialog" aria-modal="true" aria-label="Série">
      <div className={`${snap.litToday ? 'bg-sky-50 dark:bg-sky-950/40' : 'bg-slate-100 dark:bg-slate-900'} pt-[env(safe-area-inset-top)]`}>
        <div className="mx-auto max-w-xl">
          <header className="flex h-14 items-center justify-between px-3">
            <button type="button" onClick={() => { click(); onClose(); }} aria-label="Fermer" className="rounded-full p-2 text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"><X className="h-7 w-7" /></button>
            <h1 className="text-[19px] font-black text-slate-900 dark:text-white">Série</h1>
            <button type="button" onClick={share} aria-label="Partager ma série" className="rounded-full p-2 text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"><Share2 className="h-6 w-6" /></button>
          </header>
          <nav className="grid grid-cols-2 border-b-2 border-slate-200 dark:border-slate-800">
            {([['me', 'Personnelle'], ['friends', 'Entre amis']] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => { click(); setTab(k); }}
                aria-pressed={tab === k}
                className={`-mb-[2px] border-b-4 py-3 text-[14.5px] font-black uppercase tracking-wide cursor-pointer ${tab === k ? 'border-sky-500 text-sky-600 dark:text-sky-300' : 'border-transparent text-slate-600 dark:text-slate-400'}`}
              >
                {label}
              </button>
            ))}
          </nav>

          {tab === 'me' && (
            <div className="px-4 pb-6 pt-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="inline-block rounded-lg px-2.5 py-1 text-[12px] font-black uppercase tracking-wide text-white" style={{ backgroundColor: accent }}>La bougie de KONAN</span>
                  <p
                    className="mt-2 text-[86px] font-black leading-none tabular-nums text-white"
                    style={{ textShadow: [-4, 0, 4].flatMap((x) => [-4, 0, 4].map((y) => `${x}px ${y}px 0 ${accent}`)).join(',') }}
                  >
                    {snap.streak}
                  </p>
                  <p className="mt-2 text-[26px] font-black leading-tight" style={{ color: accent }}>jour{snap.streak > 1 ? 's' : ''} d’affilée !</p>
                  <p className="mt-1 text-[13px] font-bold text-slate-500 dark:text-slate-400">Record : {best} jour{best > 1 ? 's' : ''}</p>
                </div>
                <div className="shrink-0 pr-1"><BigCandle lit={snap.litToday} height={215} /></div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
                {snap.litToday
                  ? <CheckCircle2 className="mt-0.5 h-9 w-9 shrink-0 text-sky-500" />
                  : <Clock className="mt-0.5 h-9 w-9 shrink-0 text-amber-500" />}
                <div className="min-w-0">
                  <p className="text-[16px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
                    {snap.litToday
                      ? `Ta bougie est allumée aujourd’hui. Reviens demain pour passer à ${snap.streak + 1} jours !`
                      : 'Termine une mini-leçon aujourd’hui pour garder ta bougie allumée !'}
                  </p>
                  {!snap.litToday && (
                    <button type="button" onClick={() => { click(); onStartLesson(); }} className="mt-2 text-[15px] font-black uppercase tracking-wide text-sky-600 dark:text-sky-300 cursor-pointer">
                      Commencer la leçon
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 pb-[max(2rem,env(safe-area-inset-bottom))]">
        {tab === 'me' ? (
          <>
            {/* Palier suivant */}
            <section className="mt-6">
              <div className="flex items-baseline justify-between">
                <h2 className="text-[20px] font-black text-slate-900 dark:text-white">Prochain palier</h2>
                <span className="text-[14px] font-black text-sky-600 dark:text-sky-300">{nextMilestone} jours</span>
              </div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600" style={{ width: `max(${progress}%, ${snap.streak > prevMilestone ? 16 : 0}px)` }} />
              </div>
              <p className="mt-1.5 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
                Encore {nextMilestone - snap.streak} jour{nextMilestone - snap.streak > 1 ? 's' : ''} : tes amis verront ta réussite dans la Communauté.
              </p>
            </section>

            {/* Le mot de KONAN */}
            <section className="mt-6 flex items-start gap-3 rounded-3xl border-2 border-sky-200 bg-sky-50 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
              <img src="/konan-logo.png" alt="" className="h-11 w-11 shrink-0 rounded-full bg-[#091427] object-contain" />
              <div className="min-w-0">
                <p className="text-[12px] font-black uppercase tracking-wide text-sky-700 dark:text-sky-300">Le mot de KONAN</p>
                <p className="mt-0.5 text-[15px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{word}</p>
              </div>
            </section>

            <h2 className="mb-3 mt-7 text-[22px] font-black text-slate-900 dark:text-white">Calendrier de série</h2>
            <StreakCalendar lit={lit} />
          </>
        ) : (
          <FriendsStreaks myStreak={snap.streak} myLit={snap.litToday} />
        )}
      </div>
    </div>,
    document.body,
  );
};

export default StreakPage;
