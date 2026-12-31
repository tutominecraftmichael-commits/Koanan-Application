/**
 * Un scénario (HistoryLesson) → une explication animée (ExplainerDef) : chaque phrase garde l'image d'avant et n'écrit
 * que ce qui change ; les questions viennent du cours lui-même (mêmes énoncés, mêmes réponses).
 */
import { shuffleExerciseOptions } from '../../../lib/curriculum/optionShuffle';
import type { CurriculumPoint, InteractiveExercise } from '../../../lib/curriculum/types';
import type { ExplainerDef, ExplainerQuiz, ExplainerScene } from '../types';
import { nbsp } from './frame';
import { HistoryStage } from './HistoryStage';
import { camOf, fitCam, type Cam } from './mapGeometry';
import { loadMap, type MapId } from './maps';
import { bare, plainText } from './plainText';
import { spoken } from './speech';
import type { Actor, BeatPatch, BoxesPatch, ChartPatch, FlowLink, FlowNode, FlowPatch, HistoryLesson, MapPatch, MapArea, MapLine, PickSpec, Pin, PropSpec, QuotePatch, Route, ScenePatch, Spot, TablePatch, TapSpec, Tone, VersusPatch, YearsPatch } from './types';

export type ViewKind = 'map' | 'scene' | 'chart' | 'boxes' | 'versus' | 'quote' | 'years' | 'flow' | 'table' | 'keep';
/** « neuf » : dessiné pendant cette phrase (il apparaît) ; sinon il était déjà là. */
type Aged<T> = T & { fresh: boolean };

export interface MapState {
  id: MapId;
  view: Cam;
  /** Caméra de la phrase d'avant (null : la carte vient d'arriver). */
  before: Cam | null;
  fills: Record<string, Tone>;
  legend: [Tone, string][];
  note?: string;
  pins: Aged<{ v: Pin }>[];
  names: Aged<{ v: [Spot, string, Tone?] }>[];
  routes: Aged<{ v: Route }>[];
  lines: Aged<{ v: MapLine }>[];
  areas: Aged<{ v: MapArea }>[];
  boom: Spot[];
}
export interface SceneState {
  decor: NonNullable<ScenePatch['decor']>;
  time: NonNullable<ScenePatch['time']>;
  actors: (Actor & { start: number; fresh: boolean })[];
  props: PropSpec[];
  /** De où à où il se passe quelque chose, tant que le décor reste le même (la scène s'agrandit si l'écran le permet). */
  span: [number, number];
  /** Le décor vient de changer. */
  cut: boolean;
}
export interface FlowState {
  /** was : place et taille d'avant (il glisse, il grandit). */
  nodes: (FlowNode & { fresh: boolean; was?: { x: number; y: number; k: number } })[];
  links: Aged<{ v: FlowLink }>[];
  zones: NonNullable<FlowPatch['zones']>;
  calc: string[];
  calcBefore: number;
  pick?: PickSpec;
}
/** before : nombre de lignes déjà vues de chaque tableau. */
export type TableState = TablePatch & { before: Record<string, number> };
export interface HistoryState {
  view: ViewKind;
  date: string | null;
  top: string | null;
  newDate: boolean;
  map?: MapState;
  scene?: SceneState;
  chart?: ChartPatch;
  boxes?: BoxesPatch & { shownBefore: number };
  versus?: VersusPatch & { shownBefore: number };
  quote?: QuotePatch;
  years?: YearsPatch & { shownBefore: number };
  flow?: FlowState;
  table?: TableState;
  keep?: HistoryLesson['keep'];
  /** Une question est posée : dates et noms cachés, pour ne pas donner la réponse. */
  masked?: boolean;
  tap?: TapSpec;
}

const EMPTY: HistoryState = { view: 'map', date: null, top: null, newDate: false };
const old = <T,>(list: Aged<T>[]): Aged<T>[] => list.map((x) => ({ ...x, fresh: false }));
const fresh = <T,>(list: T[] | undefined): Aged<{ v: T }>[] => (list || []).map((v) => ({ v, fresh: true }));
/** Ce qui reste d'avant, sauf ce qui est redessiné au même endroit. */
const rest = <T,>(before: Aged<{ v: T }>[], added: T[] | undefined, at: (v: T) => unknown): Aged<{ v: T }>[] => {
  const again = new Set((added || []).map((v) => String(at(v))));
  return old(before.filter((x) => !again.has(String(at(x.v)))));
};

