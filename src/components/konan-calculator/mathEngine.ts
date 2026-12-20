/**
 * KONAN CALCULATOR — Moteur mathématique structuré (AST / Slots) & Évaluateur exact (0 % eval).
 *
 * Fonctionnalités :
 * 1. Représentation en arbre de cases (CalcSlot / CalcNode) pour éditer naturellement :
 *    - Vraies fractions empilées (numérateur / dénominateur, y compris fractions imbriquées)
 *    - Racines carrées (√□), exposants (x², xʸ), fonctions (sin, cos, tan, arcsin, arccos, arctan, ln, log, 10ˣ, eˣ)
 *    - Navigation du curseur case par case, tap direct sur une case, et effacement intelligent (⌫)
 * 2. Évaluateur récursif descendant sécurisé (aucun eval(), aucun new Function()) :
 *    - Priorités opératoires, multiplication implicite (2π, 2(3+5), 3cos(60°), (1+2)(3+4))
 *    - Arithmétique rationnelle exacte (BigInt p/q simplifié par PGCD d'Euclide)
 *    - Valeurs trigonométriques exactes des angles remarquables (ex. cos(60°) = 1/2 en DEG → cos(60°) + 3/4 = 5/4 = 1,25)
 *    - Formatage francophone (virgule décimale « , », espace fine insécable pour les milliers)
 *    - Messages d'erreur humains et pédagogiques en français.
 */

export type AngleUnit = 'DEG' | 'RAD';

export type CalcFuncName =
  | 'sin'
  | 'cos'
  | 'tan'
  | 'asin'
  | 'acos'
  | 'atan'
  | 'ln'
  | 'log'
  | 'exp10'
  | 'expE';

export type CalcBinaryOp = '+' | '-' | '×' | '÷' | 'mod' | 'nCr' | 'nPr';

export interface CalcSlot {
  id: string;
  nodes: CalcNode[];
}

export type CalcNode =
  | { kind: 'char'; id: string; value: string } // '0'..'9' | ','
  | { kind: 'const'; id: string; name: 'pi' | 'e' | 'ans' }
  | { kind: 'op'; id: string; op: CalcBinaryOp }
  | { kind: 'postfix'; id: string; op: '!' | '°' | '%' }
  | { kind: 'paren'; id: string; side: '(' | ')' }
  | { kind: 'frac'; id: string; num: CalcSlot; den: CalcSlot }
  | { kind: 'sqrt'; id: string; rad: CalcSlot }
  | { kind: 'pow'; id: string; exp: CalcSlot }
  | { kind: 'func'; id: string; fn: CalcFuncName; arg: CalcSlot };

export interface CalcCursor {
  slotId: string;
  index: number;
}

export interface CalcDocument {
  root: CalcSlot;
  cursor: CalcCursor;
}

export interface ExactFraction {
  num: bigint;
  den: bigint; // Toujours > 0
}

export interface CalcEvalSuccess {
  ok: true;
  empty: boolean;
  value: number;
  decimalText: string;
  fraction: ExactFraction | null; // Présent si résultat rationnel exact non entier (den > 1) ou entier exact
  hasNonIntegerFraction: boolean; // Vrai si fraction exacte p/q avec q > 1 (ex: 5/4)
  fractionText: string | null;    // ex: "5/4" ou "−5/4"
}

export interface CalcEvalError {
  ok: false;
  empty: boolean;
  error: string;
}

export type CalcEvalResult = CalcEvalSuccess | CalcEvalError;

let idSeq = 1;
const uid = (prefix = 'n') => `${prefix}_${(idSeq++).toString(36)}`;

export function createEmptyDocument(): CalcDocument {
  const rootId = 'root';
  return {
    root: { id: rootId, nodes: [] },
    cursor: { slotId: rootId, index: 0 },
  };
}

export function cloneSlot(slot: CalcSlot): CalcSlot {
  return {
    id: slot.id,
    nodes: slot.nodes.map(cloneNode),
  };
}

function cloneNode(node: CalcNode): CalcNode {
  switch (node.kind) {
    case 'frac':
      return { ...node, num: cloneSlot(node.num), den: cloneSlot(node.den) };
    case 'sqrt':
      return { ...node, rad: cloneSlot(node.rad) };
    case 'pow':
      return { ...node, exp: cloneSlot(node.exp) };
    case 'func':
      return { ...node, arg: cloneSlot(node.arg) };
    default:
      return { ...node };
  }
}

export function cloneDoc(doc: CalcDocument): CalcDocument {
  return {
    root: cloneSlot(doc.root),
    cursor: { ...doc.cursor },
  };
}

export function isDocumentEmpty(doc: CalcDocument): boolean {
  return doc.root.nodes.length === 0;
}

interface SlotContext {
  slot: CalcSlot;
  parentSlot: CalcSlot | null;
  parentNode: CalcNode | null;
  parentIndex: number;
  role: 'root' | 'num' | 'den' | 'rad' | 'exp' | 'arg';
}

function findSlotContext(
  slot: CalcSlot,
  targetId: string,
  parentSlot: CalcSlot | null = null,
  parentNode: CalcNode | null = null,
  parentIndex = -1,
  role: SlotContext['role'] = 'root',
): SlotContext | null {
  if (slot.id === targetId) {
    return { slot, parentSlot, parentNode, parentIndex, role };
  }
  for (let i = 0; i < slot.nodes.length; i++) {
    const n = slot.nodes[i];
    if (n.kind === 'frac') {
      const inNum = findSlotContext(n.num, targetId, slot, n, i, 'num');
      if (inNum) return inNum;
      const inDen = findSlotContext(n.den, targetId, slot, n, i, 'den');
      if (inDen) return inDen;
    } else if (n.kind === 'sqrt') {
      const inRad = findSlotContext(n.rad, targetId, slot, n, i, 'rad');
      if (inRad) return inRad;
    } else if (n.kind === 'pow') {
      const inExp = findSlotContext(n.exp, targetId, slot, n, i, 'exp');
      if (inExp) return inExp;
    } else if (n.kind === 'func') {
      const inArg = findSlotContext(n.arg, targetId, slot, n, i, 'arg');
      if (inArg) return inArg;
    }
  }
  return null;
}

function ensureValidCursor(doc: CalcDocument): CalcContextPair {
  let ctx = findSlotContext(doc.root, doc.cursor.slotId);
  if (!ctx) {
    doc.cursor = { slotId: doc.root.id, index: doc.root.nodes.length };
    ctx = findSlotContext(doc.root, doc.root.id)!;
  }
  const clamped = Math.max(0, Math.min(ctx.slot.nodes.length, doc.cursor.index));
  doc.cursor.index = clamped;
  return { doc, ctx };
}

