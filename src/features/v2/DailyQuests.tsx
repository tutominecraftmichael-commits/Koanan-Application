import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus, Check, Lock } from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import {
  CHEST_EVENT,
  claimedQuestKeys,
  claimQuestRewards,
  getDailyQuests,
  GOLD_EVENT,
  importQuestPaid,
  markQuestsSeen,
  openedChest,
  QUEST_EVENT,
  rememberChest,
  type ChestResult,
  questProgress,
  readQuestsSeen,
  QUEST_REWARD_GOLD,
  type QuestProgress,
} from '../../lib/dailyQuests';
import { CANDLE_EVENT } from '../../lib/candle';
import { soundFX } from '../../lib/audioEffects';
import { GoldCoinIcon } from '../gamification/GoldCoin';
import { ALL_AVATAR_ITEMS } from '../../lib/avatar/avatarCatalog';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';

/**
 * Quêtes du jour (fondateur, 2026-12-08, comme Duolingo) : 3 quêtes « Fais X min de <matière> », une barre
 * par quête qui avance toute seule avec les minutes de travail réel. Carte sur l'accueil, et écran
 * « Quêtes du jour » montré après chaque leçon quand une quête a avancé.
 */

interface TimetableProps {
  userId: string;
  grade: CurriculumGradeLevel | null;
  subjects: Subject[];
  classSlots: ClassSlot[];
}

const play = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

/** Quêtes du jour et leur progression (recalculée quand l'élève revient ou finit une mini-leçon). */
function useQuestProgress({ userId, grade, subjects, classSlots }: TimetableProps): QuestProgress[] | null {
  const { cards } = useSubjectCards(userId, grade);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(CANDLE_EVENT, refresh);
    window.addEventListener(QUEST_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    const every = window.setInterval(refresh, 30_000); // passage à minuit, pièces à réclamer de nouveau
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      window.removeEventListener(QUEST_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(every);
    };
  }, []);
  const progress = useMemo(() => {
    if (!cards) return null;
    const day = getDailyQuests(userId, cards, { subjects, classSlots, grade });
    return day ? questProgress(userId, day) : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, userId, subjects, classSlots, grade, tick]);
  // Quête finie : le serveur vérifie les minutes et verse les 20 pièces (une seule fois)
  const hasTimetable = classSlots.length >= 3;
  useEffect(() => {
    if (progress && (progress.some((p) => p.completed) || hasTimetable)) void claimQuestRewards(userId, progress, { hasTimetable });
  }, [progress, userId, hasTimetable]);
  return progress;
}

