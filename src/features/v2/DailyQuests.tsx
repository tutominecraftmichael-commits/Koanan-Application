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
  targetClassDay,
  type QuestProgress,
} from '../../lib/dailyQuests';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { CANDLE_EVENT } from '../../lib/candle';
import { HOMEWORK_EVENT, homeworkPhrase, whenLabel } from '../../lib/homework';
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
    window.addEventListener(HOMEWORK_EVENT, refresh); // devoir noté : sa quête arrive tout de suite
    document.addEventListener('visibilitychange', refresh);
    const every = window.setInterval(refresh, 30_000); // passage à minuit
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      window.removeEventListener(QUEST_EVENT, refresh);
      window.removeEventListener(HOMEWORK_EVENT, refresh);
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
/** Couleurs d'un coffre : caisse, couvercle, ferrures (bandes, serrure), pierre de la serrure, contour. */
interface ChestLook { body: string; bodyDark: string; lid: string; lidDark: string; trim: string; trimDark: string; gem: string; outline: string }

const RARITY: Record<ChestRarity, { label: string; color: string; glow: string; light: string; look: ChestLook }> = {
  rare: {
    label: 'Rare', color: '#2563EB', glow: 'rgba(59,130,246,0.55)', light: '#93C5FD',
    look: { body: '#3B82F6', bodyDark: '#1D4ED8', lid: '#60A5FA', lidDark: '#2563EB', trim: '#F1F5F9', trimDark: '#94A3B8', gem: '#22D3EE', outline: '#172554' },
  },
  super_rare: {
    label: 'Super Rare', color: '#7C3AED', glow: 'rgba(139,92,246,0.6)', light: '#C4B5FD',
    look: { body: '#8B5CF6', bodyDark: '#5B21B6', lid: '#A78BFA', lidDark: '#6D28D9', trim: '#FDE68A', trimDark: '#C08A1E', gem: '#F0ABFC', outline: '#2E1065' },
  },
  epique: {
    label: 'Épique', color: '#DB2777', glow: 'rgba(236,72,153,0.6)', light: '#F9A8D4',
    look: { body: '#EC4899', bodyDark: '#9D174D', lid: '#F472B6', lidDark: '#BE185D', trim: '#FDE68A', trimDark: '#C08A1E', gem: '#A78BFA', outline: '#4A0420' },
  },
  legendaire: {
    label: 'Légendaire', color: '#D97706', glow: 'rgba(251,191,36,0.7)', light: '#FDE68A',
    look: { body: '#F59E0B', bodyDark: '#B45309', lid: '#FCD34D', lidDark: '#D97706', trim: '#FFFBEB', trimDark: '#E3B341', gem: '#EF4444', outline: '#5B2A06' },
  },
};
/** Coffre en bois à ferrures dorées (quête finie, pas encore ouvert) et coffre gris (quête pas finie). */
const WOOD_LOOK: ChestLook = { body: '#C67A3C', bodyDark: '#8A4A1C', lid: '#DD9450', lidDark: '#A2582A', trim: '#FCD34D', trimDark: '#B7791F', gem: '#38BDF8', outline: '#3F1F0A' };
const LOCKED_LOOK: ChestLook = { body: '#CBD5E1', bodyDark: '#94A3B8', lid: '#E2E8F0', lidDark: '#A9B6C7', trim: '#F1F5F9', trimDark: '#A3AEBD', gem: '#CBD5E1', outline: '#64748B' };
const RANK: Record<ChestRarity, number> = { rare: 0, super_rare: 1, epique: 2, legendaire: 3 };

/**
 * Coffre dessiné, façon dessin animé : caisse et couvercle bombé à gros contour, deux bandes de métal rivetées,
 * serrure avec une pierre précieuse, reflet de lumière. Ouvert : le couvercle saute en arrière et une lumière
 * sort de la caisse. `lidClassName` anime le couvercle (ouverture en plein écran).
 */
