import React, { useState } from 'react';
import { Delete } from 'lucide-react';
import type { CalcBinaryOp, CalcFuncName } from './mathEngine';

export type CalcMode = 'standard' | 'scientific' | 'equations';

export interface CalculatorKeypadProps {
  mode: CalcMode;
  onDigit: (d: string) => void;
  onComma: () => void;
  onOperator: (op: CalcBinaryOp) => void;
  onPostfix: (op: '!' | '°' | '%') => void;
  onConstant: (c: 'pi' | 'e' | 'ans') => void;
  onParen: (side: '(' | ')') => void;
  onSmartParen: () => void;
  onFraction: () => void;
  onSqrt: () => void;
  onPower: (presetSquared: boolean) => void;
  onFunction: (fn: CalcFuncName) => void;
  onToggleSD: () => void;
  onBackspace: () => void;
  onClear: () => void;
  onEquals: () => void;
}

/** Icône SVG de vraie fraction verticale empilée vide (□/□). */
const StackedFractionKeyIcon: React.FC = () => (
  <span className="inline-flex flex-col items-center justify-center leading-none gap-[2px]" aria-hidden="true">
    <span className="w-2.5 h-2 rounded-[2px] border-[1.5px] border-[#38BDF8]" />
    <span className="w-4 h-[1.5px] bg-slate-200 rounded-full" />
    <span className="w-2.5 h-2 rounded-[2px] border-[1.5px] border-slate-300" />
  </span>
);

type KeyTone = 'num' | 'op' | 'sci' | 'clear' | 'eq' | 'accent';

const TONE_CLASSES: Record<KeyTone, string> = {
  // Ardoise sombre #1E293B avec relief doux (reflet supérieur + ombre inférieure)
  num: 'bg-[#1E293B] hover:bg-[#263449] text-white border-t border-white/10 shadow-[0_3px_0_#0B1222,inset_0_1px_0_rgba(255,255,255,0.08)]',
  sci: 'bg-[#172238] hover:bg-[#1F2D48] text-slate-200 border-t border-[#38BDF8]/15 shadow-[0_2px_0_#090F1E,inset_0_1px_0_rgba(56,189,248,0.08)]',
  op: 'bg-[#2563EB] hover:bg-[#2F6EF5] text-white border-t border-white/20 shadow-[0_3px_0_#173B94,inset_0_1px_0_rgba(255,255,255,0.2)]',
  clear: 'bg-[#EF4444]/18 hover:bg-[#EF4444]/28 text-[#F87171] border border-[#F87171]/35 shadow-[0_3px_0_rgba(127,29,29,0.55)]',
  eq: 'bg-gradient-to-br from-[#2563EB] to-[#38BDF8] hover:brightness-105 text-white border-t border-white/30 shadow-[0_3px_10px_rgba(56,189,248,0.32)]',
  accent: 'bg-[#38BDF8]/15 hover:bg-[#38BDF8]/25 text-[#38BDF8] border border-[#38BDF8]/35 shadow-[0_2px_0_#091526]',
};

export const CalcKey: React.FC<{
  label: React.ReactNode;
  ariaLabel: string;
  tone?: KeyTone;
  compact?: boolean;
  onClick: () => void;
}> = ({ label, ariaLabel, tone = 'num', compact = false, onClick }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className={`konan-calc-key relative select-none rounded-2xl font-bold flex items-center justify-center cursor-pointer touch-manipulation ${
      compact
        ? 'min-h-[34px] sm:min-h-[38px] text-[12px] sm:text-[13px] px-1'
        : 'min-h-[44px] sm:min-h-[52px] text-[16px] sm:text-[18px]'
    } ${TONE_CLASSES[tone]}`}
  >
    {label}
  </button>
);