/** Pièce + montant de la récompense d'une quête. */
const Reward: React.FC<{ done: boolean; pop?: boolean }> = ({ done, pop }) => (
  done ? (
    <span className="relative shrink-0">
      <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white ${pop ? 'konan-quest-pop' : ''}`} aria-label="Quête terminée">
        <Check className="h-4 w-4" strokeWidth={3.5} />
      </span>
      {/* Quête finie sous les yeux de l'élève : « +20 » s'envole au-dessus de la coche */}
      {pop && (
        <span className="konan-quest-gain pointer-events-none absolute -top-5 right-0 flex items-center gap-0.5 whitespace-nowrap text-[13px] font-black text-amber-600 dark:text-amber-300" aria-hidden="true">
          <GoldCoinIcon size={15} />+{QUEST_REWARD_GOLD}
        </span>
      )}
    </span>
  ) : (
    <span className="flex shrink-0 items-center gap-1 text-[12px] font-extrabold tabular-nums text-amber-700 dark:text-amber-300">
      <GoldCoinIcon size={18} />+{QUEST_REWARD_GOLD}
    </span>
  )
);

/** Une quête : matière, barre et minutes. `fromMin` : minutes déjà montrées (la barre part de là). */
const QuestRow: React.FC<{ quest: QuestProgress; fromMin?: number; animate?: boolean }> = ({ quest, fromMin, animate }) => {
  const start = animate && fromMin !== undefined ? Math.min(fromMin, quest.doneMin) : quest.doneMin;
  const [shown, setShown] = useState(start);
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    if (!animate || start === quest.doneMin) { setShown(quest.doneMin); return; }
    // La barre file de l'ancien au nouveau (1,2 s), les minutes comptent avec elle
    const t0 = performance.now() + 450;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / 1200));
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (quest.doneMin - start) * eased));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (quest.completed) { setPopped(true); play(() => soundFX.playCheckmarkPop()); }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animate, start, quest.doneMin, quest.completed]);
  const percent = Math.round((100 * shown) / quest.targetMin);
  const doneNow = animate ? popped || (quest.completed && start >= quest.targetMin) : quest.completed;

  return (
    <li className="flex items-center gap-3 py-3">
      <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-extrabold leading-tight text-slate-900 dark:text-white">
          Fais {quest.targetMin} min de {quest.title}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={quest.targetMin} aria-valuenow={shown}>
            <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: quest.color }}>
              <div className="mx-1.5 mt-[3px] h-[3px] rounded-full bg-white/35" />
            </div>
          </div>
          <span className="min-w-[68px] shrink-0 whitespace-nowrap text-right text-[12px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
            {shown} / {quest.targetMin} min
          </span>
        </div>
      </div>
      <Reward done={doneNow} pop={animate && popped} />
    </li>
  );
};

// ---------------------------------------------------------------------------
// Coffre du jour (tirage par le serveur : Rare, Super Rare, Épique, Légendaire)
// ---------------------------------------------------------------------------
const RARITY: Record<ChestResult['rarity'], { label: string; color: string; glow: string; lid: string }> = {
  rare: { label: 'Rare', color: '#2563EB', glow: 'rgba(37,99,235,0.35)', lid: '#60A5FA' },
  super_rare: { label: 'Super Rare', color: '#7C3AED', glow: 'rgba(124,58,237,0.38)', lid: '#A78BFA' },
  epique: { label: 'Épique', color: '#DB2777', glow: 'rgba(219,39,119,0.4)', lid: '#F472B6' },
  legendaire: { label: 'Légendaire', color: '#D97706', glow: 'rgba(245,158,11,0.5)', lid: '#FCD34D' },
};

/** Coffre dessiné : fermé (cadenas si verrouillé) ou ouvert (couvercle levé), aux couleurs de la rareté. */
const ChestIcon: React.FC<{ state: 'locked' | 'ready' | 'open'; size?: number; tint?: { color: string; lid: string } }> = ({ state, size = 34, tint }) => {
  const body = state === 'locked' ? '#CBD5E1' : tint?.color || '#F59E0B';
  const lid = state === 'locked' ? '#E2E8F0' : tint?.lid || '#FBBF24';
  const band = state === 'locked' ? '#94A3B8' : '#78350F';
  return (
    <svg width={size} height={(size * 30) / 34} viewBox="0 0 34 30" aria-hidden="true" overflow="visible">
      <rect x="3" y="12" width="28" height="16" rx="3" fill={body} />
      <rect x="3" y="12" width="28" height="3" fill={band} opacity="0.55" />
      <g style={state === 'open' ? { transform: 'translate(0px,-7px) rotate(-14deg)', transformOrigin: '3px 13px' } : undefined}>
        <path d="M3 13c0-5 3-9 8-9h12c5 0 8 4 8 9v1H3z" fill={lid} />
        <rect x="3" y="12" width="28" height="2.5" fill={band} opacity="0.55" />
      </g>
      <rect x="14" y="11" width="6" height="9" rx="1.5" fill={state === 'locked' ? '#F8FAFC' : '#FEF3C7'} stroke={band} strokeWidth="1.2" />
      {state === 'locked' && <Lock x="13.5" y="12.5" width="7" height="7" color="#64748B" strokeWidth={3} />}
    </svg>
  );
};

/** Ce que contient un coffre, en une ligne. */
function chestLine(chest: ChestResult): string {
  if (chest.kind === 'gold') return `+${chest.gold} pièces`;
  if (chest.kind === 'energy') return chest.energy === 'full' ? 'Énergie pleine ⚡' : `+${chest.energy} ⚡ d’énergie`;
  return `Tenue : ${ALL_AVATAR_ITEMS[chest.itemId || '']?.label || 'nouvelle tenue'}`;
}

/** Ligne du coffre sous les quêtes : verrouillé, prêt à ouvrir, ou déjà ouvert (avec son contenu). */
const ChestRow: React.FC<{ userId: string; quests: QuestProgress[] }> = ({ userId, quests }) => {
  const [opening, setOpening] = useState(false);
  const [, setTick] = useState(0);
  const total = quests.length;
  const done = quests.filter((q) => q.completed).length;
  const opened = openedChest(userId);
  // Prêt seulement quand le serveur a payé toutes les quêtes (il refuse le coffre avant)
  const paid = claimedQuestKeys(userId);
  const allPaid = total > 0 && quests.every((q) => paid.includes(q.subjectKey));
  const ready = done >= total && total > 0 && !opened;

  if (opened) {
    const r = RARITY[opened.rarity];
    return (
      <div className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ backgroundColor: `${r.color}14` }}>
        <ChestIcon state="open" tint={r} />
        <p className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">
          Coffre <span style={{ color: r.color }}>{r.label}</span> ouvert : {chestLine(opened)}
        </p>
      </div>
    );
  }
  return (
    <>
      {ready ? (
        <button
          type="button"
          disabled={!allPaid}
          onClick={() => { play(() => soundFX.playClick()); setOpening(true); }}
          className="mt-1 flex w-full items-center gap-3 rounded-xl bg-amber-400 px-3 py-2.5 text-left shadow-[0_3px_0_#B45309] active:translate-y-[2px] active:shadow-[0_1px_0_#B45309] disabled:opacity-70 cursor-pointer"
        >
          <span className="konan-chest-wiggle"><ChestIcon state="ready" /></span>
          <span className="min-w-0 flex-1 text-[14px] font-black text-amber-950">
            {allPaid ? 'Ouvre ton coffre du jour !' : 'Coffre gagné… vérification des pièces'}
          </span>
        </button>
      ) : (
        <div className="mt-1 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/60">
          <ChestIcon state="locked" />
          <p className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">Finis les {total} quêtes pour gagner le coffre du jour</p>
          <span className="text-[12px] font-extrabold tabular-nums text-slate-500 dark:text-slate-400">{done}/{total}</span>
        </div>
      )}
      {opening && <ChestOpening userId={userId} questCount={total} onClose={() => { setOpening(false); setTick((n) => n + 1); }} />}
    </>
  );
};

/**
 * Ouverture du coffre en plein écran : il tremble pendant que le serveur tire son contenu, puis s'ouvre
 * dans un éclat de lumière à la couleur de la rareté et montre ce qu'il contient.
 */
export const ChestOpening: React.FC<{ userId: string; questCount: number; onClose: () => void; /** Aperçu sans serveur (tests visuels) */ preview?: ChestResult }> = ({ userId, questCount, onClose, preview }) => {
  const [chest, setChest] = useState<ChestResult | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let alive = true;
    const started = Date.now();
    (async () => {
      const { openDailyChest } = await import('../../services/friendsApi');
      const r = preview ? { chest: preview, alreadyOpened: true, gold: undefined } : await openDailyChest(questCount);
      // Le coffre tremble au moins 1,6 s : le suspense fait partie du cadeau
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1600 - (Date.now() - started))));
      if (!alive) return;
      if (!r.chest) {
        setError(r.error === 'NOT_READY' ? 'Tes pièces de quêtes sont encore en vérification. Réessaie dans un instant.' : 'Pas de connexion : ton coffre t’attend, réessaie tout à l’heure.');
        return;
      }
      if (!preview) rememberChest(userId, r.chest);
      setChest(r.chest);
      if (typeof r.gold === 'number') window.dispatchEvent(new CustomEvent(GOLD_EVENT, { detail: { gold: r.gold } }));
      if (!r.alreadyOpened) window.dispatchEvent(new CustomEvent(CHEST_EVENT, { detail: { chest: r.chest } }));
      play(() => (r.chest!.rarity === 'epique' || r.chest!.rarity === 'legendaire' ? soundFX.playCelebrationFanfare() : soundFX.playSuccessChime()));
    })();
    return () => { alive = false; };
  }, [userId, questCount, preview]);

  const r = chest ? RARITY[chest.rarity] : null;
  return (
    <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-slate-950/90 px-6 text-center" role="dialog" aria-modal="true" aria-label="Coffre du jour">
      <div className="relative flex h-56 w-56 items-center justify-center">
        {r && <span className="konan-chest-rays absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${r.glow} 0%, transparent 68%)` }} aria-hidden="true" />}
        <span className={chest ? 'konan-chest-burst' : error ? '' : 'konan-chest-shake'}>
          <ChestIcon state={chest ? 'open' : 'ready'} size={130} tint={r || undefined} />
        </span>
      </div>
      {!chest && !error && <p className="mt-2 text-[15px] font-bold text-white/80">Ouverture du coffre…</p>}
      {error && (
        <>
          <p className="mt-2 max-w-xs text-[15px] font-bold text-white">{error}</p>
          <button type="button" onClick={onClose} className="mt-6 rounded-2xl bg-white px-8 py-3 text-[14px] font-black uppercase text-slate-900 cursor-pointer">Fermer</button>
        </>
      )}
      {chest && r && (
        <div className="konan-late-in" style={{ animationDelay: '0.35s' }}>
          <p className="text-[13px] font-black uppercase tracking-[0.2em]" style={{ color: r.lid }}>Coffre {r.label}</p>
          <p className="mt-2 flex items-center justify-center gap-2 text-[26px] font-black text-white">
            {chest.kind === 'gold' && <GoldCoinIcon size={30} />}
            {chestLine(chest)}
          </p>
          {chest.kind === 'skin' && <p className="mt-1 text-[14px] font-semibold text-white/80">Elle t’attend dans « Crée ton personnage ».</p>}
          <button
            type="button"
            onClick={() => { play(() => soundFX.playClick()); onClose(); }}
            className="mt-7 w-64 rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide text-white cursor-pointer"
            style={{ backgroundColor: r.color, boxShadow: `0 4px 0 ${r.color}99` }}
          >
            Super !
          </button>
        </div>
      )}
    </div>
  );
};

