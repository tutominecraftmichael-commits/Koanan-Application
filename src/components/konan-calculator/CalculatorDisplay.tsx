import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { MathRenderer } from '../common/MathRenderer';
import {
  isDocumentEmpty,
  type AngleUnit,
  type CalcCursor,
  type CalcDocument,
  type CalcEvalResult,
  type CalcFuncName,
  type CalcNode,
  type CalcSlot,
  type ExactFraction,
} from './mathEngine';

export interface CalculatorDisplayProps {
  doc: CalcDocument;
  evalResult: CalcEvalResult;
  committedResult: CalcEvalResult | null;
  preferFractionResult: boolean;
  angleUnit: AngleUnit;
  clearSweepNonce: number;
  resultPopNonce: number;
  questionPrompt?: string | null;
  onToggleAngleUnit: (unit: AngleUnit) => void;
  onFocusSlot: (slotId: string, index?: number) => void;
  onMoveCursor: (dir: -1 | 1) => void;
  onToggleFractionDisplay: () => void;
}

const FUNC_LABELS: Record<CalcFuncName, string> = {
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  asin: 'arcsin',
  acos: 'arccos',
  atan: 'arctan',
  ln: 'ln',
  log: 'log',
  exp10: '10^',
  expE: 'e^',
};

/** Curseur clignotant cyan KONAN. */
const BlinkingCaret: React.FC = () => (
  <span
    aria-hidden="true"
    className="inline-block w-[2px] h-[1.12em] bg-[#38BDF8] rounded-full align-middle mx-[1px] shadow-[0_0_8px_#38BDF8] konan-calc-caret"
  />
);

/** Case mathématique interactive (numérateur, dénominateur, exposant, radicande, argument ou racine). */
const SlotView: React.FC<{
  slot: CalcSlot;
  cursor: CalcCursor;
  onFocusSlot: (slotId: string, index?: number) => void;
  isSubSlot?: boolean;
  placeholder?: boolean;
  compact?: boolean;
}> = ({ slot, cursor, onFocusSlot, isSubSlot = false, placeholder = false, compact = false }) => {
  const isActive = cursor.slotId === slot.id;
  const isEmpty = slot.nodes.length === 0;

  return (
    <span
      onClick={(e) => {
        e.stopPropagation();
        onFocusSlot(slot.id, slot.nodes.length);
      }}
      className={`inline-flex items-center flex-wrap rounded-md transition-colors ${
        isSubSlot
          ? isActive
            ? 'px-1.5 py-0.5 bg-[#38BDF8]/15 ring-1 ring-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.28)] konan-calc-slot-pulse'
            : isEmpty
              ? 'px-1.5 py-0.5 bg-slate-800/70 ring-1 ring-dashed ring-slate-500/70'
              : 'px-1 py-0.5 hover:bg-slate-800/50'
          : 'min-h-[1.5em]'
      } ${compact ? 'text-[0.82em]' : ''}`}
    >
      {isEmpty && placeholder && (
        <span className="inline-flex items-center justify-center min-w-[0.75em] min-h-[0.95em] text-slate-400/70 select-none">
          {isActive ? <BlinkingCaret /> : '□'}
        </span>
      )}
      {isEmpty && !placeholder && isActive && <BlinkingCaret />}

      {slot.nodes.map((node, idx) => (
        <React.Fragment key={node.id}>
          {isActive && cursor.index === idx && <BlinkingCaret />}
          <span
            onClick={(e) => {
              // Pour les noeuds simples, un tap place le curseur juste après ce caractère
              if (
                node.kind === 'char' ||
                node.kind === 'const' ||
                node.kind === 'op' ||
                node.kind === 'postfix' ||
                node.kind === 'paren'
              ) {
                e.stopPropagation();
                onFocusSlot(slot.id, idx + 1);
              }
            }}
            className="inline-flex items-center"
          >
            <NodeView node={node} cursor={cursor} onFocusSlot={onFocusSlot} />
          </span>
        </React.Fragment>
      ))}
      {!isEmpty && isActive && cursor.index === slot.nodes.length && <BlinkingCaret />}
    </span>
  );
};

