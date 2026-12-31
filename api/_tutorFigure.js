/**
 * Dessins de KONE (fondateur, 2026-12-31 : « lorsqu'il fait les explications, parfois il fait des courbes, des dessins »).
 *
 * L'IA ne dessine JAMAIS elle-même : elle décrit la figure en une ligne « ###FIGURE {json} », ce fichier vérifie tout
 * (nombres, noms, calculs), et l'appli trace la figure exacte (src/features/tutor/TutorFigure.tsx). Une figure
 * douteuse n'est pas montrée : mieux vaut pas de dessin qu'un dessin faux.
 * Pas d'images créées par l'IA (décision du fondateur, même jour).
 *
 * Fichier pur, sans dépendance serveur.
 */
import { parseAiJson } from './_aiText.js';

export const FIGURE_TAG = '###FIGURE';
export const FIGURE_TYPES = ['courbe', 'geometrie', 'barres', 'etapes', 'cycle', 'tableau', 'variations', 'signes'];

// ---------------------------------------------------------------- Petits outils

const label = (v, max) => (typeof v === 'string' || typeof v === 'number'
  ? String(v).replace(/[$\\`{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, max).trim()
  : '');
const number = (v) => {
  const n = typeof v === 'string' ? Number(v.replace(/[−–]/g, '-').replace(',', '.').trim() || Number.NaN) : typeof v === 'number' ? v : Number.NaN;
  return Number.isFinite(n) && Math.abs(n) <= 1e7 ? Math.round(n * 1e6) / 1e6 : null;
};
const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
const range = (v) => {
  const a = number(v?.[0]);
  const b = number(v?.[1]);
  return a !== null && b !== null && b > a ? [a, b] : null;
};

// ---------------------------------------------------------------- Expressions en x (même grammaire que src/lib/curriculum/mathExpression.ts)

const FUNCS = {
  sqrt: Math.sqrt, racine: Math.sqrt, abs: Math.abs, e: Math.floor, floor: Math.floor, ent: Math.floor,
  exp: Math.exp, ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan,
};

/** « x^2 - 2x » → fonction calculable, ou null si l'écriture n'est pas comprise. Jamais d'eval. */
export function compileCurve(expr) {
  const s = String(expr || '').replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/√/g, ' sqrt ').replace(/(\d),(\d)/g, '$1.$2');
  const tokens = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = /^[0-9.]+/.exec(s.slice(i));
    if (num) {
      if (!Number.isFinite(Number(num[0]))) return null;
      tokens.push({ k: 'n', v: Number(num[0]) });
      i += num[0].length;
      continue;
    }
    const word = /^[a-zA-Z]+/.exec(s.slice(i));
    if (word) {
      const w = word[0].toLowerCase();
      i += w.length;
      if (w === 'x') tokens.push({ k: 'x' });
      else if (w === 'pi') tokens.push({ k: 'n', v: Math.PI });
      else if (Object.hasOwn(FUNCS, w) && (s[i] === '(' || w === 'sqrt')) tokens.push({ k: 'f', v: FUNCS[w] });
      else return null;
      continue;
    }
    if (!'+-*/^()|'.includes(c)) return null;
    tokens.push({ k: c });
    i++;
  }
  let p = 0;
  let bars = 0;
  const at = (k) => tokens[p]?.k === k;
  const need = (k) => { if (!at(k)) throw new Error('syntaxe'); p++; };
  const sum = () => {
    let l = product();
    while (at('+') || at('-')) { const plus = at('+'); p++; const a = l; const b = product(); l = plus ? (x) => a(x) + b(x) : (x) => a(x) - b(x); }
    return l;
  };
  const product = () => {
    let l = unary();
    for (;;) {
      const a = l;
      if (at('*') || at('/')) { const times = at('*'); p++; const b = unary(); l = times ? (x) => a(x) * b(x) : (x) => a(x) / b(x); }
      else if (at('n') || at('x') || at('f') || at('(') || (at('|') && !bars)) { const b = power(); l = (x) => a(x) * b(x); }
      else return l;
    }
  };
  const unary = () => {
    if (at('-')) { p++; const a = unary(); return (x) => -a(x); }
    if (at('+')) { p++; return unary(); }
    return power();
  };
  const power = () => {
    const a = primary();
    if (!at('^')) return a;
    p++;
    const b = unary();
    return (x) => a(x) ** b(x);
  };
  const primary = () => {
    const t = tokens[p++];
    if (!t) throw new Error('syntaxe');
    if (t.k === 'n') return () => t.v;
    if (t.k === 'x') return (x) => x;
    if (t.k === '(') { const a = sum(); need(')'); return a; }
    if (t.k === '|') { bars++; const a = sum(); bars--; need('|'); return (x) => Math.abs(a(x)); }
    if (t.k === 'f') { const a = at('(') ? primary() : power(); return (x) => t.v(a(x)); }
    throw new Error('syntaxe');
  };
  try {
    const fn = sum();
    return p === tokens.length ? fn : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- Courbes

const SAMPLES = 120;
const sampleY = (fn, a, b) => {
  const out = [];
  for (let i = 0; i <= SAMPLES; i++) { const y = fn(a + ((b - a) * i) / SAMPLES); if (Number.isFinite(y) && Math.abs(y) < 1e6) out.push(y); }
  return out;
};

/** Nombre « rond » vers l'extérieur : 1, 2 ou 5 × 10^k. */
function roundOut(lo, hi) {
  const raw = (hi - lo) / 8;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= raw) || raw;
  const r = (n) => Math.round(n * 1e6) / 1e6;
  return [r(Math.floor(lo / step + 1e-9) * step), r(Math.ceil(hi / step - 1e-9) * step)];
}

function cleanCurve(raw) {
  const x = range(raw.x);
  if (!x || x[1] - x[0] > 2e6) return null;
  const curves = [];
  for (const c of list(raw.courbes, 3)) {
    const f = String(c?.f ?? '').replace(/^\s*(?:y|[a-zA-Z]\s*\(\s*x\s*\))\s*=\s*/, '').trim().slice(0, 80);
    const fn = f ? compileCurve(f) : null;
    if (!fn) return null; // une courbe mal écrite : le dessin ne montrerait pas ce que dit le texte
    const from = number(c.de);
    const to = number(c.a);
    const a = Math.max(x[0], from ?? x[0]);
    const b = Math.min(x[1], to ?? x[1]);
    const ys = b > a ? sampleY(fn, a, b) : [];
    if (ys.length < 10) return null;
    curves.push({ out: { f, nom: label(c.nom, 24), ...(from !== null && from > x[0] ? { de: from } : {}), ...(to !== null && to < x[1] ? { a: to } : {}) }, fn, ys, a, b });
  }
  const points = [];
  for (const p of list(raw.points, 6)) {
    const px = number(p?.x);
    const py = number(p?.y);
    if (px !== null && py !== null && px >= x[0] && px <= x[1]) points.push({ x: px, y: py, nom: label(p.nom, 22) });
  }
  if (!curves.length && points.length < 2) return null;

  // Hauteur : celle de l'IA si elle montre bien les courbes, sinon calculée
  const all = curves.flatMap((c) => c.ys).sort((m, n) => m - n);
  let y = range(raw.y);
  const seen = y ? all.filter((v) => v >= y[0] && v <= y[1]).length / Math.max(1, all.length) : 0;
  const flat = y && all.length && (all[all.length - 1] - all[0]) < (y[1] - y[0]) * 0.08 && all[all.length - 1] > all[0];
  if (!y || seen < 0.55 || flat) {
    const q = (t) => all[Math.min(all.length - 1, Math.max(0, Math.round(t * (all.length - 1))))];
    const vals = [...(all.length ? [q(0.04), q(0.96)] : []), ...points.map((p) => p.y)];
    let lo = Math.min(...vals);
    let hi = Math.max(...vals);
    if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
    const span = hi - lo;
    if (lo > 0 && lo < span * 0.6) lo = 0;
    if (hi < 0 && -hi < span * 0.6) hi = 0;
    y = roundOut(lo - span * 0.08, hi + span * 0.08);
  }
  // Un point nommé posé presque sur une courbe : exactement dessus
  const height = y[1] - y[0];
  for (const p of points) {
    let best = null;
    for (const c of curves) {
      if (p.x < c.a || p.x > c.b) continue;
      const v = c.fn(p.x);
      if (Number.isFinite(v) && (best === null || Math.abs(v - p.y) < Math.abs(best - p.y))) best = v;
    }
    if (best !== null && Math.abs(best - p.y) <= height * 0.05) p.y = Math.round(best * 1e6) / 1e6;
  }
  const lines = (v, key) => list(v, 3).map((l) => ({ [key]: number(l?.[key]), nom: label(l?.nom, 20) })).filter((l) => l[key] !== null && l[key] >= (key === 'x' ? x : y)[0] && l[key] <= (key === 'x' ? x : y)[1]);
  const axes = list(raw.axes, 2).map((a) => label(a, 14));
  return {
    type: 'courbe', x, y,
    courbes: curves.map((c) => c.out),
    points: points.filter((p) => p.y >= y[0] && p.y <= y[1]),
    verticales: lines(raw.verticales, 'x'),
    horizontales: lines(raw.horizontales, 'y'),
    ...(axes.length === 2 && axes[0] && axes[1] ? { axes } : {}),
  };
}

// ---------------------------------------------------------------- Géométrie, vecteurs, forces

const POINT_NAME = /[A-Z][₀-₉0-9]?['′]?/g;
/** « AB », « A'B' », ["A","B"] → deux noms de points connus. */
function pairOf(v, known) {
  const names = Array.isArray(v) ? v.map((n) => label(n, 3)) : (label(v, 8).match(POINT_NAME) || []);
  return names.length === 2 && names[0] !== names[1] && names.every((n) => known.has(n)) ? names : null;
}

function cleanGeometry(raw) {
  const known = new Map();
  const given = Array.isArray(raw.points) ? raw.points.map((p) => [p?.nom, [p?.x, p?.y]]) : Object.entries(raw.points && typeof raw.points === 'object' ? raw.points : {});
  for (const [name, at] of given.slice(0, 12)) {
    const n = label(name, 3);
    const x = number(at?.[0]);
    const y = number(at?.[1]);
    if (/^[A-Z][₀-₉0-9]?['′]?$/.test(n) && x !== null && y !== null) known.set(n, [x, y]);
  }
  const pairs = (v, max) => {
    const seen = new Set();
    return list(v, max).map((p) => pairOf(p, known)).filter((p) => p && !seen.has(p.join()) && seen.add(p.join()));
  };
  const spot = (v) => {
    if (typeof v === 'string' && known.has(label(v, 3))) return known.get(label(v, 3));
    const x = number(v?.[0]);
    const y = number(v?.[1]);
    return x !== null && y !== null ? [x, y] : null;
  };
  const segments = pairs(raw.segments, 16);
  const vecteurs = pairs(raw.vecteurs, 8);
  const droites = pairs(raw.droites, 5);
  const cercles = list(raw.cercles, 3).map((c) => ({ centre: spot(c?.centre), rayon: number(c?.rayon) })).filter((c) => c.centre && c.rayon > 0);
  const fleches = list(raw.fleches, 8).map((f) => ({ de: spot(f?.de), a: spot(f?.a), nom: label(f?.nom, 16) })).filter((f) => f.de && f.a && Math.hypot(f.a[0] - f.de[0], f.a[1] - f.de[1]) > 1e-6);
  const dist = ([p, q]) => Math.hypot(known.get(p)[0] - known.get(q)[0], known.get(p)[1] - known.get(q)[1]);

  // Tout ce qui est écrit sur la figure est comparé au dessin ; sinon on dit qu'elle n'est pas à l'échelle
  let scaled = true;
  const longueurs = [];
  const lengths = Array.isArray(raw.longueurs) ? raw.longueurs.map((l) => [l?.entre, l?.nom]) : Object.entries(raw.longueurs && typeof raw.longueurs === 'object' ? raw.longueurs : {});
  const ratios = [];
  for (const [between, text] of lengths.slice(0, 8)) {
    const pair = pairOf(between, known);
    const nom = label(text, 14);
    if (!pair || !nom || dist(pair) < 1e-6) continue;
    longueurs.push({ entre: pair, nom });
    const value = /^(\d+(?:[.,]\d+)?)\s*(?:mm|cm|dm|m|km)?$/.exec(nom);
    if (value) ratios.push(Number(value[1].replace(',', '.')) / dist(pair));
  }
  if (ratios.length > 1 && Math.max(...ratios) > Math.min(...ratios) * 1.12) scaled = false;
  const angles = [];
  for (const a of list(raw.angles, 5)) {
    const [en, de, vers] = [a?.en, a?.de, a?.a].map((n) => label(n, 3));
    if (new Set([en, de, vers]).size !== 3 || ![en, de, vers].every((n) => known.has(n))) continue;
    const dir = (n) => Math.atan2(known.get(n)[1] - known.get(en)[1], known.get(n)[0] - known.get(en)[0]);
    let real = Math.abs(dir(de) - dir(vers)) * (180 / Math.PI);
    if (real > 180) real = 360 - real;
    const nom = label(a?.nom, 10);
    const written = /^(\d+(?:[.,]\d+)?)\s*°$/.exec(nom);
    if (written && Math.abs(Number(written[1].replace(',', '.')) - real) > 4) scaled = false;
    angles.push({ en, de, a: vers, nom, droit: Math.abs(real - 90) < 1 || (written ? Number(written[1]) === 90 : false) });
  }

  const drawn = segments.length + vecteurs.length + droites.length + cercles.length + fleches.length;
  if (!drawn && known.size < 2) return null;
  const xs = [...known.values(), ...fleches.flatMap((f) => [f.de, f.a]), ...cercles.flatMap((c) => [[c.centre[0] - c.rayon, c.centre[1] - c.rayon], [c.centre[0] + c.rayon, c.centre[1] + c.rayon]])];
  const width = Math.max(...xs.map((p) => p[0])) - Math.min(...xs.map((p) => p[0]));
  const height = Math.max(...xs.map((p) => p[1])) - Math.min(...xs.map((p) => p[1]));
  if (!(Math.max(width, height) > 1e-6)) return null;
  return {
    type: 'geometrie',
    points: [...known].map(([nom, [x, y]]) => ({ nom, x, y })),
    segments, vecteurs, droites, cercles, fleches, angles, longueurs,
    ...(raw.repere === true ? { repere: true } : {}),
    ...(scaled ? {} : { echelle: false }),
  };
}

// ---------------------------------------------------------------- Barres, étapes, cycle, tableau

function cleanBars(raw) {
  const barres = list(raw.barres, 8).map((b) => ({ nom: label(b?.nom, 24), valeur: number(b?.valeur) })).filter((b) => b.nom && b.valeur !== null && b.valeur >= 0);
  if (barres.length < 2 || !barres.some((b) => b.valeur > 0)) return null;
  return { type: 'barres', unite: label(raw.unite, 10), barres };
}

function cleanSteps(raw, type) {
  const etapes = list(raw.etapes, 6).map((e) => label(typeof e === 'object' ? e?.nom ?? e?.texte : e, 90)).filter(Boolean);
  if (etapes.length < (type === 'cycle' ? 3 : 2)) return null;
  return { type, etapes, ...(type === 'cycle' && label(raw.centre, 40) ? { centre: label(raw.centre, 40) } : {}) };
}

function cleanTable(raw) {
  const colonnes = list(raw.colonnes, 4).map((c) => label(c, 30));
  if (colonnes.length < 2) return null;
  const lignes = list(raw.lignes, 7).filter(Array.isArray).map((l) => colonnes.map((_, i) => label(l[i], 70))).filter((l) => l.filter(Boolean).length >= 2);
  return lignes.length ? { type: 'tableau', colonnes, lignes } : null;
}

// ---------------------------------------------------------------- Tableaux de variation et de signes

/** « −∞ », « 3 », « -1/2 », « 0,5 » → nombre ; null pour « √2 », « e »… */
function valueOf(t) {
  const s = String(t).replace(/[−–]/g, '-').replace(/\s/g, '').replace(',', '.');
  if (/^\+?∞$/.test(s)) return Infinity;
  if (s === '-∞') return -Infinity;
  const f = /^([+-]?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(s);
  return f ? Number(f[1]) / Number(f[2] || 1) : null;
}
const increasing = (xs) => { const v = xs.map(valueOf).filter((n) => n !== null); return v.every((n, i) => i === 0 || n > v[i - 1]); };
const LEVELS = { haut: 2, milieu: 1, bas: 0 };

function cleanVariations(raw) {
  const x = list(raw.x, 6).map((v) => label(v, 8));
  const f = list(raw.f, 6).map((v) => label(v, 9));
  const niveaux = list(raw.niveaux, 6).map((v) => label(v, 8).toLowerCase());
  if (x.length < 2 || f.length !== x.length || niveaux.length !== x.length || x.some((v) => !v) || niveaux.some((n) => !(n in LEVELS)) || !increasing(x)) return null;
  // La flèche doit dire la même chose que les valeurs : elle monte si la valeur augmente
  for (let i = 1; i < f.length; i++) {
    const [a, b] = [valueOf(f[i - 1]), valueOf(f[i])];
    const up = LEVELS[niveaux[i]] - LEVELS[niveaux[i - 1]];
    if (up === 0) return null;
    if (a !== null && b !== null && Math.sign(b - a) !== Math.sign(up)) return null;
  }
  return { type: 'variations', nom: label(raw.nom, 8) || 'f(x)', x, f, niveaux };
}

function cleanSigns(raw) {
  const x = list(raw.x, 6).map((v) => label(v, 8));
  if (x.length < 2 || x.some((v) => !v) || !increasing(x)) return null;
  const cols = 2 * x.length - 1;
  const lignes = [];
  for (const l of list(raw.lignes, 5)) {
    let cases = list(l?.cases, 13).map((c) => label(c, 3).replace(/[-–]/g, '−'));
    // Les cases sous −∞ et +∞ ont été oubliées
    if (cases.length === cols - 2) cases = ['', ...cases, ''];
    if (cases.length !== cols || !label(l?.nom, 14)) return null;
    if (cases.some((c, i) => (i % 2 ? !/^[+−]$/.test(c) : !/^(?:0|\|\||)$/.test(c)))) return null;
    // Le signe ne change qu'en passant par 0 ou par une valeur interdite
    for (let i = 2; i < cols - 1; i += 2) if (!cases[i] && cases[i - 1] !== cases[i + 1]) return null;
    lignes.push({ nom: label(l.nom, 14), cases });
  }
  return lignes.length ? { type: 'signes', x, lignes } : null;
}

// ---------------------------------------------------------------- Entrée

/** Figure décrite par l'IA (ou renvoyée par l'appli) → figure sûre, ou null si on ne peut pas la dessiner juste. */
export function cleanFigure(raw) {
  if (!raw || typeof raw !== 'object' || !FIGURE_TYPES.includes(raw.type)) return null;
  const make = { courbe: cleanCurve, geometrie: cleanGeometry, barres: cleanBars, etapes: (r) => cleanSteps(r, 'etapes'), cycle: (r) => cleanSteps(r, 'cycle'), tableau: cleanTable, variations: cleanVariations, signes: cleanSigns }[raw.type];
  const figure = make(raw);
  return figure ? { ...figure, titre: label(raw.titre, 70) } : null;
}

/** Objet JSON qui commence au premier « { » : jusqu'à son accolade fermante (les textes entre guillemets sont sautés). */
function jsonObject(text) {
  const start = text.indexOf('{');
  if (start < 0) return null;
  let depth = 0;
  let quoted = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (c === '\\') { i++; continue; }
    if (c === '"') quoted = !quoted;
    else if (!quoted && c === '{') depth++;
    else if (!quoted && c === '}' && --depth === 0) return { json: text.slice(start, i + 1), end: i + 1 };
  }
  return { json: '', end: text.length }; // jamais refermé : tout ce qui suit fait partie du dessin coupé
}

/** Phrases qui montrent un dessin (« Regarde la courbe ci-dessous. »). */
const SHOWS = /(?:regarde|observe|voici|vois|sur|dans|j['’]ai (?:dessiné|tracé))\b[^.!?:\n]{0,40}\b(?:courbe|figure|dessin|schéma|croquis|graphique|tableau)\b/i;
const SHOWS_BELOW = /\b(?:courbe|figure|dessin|schéma|croquis|graphique|tableau)\b[^.!?:\n]{0,30}\bci-(?:dessous|contre)\b/i;

/** Le dessin annoncé ne peut pas être montré : on retire les phrases qui en parlent, si le message reste clair. */
export function withoutFigureMention(text, { onlyBelow = false } = {}) {
  const speaks = (s) => SHOWS_BELOW.test(s) || (!onlyBelow && SHOWS.test(s));
  if (!speaks(text)) return text;
  // Fin de phrase : ponctuation suivie d'une espace (jamais dans « 3.5 » ni dans une formule $…$)
  const kept = text.split('\n').map((line) => {
    const out = [];
    let from = 0;
    let math = false;
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '$') math = !math;
      if (!math && /[.!?:]/.test(line[i]) && (i === line.length - 1 || /\s/.test(line[i + 1]))) { out.push(line.slice(from, i + 1)); from = i + 1; }
    }
    if (from < line.length) out.push(line.slice(from));
    return out.filter((s) => !speaks(s)).join('').trim();
  }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return kept.replace(/\s+/g, ' ').length >= 40 ? kept : text;
}

/**
 * Sépare le message et le dessin : { texte, figure }. Au plus un dessin par message.
 * Dessin annoncé mais impossible à tracer juste : retiré, avec les phrases qui en parlaient.
 */
export function takeFigure(raw) {
  let text = String(raw || '');
  let figure = null;
  let announced = false;
  for (let at = text.indexOf(FIGURE_TAG); at >= 0; at = text.indexOf(FIGURE_TAG)) {
    announced = true;
    const rest = text.slice(at + FIGURE_TAG.length);
    const line = rest.indexOf('{') >= 0 && !/\S/.test(rest.slice(0, rest.indexOf('{')).replace(/[:`\s]|json/gi, '')) ? jsonObject(rest) : null;
    if (line?.json && !figure) {
      try { figure = cleanFigure(parseAiJson(line.json)); } catch { /* dessin illisible */ }
    }
    // Sans objet JSON après le mot : seule cette ligne est retirée
    const end = line ? line.end : (rest.indexOf('\n') >= 0 ? rest.indexOf('\n') : rest.length);
    text = `${text.slice(0, at)}${rest.slice(end)}`;
  }
  text = text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!figure) text = withoutFigureMention(text, { onlyBelow: !announced });
  return { texte: text, figure };
}