function nextMap(prev: MapState | undefined, was: boolean, p: MapPatch, also: Spot[]): MapState {
  const id = p.id ?? prev?.id ?? 'monde';
  const same = prev && prev.id === id ? prev : undefined;
  const wipe = Boolean(p.clear) || !same;
  const fills: Record<string, Tone> = same && p.clear !== 'tout' ? { ...same.fills } : {};
  for (const [tone, codes] of Object.entries(p.fill || {})) {
    for (const c of (codes as string).split(' ').filter(Boolean)) if (tone === 'rien') delete fills[c]; else fills[c] = tone as Tone;
  }
  const marked = (list: 'pins' | 'names') => [...(wipe ? [] : same![list].map((x) => x.v[0])), ...(p[list] || []).map((x) => x[0])];
  const drawn = [...(wipe ? [] : [...same!.routes.map((r) => r.v.via), ...same!.lines.map((x) => x.v[0]), ...same!.areas.map((x) => x.v[0])]), ...(p.routes || []).map((r) => r.via), ...(p.lines || []).map((x) => x[0]), ...(p.areas || []).map((x) => x[0])].flat();
  const view = p.view === 'auto' ? fitCam(id, [...marked('pins'), ...marked('names'), ...drawn, ...(p.boom || []), ...also]) : p.view && 'see' in p.view ? fitCam(id, p.view.see, false) : p.view ? camOf(id, p.view) : same ? same.view : camOf(id, [null, 1]);
  return {
    id,
    view,
    before: same && was ? same.view : null,
    fills,
    legend: p.legend ?? (same && p.clear !== 'tout' ? same.legend : []),
    note: p.note ?? (same && p.clear !== 'tout' ? same.note : undefined),
    pins: [...(wipe ? [] : rest(same!.pins, p.pins, (x) => x[0])), ...fresh(p.pins)],
    names: [...(wipe ? [] : rest(same!.names, p.names, (x) => x[0])), ...fresh(p.names)],
    routes: [...(wipe ? [] : rest(same!.routes, p.routes, (x) => x.via)), ...fresh(p.routes)],
    lines: [...(wipe ? [] : rest(same!.lines, p.lines, (x) => x[0])), ...fresh(p.lines)],
    areas: [...(wipe ? [] : rest(same!.areas, p.areas, (x) => x[0])), ...fresh(p.areas)],
    boom: p.boom || [],
  };
}

function nextScene(prev: SceneState | undefined, was: boolean, p: ScenePatch): SceneState {
  const cut = !prev || !was || Boolean(p.decor && p.decor !== prev.decor);
  const kept = cut ? [] : prev!.actors.filter((a) => !p.out?.includes(a.id) && !p.actors?.some((n) => n.id === a.id)).map((a) => ({ ...a, start: a.x, fresh: false, say: undefined }));
  const added = (p.actors || []).map((a) => {
    const known = cut ? undefined : prev!.actors.find((x) => x.id === a.id);
    return { ...known, ...a, say: a.say, start: a.from ?? known?.x ?? a.x, fresh: !known };
  });
  return {
    decor: p.decor ?? prev?.decor ?? 'savane',
    time: p.time ?? (cut ? 'jour' : prev!.time),
    actors: [...kept, ...added],
    props: p.props ?? (cut ? [] : prev!.props),
    span: [0, 400],
    cut,
  };
}

const stillFlow = (f: FlowState): FlowState => ({ ...f, nodes: f.nodes.map((n) => ({ ...n, was: undefined, fresh: false })), links: old(f.links), calcBefore: f.calc.length, pick: undefined });

function nextFlow(prev: FlowState | undefined, p: FlowPatch): FlowState {
  const base: FlowState = prev && !p.clear ? stillFlow(prev) : { nodes: [], links: [], zones: [], calc: [], calcBefore: 0 };
  const nodes = base.nodes.filter((n) => !p.out?.includes(n.id));
  for (const n of p.nodes || []) {
    const i = nodes.findIndex((o) => o.id === n.id);
    if (i < 0) nodes.push({ x: 50, y: 50, ...n, fresh: true });
    else nodes[i] = { ...nodes[i], ...n, was: { x: nodes[i].x, y: nodes[i].y, k: nodes[i].k ?? 1 } };
  }
  const here = new Set(nodes.map((n) => n.id));
  const same = (a: FlowLink, b: FlowLink) => a.from === b.from && a.to === b.to;
  const kept = base.links.filter(({ v }) => here.has(v.from) && here.has(v.to) && !p.unlink?.some((u) => u === '*' || u === `${v.from}>${v.to}`) && !p.links?.some((l) => same(l, v)));
  const calc = p.calc ?? base.calc;
  return { nodes, links: [...kept, ...fresh(p.links)], zones: p.zones ?? base.zones, calc, calcBefore: base.calc.every((l, i) => calc[i] === l) ? base.calc.length : 0 };
}

