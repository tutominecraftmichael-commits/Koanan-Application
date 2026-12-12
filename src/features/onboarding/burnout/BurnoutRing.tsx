/**
 * Cercle du taux de burnout (SVG) : monte de la valeur précédente jusqu'au nouveau score.
 * Couleur sémantique selon la zone (vert 8–35, ambre 36–65, rouge 66–98).
 */
import React, { useEffect, useRef, useState } from 'react';
import { ZONE_STYLE, zoneOf } from '../../../lib/burnout/burnoutScore';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Valeur animée (requestAnimationFrame) de la précédente vers `target`. */
export function useTweenedNumber(target: number, durationMs: number, startFrom?: number): [number, boolean] {
  const [value, setValue] = useState(startFrom ?? target);
  const [done, setDone] = useState(startFrom === undefined || startFrom === target);
  const valueRef = useRef(value);
  valueRef.current = value;
  useEffect(() => {
    const from = valueRef.current;
    if (from === target || durationMs <= 0 || prefersReducedMotion()) {
      setValue(target);
      setDone(true);
      return;
    }
    setDone(false);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / durationMs);
      setValue(from + (target - from) * easeOutCubic(t));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return [value, done];
}

export const BurnoutRing: React.FC<{
  score: number;
  size?: number;
  stroke?: number;
  durationMs?: number;
  /** Valeur de départ de l'animation (0 pour le verdict) */
  startFrom?: number;
  /** Taille du chiffre au centre (px) */
  fontSize?: number;
  onDone?: () => void;
}> = ({ score, size = 200, stroke = 14, durationMs = 1100, startFrom, fontSize, onDone }) => {
  const [v, done] = useTweenedNumber(score, durationMs, startFrom);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  useEffect(() => { if (done) onDoneRef.current?.(); }, [done]);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const shown = Math.round(v);
  const color = ZONE_STYLE[zoneOf(shown)].color;
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(100, v)) / 100)}
          style={{ transition: 'stroke 300ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <span
        role="img"
        aria-label={`Indice de surcharge : ${Math.round(score)} %`}
        className="absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-[#0F172A]"
        style={{ fontSize: fontSize ?? Math.round(size * 0.24) }}
      >
        {shown}<span style={{ fontSize: '0.5em' }} className="ml-0.5 text-[#64748B]">%</span>
      </span>
    </span>
  );
};
