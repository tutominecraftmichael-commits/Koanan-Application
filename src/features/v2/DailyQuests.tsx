import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import {
  CHEST_EVENT,
  chestTapPath,
  claimImportReward,
  getDailyQuests,
  GOLD_EVENT,
  IMPORT_QUEST_GOLD,
  importQuestPaid,
  markQuestsSeen,
  openedQuestChests,
  QUEST_EVENT,
  questProgress,
  readQuestsSeen,
  rememberQuestChest,
  type ChestRarity,
  type ChestResult,
  type QuestProgress,
} from '../../lib/dailyQuests';
import { CANDLE_EVENT } from '../../lib/candle';
import { soundFX } from '../../lib/audioEffects';
import { GoldCoinIcon } from '../gamification/GoldCoin';
import { ALL_AVATAR_ITEMS } from '../../lib/avatar/avatarCatalog';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';

/**
 * Quêtes du jour (fondateur, 2026-12-08, comme Duolingo) : 3 quêtes « Fais N mini-leçons de <matière> », une barre
 * par quête qui avance à chaque mini-leçon terminée, et un coffre à côté de chaque quête.
 * Quête finie : on touche le coffre 3 fois, il tourne et peut monter de rareté à chaque touche (comme
 * Brawl Stars), puis s'ouvre. Carte sur l'accueil, et écran « Quêtes du jour » après chaque leçon.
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
    const every = window.setInterval(refresh, 30_000); // passage à minuit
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
  // Emploi du temps importé : le serveur verse les 20 pièces (une seule fois)
  const hasTimetable = classSlots.length >= 3;
  useEffect(() => {
    if (hasTimetable) void claimImportReward(userId);
  }, [userId, hasTimetable]);
  return progress;
}

// ---------------------------------------------------------------------------
// Coffres (un par quête, contenu tiré par le serveur : Rare, Super Rare, Épique, Légendaire)
// ---------------------------------------------------------------------------
const RARITY: Record<ChestRarity, { label: string; color: string; glow: string; lid: string }> = {
  rare: { label: 'Rare', color: '#2563EB', glow: 'rgba(37,99,235,0.35)', lid: '#60A5FA' },
  super_rare: { label: 'Super Rare', color: '#7C3AED', glow: 'rgba(124,58,237,0.38)', lid: '#A78BFA' },
  epique: { label: 'Épique', color: '#DB2777', glow: 'rgba(219,39,119,0.4)', lid: '#F472B6' },
  legendaire: { label: 'Légendaire', color: '#D97706', glow: 'rgba(245,158,11,0.5)', lid: '#FCD34D' },
};

/** Coffre dessiné : fermé (gris si la quête n'est pas finie) ou ouvert (couvercle levé), aux couleurs de la rareté. */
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
    </svg>
  );
};

/** Ce que contient un coffre, en une ligne. */
function chestLine(chest: ChestResult): string {
  if (chest.kind === 'gold') return `+${chest.gold} pièces`;
  if (chest.kind === 'energy') return chest.energy === 'full' ? 'Énergie pleine ⚡' : `+${chest.energy} ⚡ d’énergie`;
  return `Tenue : ${ALL_AVATAR_ITEMS[chest.itemId || '']?.label || 'nouvelle tenue'}`;
}

/**
 * Coffre à droite d'une quête : gris tant que la quête n'est pas finie, doré et qui se dandine quand il
 * attend d'être ouvert (on le touche pour l'ouvrir), ouvert aux couleurs de sa rareté ensuite.
 */
const QuestChest: React.FC<{ userId: string; quest: QuestProgress; done: boolean; pop?: boolean }> = ({ userId, quest, done, pop }) => {
  const [opening, setOpening] = useState(false);
  const opened = openedQuestChests(userId)[quest.subjectKey];
  // Pendant l'ouverture, le coffre est déjà noté « ouvert » : on garde l'écran d'ouverture affiché
  const overlay = opening && <ChestOpening userId={userId} quest={quest} onClose={() => setOpening(false)} />;
  if (opened) {
    const r = RARITY[opened.rarity];
    return (
      <span className="flex w-12 shrink-0 flex-col items-center" title={`Coffre ${r.label} : ${chestLine(opened)}`}>
        <ChestIcon state="open" size={30} tint={r} />
        <span className="mt-0.5 whitespace-nowrap text-[10px] font-black" style={{ color: r.color }}>{opened.kind === 'gold' ? `+${opened.gold}` : opened.kind === 'energy' ? '⚡' : 'Tenue'}</span>
        {overlay}
      </span>
    );
  }
  if (!done) {
    return (
      <span className="flex w-12 shrink-0 justify-center opacity-90" aria-label="Coffre à gagner">
        <ChestIcon state="locked" size={32} />
      </span>
    );
  }
  return (
    <>
      <button
        type="button"
        onClick={() => { play(() => soundFX.playClick()); setOpening(true); }}
        className={`flex w-12 shrink-0 flex-col items-center cursor-pointer ${pop ? 'konan-quest-pop' : ''}`}
        aria-label="Ouvrir le coffre de la quête"
      >
        <span className="konan-chest-wiggle"><ChestIcon state="ready" size={34} /></span>
        <span className="mt-0.5 whitespace-nowrap text-[10px] font-black uppercase text-amber-700 dark:text-amber-300">Ouvrir</span>
      </button>
      {overlay}
    </>
  );
};