interface CalcContextPair {
  doc: CalcDocument;
  ctx: SlotContext;
}

function insertNodesAtCursor(rawDoc: CalcDocument, nodesToInsert: CalcNode[], nextCursor?: CalcCursor): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  ctx.slot.nodes.splice(doc.cursor.index, 0, ...nodesToInsert);
  doc.cursor = nextCursor || {
    slotId: ctx.slot.id,
    index: doc.cursor.index + nodesToInsert.length,
  };
  return doc;
}

/** Insère un chiffre '0'..'9'. */
export function insertDigit(doc: CalcDocument, digit: string): CalcDocument {
  if (!/^[0-9]$/.test(digit)) return doc;
  return insertNodesAtCursor(doc, [{ kind: 'char', id: uid('c'), value: digit }]);
}

/** Insère une virgule décimale francophone (empêche 2 virgules dans le même nombre). */
export function insertComma(rawDoc: CalcDocument): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const nodes = ctx.slot.nodes;
  const idx = doc.cursor.index;

  // Vérifie si le nombre courant possède déjà une virgule
  let k = idx - 1;
  while (k >= 0 && nodes[k].kind === 'char') {
    if ((nodes[k] as { kind: 'char'; value: string }).value === ',') return rawDoc;
    k--;
  }
  let m = idx;
  while (m < nodes.length && nodes[m].kind === 'char') {
    if ((nodes[m] as { kind: 'char'; value: string }).value === ',') return rawDoc;
    m++;
  }

  // Si aucun chiffre juste avant la virgule, préfixe automatiquement par '0,'
  const prev = idx > 0 ? nodes[idx - 1] : null;
  if (!prev || prev.kind !== 'char') {
    const zero: CalcNode = { kind: 'char', id: uid('c'), value: '0' };
    const comma: CalcNode = { kind: 'char', id: uid('c'), value: ',' };
    nodes.splice(idx, 0, zero, comma);
    doc.cursor = { slotId: ctx.slot.id, index: idx + 2 };
    return doc;
  }

  nodes.splice(idx, 0, { kind: 'char', id: uid('c'), value: ',' });
  doc.cursor = { slotId: ctx.slot.id, index: idx + 1 };
  return doc;
}

/** Insère un opérateur binaire (+, -, ×, ÷, mod, nCr, nPr) en remplaçant un opérateur doublon éventuel. */
export function insertOperator(rawDoc: CalcDocument, op: CalcBinaryOp): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const nodes = ctx.slot.nodes;
  const idx = doc.cursor.index;

  // Si le slot racine est vide et qu'on a une réponse précédente (ANS), préfixe par ANS pour +, ×, ÷
  if (ctx.role === 'root' && nodes.length === 0 && op !== '-') {
    const ansNode: CalcNode = { kind: 'const', id: uid('k'), name: 'ans' };
    const opNode: CalcNode = { kind: 'op', id: uid('o'), op };
    nodes.push(ansNode, opNode);
    doc.cursor = { slotId: ctx.slot.id, index: 2 };
    return doc;
  }

  const prev = idx > 0 ? nodes[idx - 1] : null;
  if (prev && prev.kind === 'op') {
    // Autorise '× -' ou '÷ -' (nombre négatif), sinon remplace l'opérateur précédent
    if (op === '-' && (prev.op === '×' || prev.op === '÷' || prev.op === 'mod')) {
      nodes.splice(idx, 0, { kind: 'op', id: uid('o'), op: '-' });
      doc.cursor = { slotId: ctx.slot.id, index: idx + 1 };
      return doc;
    }
    nodes[idx - 1] = { kind: 'op', id: uid('o'), op };
    return doc;
  }

  nodes.splice(idx, 0, { kind: 'op', id: uid('o'), op });
  doc.cursor = { slotId: ctx.slot.id, index: idx + 1 };
  return doc;
}

/** Insère une constante (π, e, ANS). */
export function insertConstant(doc: CalcDocument, name: 'pi' | 'e' | 'ans'): CalcDocument {
  return insertNodesAtCursor(doc, [{ kind: 'const', id: uid('k'), name }]);
}

/** Insère un opérateur postfixé (!, °, %). */
export function insertPostfix(rawDoc: CalcDocument, op: '!' | '°' | '%'): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  if (doc.cursor.index === 0 && ctx.role === 'root' && ctx.slot.nodes.length === 0) {
    // Applique sur ANS si l'écran est vide
    const ans: CalcNode = { kind: 'const', id: uid('k'), name: 'ans' };
    const post: CalcNode = { kind: 'postfix', id: uid('p'), op };
    ctx.slot.nodes.push(ans, post);
    doc.cursor = { slotId: ctx.slot.id, index: 2 };
    return doc;
  }
  ctx.slot.nodes.splice(doc.cursor.index, 0, { kind: 'postfix', id: uid('p'), op });
  doc.cursor.index += 1;
  return doc;
}

/** Insère une parenthèse explicite '(' ou ')'. */
export function insertParen(rawDoc: CalcDocument, side: '(' | ')'): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  // Astuce UX : si on tape ')' alors qu'on est à la fin de l'argument d'une fonction (ex: cos(60°|)),
  // on sort proprement de la fonction au lieu d'ajouter une parenthèse en trop !
  if (side === ')' && ctx.role === 'arg' && doc.cursor.index === ctx.slot.nodes.length && ctx.parentSlot) {
    let balance = 0;
    for (const n of ctx.slot.nodes) {
      if (n.kind === 'paren') balance += n.side === '(' ? 1 : -1;
    }
    if (balance <= 0) {
      doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex + 1 };
      return doc;
    }
  }
  ctx.slot.nodes.splice(doc.cursor.index, 0, { kind: 'paren', id: uid('pr'), side });
  doc.cursor.index += 1;
  return doc;
}

/** Touche intelligente « ( ) » du mode Standard. */
export function insertSmartParen(rawDoc: CalcDocument): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const before = ctx.slot.nodes.slice(0, doc.cursor.index);
  let openCount = 0;
  for (const n of before) {
    if (n.kind === 'paren') openCount += n.side === '(' ? 1 : -1;
  }
  const prev = before.length > 0 ? before[before.length - 1] : null;
  const prevIsValue =
    prev !== null &&
    (prev.kind === 'char' ||
      prev.kind === 'const' ||
      prev.kind === 'frac' ||
      prev.kind === 'sqrt' ||
      prev.kind === 'pow' ||
      prev.kind === 'func' ||
      prev.kind === 'postfix' ||
      (prev.kind === 'paren' && prev.side === ')'));

  if (prevIsValue && openCount > 0) {
    return insertParen(rawDoc, ')');
  }
  if (prevIsValue && ctx.role === 'arg' && ctx.parentSlot && doc.cursor.index === ctx.slot.nodes.length) {
    doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex + 1 };
    return doc;
  }
  return insertParen(rawDoc, '(');
}