/** La figure remise en une ligne (la discussion relue par l'IA : elle peut la compléter au message suivant). */
export function figureLine(raw) {
  const figure = cleanFigure(raw);
  if (!figure) return '';
  const small = Object.fromEntries(Object.entries(figure).filter(([, v]) => v !== '' && !(Array.isArray(v) && !v.length)));
  if (figure.type === 'geometrie') {
    small.points = Object.fromEntries(figure.points.map((p) => [p.nom, [p.x, p.y]]));
    delete small.echelle;
    small.angles = figure.angles.map(({ en, de, a, nom }) => ({ en, de, a, nom }));
    small.longueurs = Object.fromEntries(figure.longueurs.map((l) => [l.entre.join(''), l.nom]));
    for (const k of ['segments', 'vecteurs', 'droites']) if (small[k]) small[k] = small[k].map((p) => p.join(''));
  }
  const line = JSON.stringify(small);
  return line.length <= 1200 ? `${FIGURE_TAG} ${line}` : '';
}

/** Mode d'emploi pour l'IA (dans la consigne de KONE). */
export const FIGURE_GUIDE = [
  'DESSINS : quand VOIR aide plus que lire (allure ou variations d’une fonction, triangle, vecteurs, forces, comparaison de nombres, étapes d’un phénomène, cycle, différence entre deux notions), ajoute UN dessin. De temps en temps seulement, environ un message sur trois, jamais pour décorer, jamais deux fois le même. L’appli le trace elle-même, juste sous ton message, à partir d’une ligne JSON :',
  `- La ligne commence par « ${FIGURE_TAG} », tient sur UNE ligne et vient juste avant la ligne ###KONAN. Sans $, sans LaTeX ni barre oblique inversée. Calcule toi-même chaque coordonnée et chaque valeur : le dessin doit être exact et dire la même chose que ton texte.`,
  '- Dans ton message, dis en une phrase ce qu’il faut y regarder (« Regarde le point S : c’est là que la courbe remonte. »). Si le dessin donne la réponse à la question que tu poses, ne le mets pas.',
  '- Sans cette ligne, ne parle jamais d’un dessin : l’élève n’en verrait pas.',
  'Modèles (garde exactement ces noms de clés, enlève ce qui ne sert pas) :',
  `${FIGURE_TAG} {"type":"courbe","titre":"Courbe de f","x":[-2,4],"y":[-2,6],"courbes":[{"f":"x^2-2x","nom":"f"}],"points":[{"x":1,"y":-1,"nom":"S"}],"verticales":[{"x":1,"nom":"x = 1"}],"axes":["x","y"]}`,
  '(f s’écrit avec x, + - * / ^, sqrt(), abs(), exp(), ln(), sin(), cos() ; "de" et "a" limitent une courbe ; axes de physique : ["t (s)","v (m/s)"].)',
  `${FIGURE_TAG} {"type":"geometrie","titre":"Triangle rectangle","points":{"A":[0,0],"B":[4,0],"C":[0,3]},"segments":["AB","BC","CA"],"vecteurs":["AB"],"cercles":[{"centre":"A","rayon":2}],"angles":[{"en":"A","de":"B","a":"C","nom":"90°"}],"longueurs":{"AB":"4 cm"},"fleches":[{"de":[0,0],"a":[0,-3],"nom":"P"}],"repere":false}`,
  '("fleches" : forces ou vitesses ; "repere":true montre les axes gradués.)',
  `${FIGURE_TAG} {"type":"barres","titre":"Population","unite":"M","barres":[{"nom":"1998","valeur":15},{"nom":"2021","valeur":29}]}`,
  `${FIGURE_TAG} {"type":"etapes","titre":"La digestion","etapes":["Bouche : broyage","Estomac : brassage","Intestin : absorption"]}   (ou "type":"cycle" avec "centre":"…")`,
  `${FIGURE_TAG} {"type":"tableau","titre":"Mitose et méiose","colonnes":["","Mitose","Méiose"],"lignes":[["Cellules filles","2","4"]]}`,
  `${FIGURE_TAG} {"type":"variations","titre":"Variations de f","nom":"f(x)","x":["−∞","1","+∞"],"f":["+∞","−1","+∞"],"niveaux":["haut","bas","haut"]}`,
  `${FIGURE_TAG} {"type":"signes","titre":"Signe de f","x":["−∞","1","3","+∞"],"lignes":[{"nom":"f(x)","cases":["","+","0","−","0","+",""]}]}`,
];
