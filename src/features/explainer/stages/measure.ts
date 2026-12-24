/** Petits outils de dessin partagés : nombre « à la française » et largeur d'un texte gras (mesurée). */
export const fmt = (v: number, d = 1) => {
  const r = Math.round(v * 10 ** d) / 10 ** d;
  return (Number.isInteger(r) ? String(r) : r.toFixed(d)).replace('.', ',');
};

/* ------------------------------------------------------------------ Mesure du texte */

let measureCtx: CanvasRenderingContext2D | null | undefined;
let measureFont = '';
export const textW = (t: string, fs: number) => {
  if (measureCtx === undefined) {
    try {
      measureCtx = document.createElement('canvas').getContext('2d');
      measureFont = getComputedStyle(document.documentElement).fontFamily || 'sans-serif';
    } catch {
      measureCtx = null;
    }
  }
  if (!measureCtx) return t.length * fs * 0.58;
  measureCtx.font = `900 ${fs}px ${measureFont}`;
  return measureCtx.measureText(t).width;
};