/** Une quête : matière, barre, mini-leçons faites et coffre. `from` : nombre déjà montré (la barre part de là). */
const QuestRow: React.FC<{ userId: string; quest: QuestProgress; from?: number; animate?: boolean; /** EDT : toucher la quête ouvre la matière */ onOpen?: (subjectKey: string) => void; showReason?: boolean }> = ({ userId, quest, from, animate, onOpen, showReason }) => {
  const start = animate && from !== undefined ? Math.min(from, quest.done) : quest.done;
  const [shown, setShown] = useState(start);
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    if (!animate || start === quest.done) { setShown(quest.done); return; }
    // La barre file de l'ancien au nouveau (1,2 s), le compteur avance avec elle
    const t0 = performance.now() + 450;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / 1200));
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (quest.done - start) * eased));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (quest.completed) { setPopped(true); play(() => soundFX.playCheckmarkPop()); }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animate, start, quest.done, quest.completed]);
  const percent = Math.min(100, Math.round((100 * shown) / quest.target));
  const doneNow = animate ? popped || (quest.completed && start >= quest.target) : quest.completed;

  return (
    <li className="flex items-center gap-3 py-3">
      {onOpen ? (
        <button type="button" onClick={() => { play(() => soundFX.playClick()); onOpen(quest.subjectKey); }} aria-label={`Commencer ${quest.title}`} className="shrink-0 cursor-pointer">
          <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />
        </button>
      ) : <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />}
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-extrabold leading-tight text-slate-900 dark:text-white">
          {onOpen ? (
            <button type="button" onClick={() => { play(() => soundFX.playClick()); onOpen(quest.subjectKey); }} className="text-left cursor-pointer hover:underline">
              Fais {quest.target} mini-leçon{quest.target > 1 ? 's' : ''} de {quest.title}
            </button>
          ) : <>Fais {quest.target} mini-leçon{quest.target > 1 ? 's' : ''} de {quest.title}</>}
        </p>
        {showReason && (
          <p className="mt-0.5 text-[11.5px] font-bold text-slate-500 dark:text-slate-400">{quest.reason === 'cours' ? 'Tu as cours demain' : 'Matière peu travaillée'}{onOpen && !quest.completed && <> · <button type="button" onClick={() => { play(() => soundFX.playClick()); onOpen(quest.subjectKey); }} className="font-extrabold text-sky-700 dark:text-sky-300 cursor-pointer">Commencer ›</button></>}</p>
        )}
        <div className="mt-1.5 flex items-center gap-2">
          <div className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={quest.target} aria-valuenow={shown}>
            {/* Remplissage à pleine hauteur (le reflet est posé par-dessus, sans marge qui décale la barre) */}
            {shown > 0 && (
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `max(${percent}%, 14px)`, backgroundColor: quest.color }}>
                <div className="absolute inset-x-1.5 top-[3px] h-[3px] rounded-full bg-white/35" />
              </div>
            )}
          </div>
          <span className="min-w-[36px] shrink-0 whitespace-nowrap text-right text-[13px] font-extrabold tabular-nums text-slate-500 dark:text-slate-400">
            {shown} / {quest.target}
          </span>
        </div>
      </div>
      <QuestChest userId={userId} quest={quest} done={doneNow} pop={animate && popped} />
    </li>
  );
};

const TAPS = 3;

/**
 * Ouverture d'un coffre en plein écran (comme Brawl Stars) : le serveur tire le contenu, puis l'élève
 * touche le coffre 3 fois. À chaque touche il saute et tourne, et peut monter de rareté (Rare → Super Rare
 * → Épique → Légendaire). Après la 3e touche il s'ouvre et montre ce qu'il contient.
 */