/**
 * Insère une VRAIE fraction verticale empilée (□/□).
 * Comportement naturel :
 * - Si l'utilisateur vient de taper un nombre/terme juste avant (ex. « 3 » puis « □/□ »),
 *   « 3 » devient automatiquement le numérateur et le curseur se place au dénominateur !
 * - Sinon, crée une fraction vide □/□ avec le curseur dans le numérateur.
 */
export function insertFraction(rawDoc: CalcDocument): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const nodes = ctx.slot.nodes;
  const idx = doc.cursor.index;

  // Cherche un terme atomique immédiatement à gauche du curseur à absorber au numérateur
  let start = idx;
  if (start > 0) {
    const last = nodes[start - 1];
    if (last.kind === 'char') {
      while (start > 0 && nodes[start - 1].kind === 'char') start--;
    } else if (
      last.kind === 'const' ||
      last.kind === 'sqrt' ||
      last.kind === 'func' ||
      last.kind === 'frac'
    ) {
      start = idx - 1;
    }
  }

  const numSlot: CalcSlot = { id: uid('num'), nodes: [] };
  const denSlot: CalcSlot = { id: uid('den'), nodes: [] };
  const fracNode: CalcNode = { kind: 'frac', id: uid('frac'), num: numSlot, den: denSlot };

  if (start < idx) {
    const absorbed = nodes.splice(start, idx - start);
    numSlot.nodes = absorbed;
    nodes.splice(start, 0, fracNode);
    doc.cursor = { slotId: denSlot.id, index: 0 };
    return doc;
  }

  nodes.splice(idx, 0, fracNode);
  doc.cursor = { slotId: numSlot.id, index: 0 };
  return doc;
}

/** Insère une racine carrée √(□) et place le curseur sous le radical. */
export function insertSqrt(rawDoc: CalcDocument): CalcDocument {
  const radSlot: CalcSlot = { id: uid('rad'), nodes: [] };
  const node: CalcNode = { kind: 'sqrt', id: uid('sq'), rad: radSlot };
  return insertNodesAtCursor(rawDoc, [node], { slotId: radSlot.id, index: 0 });
}

/** Insère un exposant xʸ (curseur dans l'exposant) ou x² (exposant 2 pré-rempli, curseur après). */
export function insertPower(rawDoc: CalcDocument, presetSquared = false): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  // Si l'écran est vide, applique le carré / la puissance sur ANS
  const prefix: CalcNode[] =
    ctx.role === 'root' && ctx.slot.nodes.length === 0
      ? [{ kind: 'const', id: uid('k'), name: 'ans' }]
      : [];

  const expSlot: CalcSlot = {
    id: uid('exp'),
    nodes: presetSquared ? [{ kind: 'char', id: uid('c'), value: '2' }] : [],
  };
  const powNode: CalcNode = { kind: 'pow', id: uid('pw'), exp: expSlot };
  const toInsert = [...prefix, powNode];

  ctx.slot.nodes.splice(doc.cursor.index, 0, ...toInsert);
  if (presetSquared) {
    doc.cursor = { slotId: ctx.slot.id, index: doc.cursor.index + toInsert.length };
  } else {
    doc.cursor = { slotId: expSlot.id, index: 0 };
  }
  return doc;
}

/** Insère une fonction scientifique f(□) (ex. sin, cos, tan, ln, log, arcsin...) et place le curseur dedans. */
export function insertFunction(rawDoc: CalcDocument, fn: CalcFuncName): CalcDocument {
  if (fn === 'exp10') {
    // 10^□
    const one: CalcNode = { kind: 'char', id: uid('c'), value: '1' };
    const zero: CalcNode = { kind: 'char', id: uid('c'), value: '0' };
    const expSlot: CalcSlot = { id: uid('exp'), nodes: [] };
    const pow: CalcNode = { kind: 'pow', id: uid('pw'), exp: expSlot };
    return insertNodesAtCursor(rawDoc, [one, zero, pow], { slotId: expSlot.id, index: 0 });
  }
  if (fn === 'expE') {
    // e^□
    const eConst: CalcNode = { kind: 'const', id: uid('k'), name: 'e' };
    const expSlot: CalcSlot = { id: uid('exp'), nodes: [] };
    const pow: CalcNode = { kind: 'pow', id: uid('pw'), exp: expSlot };
    return insertNodesAtCursor(rawDoc, [eConst, pow], { slotId: expSlot.id, index: 0 });
  }
  const argSlot: CalcSlot = { id: uid('arg'), nodes: [] };
  const node: CalcNode = { kind: 'func', id: uid('fn'), fn, arg: argSlot };
  return insertNodesAtCursor(rawDoc, [node], { slotId: argSlot.id, index: 0 });
}

/** Déplace le curseur directement sur une case et position données (tap tactile). */
export function setCursor(rawDoc: CalcDocument, slotId: string, index?: number): CalcDocument {
  const doc = cloneDoc(rawDoc);
  const ctx = findSlotContext(doc.root, slotId);
  if (!ctx) return rawDoc;
  const targetIdx = typeof index === 'number' ? Math.max(0, Math.min(ctx.slot.nodes.length, index)) : ctx.slot.nodes.length;
  doc.cursor = { slotId, index: targetIdx };
  return doc;
}

