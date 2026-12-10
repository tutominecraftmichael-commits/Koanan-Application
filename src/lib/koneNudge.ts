/**
 * KONAN V2 — lot F : KONÉ relance une matière délaissée.
 *
 * Spécification du fondateur (2026-12-05) : détecter un gros écart de progression entre matières
 * (ex. une matière > 60 % et une autre < 15 %), au plus une fois tous les 2-3 jours, et faire
 * apparaître KONÉ dans une bulle amicale et taquine avec deux boutons :
 * « Lancer 1 mini-leçon de <matière> » et « Plus tard ».
 *
 * Seuils retenus : la matière en tête ≥ 30 % (60 % n'arriverait qu'en fin d'année, le % couvrant
 * tout le programme), la matière délaissée < 15 %, et au moins 25 points d'écart.
 */
import type { StemSubCategory } from './curriculum/types';
import type { PointNode } from './curriculum/mastery';

export interface NudgeCard {
  key: string;
  title: string;
  percent: number;
  started: boolean;
  next: { pointId: string; volet: StemSubCategory } | null;
  tracks: { volet: StemSubCategory; positioned: boolean; chapters: { points: PointNode[] }[] }[];
}

export interface KoneNudge {
  leaderKey: string;
  leaderTitle: string;
  leaderPercent: number;
  laggardKey: string;
  laggardTitle: string;
  laggardPercent: number;
  message: string;
}

export const LEADER_MIN = 30;
export const LAGGARD_MAX = 15; // strictement en dessous
export const MIN_GAP = 25;
/** Délai entre deux apparitions : 60 h (« tous les 2-3 jours »). */
export const COOLDOWN_MS = 60 * 3600 * 1000;

const DAY = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** La paire (matière en tête, matière délaissée) qui justifie une relance, sinon null. */
export function findNeglectedPair<T extends NudgeCard>(cards: T[]): { leader: T; laggard: T } | null {
  if (cards.length < 2) return null;
  const leader = cards.reduce((a, b) => (b.percent > a.percent ? b : a));
  if (leader.percent < LEADER_MIN) return null;
  // La plus délaissée : le plus petit % ; à égalité, l'ordre des cartes (celui du bulletin)
  const laggard = cards
    .filter((c) => c.key !== leader.key && c.percent < LAGGARD_MAX && leader.percent - c.percent >= MIN_GAP)
    .reduce<T | null>((a, b) => (a === null || b.percent < a.percent ? b : a), null);
  return laggard ? { leader, laggard } : null;
}

/** Phrases de KONÉ (taquin, jamais culpabilisant). Choisie selon le jour. */
export function nudgeMessage(firstName: string, leader: NudgeCard, laggard: NudgeCard, now = Date.now()): string {
  const hey = firstName ? `Hé ${firstName}` : 'Hé toi';
  const variants = [
    `${hey}, tu es à ${leader.percent} % en ${leader.title} mais seulement ${laggard.percent} % en ${laggard.title}… on fait comment ?`,
    `${leader.percent} % en ${leader.title}, ${laggard.percent} % en ${laggard.title}… on dirait que tu as un peu oublié ${laggard.title}, non ?`,
    `Tu cartonnes en ${leader.title} (${leader.percent} %) ! Mais ${laggard.title} t'attend toujours à ${laggard.percent} %… juste une mini-leçon ?`,
  ];
  const day = Math.floor(now / 86400000);
  return variants[day % variants.length];
}

/** La mini-leçon à lancer : la prochaine nouvelle, sinon celle au plus faible score. null = « prof » à demander. */
export function nudgeTargetPoint(card: NudgeCard): { pointId: string; volet: StemSubCategory } | null {
  if (card.next) return { pointId: card.next.pointId, volet: card.next.volet };
  let best: { pointId: string; volet: StemSubCategory; score: number } | null = null;
  for (const t of card.tracks) {
    if (!t.positioned) continue;
    for (const ch of t.chapters) {
      for (const p of ch.points) {
        if (p.status === 'locked') continue;
        const s = p.score ?? 0;
        if (!best || s < best.score) best = { pointId: p.id, volet: t.volet, score: s };
      }
    }
  }
  return best ? { pointId: best.pointId, volet: best.volet } : null;
}

// ---------- Mémoire : quand KONÉ est apparu, et si l'élève a répondu ----------

interface NudgeState {
  shownAt: number;
  laggardKey: string;
  closed: boolean;
}

const storageKey = (uid: string) => `konan_v2_kone_nudge_${uid}`;

function readState(uid: string): NudgeState | null {
  try {
    const raw = localStorage.getItem(storageKey(uid));
    return raw ? (JSON.parse(raw) as NudgeState) : null;
  } catch {
    return null;
  }
}

function writeState(uid: string, s: NudgeState): void {
  try { localStorage.setItem(storageKey(uid), JSON.stringify(s)); } catch { /* stockage indisponible */ }
}

/**
 * La relance à afficher maintenant, ou null.
 * Une fois apparue, elle reste le même jour tant que l'élève n'a pas répondu ;
 * ensuite, plus rien avant 60 h.
 */
export function pickKoneNudge(uid: string, firstName: string, cards: NudgeCard[], now = Date.now()): KoneNudge | null {
  const state = readState(uid);
  const pair = findNeglectedPair(cards);
  if (state) {
    const sameDayOpen = !state.closed && DAY(state.shownAt) === DAY(now);
    if (sameDayOpen) {
      // Même relance toute la journée, si l'écart existe toujours
      if (!pair || pair.laggard.key !== state.laggardKey) return null;
    } else if (now - state.shownAt < COOLDOWN_MS) {
      return null;
    }
  }
  if (!pair) return null;
  const { leader, laggard } = pair;
  if (!state || state.closed || DAY(state.shownAt) !== DAY(now)) {
    writeState(uid, { shownAt: now, laggardKey: laggard.key, closed: false });
  }
  return {
    leaderKey: leader.key,
    leaderTitle: leader.title,
    leaderPercent: leader.percent,
    laggardKey: laggard.key,
    laggardTitle: laggard.title,
    laggardPercent: laggard.percent,
    message: nudgeMessage(firstName, leader, laggard, now),
  };
}

/** « Plus tard » ou mini-leçon lancée : KONÉ se tait pour 60 h à compter de son apparition. */
export function closeKoneNudge(uid: string): void {
  const s = readState(uid);
  if (s) writeState(uid, { ...s, closed: true });
}
