// ============================================================================
// Exercice « RELIER » (style Duolingo) : l'élève touche un élément à gauche puis sa paire à droite.
// - Bonne paire : les deux tuiles passent au vert et un trait vert se dessine entre elles.
// - Mauvaise paire : petite secousse orange et trait rouge qui s'efface ; l'erreur est comptée.
// - Quand tout est relié, onComplete(nombre d'erreurs) : 0 erreur = réussi du premier coup.
// ============================================================================
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { MatchPair } from '../../lib/curriculum/types';
import { MathRenderer } from '../../components/common/MathRenderer';
import { soundFX } from '../../lib/audioEffects';
import { buzz } from './lessonFxHooks';

/** Mélange reproductible (même graine = même ordre ; la graine change quand la question revient). */
function seededOrder(n: number, seed: string): number[] {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  let a = h >>> 0;
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}

type Line = { key: string; d: string; kind: 'ok' | 'bad' };

interface Props {
  pairs: MatchPair[];
  /** Identifiant de la question et numéro du passage : fixe l'ordre des deux colonnes. */
  seed: string;
  /** Après la vérification : plus aucune touche, toutes les paires restent reliées. */
  locked?: boolean;
  /** Appelé dès qu'une liaison fausse est tentée (permet de réinitialiser la série sans attendre la fin). */
  onMistake?: () => void;
  onComplete: (mistakes: number) => void;
}

