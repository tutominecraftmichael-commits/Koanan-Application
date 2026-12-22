/**
 * Résolution d'équations de la Calculatrice KONAN (fondateur 2026-12-22 : « équation cubique, bicarrée, du second
 * degré avec discriminant… l'utilisateur n'aura pas besoin de faire un calcul mental… ça doit être bien fait »).
 *
 * Calculs EXACTS (fractions en entiers illimités, racines simplifiées k√m), puis valeurs approchées. Chaque résultat
 * vient avec les étapes écrites comme au tableau (formules du cours, puis les nombres de l'élève), au format du
 * MathRenderer (texte + $…$).
 *
 * Types : 1er degré, 2nd degré (discriminant), bicarrée (X = x²), 3e degré (racine évidente puis factorisation, sinon
 * valeurs approchées), système de 2 équations à 2 inconnues (déterminant).
 */

// ---------------------------------------------------------------------------------------------------------------
// Fractions exactes
// ---------------------------------------------------------------------------------------------------------------

export interface Q { n: bigint; d: bigint } // d > 0, fraction irréductible

const absB = (a: bigint) => (a < 0n ? -a : a);
function gcd(a: bigint, b: bigint): bigint {
  a = absB(a); b = absB(b);
  while (b) [a, b] = [b, a % b];
  return a || 1n;
}
const lcm = (a: bigint, b: bigint) => absB(a * b) / gcd(a, b);

export function q(n: bigint, d: bigint = 1n): Q {
  if (d === 0n) throw new Error('Division par zéro');
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
const ZERO = q(0n);
const ONE = q(1n);
const add = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Q, b: Q) => q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
const div = (a: Q, b: Q) => q(a.n * b.d, a.d * b.n);
const neg = (a: Q) => q(-a.n, a.d);
const isZero = (a: Q) => a.n === 0n;
const sgn = (a: Q) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
const eqQ = (a: Q, b: Q) => a.n === b.n && a.d === b.d;
const num = (a: Q) => Number(a.n) / Number(a.d);
const qi = (k: number) => q(BigInt(k));

/** Lit un coefficient tapé par l'élève : « −3 », « 2,5 », « 3/4 », « −1,5/2 ». Vide → null. */
export function parseCoef(raw: string): Q | null | 'invalid' {
  const s = raw.replace(/\s|\u202F/g, '').replace(/−/g, '-').replace(/\./g, ',');
  if (s === '' ) return null;
  const m = /^(-?)(\d+(?:,\d*)?|,\d+)(?:\/(\d+(?:,\d*)?|,\d+))?$/.exec(s);
  if (!m) return 'invalid';
  const dec = (t: string): Q => {
    const [i, f = ''] = t.split(',');
    return q(BigInt((i || '0') + f), 10n ** BigInt(f.length));
  };
  let v = dec(m[2]);
  if (m[3] !== undefined) {
    const den = dec(m[3]);
    if (isZero(den)) return 'invalid';
    v = div(v, den);
  }
  return m[1] ? neg(v) : v;
}

// ---------------------------------------------------------------------------------------------------------------
// Racines carrées simplifiées
// ---------------------------------------------------------------------------------------------------------------

function isqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (x * x > n) x--;
  while ((x + 1n) * (x + 1n) <= n) x++;
  return x;
}

/** N = k²·m avec m sans facteur carré (recherche des petits facteurs, puis test du carré parfait). */
function splitSquare(N: bigint): { k: bigint; m: bigint } {
  let k = 1n, m = 1n, n = N;
  for (let p = 2n; p * p <= n && p < 200000n; p += p === 2n ? 1n : 2n) {
    let c = 0;
    while (n % p === 0n) { n /= p; c++; }
    if (c) { k *= p ** BigInt(c >> 1); if (c & 1) m *= p; }
  }
  const r = isqrt(n);
  if (r * r === n) k *= r; else m *= n;
  return { k, m };
}

/** √(v) pour v ≥ 0 rationnel = coef·√m (m = 1 si la racine tombe juste). */
function sqrtQ(v: Q): { coef: Q; m: bigint } {
  const { k, m } = splitSquare(v.n * v.d); // √(n/d) = √(n·d)/d
  return { coef: q(k, v.d), m };
}

/** Nombre exact A + B·√m (·i si imag). */
interface Surd { A: Q; B: Q; m: bigint; imag: boolean }
const surdValue = (s: Surd) => num(s.A) + num(s.B) * Math.sqrt(Number(s.m));

// ---------------------------------------------------------------------------------------------------------------
// Écriture LaTeX
// ---------------------------------------------------------------------------------------------------------------