export const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({
  mode,
  onDigit,
  onComma,
  onOperator,
  onPostfix,
  onConstant,
  onParen,
  onSmartParen,
  onFraction,
  onSqrt,
  onPower,
  onFunction,
  onToggleSD,
  onBackspace,
  onClear,
  onEquals,
}) => {
  const [second, setSecond] = useState(false);
  const isSci = mode === 'scientific';

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-1.5 sm:gap-2">
      {/* Clavier scientifique supérieur (3 lignes × 5 touches) affiché en mode f(x) */}
      <div
        className={`overflow-hidden transition-all duration-200 ease-out ${
          isSci ? 'max-h-[175px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-0.5 pb-1">
          <button
            type="button"
            onClick={() => setSecond((v) => !v)}
            className={`px-2 py-0.5 rounded-lg text-[10px] font-black tracking-wider border transition-colors cursor-pointer ${
              second
                ? 'bg-[#2563EB] text-white border-[#38BDF8]/60 shadow-[0_0_8px_rgba(37,99,235,0.5)]'
                : 'bg-slate-900/90 text-slate-400 border-slate-700/80 hover:text-slate-200'
            }`}
          >
            2nd
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onPostfix('°')}
              title="Symbole degré (°)"
              className="px-2 py-0.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-[10.5px] font-bold text-[#38BDF8] cursor-pointer"
            >
              ° (degré)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {/* Ligne 1 : □/□ | √x | x² | xʸ | π  (ou en mode 2nd : □/□ | mod | nCr | nPr | π) */}
          <CalcKey
            compact
            tone="accent"
            ariaLabel="Insérer une fraction empilée"
            label={<StackedFractionKeyIcon />}
            onClick={onFraction}
          />
          {second ? (
            <CalcKey compact tone="sci" ariaLabel="Modulo" label="mod" onClick={() => onOperator('mod')} />
          ) : (
            <CalcKey compact tone="sci" ariaLabel="Racine carrée" label="√x" onClick={onSqrt} />
          )}
          {second ? (
            <CalcKey compact tone="sci" ariaLabel="Combinaison nCr" label="nCr" onClick={() => onOperator('nCr')} />
          ) : (
            <CalcKey compact tone="sci" ariaLabel="Au carré" label={<span>x<sup>2</sup></span>} onClick={() => onPower(true)} />
          )}
          {second ? (
            <CalcKey compact tone="sci" ariaLabel="Arrangement nPr" label="nPr" onClick={() => onOperator('nPr')} />
          ) : (
            <CalcKey compact tone="sci" ariaLabel="Puissance x exposant y" label={<span>x<sup>y</sup></span>} onClick={() => onPower(false)} />
          )}
          <CalcKey compact tone="sci" ariaLabel="Nombre pi" label="π" onClick={() => onConstant('pi')} />

          {/* Ligne 2 : sin | cos | tan | ln | log (ou en 2nd : arcsin | arccos | arctan | eˣ | 10ˣ) */}
          {second ? (
            <>
              <CalcKey compact tone="sci" ariaLabel="Arc sinus" label={<span>sin<sup>−1</sup></span>} onClick={() => onFunction('asin')} />
              <CalcKey compact tone="sci" ariaLabel="Arc cosinus" label={<span>cos<sup>−1</sup></span>} onClick={() => onFunction('acos')} />
              <CalcKey compact tone="sci" ariaLabel="Arc tangente" label={<span>tan<sup>−1</sup></span>} onClick={() => onFunction('atan')} />
              <CalcKey compact tone="sci" ariaLabel="Exponentielle e puissance x" label={<span>e<sup>x</sup></span>} onClick={() => onFunction('expE')} />
              <CalcKey compact tone="sci" ariaLabel="10 puissance x" label={<span>10<sup>x</sup></span>} onClick={() => onFunction('exp10')} />
            </>
          ) : (
            <>
              <CalcKey compact tone="sci" ariaLabel="Sinus" label="sin" onClick={() => onFunction('sin')} />
              <CalcKey compact tone="sci" ariaLabel="Cosinus" label="cos" onClick={() => onFunction('cos')} />
              <CalcKey compact tone="sci" ariaLabel="Tangente" label="tan" onClick={() => onFunction('tan')} />
              <CalcKey compact tone="sci" ariaLabel="Logarithme népérien" label="ln" onClick={() => onFunction('ln')} />
              <CalcKey compact tone="sci" ariaLabel="Logarithme décimal" label="log" onClick={() => onFunction('log')} />
            </>
          )}

          {/* Ligne 3 : ( | ) | e | n! | S⇔D */}
          <CalcKey compact tone="sci" ariaLabel="Parenthèse ouvrante" label="(" onClick={() => onParen('(')} />
          <CalcKey compact tone="sci" ariaLabel="Parenthèse fermante" label=")" onClick={() => onParen(')')} />
          <CalcKey compact tone="sci" ariaLabel="Constante d'Euler e" label="e" onClick={() => onConstant('e')} />
          <CalcKey compact tone="sci" ariaLabel="Factorielle" label="n!" onClick={() => onPostfix('!')} />
          <CalcKey compact tone="accent" ariaLabel="Basculer fraction exacte ou décimal" label="S⇔D" onClick={onToggleSD} />
        </div>
      </div>

      {/* Pavé principal (5 lignes × 4 colonnes) */}
      <div className="flex-1 min-h-0 grid grid-cols-4 grid-rows-5 gap-1.5 sm:gap-2">
        {/* Ligne 1 : AC | ⌫ | % | ÷ */}
        <CalcKey tone="clear" ariaLabel="Tout effacer" label="AC" onClick={onClear} />
        <CalcKey
          tone="num"
          ariaLabel="Effacer le dernier élément"
          label={<Delete className="w-5 h-5 text-slate-200" />}
          onClick={onBackspace}
        />
        <CalcKey tone="num" ariaLabel="Pourcentage" label="%" onClick={() => onPostfix('%')} />
        <CalcKey tone="op" ariaLabel="Diviser" label="÷" onClick={() => onOperator('÷')} />

        {/* Ligne 2 : 7 | 8 | 9 | × */}
        <CalcKey ariaLabel="7" label="7" onClick={() => onDigit('7')} />
        <CalcKey ariaLabel="8" label="8" onClick={() => onDigit('8')} />
        <CalcKey ariaLabel="9" label="9" onClick={() => onDigit('9')} />
        <CalcKey tone="op" ariaLabel="Multiplier" label="×" onClick={() => onOperator('×')} />

        {/* Ligne 3 : 4 | 5 | 6 | − */}
        <CalcKey ariaLabel="4" label="4" onClick={() => onDigit('4')} />
        <CalcKey ariaLabel="5" label="5" onClick={() => onDigit('5')} />
        <CalcKey ariaLabel="6" label="6" onClick={() => onDigit('6')} />
        <CalcKey tone="op" ariaLabel="Soustraire" label="−" onClick={() => onOperator('-')} />

        {/* Ligne 4 : 1 | 2 | 3 | + */}
        <CalcKey ariaLabel="1" label="1" onClick={() => onDigit('1')} />
        <CalcKey ariaLabel="2" label="2" onClick={() => onDigit('2')} />
        <CalcKey ariaLabel="3" label="3" onClick={() => onDigit('3')} />
        <CalcKey tone="op" ariaLabel="Additionner" label="+" onClick={() => onOperator('+')} />

        {/* Ligne 5 : ( ) en Standard / ANS en f(x) | 0 | , | = */}
        {isSci ? (
          <CalcKey
            tone="num"
            ariaLabel="Dernier résultat ANS"
            label={<span className="text-xs sm:text-sm font-black text-[#38BDF8]">ANS</span>}
            onClick={() => onConstant('ans')}
          />
        ) : (
          <CalcKey tone="num" ariaLabel="Parenthèses" label="( )" onClick={onSmartParen} />
        )}
        <CalcKey ariaLabel="0" label="0" onClick={() => onDigit('0')} />
        <CalcKey ariaLabel="Virgule décimale" label="," onClick={onComma} />
        <CalcKey tone="eq" ariaLabel="Calculer le résultat" label="=" onClick={onEquals} />
      </div>
    </div>
  );
};