/** Largeur utile de chaque décor : la même pour toutes ses phrases (les personnages ne changent pas de taille). */
function spanScenes(states: HistoryState[]): void {
  let group: SceneState[] = [];
  const close = () => {
    const xs = group.flatMap((g) => [
      ...g.actors.flatMap((a) => { const half = (((a.n ?? 1) - 1) * (a.gap ?? 30)) / 2 + 24 * (a.k ?? 1); return [a.x - half, a.x + half]; }),
      ...g.props.flatMap(([kind, x, k = 1]) => [x - 30 * k, x + (kind.startsWith('drapeau:') ? 50 : 30) * k]),
    ]);
    const span: [number, number] = xs.length ? [Math.max(0, Math.min(...xs)), Math.min(400, Math.max(...xs))] : [0, 400];
    for (const g of group) g.span = span;
    group = [];
  };
  for (const s of states) {
    if (s.view !== 'scene' || !s.scene) { close(); continue; }
    if (s.scene.cut) close();
    group.push(s.scene);
  }
  close();
}

/** Compte des cases ou des lignes déjà visibles (les nouvelles apparaissent). */
const shown = (on: number | undefined, all: number) => on ?? all;

function apply(prev: HistoryState, p: BeatPatch, tap?: TapSpec): HistoryState {
  const s: HistoryState = { ...prev, masked: undefined, tap: undefined, newDate: false };
  if (p.date !== undefined) { s.newDate = p.date !== prev.date; s.date = p.date; }
  if (p.top !== undefined) s.top = p.top;
  if (p.map) { s.map = nextMap(prev.map, prev.view === 'map', p.map, tap ? [tap.ok[0], ...tap.no.map((n) => n[0])] : []); s.view = 'map'; }
  else if (s.map) s.map = { ...s.map, before: s.map.view, boom: [], pins: old(s.map.pins), names: old(s.map.names), routes: old(s.map.routes), lines: old(s.map.lines), areas: old(s.map.areas) };
  if (p.scene) { s.scene = nextScene(prev.scene, prev.view === 'scene', p.scene); s.view = 'scene'; }
  else if (s.scene) s.scene = { ...s.scene, cut: false, actors: s.scene.actors.map((a) => ({ ...a, start: a.x, fresh: false })) };
  if (p.chart) { s.chart = p.chart; s.view = 'chart'; }
  if (p.boxes) {
    const keep = prev.view === 'boxes' && !p.boxes.rows ? prev.boxes : undefined;
    const count = (b?: BoxesPatch) => (b?.rows || []).reduce((n, r) => n + r.length, 0);
    s.boxes = { ...keep, hi: undefined, ...p.boxes, shownBefore: keep ? shown(keep.on, count(keep)) : 0 };
    s.view = 'boxes';
  } else if (s.boxes) s.boxes = { ...s.boxes, shownBefore: 99 };
  if (p.versus) {
    const keep = prev.view === 'versus' && !p.versus.a ? prev.versus : undefined;
    s.versus = { ...keep, ...p.versus, shownBefore: keep ? shown(keep.on, 9) : 0 };
    s.view = 'versus';
  } else if (s.versus) s.versus = { ...s.versus, shownBefore: 9 };
  if (p.flow) { s.flow = nextFlow(prev.flow, p.flow); s.view = 'flow'; } else if (s.flow) s.flow = stillFlow(s.flow);
  if (p.table || s.table) {
    const known = prev.view === 'table' || !p.table ? prev.table?.tables.flat() ?? [] : [];
    s.table = { ...(p.table ?? s.table!), before: Object.fromEntries(known.map((t) => [t.id, t.rows.length])) };
    if (p.table) s.view = 'table';
  }
  if (p.quote) { s.quote = p.quote; s.view = 'quote'; }
  if (p.years) {
    const keep = prev.view === 'years' && !p.years.marks ? prev.years : undefined;
    s.years = { ...keep, ...p.years, shownBefore: keep ? shown(keep.on, keep.marks?.length || 0) : 0 };
    s.view = 'years';
  } else if (s.years) s.years = { ...s.years, shownBefore: 99 };
  return s;
}

