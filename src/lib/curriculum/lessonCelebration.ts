/**
 * Animations de fin de mini-leçon (fondateur, 2026-12-07, sur le modèle de Duolingo).
 *
 * - Mini-leçon qui vient d'être finie : au retour sur le chemin, son rond saute, se retourne, retombe
 *   à la couleur de la matière avec la coche, un reflet passe ; puis le trait descend vers la suivante
 *   qui se met à battre. Joué UNE fois : la mini-leçon est notée ici à la fin de la séance, puis retirée.
 * - Barres de progression : elles partent du dernier pourcentage affiché et filent jusqu'au nouveau.
 */
import { useEffect, useRef, useState } from 'react';

const JUST_DONE_KEY = 'konan_just_done_v1';
/** Au-delà, l'élève n'est pas revenu tout de suite : pas d'animation surprise des heures plus tard. */
const JUST_DONE_TTL_MS = 6 * 60 * 60 * 1000;

type JustDone = Record<string, number>;

function readJustDone(): JustDone {
  try {
    const raw = JSON.parse(localStorage.getItem(JUST_DONE_KEY) || '{}');
    if (!raw || typeof raw !== 'object') return {};
    const now = Date.now();
    const out: JustDone = {};
    for (const [id, at] of Object.entries(raw)) if (typeof at === 'number' && now - at < JUST_DONE_TTL_MS) out[id] = at;
    return out;
  } catch {
    return {};
  }
}

function writeJustDone(map: JustDone): void {
  try {
    localStorage.setItem(JUST_DONE_KEY, JSON.stringify(map));
  } catch {
    // stockage bloqué : pas d'animation, sans gravité
  }
}

/** Fin de séance : ces mini-leçons viennent d'être finies pour la première fois. */
export function noteLessonsJustCompleted(pointIds: string[]): void {
  if (!pointIds.length) return;
  const map = readJustDone();
  const now = Date.now();
  for (const id of pointIds) map[id] = now;
  writeJustDone(map);
}

export function isLessonJustCompleted(pointId: string): boolean {
  return pointId in readJustDone();
}

/** Toutes les mini-leçons venant d'être finies (une seule lecture du stockage). */
export function justCompletedIds(): Set<string> {
  return new Set(Object.keys(readJustDone()));
}

/** Animation jouée : on ne la rejoue plus. */
export function consumeLessonJustCompleted(pointId: string): void {
  const map = readJustDone();
  if (!(pointId in map)) return;
  delete map[pointId];
  writeJustDone(map);
}

const BAR_KEY = 'konan_bar_seen_v1';

/** Lu une seule fois puis gardé en mémoire : des dizaines de barres ne relisent pas le stockage chacune. */
let barsCache: Record<string, number> | null = null;
let barsSaveTimer: number | null = null;

function readBars(): Record<string, number> {
  if (barsCache) return barsCache;
  try {
    const raw = JSON.parse(localStorage.getItem(BAR_KEY) || '{}');
    barsCache = raw && typeof raw === 'object' ? raw : {};
  } catch {
    barsCache = {};
  }
  return barsCache!;
}

function rememberBar(key: string, value: number): void {
  const map = readBars();
  if (map[key] === value) return;
  map[key] = value;
  // Une seule écriture groupée, après l'affichage de toutes les barres de l'écran
  if (barsSaveTimer !== null) return;
  barsSaveTimer = window.setTimeout(() => {
    barsSaveTimer = null;
    try {
      const keys = Object.keys(map);
      // Garde la taille raisonnable (quelques centaines de barres au plus)
      if (keys.length > 400) for (const k of keys.slice(0, keys.length - 400)) delete map[k];
      localStorage.setItem(BAR_KEY, JSON.stringify(map));
    } catch {
      // stockage bloqué : la barre s'affiche sans animation
    }
  }, 500);
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Pourcentage affiché d'une barre : part de la dernière valeur vue pour `key` et file jusqu'à `target`
 * (vite au début, ralentit à la fin). Sans `key` : valeur directe.
 */
export function useAnimatedPercent(key: string | undefined, target: number): number {
  const clamped = Math.max(0, Math.min(100, Math.round(target)));
  const [shown, setShown] = useState(() => {
    if (!key) return clamped;
    const last = readBars()[key];
    return typeof last === 'number' && last < clamped ? last : clamped;
  });
  const shownRef = useRef(shown);
  shownRef.current = shown;

  useEffect(() => {
    if (!key) { setShown(clamped); return; }
    rememberBar(key, clamped);
    const from = shownRef.current;
    if (from >= clamped || reducedMotion()) { setShown(clamped); return; }
    let raf = 0;
    const startAt = performance.now() + 250; // petite pause : l'écran est d'abord affiché
    const duration = 900;
    const step = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - startAt) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(from + (clamped - from) * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [key, clamped]);

  return shown;
}
