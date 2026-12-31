/**
 * Dessins de KONE : la figure vérifiée par le serveur (api/_tutorFigure.js) → ce que nos composants savent tracer.
 * Aucune image, aucun code venu de l'IA : seulement des nombres et des noms.
 */
import type { FunctionPlotSpec, SignTableSpec, VariationLevel, VariationTableSpec } from '../../lib/curriculum/types';

export interface TutorFigureData {
  type: 'courbe' | 'geometrie' | 'barres' | 'etapes' | 'cycle' | 'tableau' | 'variations' | 'signes';
  titre?: string;
  // courbe
  x?: [number, number] | string[];
  y?: [number, number];
  courbes?: { f: string; nom?: string; de?: number; a?: number }[];
  verticales?: { x: number; nom?: string }[];
  horizontales?: { y: number; nom?: string }[];
  axes?: [string, string];
  /** courbe et géométrie */
  points?: { x: number; y: number; nom: string }[];
  // géométrie
  segments?: [string, string][];
  vecteurs?: [string, string][];
  droites?: [string, string][];
  cercles?: { centre: [number, number]; rayon: number }[];
  fleches?: { de: [number, number]; a: [number, number]; nom?: string }[];
  angles?: { en: string; de: string; a: string; nom?: string; droit?: boolean }[];
  longueurs?: { entre: [string, string]; nom: string }[];
  repere?: boolean;
  /** false : les nombres écrits ne correspondent pas au dessin, on le dit à l'élève. */
  echelle?: boolean;
  // barres
  unite?: string;
  barres?: { nom: string; valeur: number }[];
  // étapes et cycle
  etapes?: string[];
  centre?: string;
  // tableau
  colonnes?: string[];
  // tableau : lignes de textes ; signes : lignes de cases
  lignes?: (string[] | { nom: string; cases: string[] })[];
  // variations
  nom?: string;
  f?: string[];
  niveaux?: string[];
}

/** Pas « rond » des graduations : 1, 2 ou 5 × 10^k, environ 8 divisions. */
export function niceStep(span: number, wanted = 8): number {
  const raw = span / wanted;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= raw * 0.999) ?? raw;
  return Math.round(step * 1e6) / 1e6 || raw;
}

export function figureToPlot(fig: TutorFigureData): FunctionPlotSpec | null {
  const { x, y } = fig;
  if (fig.type !== 'courbe' || !x || !y) return null;
  const [xMin, xMax] = x as [number, number];
  // Une seule courbe et un titre : pas besoin de légende
  const named = (fig.courbes || []).length > 1 || !fig.titre;
  return {
    xMin, xMax, yMin: y[0], yMax: y[1],
    xStep: niceStep(xMax - xMin), yStep: niceStep(y[1] - y[0], 7),
    xLabel: fig.axes?.[0], yLabel: fig.axes?.[1],
    curves: (fig.courbes || []).map((c) => ({ label: (named && c.nom) || undefined, pieces: [{ expr: c.f, from: c.de, to: c.a }] })),
    points: (fig.points || []).map((p) => ({ x: p.x, y: p.y, label: p.nom || undefined, color: 'violet' as const })),
    verticalLines: (fig.verticales || []).map((l) => ({ x: l.x, label: l.nom || undefined })),
    horizontalLines: (fig.horizontales || []).map((l) => ({ y: l.y, label: l.nom || undefined })),
  };
}

const LEVEL: Record<string, VariationLevel> = { haut: 'top', milieu: 'middle', bas: 'bottom' };
export function figureToVariations(fig: TutorFigureData): VariationTableSpec {
  return { fLabel: fig.nom, xValues: (fig.x || []).map(String), values: (fig.f || []).map((text, i) => ({ text, level: LEVEL[fig.niveaux?.[i] || ''] })) };
}
export function figureToSigns(fig: TutorFigureData): SignTableSpec {
  return { xValues: (fig.x || []).map(String), rows: (fig.lignes || []).flatMap((l) => (Array.isArray(l) ? [] : [{ label: l.nom, cells: l.cases }])) };
}

/** Le dessin en mots (lecteurs d'écran). */
export function figureAlt(fig: TutorFigureData): string {
  const parts = [fig.titre || 'Dessin de KONE'];
  if (fig.courbes?.length) parts.push(`courbe de ${fig.courbes.map((c) => `${c.nom ? `${c.nom} : ` : ''}${c.f}`).join(', ')}`);
  if (fig.points?.length) parts.push(`points ${fig.points.filter((p) => p.nom).map((p) => `${p.nom} (${p.x} ; ${p.y})`).join(', ')}`);
  if (fig.barres?.length) parts.push(fig.barres.map((b) => `${b.nom} : ${b.valeur}${fig.unite ? ` ${fig.unite}` : ''}`).join(', '));
  if (fig.etapes?.length) parts.push(fig.etapes.join(' ; '));
  return parts.join('. ');
}
