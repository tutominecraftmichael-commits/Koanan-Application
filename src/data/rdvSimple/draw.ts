/** Petites aides pour écrire les figures des explications « En simple » (toutes dessinées par le moteur de figures des cours). */
import type { FunctionPlotCurve, FunctionPlotSpec, PointVisualSchema, SketchColor } from '../../lib/curriculum/types';
import type { SimpleBank, SimpleView } from './index';

/** Texte brut : les formules s'écrivent avec un seul « \ ». */
export const s = String.raw;

export const curve = (expr: string, color: SketchColor = 'blue', label?: string, from?: number, to?: number): FunctionPlotCurve => ({ color, label, pieces: [{ expr, from, to }] });

/** Courbes : cadre [xMin, xMax, yMin, yMax] (et pas des graduations), puis les courbes. */
export const plot = (title: string, caption: string, box: [number, number, number, number, number?, number?], curves: FunctionPlotCurve[], more: Partial<FunctionPlotSpec> = {}): PointVisualSchema => ({
  type: 'function_plot', title, caption,
  plot: { xMin: box[0], xMax: box[1], yMin: box[2], yMax: box[3], xStep: box[4], yStep: box[5], curves, ...more },
});

export const bars = (title: string, caption: string, list: [string, number, SketchColor?][], unit?: string): PointVisualSchema => ({
  type: 'bar_chart', title, caption, barChart: { unit, bars: list.map(([label, value, color]) => ({ label, value, color })) },
});

/** Un chemin : une étape après l'autre. */
export const path = (title: string, caption: string, steps: [string, string?, SketchColor?][]): PointVisualSchema => ({
  type: 'flowchart', title, caption, flowchart: { direction: 'vertical', steps: steps.map(([label, sublabel, color]) => ({ label, sublabel, color, kind: 'process' })) },
});

export const cycle = (title: string, caption: string, center: string, nodes: [string, string?, SketchColor?][]): PointVisualSchema => ({
  type: 'cycle_diagram', title, caption, cycle: { centerLabel: center, nodes: nodes.map(([t, subtitle, color]) => ({ title: t, subtitle, color })) },
});

export const layers = (title: string, caption: string, list: [string, string?, SketchColor?][]): PointVisualSchema => ({
  type: 'layered_stack', title, caption, layeredStack: { style: 'stack', layers: list.map(([t, subtitle, color]) => ({ title: t, subtitle, color })) },
});

/** Les leçons d'un chapitre : numéro de la mini-leçon → [texte, figure]. */
export const chapter = (prefix: string, list: Record<string, [string, PointVisualSchema?]>): SimpleBank =>
  Object.fromEntries(Object.entries(list).map(([p, [text, figure]]): [string, SimpleView] => [`${prefix}_p${p}`, figure ? { text, figure } : { text }]));