/** Fraction en LaTeX : « -\dfrac{3}{4} », « 5 ». */
export function texQ(a: Q): string {
  const s = a.n < 0n ? '-' : '';
  const n = absB(a.n);
  return a.d === 1n ? `${s}${n}` : `${s}\\dfrac{${n}}{${a.d}}`;
}
/** Entre parenthèses si négatif (ou si `frac` et non entier) : pour les substitutions « (−3)² − 4 × 2 × (−1) ». */
function par(a: Q, frac = false): string {
  return a.n < 0n || (frac && a.d !== 1n) ? `\\left(${texQ(a)}\\right)` : texQ(a);
}

/** A ± B√m (i) mis au même dénominateur : « \dfrac{3 - \sqrt{5}}{2} ». */
function texSurd(s: Surd): string {
  const bZero = isZero(s.B);
  if (bZero) return texQ(s.A);
  const R = lcm(s.A.d, s.B.d);
  const P = s.A.n * (R / s.A.d);
  const Qn = s.B.n * (R / s.B.d);
  const root = `${s.m > 1n ? `\\sqrt{${s.m}}` : ''}`;
  const qAbs = absB(Qn);
  const iPart = s.imag ? 'i' : '';
  const term = `${qAbs === 1n && (root || iPart) ? '' : qAbs}${iPart}${root}`;
  let numer: string;
  let leadingMinus = false;
  if (P === 0n) {
    if (Qn < 0n) leadingMinus = true;
    numer = term;
  } else {
    numer = `${P} ${Qn < 0n ? '-' : '+'} ${term}`;
  }
  if (R === 1n) return `${leadingMinus ? '-' : ''}${numer}`;
  return `${leadingMinus ? '-' : ''}\\dfrac{${numer}}{${R}}`;
}

/** Valeur approchée en français : « 0,3820 » → « 0,382 » ; entier → « 3 ». */
export function frNum(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '?';
  if (Math.abs(v) < 1e-12) v = 0;
  const r = Number(v.toFixed(digits));
  const sign = r < 0 ? '−' : '';
  const [i, f] = Math.abs(r).toString().split('.');
  const spaced = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
  return `${sign}${spaced}${f ? ',' + f : ''}`;
}
/** « = 0,25 » si la fraction s'écrit exactement en décimal court, sinon « ≈ 0,3333 ». Rien pour un entier. */
function approxQ(a: Q): string | null {
  if (a.d === 1n) return null;
  let d = a.d;
  for (const p of [2n, 5n]) while (d % p === 0n) d /= p;
  const v = num(a);
  if (d === 1n && Math.abs(Number(v.toFixed(4)) - v) < 1e-12) return `= ${frNum(v)}`;
  return `≈ ${frNum(v)}`;
}
const approxSurd = (s: Surd): string | null => (s.imag ? null : isZero(s.B) ? approxQ(s.A) : `≈ ${frNum(surdValue(s))}`);

/** Polynôme en LaTeX : coefficients du plus haut degré au plus bas ; null = lettre en couleur (pas encore tapé). */
export function texPoly(coefs: (Q | null)[], letters: string[], v = 'x'): string {
  const deg = coefs.length - 1;
  const parts: string[] = [];
  coefs.forEach((c, i) => {
    const p = deg - i;
    const pow = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
    if (c === null) {
      parts.push(`${parts.length ? '+ ' : ''}{\\color{#38BDF8}${letters[i]}}${pow}`);
      return;
    }
    if (isZero(c)) return;
    const negC = c.n < 0n;
    const a = negC ? neg(c) : c;
    const coefTex = pow && eqQ(a, ONE) ? '' : texQ(a);
    const sign = parts.length ? (negC ? '- ' : '+ ') : negC ? '-' : '';
    parts.push(`${sign}${coefTex}${pow}`);
  });
  return parts.length ? parts.join(' ') : '0';
}

// ---------------------------------------------------------------------------------------------------------------
// Résultats
// ---------------------------------------------------------------------------------------------------------------

export interface SolutionLine { name: string; exact: string; approx: string | null; value: number }
export interface SolveResult {
  ok: boolean;
  error?: string;
  /** Étapes au format MathRenderer (texte + $…$), dans l'ordre. */
  steps: string[];
  /** Solutions réelles, triées. */
  solutions: SolutionLine[];
  /** Solutions complexes (dans ℂ), s'il y en a. */
  complex: SolutionLine[];
  /** « S = \{…\} » en LaTeX. */
  setTex: string;
  /** Infini de solutions (système) ou toute valeur de x. */
  infinite?: string;
}

const fail = (error: string): SolveResult => ({ ok: false, error, steps: [], solutions: [], complex: [], setTex: '' });

function setOf(sols: SolutionLine[]): string {
  if (!sols.length) return 'S = \\varnothing';
  return `S = \\left\\{ ${[...sols].sort((a, b) => a.value - b.value).map((s) => s.exact).join(' \\,;\\, ')} \\right\\}`;
}
function solLine(name: string, s: Surd): SolutionLine {
  return { name, exact: texSurd(s), approx: approxSurd(s), value: s.imag ? NaN : surdValue(s) };
}
const surdQ = (a: Q): Surd => ({ A: a, B: ZERO, m: 1n, imag: false });

