/**
 * Éclair et vibration de la mini-leçon (voir lessonFx.tsx), dans un fichier sans composant.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { isVibrateOn } from '../../lib/soundSettings';

/**
 * Vibration du téléphone (Android ; l'iPhone ne laisse pas les sites vibrer). Réglage « Vibrations » dans
 * Paramètres → Sons et musique. Coups de 40 ms au moins : plus courts, beaucoup de petits moteurs ne se
 * sentent pas (fondateur, Blackview : « ça ne vibre pas »).
 */
export const buzz = (pattern: number | number[]) => {
  if (!isVibrateOn()) return;
  try { navigator.vibrate?.(pattern); } catch { /* pas de vibreur */ }
};

export const reducedMotion = () => typeof window === 'undefined' || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
// ---------------------------------------------------------------------------
// L'éclair qui part de la réponse et monte frapper la barre
// ---------------------------------------------------------------------------

type Strike = { id: number; d: string; branches: string[]; x: number; y: number };

/** Ligne brisée de (x0, y0) à (x1, y1), plus agitée au milieu qu'aux bouts. */
const boltPath = (x0: number, y0: number, x1: number, y1: number, jitter: number, steps: number) => {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const off = i === 0 || i === steps ? 0 : (Math.random() - 0.5) * 2 * jitter * Math.sin(Math.PI * t);
    pts.push([x0 + dx * t + nx * off, y0 + dy * t + ny * off]);
  }
  return pts;
};
const toD = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

/**
 * `fire()` à chaque bonne réponse : l'éclair bleu part de la réponse choisie (ou de la coche) et monte jusqu'au
 * bout de la barre. Si la barre est sortie de l'écran (élève descendu pour répondre), on remonte d'abord.
 */
export function useBoltStrike(): { node: React.ReactNode; fire: (origin?: Element | null) => void } {
  const [strike, setStrike] = useState<Strike | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); }, []);
  /** `origin` : le bouton touché (explication animée) ; sinon la réponse cochée de la leçon, ou la coche. */
  const fire = useCallback((origin?: Element | null) => {
    if (typeof document === 'undefined' || reducedMotion()) return;
    const go = () => {
      const bar = document.querySelector<HTMLElement>('[data-kfx-bar]');
      if (!bar) return;
      const br = bar.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0.04, Number(bar.dataset.kfxPct || '0')));
      const x1 = br.left + br.width * pct;
      const y1 = br.top + br.height / 2;
      const vh = window.innerHeight;
      const src = (origin && origin.isConnected ? origin : null) || document.querySelector('[role="radio"][aria-checked="true"]') || document.querySelector('[data-kfx-check]');
      let x0 = window.innerWidth / 2;
      let y0 = vh - 140;
      if (src) {
        const r = src.getBoundingClientRect();
        x0 = r.left + r.width / 2;
        y0 = r.top + r.height / 2;
      }
      y0 = Math.min(Math.max(y0, y1 + 80), vh - 30);
      const main = boltPath(x0, y0, x1, y1, 26, 10);
      const fork = (at: number, side: number) => {
        const [bx, by] = main[at];
        const ex = bx + side * (30 + Math.random() * 30);
        const ey = by - (20 + Math.random() * 30);
        return toD(boltPath(bx, by, ex, ey, 8, 4));
      };
      const id = Date.now() + Math.random();
      setStrike({ id, d: toD(main), branches: [fork(3, -1), fork(6, 1)], x: x1, y: y1 });
      timers.current.push(window.setTimeout(() => setStrike((s) => (s && s.id === id ? null : s)), 800));
    };
    const bar = document.querySelector('[data-kfx-bar]');
    if (bar && bar.getBoundingClientRect().bottom < 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      timers.current.push(window.setTimeout(go, 420));
    } else {
      // Laisse la correction s'afficher (la coche sert de départ pour « Relier »)
      timers.current.push(window.setTimeout(go, 50));
    }
  }, []);
  const node = strike ? (
    <svg key={strike.id} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[75] h-full w-full">
      <path d={strike.d} pathLength={1} className="kfx-strike" fill="none" stroke="#38BDF8" strokeOpacity=".55" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
      <path d={strike.d} pathLength={1} className="kfx-strike" fill="none" stroke="#60A5FA" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d={strike.d} pathLength={1} className="kfx-strike" fill="none" stroke="#F0F9FF" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {strike.branches.map((b, i) => (
        <path key={i} d={b} pathLength={1} className="kfx-strike" fill="none" stroke="#BAE6FD" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" style={{ animationDelay: '0.06s' }} />
      ))}
      <circle cx={strike.x} cy={strike.y} r="15" className="kfx-impact" fill="#BAE6FD" fillOpacity=".85" />
      <circle cx={strike.x} cy={strike.y} r="6" className="kfx-impact" fill="#FFFFFF" />
    </svg>
  ) : null;
  return { node, fire };
}

