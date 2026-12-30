/**
 * Place vraiment libre pour le dessin, mesurée sur l'écran : téléphone debout (les sous-titres sont dessous), téléphone
 * couché et ordinateur (les sous-titres passent par-dessus le bas). Chaque vue dessine autour de (0, 0), dans vw × vh :
 * rien n'est coupé, rien n'est caché.
 */
import { useEffect, useState } from 'react';
import { textW } from '../stages/measure';

export interface Frame {
  /** Centre et échelle : `translate(cx cy) scale(k)`. */
  cx: number;
  cy: number;
  k: number;
  vw: number;
  vh: number;
}

const BASE: Frame = { cx: 200, cy: 150, k: 1, vw: 388, vh: 268 };

/** Dessin utile d'une vue : 384 × 230 au moins. */
export function frameOf(w: number, h: number, poster = false): Frame {
  if (!w || !h) return BASE;
  const unit = Math.min(w / 400, h / 300);
  const wide = w > h;
  // Affiche d'une leçon (image fixe) : ni boutons ni sous-titres
  const top = (poster ? 6 : wide ? 58 : 4) / unit;
  const bottom = (poster ? 6 : wide ? 98 : 34) / unit;
  const fw = w / unit - 12;
  const fh = h / unit - top - bottom;
  const k = Math.max(0.6, Math.min(fw / 384, fh / 230, 1.5));
  return { cx: 200, cy: 150 + (top - bottom) / 2, k, vw: fw / k, vh: fh / k };
}

/** still : image fixe ; petite, c'est l'affiche de la leçon. */
export function useFrame(el: HTMLElement | null, poster = false): Frame {
  const [frame, setFrame] = useState<Frame>(BASE);
  useEffect(() => {
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setFrame((old) => {
        const f = frameOf(width, height, poster && height < 300);
        return Math.abs(f.vw - old.vw) + Math.abs(f.vh - old.vh) + Math.abs(f.k - old.k) * 100 < 0.5 ? old : f;
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [el, poster]);
  return frame;
}

/** « Libres ! », « 20 ans : », « mot » : la ponctuation ne passe jamais seule à la ligne. */
export const nbsp = (t: string): string => t.replace(/ ([!?:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');

const cut = new Map<string, string[]>();
/** Coupe un texte en lignes qui tiennent dans `width` (mesuré, gardé en mémoire). */
export function linesOf(text: string, width: number, fs: number): string[] {
  const key = `${Math.round(width)}|${fs}|${text}`;
  const known = cut.get(key);
  if (known) return known;
  const out: string[] = [];
  let cur = '';
  for (const w of nbsp(text).split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && textW(next, fs) > width) { out.push(cur); cur = w; } else cur = next;
  }
  if (cur) out.push(cur);
  if (cut.size > 600) cut.clear();
  cut.set(key, out);
  return out;
}