const NodeView: React.FC<{
  node: CalcNode;
  cursor: CalcCursor;
  onFocusSlot: (slotId: string, index?: number) => void;
}> = ({ node, cursor, onFocusSlot }) => {
  switch (node.kind) {
    case 'char':
      return <span className="font-semibold tracking-tight text-slate-100">{node.value}</span>;

    case 'const':
      return (
        <span className="font-bold text-[#38BDF8] mx-[1px]">
          {node.name === 'pi' ? 'π' : node.name === 'e' ? 'e' : 'ANS'}
        </span>
      );

    case 'op': {
      const symbol = node.op === '-' ? '−' : node.op;
      return <span className="mx-1 font-bold text-[#60A5FA]">{symbol}</span>;
    }

    case 'postfix':
      return <span className="font-bold text-[#38BDF8] ml-[1px]">{node.op}</span>;

    case 'paren':
      return <span className="font-semibold text-slate-300 mx-[1px]">{node.side}</span>;

    case 'frac':
      return (
        <span className="inline-flex flex-col items-center justify-center align-middle mx-1.5 my-0.5 konan-calc-node-enter">
          <span className="px-1 pb-[2px] leading-tight text-center min-w-[1.3em]">
            <SlotView
              slot={node.num}
              cursor={cursor}
              onFocusSlot={onFocusSlot}
              isSubSlot
              placeholder
              compact
            />
          </span>
          <span className="w-full h-[1.75px] bg-slate-200/90 rounded-full my-[1px]" />
          <span className="px-1 pt-[2px] leading-tight text-center min-w-[1.3em]">
            <SlotView
              slot={node.den}
              cursor={cursor}
              onFocusSlot={onFocusSlot}
              isSubSlot
              placeholder
              compact
            />
          </span>
        </span>
      );

    case 'sqrt':
      return (
        <span className="inline-flex items-stretch align-middle mx-0.5 konan-calc-node-enter">
          <span className="text-[#38BDF8] font-bold text-[1.12em] leading-none self-center mr-[1px] select-none">
            √
          </span>
          <span className="border-t-[1.75px] border-[#38BDF8]/85 pt-[1px] px-0.5 inline-flex items-center">
            <SlotView slot={node.rad} cursor={cursor} onFocusSlot={onFocusSlot} isSubSlot placeholder />
          </span>
        </span>
      );

    case 'pow':
      return (
        <sup className="inline-flex items-center align-super -top-[0.45em] relative ml-[1px] text-[0.76em] konan-calc-node-enter">
          <SlotView slot={node.exp} cursor={cursor} onFocusSlot={onFocusSlot} isSubSlot placeholder compact />
        </sup>
      );

    case 'func':
      return (
        <span className="inline-flex items-center align-middle mx-0.5 konan-calc-node-enter">
          <span className="font-bold text-[#93C5FD] tracking-tight mr-[1px]">{FUNC_LABELS[node.fn]}</span>
          <span className="text-slate-400 font-semibold">(</span>
          <SlotView slot={node.arg} cursor={cursor} onFocusSlot={onFocusSlot} isSubSlot placeholder />
          <span className="text-slate-400 font-semibold">)</span>
        </span>
      );
  }
};