/** Carte « Quêtes du jour » de l'accueil. */
export const DailyQuestsCard: React.FC<TimetableProps & { onImportSchedule?: () => void }> = (props) => {
  const quests = useQuestProgress(props);
  if (!quests || !quests.length) return null;
  const noTimetable = props.classSlots.length < 3 && !importQuestPaid(props.userId);
  return (
    <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 pt-3.5 pb-3 dark:border-slate-800 dark:bg-slate-900" aria-label="Quêtes du jour">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[16px] font-black text-slate-900 dark:text-white">Quêtes du jour</h2>
        <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">Nouvelles chaque jour</span>
      </div>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {quests.map((q) => <QuestRow key={q.id} quest={q} />)}
      </ul>
      {noTimetable && props.onImportSchedule && (
        <button
          type="button"
          onClick={() => { play(() => soundFX.playClick()); props.onImportSchedule?.(); }}
          className="mb-2 flex w-full items-center gap-3 rounded-xl border-2 border-dashed border-sky-300 px-3 py-2.5 text-left dark:border-sky-700 cursor-pointer"
        >
          <CalendarPlus className="h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300" />
          <span className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">
            Importe ton emploi du temps : tes quêtes suivront tes cours de demain
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[12px] font-extrabold text-amber-700 dark:text-amber-300"><GoldCoinIcon size={18} />+{QUEST_REWARD_GOLD}</span>
        </button>
      )}
      <ChestRow userId={props.userId} quests={quests} />
    </section>
  );
};