/** Déplace le curseur vers la gauche (-1) ou la droite (+1) à travers les cases structurées. */
export function moveCursor(rawDoc: CalcDocument, dir: -1 | 1): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const idx = doc.cursor.index;
  const nodes = ctx.slot.nodes;

  if (dir === 1) {
    if (idx < nodes.length) {
      const next = nodes[idx];
      if (next.kind === 'frac') {
        doc.cursor = { slotId: next.num.id, index: 0 };
        return doc;
      }
      if (next.kind === 'sqrt') {
        doc.cursor = { slotId: next.rad.id, index: 0 };
        return doc;
      }
      if (next.kind === 'pow') {
        doc.cursor = { slotId: next.exp.id, index: 0 };
        return doc;
      }
      if (next.kind === 'func') {
        doc.cursor = { slotId: next.arg.id, index: 0 };
        return doc;
      }
      doc.cursor.index = idx + 1;
      return doc;
    }
    // Fin d'une sous-case : passe à la suivante (ex: numérateur → dénominateur → sortie de la fraction)
    if (ctx.role === 'num' && ctx.parentNode?.kind === 'frac') {
      doc.cursor = { slotId: ctx.parentNode.den.id, index: 0 };
      return doc;
    }
    if (ctx.parentSlot) {
      doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex + 1 };
      return doc;
    }
    return doc;
  }

  // dir === -1 (gauche)
  if (idx > 0) {
    const prev = nodes[idx - 1];
    if (prev.kind === 'frac') {
      doc.cursor = { slotId: prev.den.id, index: prev.den.nodes.length };
      return doc;
    }
    if (prev.kind === 'sqrt') {
      doc.cursor = { slotId: prev.rad.id, index: prev.rad.nodes.length };
      return doc;
    }
    if (prev.kind === 'pow') {
      doc.cursor = { slotId: prev.exp.id, index: prev.exp.nodes.length };
      return doc;
    }
    if (prev.kind === 'func') {
      doc.cursor = { slotId: prev.arg.id, index: prev.arg.nodes.length };
      return doc;
    }
    doc.cursor.index = idx - 1;
    return doc;
  }

  // Début d'une sous-case
  if (ctx.role === 'den' && ctx.parentNode?.kind === 'frac') {
    doc.cursor = { slotId: ctx.parentNode.num.id, index: ctx.parentNode.num.nodes.length };
    return doc;
  }
  if (ctx.parentSlot) {
    doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex };
    return doc;
  }
  return doc;
}

/** Effacement intelligent (⌫) respectant les fractions, racines, exposants et fonctions. */
export function backspaceDoc(rawDoc: CalcDocument): CalcDocument {
  const { doc, ctx } = ensureValidCursor(cloneDoc(rawDoc));
  const idx = doc.cursor.index;
  const nodes = ctx.slot.nodes;

  if (idx > 0) {
    const prev = nodes[idx - 1];
    if (prev.kind === 'frac') {
      if (prev.num.nodes.length === 0 && prev.den.nodes.length === 0) {
        nodes.splice(idx - 1, 1);
        doc.cursor.index = idx - 1;
        return doc;
      }
      doc.cursor = { slotId: prev.den.id, index: prev.den.nodes.length };
      return doc;
    }
    if (prev.kind === 'sqrt') {
      if (prev.rad.nodes.length === 0) {
        nodes.splice(idx - 1, 1);
        doc.cursor.index = idx - 1;
        return doc;
      }
      doc.cursor = { slotId: prev.rad.id, index: prev.rad.nodes.length };
      return doc;
    }
    if (prev.kind === 'pow') {
      if (prev.exp.nodes.length === 0) {
        nodes.splice(idx - 1, 1);
        doc.cursor.index = idx - 1;
        return doc;
      }
      doc.cursor = { slotId: prev.exp.id, index: prev.exp.nodes.length };
      return doc;
    }
    if (prev.kind === 'func') {
      if (prev.arg.nodes.length === 0) {
        nodes.splice(idx - 1, 1);
        doc.cursor.index = idx - 1;
        return doc;
      }
      doc.cursor = { slotId: prev.arg.id, index: prev.arg.nodes.length };
      return doc;
    }

    nodes.splice(idx - 1, 1);
    doc.cursor.index = idx - 1;
    return doc;
  }

  // idx === 0 dans une sous-case
  if (ctx.role === 'den' && ctx.parentNode?.kind === 'frac' && ctx.parentSlot) {
    if (ctx.slot.nodes.length === 0) {
      // Remonte à la fin du numérateur
      doc.cursor = { slotId: ctx.parentNode.num.id, index: ctx.parentNode.num.nodes.length };
      return doc;
    }
    doc.cursor = { slotId: ctx.parentNode.num.id, index: ctx.parentNode.num.nodes.length };
    return doc;
  }

  if (ctx.role === 'num' && ctx.parentNode?.kind === 'frac' && ctx.parentSlot) {
    if (ctx.parentNode.den.nodes.length === 0) {
      // Défait la fraction en conservant le contenu du numérateur
      const restored = ctx.slot.nodes;
      ctx.parentSlot.nodes.splice(ctx.parentIndex, 1, ...restored);
      doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex + restored.length };
      return doc;
    }
    doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex };
    return doc;
  }

  if ((ctx.role === 'rad' || ctx.role === 'exp' || ctx.role === 'arg') && ctx.parentSlot) {
    const restored = ctx.slot.nodes;
    ctx.parentSlot.nodes.splice(ctx.parentIndex, 1, ...restored);
    doc.cursor = { slotId: ctx.parentSlot.id, index: ctx.parentIndex };
    return doc;
  }

  return doc;
}

/** Construit un document pré-rempli à partir d'une fraction exacte ou d'un nombre décimal (historique / ANS). */
export function documentFromValue(decimalText: string, fraction?: ExactFraction | null): CalcDocument {
  if (fraction && fraction.den > 1n) {
    const rootId = 'root';
    const isNeg = fraction.num < 0n;
    const absNum = isNeg ? -fraction.num : fraction.num;
    const numSlot: CalcSlot = {
      id: uid('num'),
      nodes: [...absNum.toString()].map((ch) => ({ kind: 'char', id: uid('c'), value: ch })),
    };
    const denSlot: CalcSlot = {
      id: uid('den'),
      nodes: [...fraction.den.toString()].map((ch) => ({ kind: 'char', id: uid('c'), value: ch })),
    };
    const fracNode: CalcNode = { kind: 'frac', id: uid('frac'), num: numSlot, den: denSlot };
    const rootNodes: CalcNode[] = isNeg
      ? [{ kind: 'op', id: uid('o'), op: '-' }, fracNode]
      : [fracNode];
    return {
      root: { id: rootId, nodes: rootNodes },
      cursor: { slotId: rootId, index: rootNodes.length },
    };
  }

  const clean = decimalText.replace(/\s|\u202F|\u00A0/g, '').replace('−', '-');
  const nodes: CalcNode[] = [];
  for (const ch of clean) {
    if (ch === '-') nodes.push({ kind: 'op', id: uid('o'), op: '-' });
    else if (/[0-9,]/.test(ch)) nodes.push({ kind: 'char', id: uid('c'), value: ch });
  }
  return {
    root: { id: 'root', nodes },
    cursor: { slotId: 'root', index: nodes.length },
  };
}