export const ChestIcon: React.FC<{ state: 'locked' | 'ready' | 'open'; size?: number; look?: ChestLook; lidClassName?: string }> = ({ state, size = 34, look, lidClassName }) => {
  const c = state === 'locked' ? LOCKED_LOOK : look || WOOD_LOOK;
  const id = React.useId().replace(/:/g, '');
  const lidPath = 'M12 58 V44 C12 25 32 15 60 15 C88 15 108 25 108 44 V58 Z';
  const open = state === 'open';
  return (
    <svg width={size} height={(size * 112) / 120} viewBox="0 0 120 112" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.body} /><stop offset="1" stopColor={c.bodyDark} /></linearGradient>
        <linearGradient id={`l${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.lid} /><stop offset="1" stopColor={c.lidDark} /></linearGradient>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.trim} /><stop offset="1" stopColor={c.trimDark} /></linearGradient>
        <radialGradient id={`g${id}`} cx="0.5" cy="0.7" r="0.6"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.45" stopColor={c.trim} stopOpacity="0.9" /><stop offset="1" stopColor={c.trim} stopOpacity="0" /></radialGradient>
        <clipPath id={`cb${id}`}><rect x="14" y="56" width="92" height="44" rx="7" /></clipPath>
        <clipPath id={`cl${id}`}><path d={lidPath} /></clipPath>
      </defs>
      {/* Ombre au sol */}
      <ellipse cx="60" cy="105" rx="46" ry="6" fill="#000" opacity="0.22" />
      {/* Ouvert : intérieur sombre et lumière qui jaillit */}
      {open && (
        <>
          <ellipse cx="60" cy="30" rx="58" ry="40" fill={`url(#g${id})`} opacity="0.95" />
          <rect x="16" y="49" width="88" height="14" rx="5" fill={c.outline} />
        </>
      )}
      {/* Caisse */}
      <rect x="14" y="56" width="92" height="44" rx="7" fill={`url(#b${id})`} />
      <g clipPath={`url(#cb${id})`}>
        <path d="M14 71 H106 M14 86 H106" stroke={c.bodyDark} strokeWidth="2.5" opacity="0.55" />
        <rect x="14" y="92" width="92" height="8" fill={c.outline} opacity="0.18" />
        <rect x="26" y="52" width="12" height="50" fill={`url(#t${id})`} />
        <rect x="82" y="52" width="12" height="50" fill={`url(#t${id})`} />
        <path d="M26 52 V102 M38 52 V102 M82 52 V102 M94 52 V102" stroke={c.outline} strokeWidth="1.5" opacity="0.35" />
        {[64, 93].map((y) => (
          <g key={y} fill={c.trimDark}>
            <circle cx="32" cy={y} r="2.2" />
            <circle cx="88" cy={y} r="2.2" />
          </g>
        ))}
      </g>
      <rect x="14" y="56" width="92" height="44" rx="7" fill="none" stroke={c.outline} strokeWidth="3.5" />
      {open && <rect x="51" y="58" width="18" height="11" rx="3" fill={`url(#t${id})`} stroke={c.outline} strokeWidth="2.5" />}
      {/* Couvercle (+ serrure, qui part avec lui) */}
      <g transform={open ? 'translate(-3 -30) rotate(-9 12 58)' : undefined}>
        <g className={lidClassName}>
          <path d={lidPath} fill={`url(#l${id})`} />
          <g clipPath={`url(#cl${id})`}>
            <rect x="26" y="10" width="12" height="50" fill={`url(#t${id})`} />
            <rect x="82" y="10" width="12" height="50" fill={`url(#t${id})`} />
            <path d="M26 10 V60 M38 10 V60 M82 10 V60 M94 10 V60" stroke={c.outline} strokeWidth="1.5" opacity="0.35" />
            <path d="M22 36 C26 26 38 21 52 20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.4" />
          </g>
          <path d={lidPath} fill="none" stroke={c.outline} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="10" y="51" width="100" height="10" rx="5" fill={`url(#t${id})`} stroke={c.outline} strokeWidth="3" />
          {!open && (
            <g>
              <rect x="46" y="46" width="28" height="32" rx="8" fill={`url(#t${id})`} stroke={c.outline} strokeWidth="3" />
              <path d="M60 50 L68 59 L60 68 L52 59 Z" fill={c.gem} stroke={c.outline} strokeWidth="2" strokeLinejoin="round" />
              <path d="M56.5 57 L60 53 L62.5 55.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.85" />
              <path d="M60 71 v4" stroke={c.outline} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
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
        <ChestIcon state="open" size={34} look={r.look} />
        <span className="mt-0.5 whitespace-nowrap text-[10px] font-black" style={{ color: r.color }}>{opened.kind === 'gold' ? `+${opened.gold}` : opened.kind === 'energy' ? '⚡' : 'Tenue'}</span>
        {overlay}
      </span>
    );
  }
  if (!done) {
    return (
      <span className="flex w-12 shrink-0 justify-center opacity-90" aria-label="Coffre à gagner">
        <ChestIcon state="locked" size={36} />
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
        <span className="konan-chest-wiggle"><ChestIcon state="ready" size={40} /></span>
        <span className="mt-0.5 whitespace-nowrap text-[10px] font-black uppercase text-amber-700 dark:text-amber-300">Ouvrir</span>
      </button>
      {overlay}
    </>
  );
};

/** Une quête : matière, barre, mini-leçons faites et coffre. `from` : nombre déjà montré (la barre part de là). */
/** « Tu as cours demain », « Matière peu travaillée », « Devoir jeudi ». */
function reasonText(quest: QuestProgress): string {
  if (quest.reason === 'devoir' && quest.homework) {
    const when = whenLabel(quest.homework.date);
    const kind = quest.homework.kind === 'interro' ? 'Interro' : quest.homework.kind === 'examen' ? 'Examen' : 'Devoir';
    return `${kind} ${when.toLowerCase()}`;
  }
  if (quest.reason === 'cours') return targetClassDay(localYmd()) === 0 && new Date().getDay() !== 0 ? 'Tu as cours lundi' : 'Tu as cours demain';
  return 'Matière peu travaillée';
}

/** Titre de la quête : « Fais 5 mini-leçons de Maths » ou « Prépare ton devoir de Maths ». */
function questTitle(quest: QuestProgress): string {
  if (quest.reason === 'devoir' && quest.homework) {
    const phrase = homeworkPhrase({ kind: quest.homework.kind }, quest.title);
    return `Prépare ${phrase}`;
  }
  return `Fais ${quest.target} mini-leçon${quest.target > 1 ? 's' : ''} de ${quest.title}`;
}

const QuestRow: React.FC<{ userId: string; quest: QuestProgress; from?: number; animate?: boolean; /** Toucher la quête ouvre la matière, ou la page du devoir */ onOpen?: (quest: QuestProgress) => void; showReason?: boolean }> = ({ userId, quest, from, animate, onOpen, showReason }) => {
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
  const isHomework = quest.reason === 'devoir' && Boolean(quest.homework);
  const open = onOpen ? () => { play(() => soundFX.playClick()); onOpen(quest); } : undefined;

  return (
    <li className="flex items-center gap-3 py-3">
      {open ? (
        <button type="button" onClick={open} aria-label={`Commencer ${quest.title}`} className="shrink-0 cursor-pointer">
          <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />
        </button>
      ) : <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />}
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-extrabold leading-tight text-slate-900 dark:text-white">
          {open ? (
            <button type="button" onClick={open} className="text-left cursor-pointer hover:underline">{questTitle(quest)}</button>
          ) : questTitle(quest)}
        </p>
        {/* Quête d'un devoir : sa date et ses mini-leçons toujours visibles (accueil compris) */}
        {(showReason || isHomework) && (
          <p className={`mt-0.5 text-[11.5px] font-bold ${isHomework ? 'text-orange-600 dark:text-orange-400' : 'text-slate-500 dark:text-slate-400'}`}>
            {reasonText(quest)}{isHomework && ` · ${quest.target} mini-leçons`}
            {open && !quest.completed && <> · <button type="button" onClick={open} className="font-extrabold text-sky-700 dark:text-sky-300 cursor-pointer">{isHomework ? 'Réviser' : 'Commencer'} ›</button></>}
          </p>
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
 * Ouverture d'un coffre en plein écran (comme Brawl Stars) : l'élève touche le coffre 3 fois TOUT DE SUITE
 * (le serveur tire le contenu en arrière-plan). À chaque touche il saute avec un « boum » ; quand il monte de
 * rareté (Rare → Super Rare → Épique → Légendaire) : éclair, étincelles et son qui monte. Après la 3e touche,
 * le couvercle saute, la lumière jaillit et la récompense apparaît.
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
  const [taps, setTaps] = useState(previewTaps || 0); // touches faites
  const [landed, setLanded] = useState(previewTaps || 0); // touches dont le saut est retombé
  const [shown, setShown] = useState(0); // touche dont la rareté est affichée
  const [burst, setBurst] = useState(0); // éclair + étincelles à chaque montée de rareté
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState('');
  const landedRef = useRef(landed);
  landedRef.current = landed;
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const { subjectKey, target } = quest;

  // Le serveur tire le contenu EN ARRIÈRE-PLAN : l'élève peut toucher le coffre tout de suite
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
      // Touches déjà faites avant la réponse : elles sont restées « Rare », la suite monte jusqu'au vrai coffre
      const k = landedRef.current;
      const full = chestTapPath(r.chest.rarity);
      setPath(k >= TAPS ? ['rare', 'rare', 'rare', r.chest.rarity] : full.map((x, i) => (i <= k ? 'rare' : x)));
    })();
    return () => { alive = false; };
  }, [userId, subjectKey, target, preview]);

  // Le coffre retombe : on montre sa (nouvelle) rareté ; à la 3e touche, il s'ouvre
  useEffect(() => {
    if (!path || landed <= shown || revealed) return;
    const prev = path[shown];
    const now = path[landed];
    setShown(landed);
    const up = RANK[now] > RANK[prev];
    if (up) {
      setBurst((b) => b + 1);
      play(() => soundFX.playChestUpgrade(RANK[now]));
      try { navigator.vibrate?.([30, 40, 60]); } catch { /* pas de vibreur */ }
    }
    if (landed >= TAPS) {
      later(() => {
        setRevealed(true);
        play(() => soundFX.playChestOpen(RANK[now]));
        try { navigator.vibrate?.(80); } catch { /* pas de vibreur */ }
      }, up ? 700 : 260);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, landed]);

  const current: ChestRarity = path ? path[Math.min(shown, TAPS)] : 'rare';
  const r = RARITY[current];
  const waiting = taps >= TAPS && !revealed && !error; // 3 touches faites, réponse du serveur pas encore là

  const tap = () => {
    if (taps >= TAPS || revealed || error) return;
    const next = taps + 1;
    setTaps(next);
    play(() => soundFX.playChestTap(next));
    try { navigator.vibrate?.(25); } catch { /* pas de vibreur */ }
    later(() => setLanded(next), 300); // le coffre retombe au milieu du saut
  };

  const close = () => {
    play(() => soundFX.playClick());
    window.dispatchEvent(new Event(QUEST_EVENT));
    onClose();
  };

  const sparks = useMemo(() => Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
    const d = 110 + (i % 3) * 30;
    return { dx: Math.round(Math.cos(a) * d), dy: Math.round(Math.sin(a) * d), s: 6 + (i % 3) * 3, delay: (i % 4) * 0.03 };
  }), []);

  return (
    <div
      className="fixed inset-0 z-[120] flex select-none flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{ background: `radial-gradient(circle at 50% 42%, ${r.color}55 0%, #0B1020 58%)`, transition: 'background 0.4s' }}
      role="dialog"
      aria-modal="true"
      aria-label="Coffre de quête"
    >
      {/* Éclair blanc quand le coffre monte de rareté */}
      {burst > 0 && <span key={`f${burst}`} className="konan-chest-flash pointer-events-none absolute inset-0 bg-white" aria-hidden="true" />}

      {/* Rareté actuelle : grosse étiquette qui rebondit à chaque montée */}
      {!error && (
        <div key={`r${current}`} className="konan-rarity-pop mb-2 rounded-full px-5 py-1.5 text-[16px] font-black uppercase tracking-[0.16em] text-white shadow-lg" style={{ backgroundColor: r.color, boxShadow: `0 4px 0 ${r.look.outline}` }}>
          Coffre {r.label}
        </div>
      )}

      <button
        type="button"
        onClick={tap}
        disabled={taps >= TAPS || revealed || !!error}
        className="relative flex h-72 w-72 items-center justify-center rounded-full outline-none cursor-pointer disabled:cursor-default touch-manipulation"
        aria-label={revealed ? 'Coffre ouvert' : `Toucher le coffre (encore ${TAPS - taps} fois)`}
      >
        {/* Rayons de lumière qui tournent derrière le coffre (forts à l'ouverture) */}
        <span
          className={`konan-chest-spin pointer-events-none absolute -inset-16 rounded-full ${revealed ? 'opacity-100' : 'opacity-40'}`}
          style={{
            background: `repeating-conic-gradient(from 0deg, ${r.light}66 0deg 9deg, transparent 9deg 24deg)`,
            WebkitMaskImage: 'radial-gradient(circle, #000 20%, transparent 68%)',
            maskImage: 'radial-gradient(circle, #000 20%, transparent 68%)',
            transition: 'opacity 0.4s',
          }}
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute inset-6 rounded-full" style={{ background: `radial-gradient(circle, ${r.glow} 0%, transparent 70%)` }} aria-hidden="true" />
        {/* Anneau + étincelles : montée de rareté et ouverture */}
        {burst > 0 && <span key={`u${burst}`} className="konan-chest-ring pointer-events-none absolute inset-10 rounded-full border-[7px]" style={{ borderColor: r.light }} aria-hidden="true" />}
        {(burst > 0 || revealed) && (
          <span key={`s${burst}-${revealed ? 1 : 0}`} className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
            {sparks.map((p, i) => (
              <span
                key={i}
                className="konan-chest-spark absolute rounded-full"
                style={{
                  width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2,
                  backgroundColor: [r.light, r.look.trim, r.look.gem, '#FFFFFF'][i % 4],
                  animationDelay: `${p.delay}s`,
                  ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px`,
                } as React.CSSProperties}
              />
            ))}
          </span>
        )}
        <span
          key={revealed ? 'open' : `t${taps}`}
          className={`relative z-10 ${revealed ? 'konan-chest-open' : waiting ? 'konan-chest-shake' : taps > 0 ? 'konan-chest-hop' : 'konan-chest-idle'}`}
        >
          <ChestIcon state={revealed ? 'open' : 'ready'} size={170} look={r.look} lidClassName={revealed ? 'konan-lid-pop' : undefined} />
        </span>
      </button>

      {!revealed && !error && (
        <div className="mt-1 h-16">
          <p className="konan-tap-hint text-[19px] font-black text-white">{waiting ? 'Ouverture…' : taps === 0 ? 'Touche le coffre !' : 'Encore !'}</p>
          <div className="mt-3 flex justify-center gap-2.5" aria-hidden="true">
            {Array.from({ length: TAPS }, (_, i) => (
              <span key={i} className={`h-3.5 w-3.5 rounded-full transition-all ${i < taps ? 'scale-110' : ''}`} style={{ backgroundColor: i < taps ? r.light : 'rgba(255,255,255,0.22)' }} />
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
      {revealed && chest && (
        <div className="konan-reward-pop -mt-2">
          <div className="mx-auto inline-flex items-center gap-2.5 rounded-2xl bg-white/10 px-5 py-3 ring-2 ring-white/20 backdrop-blur-sm">
            {chest.kind === 'gold' && <GoldCoinIcon size={36} />}
            <span className="text-[26px] font-black text-white">{chestLine(chest)}</span>
          </div>
          {chest.kind === 'skin' && <p className="mt-2 text-[14px] font-semibold text-white/80">Elle t’attend dans « Crée ton personnage ».</p>}
          <button
            type="button"
            onClick={close}
            className="mt-7 block w-64 mx-auto rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide text-white cursor-pointer active:translate-y-[3px]"
            style={{ backgroundColor: r.color, boxShadow: `0 4px 0 ${r.look.outline}` }}
          >
            Super !
          </button>
        </div>
      )}
    </div>
  );
};

/** Les quêtes du jour seules (EDT : « Ce soir, prépare demain »), chaque quête ouvre sa matière. */
export const DailyQuestsList: React.FC<TimetableProps & { onOpenQuest?: (quest: QuestProgress) => void }> = ({ onOpenQuest, ...props }) => {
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
export const DailyQuestsCard: React.FC<TimetableProps & { onImportSchedule?: () => void; /** Quête d'un devoir : ouvre la page du devoir */ onOpenHomework?: (subjectKey: string, homeworkId: string) => void }> = (props) => {
  const quests = useQuestProgress(props);
  if (!quests || !quests.length) return null;
  const { onOpenHomework } = props;
  const openHomework = onOpenHomework ? (q: QuestProgress) => { if (q.homework) onOpenHomework(q.subjectKey, q.homework.id); } : undefined;
  const noTimetable = props.classSlots.length < 3 && !importQuestPaid(props.userId);
  return (
    <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 pt-3.5 pb-3 dark:border-slate-800 dark:bg-slate-900" aria-label="Quêtes du jour">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[16px] font-black text-slate-900 dark:text-white">Quêtes du jour</h2>
        <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">Un coffre par quête</span>
      </div>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {quests.map((q) => <QuestRow key={q.id} userId={props.userId} quest={q} onOpen={q.homework ? openHomework : undefined} />)}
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
  const [openingKey, setOpeningKey] = useState<string | null>(null);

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

  // Coffres gagnés pas encore ouverts : le bouton du bas les ouvre un par un avant de proposer « Continuer »
  const opened = openedQuestChests(props.userId);
  const pending = quests.filter((q) => q.completed && !opened[q.subjectKey]);
  const toOpen = quests.find((q) => q.subjectKey === openingKey);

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
        {pending.length > 0 ? (
          <button
            type="button"
            onClick={() => { play(() => soundFX.playClick()); setOpeningKey(pending[0].subjectKey); }}
            className="konan-open-cta w-full rounded-2xl bg-amber-400 py-3.5 text-[15px] font-black uppercase tracking-wide text-amber-950 shadow-[0_4px_0_#b45309] active:translate-y-[3px] active:shadow-[0_1px_0_#b45309] cursor-pointer"
          >
            {pending.length > 1 ? `Ouvrir les coffres (${pending.length})` : 'Ouvrir le coffre'}
          </button>
        ) : (
          <button
            type="button"
            onClick={close}
            className="w-full rounded-2xl bg-sky-500 py-3.5 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#0369a1] active:translate-y-[3px] active:shadow-[0_1px_0_#0369a1] cursor-pointer"
          >
            Continuer
          </button>
        )}
        {pending.length > 0 && (
          <button type="button" onClick={close} className="mt-2 w-full py-2 text-[13px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400 cursor-pointer">
            Plus tard
          </button>
        )}
      </div>
      {toOpen && <ChestOpening userId={props.userId} quest={toOpen} onClose={() => setOpeningKey(null)} />}
    </div>
  );
};