// ---------------------------------------------------------------------------------------------------------------
// 1er degré
// ---------------------------------------------------------------------------------------------------------------

export function solveLinear(a: Q, b: Q, v = 'x'): SolveResult {
  const steps: string[] = [`Équation : $${texPoly([a, b], ['a', 'b'], v)} = 0$ avec $a = ${texQ(a)}$ et $b = ${texQ(b)}$.`];
  if (isZero(a)) {
    if (isZero(b)) {
      steps.push('$a = 0$ et $b = 0$ : l’égalité $0 = 0$ est toujours vraie.');
      return { ok: true, steps, solutions: [], complex: [], setTex: 'S = \\mathbb{R}', infinite: `Tout nombre réel $${v}$ est solution.` };
    }
    steps.push(`$a = 0$ et $b \\neq 0$ : l’égalité $${texQ(b)} = 0$ est impossible.`);
    return { ok: true, steps, solutions: [], complex: [], setTex: 'S = \\varnothing' };
  }
  const x = div(neg(b), a);
  steps.push(`$a${v} + b = 0 \\iff a${v} = -b \\iff ${v} = -\\dfrac{b}{a}$`);
  steps.push(`$${v} = -\\dfrac{${texQ(b)}}{${texQ(a)}} = ${texQ(x)}$`);
  const sol = solLine(v, surdQ(x));
  return { ok: true, steps, solutions: [sol], complex: [], setTex: setOf([sol]) };
}

// ---------------------------------------------------------------------------------------------------------------
// 2nd degré
// ---------------------------------------------------------------------------------------------------------------

interface QuadOptions { v?: string; names?: [string, string]; intro?: boolean; extras?: boolean }

/** Racines exactes de ax² + bx + c (a ≠ 0) : réelles (A ± B√m) ou complexes (A ± iB√m). */
function quadRoots(a: Q, b: Q, c: Q) {
  const delta = sub(mul(b, b), mul(qi(4), mul(a, c)));
  const A = div(neg(b), mul(qi(2), a));
  const ds = sgn(delta);
  if (ds === 0) return { delta, ds, roots: [surdQ(A)] as Surd[], sqrt: null as null | { coef: Q; m: bigint } };
  const sq = sqrtQ(ds > 0 ? delta : neg(delta));
  const B = div(sq.coef, mul(qi(2), a)); // signe de a compris
  const imag = ds < 0;
  // x₁ = (−b − √Δ)/(2a), x₂ = (−b + √Δ)/(2a)
  const r1: Surd = sq.m === 1n && !imag ? surdQ(sub(A, B)) : { A, B: neg(B), m: sq.m, imag };
  const r2: Surd = sq.m === 1n && !imag ? surdQ(add(A, B)) : { A, B, m: sq.m, imag };
  return { delta, ds, roots: [r1, r2], sqrt: sq };
}