/** Sérialise un document en résumé lisible pour l'historique (ex. « cos(60°) + 3/4 »). */
export function summarizeSlotPlain(slot: CalcSlot): string {
  let out = '';
  for (const n of slot.nodes) {
    switch (n.kind) {
      case 'char':
        out += n.value;
        break;
      case 'const':
        out += n.name === 'pi' ? 'π' : n.name === 'e' ? 'e' : 'ANS';
        break;
      case 'op':
        out += n.op === '-' ? ' − ' : ` ${n.op} `;
        break;
      case 'postfix':
        out += n.op;
        break;
      case 'paren':
        out += n.side;
        break;
      case 'frac':
        out += `(${summarizeSlotPlain(n.num)})/(${summarizeSlotPlain(n.den)})`;
        break;
      case 'sqrt':
        out += `√(${summarizeSlotPlain(n.rad)})`;
        break;
      case 'pow':
        out += `^(${summarizeSlotPlain(n.exp)})`;
        break;
      case 'func': {
        const label =
          n.fn === 'asin' ? 'arcsin' : n.fn === 'acos' ? 'arccos' : n.fn === 'atan' ? 'arctan' : n.fn;
        out += `${label}(${summarizeSlotPlain(n.arg)})`;
        break;
      }
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

// ============================================================================
// ARITHMÉTIQUE RATIONNELLE EXACTE (PGCD D'EUCLIDE SUR BIGINT)
// ============================================================================

const MAX_RAT_ABS = 10n ** 18n; // Garde-fou anti-explosion mémoire sur gros calculs

function absBig(x: bigint): bigint {
  return x < 0n ? -x : x;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = absBig(a);
  let y = absBig(b);
  while (y !== 0n) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x === 0n ? 1n : x;
}

export function makeRational(num: bigint, den: bigint): ExactFraction | null {
  if (den === 0n) throw new CalcDomainError('Division par zéro impossible');
  let n = num;
  let d = den;
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = gcdBigInt(n, d);
  n /= g;
  d /= g;
  if (absBig(n) > MAX_RAT_ABS || d > MAX_RAT_ABS) return null;
  return { num: n, den: d };
}

function ratAdd(a: ExactFraction | null, b: ExactFraction | null): ExactFraction | null {
  if (!a || !b) return null;
  return makeRational(a.num * b.den + b.num * a.den, a.den * b.den);
}

function ratSub(a: ExactFraction | null, b: ExactFraction | null): ExactFraction | null {
  if (!a || !b) return null;
  return makeRational(a.num * b.den - b.num * a.den, a.den * b.den);
}

function ratMul(a: ExactFraction | null, b: ExactFraction | null): ExactFraction | null {
  if (!a || !b) return null;
  return makeRational(a.num * b.num, a.den * b.den);
}

function ratDiv(a: ExactFraction | null, b: ExactFraction | null): ExactFraction | null {
  if (!a || !b) return null;
  if (b.num === 0n) throw new CalcDomainError('Division par zéro impossible');
  return makeRational(a.num * b.den, a.den * b.num);
}

function exactIntSqrt(n: bigint): bigint | null {
  if (n < 0n) return null;
  if (n === 0n) return 0n;
  if (n === 1n) return 1n;
  let x = 1n << (BigInt(n.toString(2).length + 1) >> 1n);
  for (;;) {
    const y = (x + n / x) >> 1n;
    if (y >= x) break;
    x = y;
  }
  return x * x === n ? x : null;
}

function ratSqrt(a: ExactFraction | null): ExactFraction | null {
  if (!a || a.num < 0n) return null;
  const sn = exactIntSqrt(a.num);
  const sd = exactIntSqrt(a.den);
  if (sn === null || sd === null) return null;
  return makeRational(sn, sd);
}

function ratPow(base: ExactFraction | null, exp: ExactFraction | null): ExactFraction | null {
  if (!base || !exp) return null;
  if (exp.den === 2n && absBig(exp.num) <= 15n) {
    const sq = ratSqrt(base);
    if (!sq) return null;
    return ratPow(sq, { num: exp.num, den: 1n });
  }
  if (exp.den !== 1n) return null;
  const k = Number(exp.num);
  if (!Number.isInteger(k) || Math.abs(k) > 40) return null;
  if (k === 0) return { num: 1n, den: 1n };
  if (k < 0) {
    if (base.num === 0n) throw new CalcDomainError('Division par zéro impossible');
    return makeRational(base.den ** BigInt(-k), base.num ** BigInt(-k));
  }
  return makeRational(base.num ** BigInt(k), base.den ** BigInt(k));
}

function parseDecimalToValue(str: string): EvalVal {
  const normalized = str.replace(/,/g, '.');
  if ((normalized.match(/\./g) || []).length > 1 || normalized === '.') {
    throw new CalcDomainError('Nombre décimal mal formé');
  }
  const floatVal = Number(normalized);
  if (!Number.isFinite(floatVal)) throw new CalcDomainError('Nombre trop grand');

  const parts = normalized.split('.');
  const intStr = parts[0] || '0';
  const fracStr = parts[1] || '';
  if (intStr.length + fracStr.length <= 16) {
    const den = 10n ** BigInt(fracStr.length);
    const num = BigInt(intStr + fracStr);
    return { val: floatVal, rat: makeRational(num, den) };
  }
  return { val: floatVal, rat: null };
}

// ============================================================================
// PARSEUR RÉCURSIF DESCENDANT SÉCURISÉ & ÉVALUATEUR
// ============================================================================

class CalcDomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CalcDomainError';
  }
}

interface EvalVal {
  val: number;
  rat: ExactFraction | null;
  /** Degrés explicites saisis avec le symbole ° (ex. 60°) */
  explicitDegrees?: number;
}

type FlatToken =
  | { kind: 'val'; evalVal: EvalVal }
  | { kind: 'op'; op: CalcBinaryOp | '^' }
  | { kind: 'postfix'; op: '!' | '°' | '%' }
  | { kind: 'lparen' }
  | { kind: 'rparen' };

export interface EvalOptions {
  angleUnit: AngleUnit;
  ansValue?: number;
  ansFraction?: ExactFraction | null;
  /** En aperçu temps réel, ferme silencieusement les parenthèses ouvertes en fin de saisie. */
  lenientPreview?: boolean;
}

function evalTrig(fn: 'sin' | 'cos' | 'tan', arg: EvalVal, angleUnit: AngleUnit): EvalVal {
  // Si l'utilisateur a tapé explicitement « 60° », arg.explicitDegrees contient 60 (toujours en degrés).
  // Sinon, on respecte le mode DEG | RAD affiché en haut à gauche.
  let deg: number | null = null;
  if (typeof arg.explicitDegrees === 'number') {
    deg = arg.explicitDegrees;
  } else if (angleUnit === 'DEG') {
    deg = arg.val;
  } else {
    // Mode RAD : détecte les multiples rationnels proches de π uniquement pour éliminer le bruit 1e-16
    const ratioPi = arg.val / Math.PI;
    const rounded12 = Math.round(ratioPi * 12);
    if (Math.abs(ratioPi * 12 - rounded12) < 1e-12) {
      deg = (rounded12 * 180) / 12;
    }
  }

  if (deg !== null && Number.isFinite(deg)) {
    const norm = ((deg % 360) + 360) % 360;
    const near = (target: number) => Math.abs(norm - target) < 1e-11;

    if (fn === 'sin') {
      if (near(0) || near(180) || near(360)) return { val: 0, rat: { num: 0n, den: 1n } };
      if (near(30) || near(150)) return { val: 0.5, rat: { num: 1n, den: 2n } };
      if (near(210) || near(330)) return { val: -0.5, rat: { num: -1n, den: 2n } };
      if (near(90)) return { val: 1, rat: { num: 1n, den: 1n } };
      if (near(270)) return { val: -1, rat: { num: -1n, den: 1n } };
    } else if (fn === 'cos') {
      if (near(90) || near(270)) return { val: 0, rat: { num: 0n, den: 1n } };
      if (near(60) || near(300)) return { val: 0.5, rat: { num: 1n, den: 2n } };
      if (near(120) || near(240)) return { val: -0.5, rat: { num: -1n, den: 2n } };
      if (near(0) || near(360)) return { val: 1, rat: { num: 1n, den: 1n } };
      if (near(180)) return { val: -1, rat: { num: -1n, den: 1n } };
    } else if (fn === 'tan') {
      if (near(90) || near(270)) throw new CalcDomainError('Tangente non définie pour cet angle');
      if (near(0) || near(180) || near(360)) return { val: 0, rat: { num: 0n, den: 1n } };
      if (near(45) || near(225)) return { val: 1, rat: { num: 1n, den: 1n } };
      if (near(135) || near(315)) return { val: -1, rat: { num: -1n, den: 1n } };
    }
  }

  const rad =
    typeof arg.explicitDegrees === 'number'
      ? (arg.explicitDegrees * Math.PI) / 180
      : angleUnit === 'DEG'
        ? (arg.val * Math.PI) / 180
        : arg.val;

  const raw = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
  if (!Number.isFinite(raw) || Math.abs(raw) > 1e15) {
    throw new CalcDomainError('Tangente non définie pour cet angle');
  }
  const snapped = Math.abs(raw) < 1e-14 ? 0 : raw;
  return { val: snapped, rat: snapped === 0 ? { num: 0n, den: 1n } : null };
}

function evalInverseTrig(fn: 'asin' | 'acos' | 'atan', arg: EvalVal, angleUnit: AngleUnit): EvalVal {
  if ((fn === 'asin' || fn === 'acos') && (arg.val < -1 - 1e-12 || arg.val > 1 + 1e-12)) {
    throw new CalcDomainError('Valeur hors domaine [−1 ; 1]');
  }
  const clamped = fn === 'atan' ? arg.val : Math.max(-1, Math.min(1, arg.val));
  const rad = fn === 'asin' ? Math.asin(clamped) : fn === 'acos' ? Math.acos(clamped) : Math.atan(clamped);
  if (angleUnit === 'DEG') {
    const deg = (rad * 180) / Math.PI;
    const rounded = Math.round(deg * 2) / 2;
    if (Math.abs(deg - rounded) < 1e-11) {
      const isHalf = !Number.isInteger(rounded);
      return {
        val: rounded,
        rat: isHalf ? makeRational(BigInt(Math.round(rounded * 2)), 2n) : { num: BigInt(rounded), den: 1n },
      };
    }
    return { val: deg, rat: null };
  }
  return { val: rad, rat: rad === 0 ? { num: 0n, den: 1n } : null };
}

function evalFactorial(v: EvalVal): EvalVal {
  if (!Number.isFinite(v.val) || v.val < 0 || Math.abs(v.val - Math.round(v.val)) > 1e-11) {
    throw new CalcDomainError('Factorielle réservée aux entiers ≥ 0');
  }
  const n = Math.round(v.val);
  if (n > 170) throw new CalcDomainError('Résultat trop grand (dépassement)');
  let accFloat = 1;
  let accBig: bigint | null = 1n;
  for (let i = 2; i <= n; i++) {
    accFloat *= i;
    if (accBig !== null) {
      accBig *= BigInt(i);
      if (accBig > MAX_RAT_ABS) accBig = null;
    }
  }
  return { val: accFloat, rat: accBig !== null ? { num: accBig, den: 1n } : null };
}

function evalCombPerm(op: 'nCr' | 'nPr', a: EvalVal, b: EvalVal): EvalVal {
  const n = Math.round(a.val);
  const r = Math.round(b.val);
  if (
    a.val < 0 ||
    b.val < 0 ||
    Math.abs(a.val - n) > 1e-11 ||
    Math.abs(b.val - r) > 1e-11 ||
    r > n
  ) {
    throw new CalcDomainError('Entiers requis avec 0 ≤ k ≤ n');
  }
  if (n > 170) throw new CalcDomainError('Résultat trop grand (dépassement)');
  if (op === 'nPr') {
    let res = 1;
    let big: bigint | null = 1n;
    for (let i = 0; i < r; i++) {
      const term = n - i;
      res *= term;
      if (big !== null) {
        big *= BigInt(term);
        if (big > MAX_RAT_ABS) big = null;
      }
    }
    return { val: res, rat: big !== null ? { num: big, den: 1n } : null };
  }
  const k = Math.min(r, n - r);
  let res = 1;
  let bigNum: bigint | null = 1n;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
    if (bigNum !== null) {
      bigNum = (bigNum * BigInt(n - k + i)) / BigInt(i);
      if (bigNum > MAX_RAT_ABS) bigNum = null;
    }
  }
  return { val: Math.round(res), rat: bigNum !== null ? { num: bigNum, den: 1n } : null };
}