/**
 * Écran « Quêtes du jour » après une leçon : les barres filent de ce que l'élève avait déjà vu jusqu'à
 * maintenant. Ne s'affiche que si une quête a avancé ; sinon il se ferme tout de suite.
 */
export const DailyQuestsRecap: React.FC<TimetableProps & { onClose: () => void }> = ({ onClose, ...props }) => {
  const quests = useQuestProgress(props);
  // Ce qui était déjà montré, lu une seule fois à l'ouverture
  const seenRef = useRef<Record<string, number> | null>(null);
  if (seenRef.current === null) seenRef.current = readQuestsSeen(props.userId);
  const seen = seenRef.current;
  const advanced = quests ? quests.some((q) => q.doneMin > (seen[q.id] || 0)) : null;
  const closedRef = useRef(false);

  useEffect(() => {
    if (advanced === false && !closedRef.current) { closedRef.current = true; onClose(); }
  }, [advanced, onClose]);

  const done = quests ? quests.filter((q) => q.completed).length : 0;
  const allNew = quests ? done === quests.length && quests.some((q) => (seen[q.id] || 0) < q.targetMin) : false;
  useEffect(() => {
    if (!allNew) return;
    const t = window.setTimeout(() => play(() => soundFX.playSuccessChime()), 1800);
    return () => window.clearTimeout(t);
  }, [allNew]);

  if (!quests || !advanced) return null;

  const close = () => {
    play(() => soundFX.playClick());
    markQuestsSeen(props.userId, quests);
    if (!closedRef.current) { closedRef.current = true; onClose(); }
  };

  return (
    <div className="fixed inset-0 z-[110] flex flex-col bg-white dark:bg-slate-950" role="dialog" aria-modal="true" aria-label="Quêtes du jour">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col overflow-y-auto px-5 pt-[max(2rem,env(safe-area-inset-top))]">
        <h1 className="text-center text-[26px] font-black tracking-tight text-slate-900 dark:text-white">Quêtes du jour</h1>
        <p className="mt-1 text-center text-[14px] font-semibold text-slate-500 dark:text-slate-400">
          {allNew ? 'Bravo ! Toutes tes quêtes du jour sont finies.' : 'Tes quêtes avancent. Continue comme ça !'}
        </p>
        <ul className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4 dark:divide-slate-800 dark:border-slate-800">
          {quests.map((q) => <QuestRow key={q.id} quest={q} fromMin={seen[q.id] || 0} animate />)}
        </ul>
        <div className="mt-3">
          <ChestRow userId={props.userId} quests={quests} />
        </div>
        <p className="mt-4 text-center text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
          {QUEST_REWARD_GOLD} pièces par quête finie, et un coffre quand les {quests.length} sont faites.
        </p>
      </div>
      <div className="mx-auto w-full max-w-xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
        <button
          type="button"
          onClick={close}
          className="w-full rounded-2xl bg-sky-500 py-3.5 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#0369a1] active:translate-y-[3px] active:shadow-[0_1px_0_#0369a1] cursor-pointer"
        >
          Continuer
        </button>
      </div>
    </div>
  );
};