export function solveQuadratic(a: Q, b: Q, c: Q, opts: QuadOptions = {}): SolveResult {
  const v = opts.v || 'x';
  const [n1, n2] = opts.names || [`${v}_1`, `${v}_2`];
  if (isZero(a)) {
    const r = solveLinear(b, c, v);
    r.steps.unshift(`$a = 0$ : ce n’est plus une équation du second degré, elle devient $${texPoly([b, c], ['b', 'c'], v)} = 0$.`);
    return r;
  }
  const steps: string[] = [];
  if (opts.intro !== false) {
    steps.push(`Équation : $${texPoly([a, b, c], ['a', 'b', 'c'], v)} = 0$ avec $a = ${texQ(a)}$, $b = ${texQ(b)}$, $c = ${texQ(c)}$.`);
  }
  const { delta, ds, roots, sqrt } = quadRoots(a, b, c);
  steps.push('On calcule le discriminant : $\\Delta = b^2 - 4ac$');
  steps.push(`$\\Delta = ${par(b, true)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${texQ(delta)}$`);

  const twoA = `2 \\times ${par(a)}`;
  const minusB = `-${par(b)}`;
  if (ds > 0) {
    const sqrtTex = sqrt!.m === 1n ? texQ(sqrt!.coef) : texSurd({ A: ZERO, B: sqrt!.coef, m: sqrt!.m, imag: false });
    steps.push(`$\\Delta > 0$ : l’équation a deux solutions réelles.`);
    steps.push(`$${n1} = \\dfrac{-b - \\sqrt{\\Delta}}{2a}$ et $${n2} = \\dfrac{-b + \\sqrt{\\Delta}}{2a}$`);
    if (delta.d === 1n && sqrt!.m !== delta.n) steps.push(`$\\sqrt{\\Delta} = \\sqrt{${texQ(delta)}} = ${sqrtTex}$`);
    else if (delta.d !== 1n) steps.push(`$\\sqrt{\\Delta} = \\sqrt{${texQ(delta)}} = ${sqrtTex}$`);
    const sTex = delta.d === 1n && sqrt!.m === delta.n ? `\\sqrt{${delta.n}}` : sqrtTex;
    const s1 = solLine(n1, roots[0]);
    const s2 = solLine(n2, roots[1]);
    steps.push(`$${n1} = \\dfrac{${minusB} - ${sTex}}{${twoA}} = ${s1.exact}$${s1.approx ? ` ${s1.approx}` : ''}`);
    steps.push(`$${n2} = \\dfrac{${minusB} + ${sTex}}{${twoA}} = ${s2.exact}$${s2.approx ? ` ${s2.approx}` : ''}`);
    if (opts.extras !== false) {
      if (isZero(roots[0].B) && isZero(roots[1].B)) {
        steps.push(`Forme factorisée : $${texPoly([a, b, c], ['a', 'b', 'c'], v)} = ${eqQ(a, ONE) ? '' : eqQ(a, neg(ONE)) ? '-' : texQ(a)}${factorTex(roots[0].A, v)}${factorTex(roots[1].A, v)}$`);
      }
      steps.push(`Vérification : $${n1} + ${n2} = -\\dfrac{b}{a} = ${texQ(div(neg(b), a))}$ et $${n1} \\times ${n2} = \\dfrac{c}{a} = ${texQ(div(c, a))}$`);
    }
    const sols = [s1, s2];
    return { ok: true, steps, solutions: sols, complex: [], setTex: setOf(sols) };
  }
  if (ds === 0) {
    const n0 = opts.names ? opts.names[0] : `${v}_0`;
    const s0 = solLine(n0, roots[0]);
    steps.push('$\\Delta = 0$ : l’équation a une seule solution (solution double).');
    steps.push(`$${n0} = -\\dfrac{b}{2a} = -\\dfrac{${texQ(b)}}{${twoA}} = ${s0.exact}$${s0.approx ? ` ${s0.approx}` : ''}`);
    if (opts.extras !== false) {
      steps.push(`Forme factorisée : $${texPoly([a, b, c], ['a', 'b', 'c'], v)} = ${eqQ(a, ONE) ? '' : eqQ(a, neg(ONE)) ? '-' : texQ(a)}${factorTex(roots[0].A, v)}^2$`);
    }
    return { ok: true, steps, solutions: [s0], complex: [], setTex: setOf([s0]) };
  }
  steps.push(`$\\Delta < 0$ : l’équation n’a pas de solution dans $\\mathbb{R}$ (on ne peut pas prendre la racine carrée d’un nombre négatif).`);
  const z1 = solLine(n1.replace(v, 'z'), roots[0]);
  const z2 = solLine(n2.replace(v, 'z'), roots[1]);
  const sqrtNeg = sqrt!.m === 1n ? texQ(sqrt!.coef) : texSurd({ A: ZERO, B: sqrt!.coef, m: sqrt!.m, imag: false });
  steps.push(`Dans $\\mathbb{C}$ : $\\sqrt{-\\Delta} = \\sqrt{${texQ(neg(delta))}} = ${sqrtNeg}$, donc $${z1.name} = \\dfrac{-b - i\\sqrt{-\\Delta}}{2a} = ${z1.exact}$ et $${z2.name} = \\dfrac{-b + i\\sqrt{-\\Delta}}{2a} = ${z2.exact}$`);
  z1.approx = complexApprox(roots[0]);
  z2.approx = complexApprox(roots[1]);
  return { ok: true, steps, solutions: [], complex: [z1, z2], setTex: 'S = \\varnothing \\text{ dans } \\mathbb{R}' };
}

/** Valeur approchée d'un complexe A ± iB√m (rien si la forme exacte est déjà simple : « 2i », « 1 - 3i »). */
function complexApprox(s: Surd): string | null {
  if (s.m === 1n && s.A.d === 1n && s.B.d === 1n) return null;
  const re = num(s.A);
  const im = num(s.B) * Math.sqrt(Number(s.m));
  const imTxt = `${frNum(Math.abs(im))} i`;
  if (Math.abs(re) < 1e-12) return `≈ ${im < 0 ? '−' : ''}${imTxt}`;
  return `≈ ${frNum(re)} ${im < 0 ? '−' : '+'} ${imTxt}`;
}

/** « (x - 2) », « (x + \dfrac{1}{3}) », « x » pour la racine 0. */
function factorTex(r: Q, v: string): string {
  if (isZero(r)) return v;
  return r.n < 0n ? `\\left(${v} + ${texQ(neg(r))}\\right)` : `\\left(${v} - ${texQ(r)}\\right)`;
}

// ---------------------------------------------------------------------------------------------------------------
// Bicarrée ax⁴ + bx² + c = 0
// ---------------------------------------------------------------------------------------------------------------

