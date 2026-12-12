/**
 * Cercle du taux de burnout (SVG) : l'arc se remplit en douceur de la valeur précédente jusqu'au nouveau score,
 * le chiffre compte en même temps, puis le cercle rebondit légèrement.
 * L'arc et le chiffre sont mis à jour directement à chaque image (pas de nouveau rendu React par image) :
 * fluide même sur un petit téléphone. Animations réduites (réglage du téléphone) : même mouvement, plus court.
 * Couleur sémantique selon la zone (vert 8–35, ambre 36–65, rouge 66–98).
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ZONE_STYLE, zoneOf } from '../../../lib/burnout/burnoutScore';

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
/** Montée du verdict : départ doux, accélère, ralentit longuement avant le score (le cercle « se construit »). */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

/** Durée réelle : animations réduites = mouvement plus court, jamais supprimé. */
export function motionDuration(ms: number): number {
  return prefersReducedMotion() ? Math.min(ms, 600) : ms;
}

/**
 * Valeur animée (requestAnimationFrame) de la précédente vers `target`.
 * `onFrame` reçoit chaque valeur (mise à jour directe du DOM) ; l'état React ne change qu'à la fin.
 */
export function useTween(
  target: number,
  durationMs: number,
  startFrom: number | undefined,
  onFrame: (v: number) => void,
): boolean {
  const current = useRef(startFrom ?? target);
  // Première montée depuis une valeur donnée (verdict) : douce ; mises à jour suivantes : rapides puis douces
  const firstRun = useRef(startFrom !== undefined);
  const [done, setDone] = useState(startFrom === undefined || startFrom === target);
  const frameRef = useRef(onFrame);
  frameRef.current = onFrame;
  useLayoutEffect(() => { frameRef.current(current.current); }, []);
  useEffect(() => {
    const from = current.current;
    const duration = motionDuration(durationMs);
    if (from === target || duration <= 0) {
      current.current = target;
      frameRef.current(target);
      setDone(true);
      return;
    }
    setDone(false);
    const ease = firstRun.current ? easeInOutCubic : easeOutQuart;
    let raf = 0;
    let t0 = 0;
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const t = Math.min(1, (now - t0) / duration);
      current.current = from + (target - from) * ease(t);
      frameRef.current(current.current);
      if (t < 1) raf = requestAnimationFrame(tick);
      else { firstRun.current = false; setDone(true); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return done;
}

/** Nombre qui compte jusqu'à sa nouvelle valeur (en-tête de la négociation, résumé de la semaine). */
export const AnimatedNumber: React.FC<{ value: number; durationMs?: number; startFrom?: number; className?: string; style?: React.CSSProperties }> = ({ value, durationMs = 600, startFrom, className, style }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useTween(value, durationMs, startFrom, (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); });
  return <span ref={ref} className={className} style={style}>{Math.round(startFrom ?? value)}</span>;
};

export const BurnoutRing: React.FC<{
  score: number;
  size?: number;
  stroke?: number;
  durationMs?: number;
  /** Valeur de départ de l'animation (0 pour le verdict) */
  startFrom?: number;
  /** Taille du chiffre au centre (px) */
  fontSize?: number;
  /** Petit rebond une fois le score atteint (verdict) */
  pop?: boolean;
  onDone?: () => void;
}> = ({ score, size = 200, stroke = 14, durationMs = 1100, startFrom, fontSize, pop = false, onDone }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const arcRef = useRef<SVGCircleElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const lastZone = useRef<string>('');

  const done = useTween(score, durationMs, startFrom, (v) => {
    const clamped = Math.max(0, Math.min(100, v));
    const shown = Math.round(v);
    if (arcRef.current) {
      arcRef.current.style.strokeDashoffset = String(c * (1 - clamped / 100));
      const color = ZONE_STYLE[zoneOf(Math.max(8, shown))].color;
      if (color !== lastZone.current) { arcRef.current.style.stroke = color; lastZone.current = color; }
      // Arc vide : pas de point rond visible au départ
      arcRef.current.style.opacity = clamped < 0.5 ? '0' : '1';
    }
    if (numRef.current) numRef.current.textContent = String(shown);
  });

  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  useEffect(() => { if (done) onDoneRef.current?.(); }, [done]);

  return (
    <span
      className={`relative inline-flex items-center justify-center ${pop && done && startFrom !== undefined ? 'kb-ring-pop' : ''}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
        <circle
          ref={arcRef}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ strokeDashoffset: c, transition: 'stroke 400ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <span
        role="img"
        aria-label={`Indice de surcharge : ${Math.round(score)} %`}
        className="absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-[#0F172A]"
        style={{ fontSize: fontSize ?? Math.round(size * 0.24) }}
      >
        <span ref={numRef} aria-hidden="true">{startFrom ?? Math.round(score)}</span>
        <span aria-hidden="true" style={{ fontSize: '0.5em' }} className="ml-0.5 text-[#64748B]">%</span>
      </span>
    </span>
  );
};