/** Rendu d'une fraction exacte empilée (pour le badge cyan ou l'affichage principal S⇔D). */
const ExactStackedFractionBadge: React.FC<{
  fraction: ExactFraction;
  large?: boolean;
  onClick?: () => void;
}> = ({ fraction, large = false, onClick }) => {
  const isNeg = fraction.num < 0n;
  const absNum = (isNeg ? -fraction.num : fraction.num).toString();
  const den = fraction.den.toString();

  if (large) {
    return (
      <span className="inline-flex items-center gap-1.5 text-white font-black align-middle">
        {isNeg && <span className="text-2xl sm:text-3xl">−</span>}
        <span className="inline-flex flex-col items-center leading-none">
          <span className="text-lg sm:text-xl pb-1 px-1.5">{absNum}</span>
          <span className="w-full h-[2px] bg-[#38BDF8] rounded-full" />
          <span className="text-lg sm:text-xl pt-1 px-1.5">{den}</span>
        </span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title="Basculer entre fraction exacte et valeur décimale (S⇔D)"
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#38BDF8]/15 hover:bg-[#38BDF8]/25 border border-[#38BDF8]/45 text-[#38BDF8] font-bold shadow-[0_0_12px_rgba(56,189,248,0.18)] transition-transform active:scale-95 cursor-pointer shrink-0"
    >
      {isNeg && <span className="text-xs font-black">−</span>}
      <span className="inline-flex flex-col items-center leading-none text-[11px]">
        <span className="pb-[1.5px] px-0.5">{absNum}</span>
        <span className="w-full h-[1.5px] bg-[#38BDF8] rounded-full" />
        <span className="pt-[1.5px] px-0.5">{den}</span>
      </span>
    </button>
  );
};

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  doc,
  evalResult,
  committedResult,
  preferFractionResult,
  angleUnit,
  clearSweepNonce,
  resultPopNonce,
  questionPrompt,
  onToggleAngleUnit,
  onFocusSlot,
  onMoveCursor,
  onToggleFractionDisplay,
}) => {
  const [showPrompt, setShowPrompt] = useState(false);
  const exprScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Garde la fin de l'expression visible lors de la saisie
    const el = exprScrollRef.current;
    if (el && doc.cursor.slotId === 'root' && doc.cursor.index === doc.root.nodes.length) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [doc]);

  const empty = isDocumentEmpty(doc);
  const activeRes = committedResult || evalResult;
  const isCommitted = committedResult !== null;

  const hasExactFrac =
    activeRes.ok && activeRes.hasNonIntegerFraction && activeRes.fraction !== null;

  return (
    <div className="relative flex flex-col justify-between rounded-2xl bg-[#070D1F]/85 border border-slate-800/90 px-3.5 py-2.5 overflow-hidden shrink-0">
      {/* Balayage lumineux discret sur AC */}
      {clearSweepNonce > 0 && (
        <span
          key={clearSweepNonce}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#38BDF8]/20 to-transparent konan-calc-sweep"
        />
      )}

      {/* Barre supérieure de l'écran : sélecteur DEG | RAD + Voir l'énoncé + flèches curseur */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div
          role="group"
          aria-label="Unité d'angle"
          className="inline-flex items-center p-0.5 rounded-lg bg-slate-900/95 border border-slate-700/80"
        >
          {(['DEG', 'RAD'] as const).map((u) => {
            const active = angleUnit === u;
            return (
              <button
                key={u}
                type="button"
                onClick={() => onToggleAngleUnit(u)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-black tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/50 shadow-[0_0_8px_rgba(56,189,248,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {u}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {questionPrompt && (
            <button
              type="button"
              onClick={() => setShowPrompt((v) => !v)}
              className="px-2 py-0.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-[10.5px] font-semibold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Voir l’énoncé</span>
              {showPrompt ? <ChevronUp className="w-3 h-3 text-[#38BDF8]" /> : <ChevronDown className="w-3 h-3 text-slate-400" />}
            </button>
          )}

          {!empty && (
            <div className="inline-flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => onMoveCursor(-1)}
                aria-label="Curseur à gauche"
                className="p-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer active:scale-90"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onMoveCursor(1)}
                aria-label="Curseur à droite"
                className="p-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer active:scale-90"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Accordéon discret 1 ligne / pliable pour relire les données du QCM sans fermer le tiroir */}
      {showPrompt && questionPrompt && (
        <div className="mb-2 max-h-20 overflow-y-auto rounded-xl bg-slate-900/95 border border-slate-800 px-2.5 py-1.5 text-[11.5px] leading-snug text-slate-200">
          <MathRenderer text={questionPrompt} />
        </div>
      )}

      {/* Zone de saisie structurée (style manuel scolaire : vraies fractions verticales, racines, exposants) */}
      <div
        ref={exprScrollRef}
        onClick={() => onFocusSlot('root', doc.root.nodes.length)}
        className="min-h-[44px] sm:min-h-[52px] max-h-[84px] overflow-x-auto overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex items-center text-base sm:text-lg text-slate-100 py-1 cursor-text"
      >
        {empty ? (
          <span className="inline-flex items-center text-slate-500 text-sm font-medium select-none">
            <BlinkingCaret />
            <span className="ml-1.5">Saisis ton calcul…</span>
          </span>
        ) : (
          <SlotView slot={doc.root} cursor={doc.cursor} onFocusSlot={onFocusSlot} />
        )}
      </div>

      {/* Zone de résultat : badge fraction exacte à gauche + grand résultat blanc lumineux à droite */}
      <div className="mt-1 min-h-[36px] sm:min-h-[42px] flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
        <div className="flex items-center gap-1.5 min-w-0">
          {hasExactFrac && activeRes.ok && activeRes.fraction && (
            preferFractionResult ? (
              <button
                type="button"
                onClick={onToggleFractionDisplay}
                className="px-2.5 py-1 rounded-xl bg-[#38BDF8]/15 hover:bg-[#38BDF8]/25 border border-[#38BDF8]/45 text-[#38BDF8] text-xs font-extrabold tabular-nums cursor-pointer active:scale-95"
                title="Basculer vers le décimal (S⇔D)"
              >
                ≈ {activeRes.decimalText}
              </button>
            ) : (
              <ExactStackedFractionBadge
                fraction={activeRes.fraction}
                onClick={onToggleFractionDisplay}
              />
            )
          )}
        </div>

        <div
          key={resultPopNonce}
          className={`text-right truncate ml-auto ${isCommitted ? 'konan-calc-result-pop' : ''}`}
        >
          {empty ? (
            <span className="text-2xl sm:text-3xl font-black text-slate-500/70 tabular-nums select-none">0</span>
          ) : activeRes.ok ? (
            hasExactFrac && preferFractionResult && activeRes.fraction ? (
              <ExactStackedFractionBadge fraction={activeRes.fraction} large />
            ) : (
              <span
                className={`font-black tabular-nums tracking-tight ${
                  isCommitted
                    ? 'text-2xl sm:text-3xl text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                    : 'text-lg sm:text-xl text-slate-300/90'
                }`}
              >
                {activeRes.decimalText}
              </span>
            )
          ) : isCommitted && activeRes.error ? (
            <span className="text-xs sm:text-sm font-bold text-[#F87171]">{activeRes.error}</span>
          ) : (
            <span className="text-sm font-semibold text-slate-500">…</span>
          )}
        </div>
      </div>
    </div>
  );
};