export function solveBiquadratic(a: Q, b: Q, c: Q): SolveResult {
  if (isZero(a)) {
    if (isZero(b)) return solveLinear(ZERO, c);
    // bx² + c = 0
    const r = solveQuadratic(b, ZERO, c, { extras: false });
    r.steps.unshift(`$a = 0$ : l’équation devient $${texPoly([b, ZERO, c], ['b', '0', 'c'])} = 0$.`);
    return r;
  }
  const steps: string[] = [
    `Équation : $${texPoly([a, ZERO, b, ZERO, c], ['a', '0', 'b', '0', 'c'])} = 0$ avec $a = ${texQ(a)}$, $b = ${texQ(b)}$, $c = ${texQ(c)}$.`,
    `On pose $X = x^2$ (avec $X \\geq 0$). L’équation devient $${texPoly([a, b, c], ['a', 'b', 'c'], 'X')} = 0$.`,
  ];
  const inner = solveQuadratic(a, b, c, { v: 'X', intro: false, extras: false });
  steps.push(...inner.steps);
  const sols: SolutionLine[] = [];
  const complex: SolutionLine[] = [];
  if (!inner.solutions.length) {
    steps.push('Aucune valeur réelle de $X$ : l’équation en $x$ n’a donc pas de solution dans $\\mathbb{R}$.');
    return { ok: true, steps, solutions: [], complex: [], setTex: 'S = \\varnothing' };
  }
  steps.push('On revient à $x$ : $x^2 = X$.');
  const { roots } = quadRoots(a, b, c);
  roots.forEach((X, idx) => {
    const name = roots.length === 1 ? 'X_0' : `X_${idx + 1}`;
    const exact = texSurd(X);
    const val = surdValue(X);
    if (isZero(X.B)) {
      const s = sgn(X.A);
      if (s === 0) {
        steps.push(`Pour $${name} = 0$ : $x^2 = 0$ donne $x = 0$.`);
        sols.push({ name: 'x', exact: '0', approx: null, value: 0 });
      } else if (s > 0) {
        const r = sqrtQ(X.A);
        const pos = texSurd(r.m === 1n ? surdQ(r.coef) : { A: ZERO, B: r.coef, m: r.m, imag: false });
        steps.push(`Pour $${name} = ${exact}$ : $x^2 = ${exact}$ donne $x = -\\sqrt{${exact}} = -${pos}$ ou $x = \\sqrt{${exact}} = ${pos}$.`);
        const v = num(r.coef) * Math.sqrt(Number(r.m));
        const ap = r.m === 1n ? approxQ(r.coef) : `≈ ${frNum(v)}`;
        sols.push({ name: 'x', exact: `-${pos}`, approx: ap ? ap.replace(/^([=≈]) /, '$1 −') : null, value: -v });
        sols.push({ name: 'x', exact: pos, approx: ap, value: v });
      } else {
        const r = sqrtQ(neg(X.A));
        const pos = texSurd(r.m === 1n ? surdQ(r.coef) : { A: ZERO, B: r.coef, m: r.m, imag: false });
        steps.push(`Pour $${name} = ${exact}$ : impossible, car un carré $x^2$ n’est jamais négatif.`);
        complex.push({ name: 'z', exact: `-${pos === '1' ? '' : pos}i`, approx: null, value: NaN });
        complex.push({ name: 'z', exact: `${pos === '1' ? '' : pos}i`, approx: null, value: NaN });
      }
    } else if (val > 1e-12) {
      steps.push(`Pour $${name} = ${exact}$ (${frNum(val)} > 0) : $x = -\\sqrt{${exact}}$ ou $x = \\sqrt{${exact}}$.`);
      const v = Math.sqrt(val);
      sols.push({ name: 'x', exact: `-\\sqrt{${exact}}`, approx: `≈ ${frNum(-v)}`, value: -v });
      sols.push({ name: 'x', exact: `\\sqrt{${exact}}`, approx: `≈ ${frNum(v)}`, value: v });
    } else {
      steps.push(`Pour $${name} = ${exact}$ (≈ ${frNum(val)} < 0) : impossible, car un carré $x^2$ n’est jamais négatif.`);
    }
  });
  const named = sols.sort((p, r) => p.value - r.value).map((s, i) => ({ ...s, name: `x_${i + 1}` }));
  return { ok: true, steps, solutions: named, complex: complex.map((z, i) => ({ ...z, name: `z_${i + 1}` })), setTex: setOf(named) };
}

// ---------------------------------------------------------------------------------------------------------------
// 3e degré ax³ + bx² + cx + d = 0
// ---------------------------------------------------------------------------------------------------------------

const evalPoly = (coefs: Q[], x: Q) => coefs.reduce((acc, c) => add(mul(acc, x), c), ZERO);

function divisors(n: bigint): bigint[] | null {
  n = absB(n);
  if (n === 0n) return [];
  if (n > 10n ** 12n) return null;
  const small: bigint[] = [];
  const big: bigint[] = [];
  for (let i = 1n; i * i <= n; i++) {
    if (n % i === 0n) { small.push(i); if (i * i !== n) big.unshift(n / i); }
  }
  return [...small, ...big];
}