function tokenizeSlot(slot: CalcSlot, opts: EvalOptions): FlatToken[] {
  const tokens: FlatToken[] = [];
  const nodes = slot.nodes;
  let i = 0;

  while (i < nodes.length) {
    const n = nodes[i];

    if (n.kind === 'char') {
      let numStr = '';
      while (i < nodes.length && nodes[i].kind === 'char') {
        numStr += (nodes[i] as { kind: 'char'; value: string }).value;
        i++;
      }
      tokens.push({ kind: 'val', evalVal: parseDecimalToValue(numStr) });
      continue;
    }

    if (n.kind === 'const') {
      if (n.name === 'pi') tokens.push({ kind: 'val', evalVal: { val: Math.PI, rat: null } });
      else if (n.name === 'e') tokens.push({ kind: 'val', evalVal: { val: Math.E, rat: null } });
      else {
        const ansVal = typeof opts.ansValue === 'number' ? opts.ansValue : 0;
        tokens.push({ kind: 'val', evalVal: { val: ansVal, rat: opts.ansFraction ?? null } });
      }
      i++;
      continue;
    }

    if (n.kind === 'op') {
      tokens.push({ kind: 'op', op: n.op });
      i++;
      continue;
    }

    if (n.kind === 'postfix') {
      tokens.push({ kind: 'postfix', op: n.op });
      i++;
      continue;
    }

    if (n.kind === 'paren') {
      tokens.push(n.side === '(' ? { kind: 'lparen' } : { kind: 'rparen' });
      i++;
      continue;
    }

    if (n.kind === 'frac') {
      if (n.num.nodes.length === 0 || n.den.nodes.length === 0) {
        throw new CalcDomainError('Fraction incomplète (remplis le haut et le bas)');
      }
      const numVal = evaluateSlotInternal(n.num, opts);
      const denVal = evaluateSlotInternal(n.den, opts);
      if (Math.abs(denVal.val) < 1e-15 && (!denVal.rat || denVal.rat.num === 0n)) {
        throw new CalcDomainError('Division par zéro impossible');
      }
      const rat = ratDiv(numVal.rat, denVal.rat);
      const val = rat ? Number(rat.num) / Number(rat.den) : numVal.val / denVal.val;
      tokens.push({ kind: 'val', evalVal: { val, rat } });
      i++;
      continue;
    }

    if (n.kind === 'sqrt') {
      if (n.rad.nodes.length === 0) throw new CalcDomainError('Racine incomplète');
      const inner = evaluateSlotInternal(n.rad, opts);
      if (inner.val < -1e-14) throw new CalcDomainError("Racine d'un nombre négatif");
      const safeVal = Math.max(0, inner.val);
      const rat = ratSqrt(inner.rat);
      const val = rat ? Number(rat.num) / Number(rat.den) : Math.sqrt(safeVal);
      tokens.push({ kind: 'val', evalVal: { val, rat } });
      i++;
      continue;
    }

    if (n.kind === 'pow') {
      if (n.exp.nodes.length === 0) throw new CalcDomainError('Exposant manquant');
      const expVal = evaluateSlotInternal(n.exp, opts);
      tokens.push({ kind: 'op', op: '^' });
      tokens.push({ kind: 'val', evalVal: expVal });
      i++;
      continue;
    }

    if (n.kind === 'func') {
      if (n.arg.nodes.length === 0) throw new CalcDomainError('Argument manquant dans la fonction');
      const arg = evaluateSlotInternal(n.arg, opts);
      let out: EvalVal;
      if (n.fn === 'sin' || n.fn === 'cos' || n.fn === 'tan') {
        out = evalTrig(n.fn, arg, opts.angleUnit);
      } else if (n.fn === 'asin' || n.fn === 'acos' || n.fn === 'atan') {
        out = evalInverseTrig(n.fn, arg, opts.angleUnit);
      } else if (n.fn === 'ln') {
        if (arg.val <= 0) throw new CalcDomainError('Logarithme réservé aux nombres > 0');
        const v = Math.log(arg.val);
        out = { val: v, rat: arg.rat && arg.rat.num === 1n && arg.rat.den === 1n ? { num: 0n, den: 1n } : null };
      } else if (n.fn === 'log') {
        if (arg.val <= 0) throw new CalcDomainError('Logarithme réservé aux nombres > 0');
        const v = Math.log10(arg.val);
        const rounded = Math.round(v);
        const isPow10 = Math.abs(v - rounded) < 1e-12;
        out = { val: isPow10 ? rounded : v, rat: isPow10 ? { num: BigInt(rounded), den: 1n } : null };
      } else if (n.fn === 'exp10') {
        const v = 10 ** arg.val;
        out = { val: v, rat: ratPow({ num: 10n, den: 1n }, arg.rat) };
      } else {
        const v = Math.exp(arg.val);
        out = { val: v, rat: arg.val === 0 ? { num: 1n, den: 1n } : null };
      }
      tokens.push({ kind: 'val', evalVal: out });
      i++;
      continue;
    }

    i++;
  }

  // Insertion de la multiplication implicite : 2π, 2(3+5), (1+2)(3+4), 3!2, 50%×...
  const withImplicit: FlatToken[] = [];
  for (let k = 0; k < tokens.length; k++) {
    const curr = tokens[k];
    if (k > 0) {
      const prev = tokens[k - 1];
      const leftEndsValue = prev.kind === 'val' || prev.kind === 'rparen' || prev.kind === 'postfix';
      const rightStartsValue = curr.kind === 'val' || curr.kind === 'lparen';
      if (leftEndsValue && rightStartsValue) {
        withImplicit.push({ kind: 'op', op: '×' });
      }
    }
    withImplicit.push(curr);
  }

  // En mode aperçu temps réel, ferme les '(' encore ouverts en fin de saisie
  if (opts.lenientPreview) {
    let balance = 0;
    for (const t of withImplicit) {
      if (t.kind === 'lparen') balance++;
      else if (t.kind === 'rparen') balance--;
    }
    while (balance > 0) {
      withImplicit.push({ kind: 'rparen' });
      balance--;
    }
  }

  return withImplicit;
}