export const ChestOpening: React.FC<{
  userId: string;
  quest: Pick<QuestProgress, 'subjectKey' | 'target'>;
  onClose: () => void;
  /** Aperçu sans serveur (tests visuels) ; `previewTaps` : nombre de touches déjà faites */
  preview?: ChestResult;
  previewTaps?: number;
}> = ({ userId, quest, onClose, preview, previewTaps }) => {
  const [chest, setChest] = useState<ChestResult | null>(null);
  const [path, setPath] = useState<ChestRarity[] | null>(null);
  const [taps, setTaps] = useState(previewTaps || 0);
  const [error, setError] = useState('');
  const { subjectKey, target } = quest;

  useEffect(() => {
    let alive = true;
    (async () => {
      const r = preview
        ? { chest: preview, alreadyOpened: true, gold: undefined as number | undefined, error: undefined as string | undefined }
        : await (await import('../../services/friendsApi')).openQuestChest(subjectKey, target);
      if (!alive) return;
      if (!r.chest) {
        setError(r.error === 'NOT_ENOUGH'
          ? 'Ta dernière mini-leçon est encore en vérification. Réessaie dans un instant.'
          : r.error === 'DAILY_LIMIT' ? 'Tu as déjà ouvert tes 3 coffres aujourd’hui.' : 'Pas de connexion : ton coffre t’attend, réessaie tout à l’heure.');
        return;
      }
      // Le contenu est donné tout de suite par le serveur : on le note pour ne jamais le perdre
      if (!preview) {
        rememberQuestChest(userId, subjectKey, r.chest);
        if (typeof r.gold === 'number') window.dispatchEvent(new CustomEvent(GOLD_EVENT, { detail: { gold: r.gold } }));
        if (!r.alreadyOpened) window.dispatchEvent(new CustomEvent(CHEST_EVENT, { detail: { chest: r.chest } }));
      }
      setChest(r.chest);
      setPath(chestTapPath(r.chest.rarity));
    })();
    return () => { alive = false; };
  }, [userId, subjectKey, target, preview]);

  const opened = taps >= TAPS && !!chest;
  const current = path ? path[Math.min(taps, TAPS)] : 'rare';
  const upgraded = taps > 0 && !!path && path[taps] !== path[taps - 1];
  const r = RARITY[current];

  useEffect(() => {
    if (!opened || !chest) return;
    play(() => (chest.rarity === 'epique' || chest.rarity === 'legendaire' ? soundFX.playCelebrationFanfare() : soundFX.playSuccessChime()));
  }, [opened, chest]);

  const tap = () => {
    if (!path || opened) return;
    const next = taps + 1;
    setTaps(next);
    const up = path[next] !== path[next - 1];
    play(() => (next >= TAPS ? soundFX.playCorrect() : up ? soundFX.playCorrectCombo(next + 1) : soundFX.playClick()));
  };

  const close = () => {
    play(() => soundFX.playClick());
    window.dispatchEvent(new Event(QUEST_EVENT));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex select-none flex-col items-center justify-center bg-slate-950/90 px-6 text-center" role="dialog" aria-modal="true" aria-label="Coffre de quête">
      {/* Rareté actuelle : change de couleur et rebondit quand le coffre monte */}
      {!error && (
        <p key={`r${current}`} className="konan-rarity-pop text-[15px] font-black uppercase tracking-[0.2em]" style={{ color: path ? r.lid : '#94A3B8' }}>
          {path ? `Coffre ${r.label}` : 'Coffre'}
        </p>
      )}
      <button
        type="button"
        onClick={tap}
        disabled={!path || opened}
        className="relative mt-3 flex h-56 w-56 items-center justify-center rounded-full outline-none cursor-pointer disabled:cursor-default"
        aria-label={opened ? 'Coffre ouvert' : `Toucher le coffre (${TAPS - taps} fois)`}
      >
        {path && (
          <span
            key={`g${current}`}
            className={`absolute inset-0 rounded-full ${opened ? 'konan-chest-rays' : ''}`}
            style={{ background: `radial-gradient(circle, ${r.glow} 0%, transparent 68%)`, transition: 'background 0.3s' }}
            aria-hidden="true"
          />
        )}
        {upgraded && !opened && <span key={`u${taps}`} className="konan-chest-ring absolute inset-6 rounded-full border-[6px]" style={{ borderColor: r.lid }} aria-hidden="true" />}
        <span key={`t${taps}`} className={opened ? 'konan-chest-burst' : taps > 0 ? 'konan-chest-tap' : path ? 'konan-chest-wiggle' : error ? '' : 'konan-chest-shake'}>
          <ChestIcon state={opened ? 'open' : 'ready'} size={130} tint={path ? r : undefined} />
        </span>
      </button>

      {!path && !error && <p className="mt-2 text-[15px] font-bold text-white/80">Préparation du coffre…</p>}
      {path && !opened && (
        <div className="mt-2">
          <p className="text-[17px] font-black text-white">Touche le coffre !</p>
          <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
            {Array.from({ length: TAPS }, (_, i) => (
              <span key={i} className="h-3 w-3 rounded-full transition-colors" style={{ backgroundColor: i < taps ? r.lid : 'rgba(255,255,255,0.25)' }} />
            ))}
          </div>
        </div>
      )}
      {error && (
        <>
          <p className="mt-2 max-w-xs text-[15px] font-bold text-white">{error}</p>
          <button type="button" onClick={onClose} className="mt-6 rounded-2xl bg-white px-8 py-3 text-[14px] font-black uppercase text-slate-900 cursor-pointer">Fermer</button>
        </>
      )}
      {opened && chest && (
        <div className="konan-late-in" style={{ animationDelay: '0.35s' }}>
          <p className="mt-1 flex items-center justify-center gap-2 text-[26px] font-black text-white">
            {chest.kind === 'gold' && <GoldCoinIcon size={30} />}
            {chestLine(chest)}
          </p>
          {chest.kind === 'skin' && <p className="mt-1 text-[14px] font-semibold text-white/80">Elle t’attend dans « Crée ton personnage ».</p>}
          <button
            type="button"
            onClick={close}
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

/** Les quêtes du jour seules (EDT : « Ce soir, prépare demain »), chaque quête ouvre sa matière. */
export const DailyQuestsList: React.FC<TimetableProps & { onOpenQuest?: (subjectKey: string) => void }> = ({ onOpenQuest, ...props }) => {
  const quests = useQuestProgress(props);
  if (!quests) return <div className="h-40 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" aria-hidden="true" />;
  if (!quests.length) return null;
  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {quests.map((q) => <QuestRow key={q.id} userId={props.userId} quest={q} onOpen={onOpenQuest} showReason />)}
    </ul>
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
        <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">Un coffre par quête</span>
      </div>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {quests.map((q) => <QuestRow key={q.id} userId={props.userId} quest={q} />)}
      </ul>
      {noTimetable && props.onImportSchedule && (
        <button
          type="button"
          onClick={() => { play(() => soundFX.playClick()); props.onImportSchedule?.(); }}
          className="mb-1 flex w-full items-center gap-3 rounded-xl border-2 border-dashed border-sky-300 px-3 py-2.5 text-left dark:border-sky-700 cursor-pointer"
        >
          <CalendarPlus className="h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300" />
          <span className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">
            Importe ton emploi du temps : tes quêtes suivront tes cours de demain
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[12px] font-extrabold text-amber-700 dark:text-amber-300"><GoldCoinIcon size={18} />+{IMPORT_QUEST_GOLD}</span>
        </button>
      )}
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
  const advanced = quests ? quests.some((q) => q.done > (seen[q.id] || 0)) : null;
  const closedRef = useRef(false);

  useEffect(() => {
    if (advanced === false && !closedRef.current) { closedRef.current = true; onClose(); }
  }, [advanced, onClose]);

  const done = quests ? quests.filter((q) => q.completed).length : 0;
  const allNew = quests ? done === quests.length && quests.some((q) => (seen[q.id] || 0) < q.target) : false;
  const newChest = quests ? quests.some((q) => q.completed && (seen[q.id] || 0) < q.target) : false;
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
          {allNew ? 'Bravo ! Toutes tes quêtes du jour sont finies.' : newChest ? 'Quête finie ! Ton coffre t’attend.' : 'Tes quêtes avancent. Continue comme ça !'}
        </p>
        <ul className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4 dark:divide-slate-800 dark:border-slate-800">
          {quests.map((q) => <QuestRow key={q.id} userId={props.userId} quest={q} from={seen[q.id] || 0} animate />)}
        </ul>
        <p className="mt-4 text-center text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
          Chaque quête finie te donne un coffre. Touche-le 3 fois : il peut devenir Super Rare, Épique ou même Légendaire !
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