/** Racine rationnelle de a x³ + … (coefficients rationnels) : candidats ±p/q (p | d, q | a), petits d'abord. */
function rationalRoot(coefs: Q[]): Q | null {
  const L = coefs.reduce((acc, c) => lcm(acc, c.d), 1n);
  const ints = coefs.map((c) => c.n * (L / c.d));
  const lead = ints[0];
  const last = ints[ints.length - 1];
  if (last === 0n) return ZERO;
  const ps = divisors(last);
  const qs = divisors(lead);
  if (!ps || !qs) return null;
  const cands: Q[] = [];
  for (const p of ps) for (const qq of qs) { cands.push(q(p, qq)); cands.push(q(-p, qq)); }
  cands.sort((x, y) => Math.abs(num(x)) - Math.abs(num(y)) || num(y) - num(x));
  const seen = new Set<string>();
  for (const cnd of cands) {
    const key = `${cnd.n}/${cnd.d}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (isZero(evalPoly(coefs, cnd))) return cnd;
  }
  return null;
}

/** Racines numériques d'un polynôme du 3e degré (Cardan / méthode trigonométrique), affinées par Newton. */
function cubicNumeric(a: number, b: number, c: number, d: number): { real: number[]; complex: [number, number] | null } {
  const p = (3 * a * c - b * b) / (3 * a * a);
  const qq = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a);
  const shift = -b / (3 * a);
  const disc = (qq * qq) / 4 + (p * p * p) / 27;
  const newton = (x: number) => {
    for (let i = 0; i < 60; i++) {
      const f = ((a * x + b) * x + c) * x + d;
      const fp = (3 * a * x + 2 * b) * x + c;
      if (Math.abs(fp) < 1e-300) break;
      const nx = x - f / fp;
      if (Math.abs(nx - x) < 1e-15 * Math.max(1, Math.abs(x))) { x = nx; break; }
      x = nx;
    }
    return x;
  };
  if (disc < -1e-14) {
    const r = 2 * Math.sqrt(-p / 3);
    const phi = Math.acos(Math.max(-1, Math.min(1, ((3 * qq) / (2 * p)) * Math.sqrt(-3 / p))));
    const real = [0, 1, 2].map((k) => newton(r * Math.cos(phi / 3 - (2 * Math.PI * k) / 3) + shift)).sort((x, y) => x - y);
    return { real, complex: null };
  }
  const sq = Math.sqrt(Math.max(0, disc));
  const t = Math.cbrt(-qq / 2 + sq) + Math.cbrt(-qq / 2 - sq);
  const x0 = newton(t + shift);
  // Division par (x − x0) : a x² + (b + a x0) x + (c + x0 (b + a x0))
  const B = b + a * x0;
  const C = c + x0 * B;
  const D = B * B - 4 * a * C;
  if (D >= -1e-12) {
    const s = Math.sqrt(Math.max(0, D));
    const real = [x0, newton((-B - s) / (2 * a)), newton((-B + s) / (2 * a))].sort((x, y) => x - y);
    return { real, complex: null };
  }
  return { real: [x0], complex: [-B / (2 * a), Math.sqrt(-D) / (2 * Math.abs(a))] };
}

export function solveCubic(a: Q, b: Q, c: Q, d: Q): SolveResult {
  if (isZero(a)) {
    const r = solveQuadratic(b, c, d);
    r.steps.unshift(`$a = 0$ : ce n’est plus une équation du 3e degré, elle devient $${texPoly([b, c, d], ['b', 'c', 'd'])} = 0$.`);
    return r;
  }
  const coefs = [a, b, c, d];
  const poly = texPoly(coefs, ['a', 'b', 'c', 'd']);
  const steps: string[] = [`Équation : $P(x) = ${poly} = 0$ avec $a = ${texQ(a)}$, $b = ${texQ(b)}$, $c = ${texQ(c)}$, $d = ${texQ(d)}$.`];
  const r = rationalRoot(coefs);
  if (r) {
    // Horner : P(x) = (x − r)(a x² + b' x + c')
    const b1 = add(b, mul(r, a));
    const c1 = add(c, mul(r, b1));
    if (isZero(r)) {
      steps.push(`$d = 0$ : on met $x$ en facteur, $P(x) = x\\left(${texPoly([a, b, c], ['a', 'b', 'c'])}\\right)$, donc $x_1 = 0$ est solution.`);
    } else {
      steps.push(`On cherche une racine évidente : $P\\left(${texQ(r)}\\right) = ${par(a)} \\times ${par(r, true)}^3 + ${par(b)} \\times ${par(r, true)}^2 + ${par(c)} \\times ${par(r)} + ${par(d)} = 0$`);
      steps.push(`Donc $x_1 = ${texQ(r)}$ est solution et $P(x) = ${factorTex(r, 'x')}\\left(${texPoly([a, b1, c1], ['a', "b'", "c'"])}\\right)$ (division de $P$ par $${factorTex(r, 'x')}$, méthode de Horner).`);
    }
    steps.push(`On résout ensuite $${texPoly([a, b1, c1], ['a', 'b', 'c'])} = 0$ :`);
    const inner = solveQuadratic(a, b1, c1, { names: ['x_2', 'x_3'], intro: false, extras: false });
    steps.push(...inner.steps);
    const all: SolutionLine[] = [solLine('x_1', surdQ(r)), ...inner.solutions];
    // Sans doublon (racine double, ou r égale à une racine du facteur)
    const uniq: SolutionLine[] = [];
    for (const s of all) if (!uniq.some((u) => u.exact === s.exact)) uniq.push(s);
    // Mêmes noms que dans les étapes (x₁ = racine évidente, x₂ et x₃ du facteur du 2nd degré)
    if (uniq.length < all.length) steps.push('Une même valeur revient deux fois : c’est une solution double.');
    return { ok: true, steps, solutions: uniq, complex: inner.complex.map((z, i) => ({ ...z, name: `z_${i + 1}` })), setTex: setOf(uniq) };
  }
  steps.push('Aucune racine évidente (aucune fraction $\\pm\\dfrac{p}{q}$ possible n’annule $P$) : on donne des valeurs approchées (méthode de Cardan).');
  const res = cubicNumeric(num(a), num(b), num(c), num(d));
  steps.push(res.real.length === 3
    ? 'Le polynôme change trois fois de signe : l’équation a trois solutions réelles.'
    : 'L’équation a une seule solution réelle (et deux solutions complexes conjuguées).');
  // Pas de valeur exacte simple : seulement la valeur approchée
  const exactLess = res.real.map((x, i) => ({ name: res.real.length === 1 ? 'x_0' : `x_${i + 1}`, exact: '', approx: `≈ ${frNum(x)}`, value: x }));
  const complex = res.complex
    ? [
        { name: 'z_1', exact: '', approx: `≈ ${frNum(res.complex[0])} − ${frNum(res.complex[1])} i`, value: NaN },
        { name: 'z_2', exact: '', approx: `≈ ${frNum(res.complex[0])} + ${frNum(res.complex[1])} i`, value: NaN },
      ]
    : [];
  const setTex = `S \\approx \\left\\{ ${res.real.map((x) => frNum(x).replace('−', '-').replace(',', '{,}')).join(' \\,;\\, ')} \\right\\}`;
  return { ok: true, steps, solutions: exactLess, complex, setTex };
}

// ---------------------------------------------------------------------------------------------------------------
// Système 2 × 2 : a₁x + b₁y = c₁ ; a₂x + b₂y = c₂
// ---------------------------------------------------------------------------------------------------------------

export function texLinear2(a: Q | null, b: Q | null, c: Q | null, la: string, lb: string, lc: string): string {
  const withY = (() => {
    const parts: string[] = [];
    const term = (cf: Q | null, letter: string, v: string) => {
      if (cf === null) { parts.push(`${parts.length ? '+ ' : ''}{\\color{#38BDF8}${letter}}${v}`); return; }
      if (isZero(cf)) return;
      const negC = cf.n < 0n;
      const abs = negC ? neg(cf) : cf;
      parts.push(`${parts.length ? (negC ? '- ' : '+ ') : negC ? '-' : ''}${eqQ(abs, ONE) ? '' : texQ(abs)}${v}`);
    };
    term(a, la, 'x');
    term(b, lb, 'y');
    return parts.length ? parts.join(' ') : '0';
  })();
  const right = c === null ? `{\\color{#38BDF8}${lc}}` : texQ(c);
  return `${withY} = ${right}`;
}