class RecursiveEvaluator {
  private pos = 0;
  private readonly tokens: FlatToken[];
  private readonly opts: EvalOptions;

  constructor(tokens: FlatToken[], opts: EvalOptions) {
    this.tokens = tokens;
    this.opts = opts;
  }

  parse(): EvalVal {
    if (this.tokens.length === 0) throw new CalcDomainError('Expression vide');
    const res = this.parseAddSub();
    if (this.pos < this.tokens.length) {
      const leftover = this.tokens[this.pos];
      if (leftover.kind === 'rparen') throw new CalcDomainError('Parenthèse manquante');
      throw new CalcDomainError('Expression incomplète');
    }
    if (!Number.isFinite(res.val)) throw new CalcDomainError('Résultat trop grand (dépassement)');
    return res;
  }

  private peek(): FlatToken | undefined {
    return this.tokens[this.pos];
  }

  private parseAddSub(): EvalVal {
    let left = this.parseMulDiv();
    for (;;) {
      const t = this.peek();
      if (t?.kind === 'op' && (t.op === '+' || t.op === '-')) {
        this.pos++;
        const right = this.parseMulDiv();
        if (t.op === '+') {
          const rat = ratAdd(left.rat, right.rat);
          left = { val: rat ? Number(rat.num) / Number(rat.den) : left.val + right.val, rat };
        } else {
          const rat = ratSub(left.rat, right.rat);
          left = { val: rat ? Number(rat.num) / Number(rat.den) : left.val - right.val, rat };
        }
      } else {
        return left;
      }
    }
  }