export function MatchPairsExercise({ pairs, seed, locked = false, onMistake, onComplete }: Props) {
  const leftOrder = useMemo(() => seededOrder(pairs.length, `${seed}::gauche`), [pairs.length, seed]);
  const rightOrder = useMemo(() => {
    const order = seededOrder(pairs.length, `${seed}::droite`);
    // Jamais exactement en face : sinon il suffit de relier tout droit
    if (order.every((p, i) => p === leftOrder[i])) order.push(order.shift()!);
    return order;
  }, [pairs.length, seed, leftOrder]);

  const [pickLeft, setPickLeft] = useState<number | null>(null); // n° de paire choisi à gauche
  const [pickRight, setPickRight] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]); // n° de paires reliées, dans l'ordre trouvé
  const [wrong, setWrong] = useState<{ l: number; r: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [lines, setLines] = useState<Line[]>([]);
  const doneRef = useRef(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rightRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onMistakeRef = useRef(onMistake);
  onMistakeRef.current = onMistake;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const mistakesRef = useRef(mistakes);
  mistakesRef.current = mistakes;

  const allMatched = locked ? pairs.map((_, i) => i) : matched;

  // Traits entre les tuiles reliées (et le trait rouge d'une erreur), recalculés si l'écran change de taille
  useLayoutEffect(() => {
    const draw = () => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      const seg = (p: number, q: number, kind: Line['kind']): Line | null => {
        const a = leftRefs.current[leftOrder.indexOf(p)]?.getBoundingClientRect();
        const b = rightRefs.current[rightOrder.indexOf(q)]?.getBoundingClientRect();
        if (!a || !b) return null;
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        const c = Math.max(12, (x2 - x1) * 0.55);
        return { key: `${kind}-${p}-${q}`, d: `M${x1},${y1} C${x1 + c},${y1} ${x2 - c},${y2} ${x2},${y2}`, kind };
      };
      const next = allMatched.map((p) => seg(p, p, 'ok')).filter(Boolean) as Line[];
      if (wrong) { const w = seg(wrong.l, wrong.r, 'bad'); if (w) next.push(w); }
      setLines(next);
    };
    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    if (ro && boxRef.current) ro.observe(boxRef.current);
    return () => ro?.disconnect();
  }, [allMatched.join(','), wrong, leftOrder, rightOrder]);

  // Deux tuiles choisies : on juge la paire
  useEffect(() => {
    if (pickLeft === null || pickRight === null) return;
    if (pickLeft === pickRight) {
      setMatched((m) => (m.includes(pickLeft) ? m : [...m, pickLeft]));
      try { soundFX.playCheckmarkPop(); } catch { /* le son ne bloque jamais */ }
    } else {
      setMistakes((n) => n + 1);
      setWrong({ l: pickLeft, r: pickRight });
      onMistakeRef.current?.();
      try { soundFX.playWrong(); } catch { /* idem */ }
      buzz([80, 50, 80]);
    }
    setPickLeft(null);
    setPickRight(null);
  }, [pickLeft, pickRight]);

  useEffect(() => {
    if (!wrong) return;
    const t = window.setTimeout(() => setWrong(null), 650);
    return () => window.clearTimeout(t);
  }, [wrong]);

  // Tout est relié : on rend la main (petite pause pour voir le dernier trait se dessiner)
  useEffect(() => {
    if (locked || doneRef.current || matched.length !== pairs.length) return;
    const t = window.setTimeout(() => {
      if (doneRef.current) return;
      doneRef.current = true;
      onCompleteRef.current(mistakesRef.current);
    }, 450);
    return () => window.clearTimeout(t);
  }, [matched.length, pairs.length, locked]);

  // Filet de sécurité : déverrouillé après avoir été terminé (même question qui revient) → on repart de zéro,
  // sinon toutes les paires resteraient reliées et l'élève serait bloqué.
  useEffect(() => {
    if (locked || !doneRef.current) return;
    doneRef.current = false;
    setMatched([]);
    setMistakes(0);
    setWrong(null);
    setPickLeft(null);
    setPickRight(null);
  }, [locked]);

  const tap = (side: 'l' | 'r', pair: number) => {
    if (locked || matched.includes(pair) || wrong) return;
    try { soundFX.playClick(); } catch { /* idem */ }
    if (side === 'l') setPickLeft((cur) => (cur === pair ? null : pair));
    else setPickRight((cur) => (cur === pair ? null : pair));
  };

  const tileClass = (side: 'l' | 'r', pair: number) => {
    const isMatched = allMatched.includes(pair);
    const isPicked = side === 'l' ? pickLeft === pair : pickRight === pair;
    const isWrong = wrong && (side === 'l' ? wrong.l === pair : wrong.r === pair);
    if (isWrong) return 'cq-match-shake bg-orange-50 dark:bg-orange-400/[0.14] border-orange-400 shadow-[0_3px_0_#C2410C] text-slate-900 dark:text-white';
    if (isMatched) return 'bg-emerald-50 dark:bg-emerald-400/[0.12] border-emerald-500 dark:border-emerald-400 shadow-[0_3px_0_#047857] text-emerald-900 dark:text-emerald-100';
    if (isPicked) return 'bg-blue-50 dark:bg-blue-400/[0.14] border-blue-400 shadow-[0_3px_0_#1D4ED8] text-slate-900 dark:text-white -translate-y-[1px]';
    return 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 shadow-[0_3px_0_rgba(15,23,42,0.08)] dark:shadow-[0_3px_0_rgba(255,255,255,0.06)] text-slate-900 dark:text-white hover:border-blue-300 dark:hover:border-blue-400/60';
  };

  const tile = (side: 'l' | 'r', pair: number, slot: number) => (
    <button
      key={`${side}${pair}`}
      ref={(el) => { (side === 'l' ? leftRefs : rightRefs).current[slot] = el; }}
      type="button"
      aria-pressed={side === 'l' ? pickLeft === pair : pickRight === pair}
      disabled={locked || allMatched.includes(pair)}
      onClick={() => tap(side, pair)}
      className={`relative w-full min-h-[56px] flat:min-h-[44px] flat:py-1 px-2.5 py-2 rounded-2xl border-2 text-[14px] leading-snug font-bold text-center flex items-center justify-center whitespace-normal [overflow-wrap:anywhere] select-none touch-manipulation transition-all cursor-pointer disabled:cursor-default active:translate-y-[2px] ${tileClass(side, pair)}`}
    >
      <span className="min-w-0 pointer-events-none"><MathRenderer text={side === 'l' ? pairs[pair].left : pairs[pair].right} /></span>
    </button>
  );

  return (
    <div className="space-y-2.5">
      <style>{`
        @keyframes cqMatchShake { 0%,100% { transform: translateX(0) } 20% { transform: translateX(-6px) } 40% { transform: translateX(6px) } 60% { transform: translateX(-4px) } 80% { transform: translateX(3px) } }
        .cq-match-shake { animation: cqMatchShake .42s ease-in-out; }
        @keyframes cqMatchDraw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
        .cq-match-line { stroke-dasharray: 1; animation: cqMatchDraw .35s ease-out both; }
        @keyframes cqMatchFade { 0%, 55% { opacity: 1 } 100% { opacity: 0 } }
        .cq-match-bad { animation: cqMatchDraw .2s ease-out both, cqMatchFade .65s linear both; }
        @media (prefers-reduced-motion: reduce) { .cq-match-shake, .cq-match-line, .cq-match-bad { animation: none; } }
      `}</style>
      <div className="flex items-center justify-between gap-2 text-[12px] font-extrabold">
        <span className="text-slate-600 dark:text-slate-300">Touche un élément à gauche, puis sa paire à droite</span>
        <span className="shrink-0 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">
          {allMatched.length}/{pairs.length}
        </span>
      </div>
      <div ref={boxRef} className="relative grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-9 sm:gap-x-14 flat:gap-x-9">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-10">
          {lines.map((l) => (
            <g key={l.key}>
              <path d={l.d} pathLength={1} fill="none" strokeLinecap="round" strokeWidth={4}
                className={l.kind === 'ok' ? 'cq-match-line stroke-emerald-500 dark:stroke-emerald-400' : 'cq-match-bad stroke-red-500'} />
            </g>
          ))}
        </svg>
        <div className="grid gap-2.5 flat:gap-2 content-start">{leftOrder.map((pair, slot) => tile('l', pair, slot))}</div>
        <div className="grid gap-2.5 flat:gap-2 content-start">{rightOrder.map((pair, slot) => tile('r', pair, slot))}</div>
      </div>
      {mistakes > 0 && !locked && (
        <p className="text-[12px] font-bold text-orange-700 dark:text-orange-300">
          {mistakes} liaison{mistakes > 1 ? 's' : ''} fausse{mistakes > 1 ? 's' : ''} : continue, tu y es presque.
        </p>
      )}
    </div>
  );
}