export function solveSystem2(a1: Q, b1: Q, c1: Q, a2: Q, b2: Q, c2: Q): SolveResult {
  const steps: string[] = [
    `Système : $\\begin{cases} ${texLinear2(a1, b1, c1, 'a_1', 'b_1', 'c_1')} \\\\ ${texLinear2(a2, b2, c2, 'a_2', 'b_2', 'c_2')} \\end{cases}$`,
    'On calcule le déterminant : $D = a_1 b_2 - a_2 b_1$',
  ];
  const D = sub(mul(a1, b2), mul(a2, b1));
  const Dx = sub(mul(c1, b2), mul(c2, b1));
  const Dy = sub(mul(a1, c2), mul(a2, c1));
  steps.push(`$D = ${par(a1)} \\times ${par(b2)} - ${par(a2)} \\times ${par(b1)} = ${texQ(D)}$`);
  if (!isZero(D)) {
    const x = div(Dx, D);
    const y = div(Dy, D);
    steps.push('$D \\neq 0$ : le système a une seule solution.');
    steps.push(`$x = \\dfrac{c_1 b_2 - c_2 b_1}{D} = \\dfrac{${par(c1)} \\times ${par(b2)} - ${par(c2)} \\times ${par(b1)}}{${texQ(D)}} = ${texQ(x)}$${approxQ(x) ? ` ${approxQ(x)}` : ''}`);
    steps.push(`$y = \\dfrac{a_1 c_2 - a_2 c_1}{D} = \\dfrac{${par(a1)} \\times ${par(c2)} - ${par(a2)} \\times ${par(c1)}}{${texQ(D)}} = ${texQ(y)}$${approxQ(y) ? ` ${approxQ(y)}` : ''}`);
    return {
      ok: true,
      steps,
      solutions: [solLine('x', surdQ(x)), solLine('y', surdQ(y))],
      complex: [],
      setTex: `S = \\left\\{ \\left(${texQ(x)} \\,;\\, ${texQ(y)}\\right) \\right\\}`,
    };
  }
  const allZero = [a1, b1, a2, b2].every(isZero);
  if (isZero(Dx) && isZero(Dy) && !(allZero && (!isZero(c1) || !isZero(c2)))) {
    steps.push('$D = 0$ et les deux équations disent la même chose : le système a une infinité de solutions.');
    return { ok: true, steps, solutions: [], complex: [], setTex: 'S \\text{ : infinité de couples}', infinite: 'Tous les couples $(x\\,;\\,y)$ qui vérifient la première équation sont solutions.' };
  }
  steps.push('$D = 0$ mais les deux équations se contredisent : le système n’a pas de solution.');
  return { ok: true, steps, solutions: [], complex: [], setTex: 'S = \\varnothing' };
}