  private parseMulDiv(): EvalVal {
    let left = this.parseUnary();
    for (;;) {
      const t = this.peek();
      if (
        t?.kind === 'op' &&
        (t.op === '×' || t.op === '÷' || t.op === 'mod' || t.op === 'nCr' || t.op === 'nPr')
      ) {
        this.pos++;
        const right = this.parseUnary();
        if (t.op === '×') {
          const rat = ratMul(left.rat, right.rat);
          left = { val: rat ? Number(rat.num) / Number(rat.den) : left.val * right.val, rat };
        } else if (t.op === '÷') {
          if (Math.abs(right.val) < 1e-15 && (!right.rat || right.rat.num === 0n)) {
            throw new CalcDomainError('Division par zéro impossible');
          }
          const rat = ratDiv(left.rat, right.rat);
          left = { val: rat ? Number(rat.num) / Number(rat.den) : left.val / right.val, rat };
        } else if (t.op === 'mod') {
          if (Math.abs(right.val) < 1e-15) throw new CalcDomainError('Division par zéro impossible');
          const modVal = ((left.val % right.val) + right.val) % right.val;
          const isInt = Number.isInteger(left.val) && Number.isInteger(right.val);
          left = {
            val: modVal,
            rat: isInt ? { num: BigInt(Math.round(modVal)), den: 1n } : null,
          };
        } else {
          left = evalCombPerm(t.op, left, right);
        }
      } else {
        return left;
      }
    }
  }

  private parseUnary(): EvalVal {
    const t = this.peek();
    if (t?.kind === 'op' && (t.op === '+' || t.op === '-')) {
      this.pos++;
      const operand = this.parseUnary();
      if (t.op === '-') {
        return {
          val: -operand.val,
          rat: operand.rat ? { num: -operand.rat.num, den: operand.rat.den } : null,
          ...(typeof operand.explicitDegrees === 'number' ? { explicitDegrees: -operand.explicitDegrees } : {}),
        };
      }
      return operand;
    }
    return this.parsePower();
  }

  private parsePower(): EvalVal {
    const base = this.parsePostfix();
    const t = this.peek();
    if (t?.kind === 'op' && t.op === '^') {
      this.pos++;
      const exp = this.parseUnary(); // Associativité à droite : 2^3^2 = 2^(3^2)
      if (base.val === 0 && exp.val < 0) throw new CalcDomainError('Division par zéro impossible');
      if (base.val < 0 && !Number.isInteger(exp.val)) {
        throw new CalcDomainError('Puissance non entière sur un nombre négatif');
      }
      const rat = ratPow(base.rat, exp.rat);
      const val = rat ? Number(rat.num) / Number(rat.den) : base.val ** exp.val;
      return { val, rat };
    }
    return base;
  }

  private parsePostfix(): EvalVal {
    let atom = this.parsePrimary();
    for (;;) {
      const t = this.peek();
      if (t?.kind !== 'postfix') break;
      this.pos++;
      if (t.op === '!') {
        atom = evalFactorial(atom);
      } else if (t.op === '%') {
        const rat = ratDiv(atom.rat, { num: 100n, den: 1n });
        atom = { val: rat ? Number(rat.num) / Number(rat.den) : atom.val / 100, rat };
      } else if (t.op === '°') {
        const degVal = atom.val;
        if (this.opts.angleUnit === 'RAD') {
          atom = { val: (degVal * Math.PI) / 180, rat: null, explicitDegrees: degVal };
        } else {
          atom = { ...atom, explicitDegrees: degVal };
        }
      }
    }
    return atom;
  }

  private parsePrimary(): EvalVal {
    const t = this.peek();
    if (!t) throw new CalcDomainError('Expression incomplète');
    if (t.kind === 'val') {
      this.pos++;
      return t.evalVal;
    }
    if (t.kind === 'lparen') {
      this.pos++;
      const inner = this.parseAddSub();
      const close = this.peek();
      if (!close || close.kind !== 'rparen') {
        throw new CalcDomainError('Parenthèse manquante');
      }
      this.pos++;
      return inner;
    }
    if (t.kind === 'rparen') {
      throw new CalcDomainError('Parenthèse manquante');
    }
    throw new CalcDomainError('Expression incomplète');
  }
}

function evaluateSlotInternal(slot: CalcSlot, opts: EvalOptions): EvalVal {
  const tokens = tokenizeSlot(slot, opts);
  const parser = new RecursiveEvaluator(tokens, opts);
  return parser.parse();
}

/** Formate un nombre selon l'usage francophone (virgule « , » et espace fine insécable « \u202F »). */
export function formatFrenchNumber(val: number): string {
  if (!Number.isFinite(val)) return 'Erreur';
  const normalizedZero = Object.is(val, -0) || Math.abs(val) < 1e-14 ? 0 : val;
  const sign = normalizedZero < 0 ? '−' : '';
  const abs = Math.abs(normalizedZero);

  if (abs > 0 && (abs >= 1e12 || abs < 1e-9)) {
    const expStr = abs.toExponential(6);
    const [mantissa, expPart] = expStr.split('e');
    const cleanMantissa = Number(mantissa).toString().replace('.', ',');
    const expNum = Number(expPart);
    return `${sign}${cleanMantissa} × 10^${expNum}`;
  }

  // Élimine les artefacts flottants type 0.30000000000000004
  const roundedStr = Number(abs.toPrecision(12)).toString();
  const [intPart, decPart] = roundedStr.split('.');
  const spacedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
  return decPart ? `${sign}${spacedInt},${decPart}` : `${sign}${spacedInt}`;
}

export function formatExactFractionText(frac: ExactFraction): string {
  const sign = frac.num < 0n ? '−' : '';
  const absN = frac.num < 0n ? -frac.num : frac.num;
  return frac.den === 1n ? `${sign}${absN.toString()}` : `${sign}${absN.toString()}/${frac.den.toString()}`;
}

/** Évalue l'ensemble du document de la calculatrice. */
export function evaluateDocument(doc: CalcDocument, opts: EvalOptions): CalcEvalResult {
  if (isDocumentEmpty(doc)) {
    return { ok: false, empty: true, error: '' };
  }
  try {
    const res = evaluateSlotInternal(doc.root, opts);
    const hasNonIntegerFraction = Boolean(res.rat && res.rat.den > 1n);
    return {
      ok: true,
      empty: false,
      value: res.val,
      decimalText: formatFrenchNumber(res.val),
      fraction: res.rat,
      hasNonIntegerFraction,
      fractionText: res.rat ? formatExactFractionText(res.rat) : null,
    };
  } catch (err) {
    const msg = err instanceof CalcDomainError ? err.message : 'Expression incomplète';
    return {
      ok: false,
      empty: false,
      error: msg,
    };
  }
}