/** Une question du cours → une question du lecteur. */
export function quizOf(e: InteractiveExercise, card: string): { text: string; quiz: ExplainerQuiz } {
  const prompt = nbsp(plainText(e.prompt));
  const details = plainText(card).split('\n').map((l) => l.replace(/^[•-]\s*/, '').trim()).filter(Boolean);
  const explain = bare(e.explanation);
  if (e.type === 'match') return { text: 'Relie chaque élément à ce qui lui correspond.', quiz: { kind: 'match', pairs: (e.pairs || []).map((p) => [bare(p.left), bare(p.right)]), explain } };
  const s = shuffleExerciseOptions(e);
  const answer = s.correctAnswerIndex ?? 0;
  const options = (s.options || []).map(bare);
  if (e.type === 'true_false') return { text: prompt, quiz: { kind: 'true_false', answer: /^vrai/i.test(options[answer] || ''), explain, details } };
  if (e.type === 'fill_words' && e.prompt.split('___').length === 2) return { text: 'Complète la phrase avec le bon mot.', quiz: { kind: 'fill', sentence: bare(prompt), bank: options, answer, explain, details } };
  return { text: prompt, quiz: { kind: 'mcq', options, answer, explain, details } };
}

export function mapsOf(l: HistoryLesson): MapId[] {
  const ids = new Set<MapId>();
  for (const b of l.beats) if (b.kind !== 'q' && b.patch.map) ids.add(b.patch.map.id ?? [...ids].pop() ?? 'monde');
  return [...ids];
}

/** Une animation dure au moins le temps de se jouer (la lecture de la phrase est comptée à part). */
function minMs(s: HistoryState): number {
  if (s.view === 'map' && s.map!.routes.some((r) => r.fresh)) return 3600;
  if (s.view === 'scene' && s.scene!.actors.some((a) => Math.abs(a.start - a.x) > 60)) return 3400;
  if (s.view === 'flow' && s.flow!.links.some((l) => l.fresh)) return 3800;
  return s.view === 'chart' || s.view === 'years' || s.view === 'table' ? 3200 : 2600;
}

export function buildHistory(id: string, l: HistoryLesson, point: CurriculumPoint | undefined): ExplainerDef<HistoryState> {
  const scenes: ExplainerScene<HistoryState>[] = [];
  const steps = point?.structuredSteps || [];
  let s = EMPTY;
  l.beats.forEach((b, i) => {
    if (b.kind === 'q') {
      const step = steps[b.step];
      if (!step?.exercise) return;
      scenes.push({ id: `q${i}`, ...quizOf(step.exercise, step.paragraphText || ''), state: { ...apply(s, {}), masked: true } });
      return;
    }
    s = apply(s, b.patch, b.kind === 'tap' ? b.tap : undefined);
    const say = b.patch.voix ?? spoken(b.text);
    if (b.kind === 'pick') scenes.push({ id: `t${i}`, text: nbsp(b.text), say, state: { ...s, flow: s.flow && { ...s.flow, pick: b.pick } }, interactive: true });
    else if (b.kind === 'tap') scenes.push({ id: `t${i}`, text: nbsp(b.text), say, state: { ...s, tap: b.tap }, interactive: true });
    else scenes.push({ id: `s${i}`, text: nbsp(b.text), say, state: s, minMs: minMs(s) });
  });
  spanScenes(scenes.map((x) => x.state));
  scenes.push({ id: 'keep', text: 'Voilà ce qu’il faut **garder en tête**.', state: { ...EMPTY, view: 'keep', keep: l.keep }, minMs: 3500 });
  const relier = [...steps.map((x) => x.exercise), ...(point?.exercises || [])].find((e) => e?.type === 'match');
  if (relier) scenes.push({ id: 'relier', ...quizOf(relier, ''), state: { ...EMPTY, view: 'keep', keep: l.keep, masked: true } });
  return { id, title: l.title, question: l.question, Stage: HistoryStage, scenes };
}

export async function loadHistory(id: string, load: () => Promise<{ default: HistoryLesson }>): Promise<ExplainerDef<HistoryState>> {
  const [{ default: l }, { getAuthoredChaptersRaw, loadCurriculumFor }] = await Promise.all([load(), import('../../../lib/curriculum/curriculumRegistry')]);
  const find = () => getAuthoredChaptersRaw().flatMap((c) => c.points).find((p) => p.id === id);
  const course = find() ? undefined : id.startsWith('lmd_') ? loadCurriculumFor(id) : loadCurriculumFor(id.startsWith('seconde') ? 'seconde_a' : id.startsWith('premiere') ? 'premiere_d' : 'terminale_d', ['histoire_geo']);
  await Promise.all([course, ...mapsOf(l).map(loadMap)]);
  const point = find();
  // Sans le cours, pas de questions : la mini-leçon s'ouvre alors sous sa forme écrite
  if (!point) throw new Error(`cours introuvable : ${id}`);
  return buildHistory(id, l, point);
}