// ---------------------------------------------------------------------------------------------------------------
// Point d'entrée de l'écran « Équations »
// ---------------------------------------------------------------------------------------------------------------

export type EquationKind = 'lin' | 'quad' | 'biquad' | 'cubic' | 'sys2';

export const EQUATION_KINDS: { id: EquationKind; label: string; fields: string[] }[] = [
  { id: 'quad', label: '2nd degré', fields: ['a', 'b', 'c'] },
  { id: 'lin', label: '1er degré', fields: ['a', 'b'] },
  { id: 'biquad', label: 'Bicarrée', fields: ['a', 'b', 'c'] },
  { id: 'cubic', label: '3e degré', fields: ['a', 'b', 'c', 'd'] },
  { id: 'sys2', label: 'Système', fields: ['a_1', 'b_1', 'c_1', 'a_2', 'b_2', 'c_2'] },
];

/** L'équation telle que l'élève la remplit (lettres en couleur tant que la case est vide). */
export function equationTex(kind: EquationKind, coefs: (Q | null)[]): string {
  switch (kind) {
    case 'lin': return `${texPoly(coefs, ['a', 'b'])} = 0`;
    case 'quad': return `${texPoly(coefs, ['a', 'b', 'c'])} = 0`;
    case 'biquad': return `${texPoly([coefs[0], ZERO, coefs[1], ZERO, coefs[2]], ['a', '', 'b', '', 'c'])} = 0`;
    case 'cubic': return `${texPoly(coefs, ['a', 'b', 'c', 'd'])} = 0`;
    case 'sys2': return `\\begin{cases} ${texLinear2(coefs[0], coefs[1], coefs[2], 'a_1', 'b_1', 'c_1')} \\\\ ${texLinear2(coefs[3], coefs[4], coefs[5], 'a_2', 'b_2', 'c_2')} \\end{cases}`;
  }
}

/** Résout à partir des cases tapées (case vide = 0, sauf le premier coefficient qui doit être rempli). */
export function solveEquation(kind: EquationKind, raw: string[]): SolveResult {
  const fields = EQUATION_KINDS.find((k) => k.id === kind)!.fields;
  const vals: Q[] = [];
  for (let i = 0; i < fields.length; i++) {
    const p = parseCoef(raw[i] || '');
    if (p === 'invalid') return fail(`Le nombre écrit dans la case ${fields[i].replace('_', '')} n’est pas valide.`);
    if (p === null && i === 0 && kind !== 'sys2') return fail(`Remplis d’abord la case ${fields[0]}.`);
    vals.push(p === null ? ZERO : p);
  }
  try {
    switch (kind) {
      case 'lin': return solveLinear(vals[0], vals[1]);
      case 'quad': return solveQuadratic(vals[0], vals[1], vals[2]);
      case 'biquad': return solveBiquadratic(vals[0], vals[1], vals[2]);
      case 'cubic': return solveCubic(vals[0], vals[1], vals[2], vals[3]);
      case 'sys2': return solveSystem2(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5]);
    }
  } catch {
    return fail('Calcul impossible avec ces nombres.');
  }
}

/** Valeurs des cases (pour l'équation affichée en direct) ; case invalide ou vide → null. */
export function liveCoefs(raw: string[], count: number): (Q | null)[] {
  return Array.from({ length: count }, (_, i) => {
    const p = parseCoef(raw[i] || '');
    return p === 'invalid' ? null : p;
  });
}
