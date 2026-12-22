/**
 * Écran « Équations » de la Calculatrice KONAN (fondateur 2026-12-22) : l'élève choisit le type d'équation, tape les
 * coefficients dans les cases (a, b, c…), voit son équation s'écrire en direct, puis « Résoudre » donne les
 * solutions exactes, leurs valeurs approchées et toutes les étapes du cours (discriminant, X = x², racine évidente…).
 */
import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Delete } from 'lucide-react';
import { MathRenderer } from '../common/MathRenderer';
import { CalcKey } from './CalculatorKeypad';
import { calcSound } from './soundEngine';
import {
  EQUATION_KINDS,
  equationTex,
  liveCoefs,
  solveEquation,
  type EquationKind,
  type SolveResult,
} from './equationSolver';

const FORMULA_HINT: Record<EquationKind, string> = {
  quad: '$ax^2 + bx + c = 0$ avec le discriminant $\\Delta = b^2 - 4ac$',
  lin: '$ax + b = 0$',
  biquad: '$ax^4 + bx^2 + c = 0$ : on pose $X = x^2$',
  cubic: '$ax^3 + bx^2 + cx + d = 0$ : racine évidente, puis factorisation',
  sys2: 'Deux équations $a_1x + b_1y = c_1$ et $a_2x + b_2y = c_2$',
};

const emptyFor = (kind: EquationKind) => EQUATION_KINDS.find((k) => k.id === kind)!.fields.map(() => '');

export const EquationPanel: React.FC<{ questionPrompt?: string | null }> = ({ questionPrompt }) => {
  const [kind, setKind] = useState<EquationKind>('quad');
  const [values, setValues] = useState<Record<EquationKind, string[]>>(() => ({
    quad: emptyFor('quad'), lin: emptyFor('lin'), biquad: emptyFor('biquad'), cubic: emptyFor('cubic'), sys2: emptyFor('sys2'),
  }));
  const [active, setActive] = useState(0);
  const [result, setResult] = useState<SolveResult | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  const meta = EQUATION_KINDS.find((k) => k.id === kind)!;
  const raw = values[kind];
  const live = useMemo(() => equationTex(kind, liveCoefs(raw, meta.fields.length)), [kind, raw, meta.fields.length]);
  const editing = result === null;

  const setField = (i: number, v: string) => {
    setResult(null);
    setValues((prev) => ({ ...prev, [kind]: prev[kind].map((x, j) => (j === i ? v : x)) }));
  };
  const cur = raw[active] || '';

  const typeKey = (k: string) => {
    calcSound.digit();
    if (/^\d$/.test(k)) { setField(active, cur + k); return; }
    if (k === ',') {
      const part = cur.split('/').pop() || '';
      if (!part.includes(',')) setField(active, cur + (part === '' || part === '-' ? '0,' : ','));
      return;
    }
    if (k === '/') {
      if (!cur.includes('/') && /\d$/.test(cur)) setField(active, cur + '/');
      return;
    }
    if (k === '±') { setField(active, cur.startsWith('-') ? cur.slice(1) : '-' + cur); return; }
    if (k === '⌫') { setField(active, cur.slice(0, -1)); return; }
    if (k === 'AC') { calcSound.clearOrError(); setResult(null); setValues((p) => ({ ...p, [kind]: emptyFor(kind) })); setActive(0); return; }
    if (k === 'next') { setActive((a) => (a + 1) % meta.fields.length); }
  };

  const solve = () => {
    const r = solveEquation(kind, raw);
    if (r.ok) calcSound.equals(); else calcSound.clearOrError();
    setResult(r);
    setShowSteps(true);
  };

  const pickKind = (k: EquationKind) => {
    if (k === kind) return;
    calcSound.switchTab();
    setKind(k);
    setActive(0);
    setResult(null);
  };

  const fieldLabel = (f: string) => f.replace(/_(\d)/, (_, d) => String.fromCharCode(0x2080 + Number(d)));
  const shown = (v: string) => v.replace(/-/g, '−');

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2">
      {/* Type d'équation */}
      <div role="tablist" aria-label="Type d’équation" className="flex flex-wrap gap-1.5 shrink-0">
        {EQUATION_KINDS.map((k) => (
          <button
            key={k.id}
            type="button"
            role="tab"
            aria-selected={kind === k.id}
            onClick={() => pickKind(k.id)}
            className={`px-2.5 py-1 rounded-full text-[11.5px] font-extrabold border transition-colors cursor-pointer ${
              kind === k.id
                ? 'bg-[#2563EB] text-white border-[#38BDF8]/60 shadow-[0_0_10px_rgba(37,99,235,0.45)]'
                : 'bg-[#131D36] text-slate-300 border-slate-700/80 hover:text-white'
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>

      {/* Équation écrite en direct */}
      <div className="shrink-0 rounded-2xl bg-[#0B1326] border border-slate-700/70 px-3 py-2.5">
        <div className="flex items-start justify-between gap-2">
          <p className="m-0 text-[10.5px] leading-snug text-slate-400"><MathRenderer text={FORMULA_HINT[kind]} /></p>
          {questionPrompt && (
            <button
              type="button"
              onClick={() => setShowPrompt((v) => !v)}
              className="shrink-0 px-2 py-0.5 rounded-lg bg-slate-800/80 border border-slate-700/70 text-[10.5px] font-semibold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
            >
              Énoncé {showPrompt ? <ChevronUp className="w-3 h-3 text-[#38BDF8]" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          )}
        </div>
        {showPrompt && questionPrompt && (
          <div className="mt-1.5 max-h-20 overflow-y-auto rounded-xl bg-slate-900/95 border border-slate-800 px-2.5 py-1.5 text-[11.5px] leading-snug text-slate-200">
            <MathRenderer text={questionPrompt} />
          </div>
        )}
        <div className="mt-1.5 min-h-[34px] flex items-center justify-center text-[17px] text-white overflow-x-auto">
          <MathRenderer text={`$${live}$`} />
        </div>
      </div>

      {/* Cases des coefficients */}
      <div className={`grid gap-1.5 shrink-0 ${meta.fields.length === 6 || meta.fields.length === 3 ? 'grid-cols-3' : meta.fields.length === 4 ? 'grid-cols-4' : 'grid-cols-2'}`}>
        {meta.fields.map((f, i) => {
          const isActive = editing && i === active;
          return (
            <button
              key={f}
              type="button"
              onClick={() => { calcSound.switchTab(); setActive(i); setResult(null); }}
              aria-label={`Case ${f.replace('_', '')}`}
              className={`flex items-center gap-1 rounded-xl border px-2 py-1.5 text-left cursor-pointer transition-colors ${
                isActive ? 'border-[#38BDF8] bg-[#38BDF8]/10 shadow-[0_0_10px_rgba(56,189,248,0.3)]' : 'border-slate-700/80 bg-[#131D36]'
              }`}
            >
              <span className="text-[12px] font-black text-[#38BDF8] shrink-0">{fieldLabel(f)} =</span>
              <span className={`min-w-0 flex-1 truncate text-[14px] font-bold tabular-nums ${raw[i] ? 'text-white' : 'text-slate-500'}`}>
                {raw[i] ? shown(raw[i]) : i === 0 && kind !== 'sys2' ? '…' : '0'}
                {isActive && <span className="konan-calc-caret inline-block w-[1.5px] h-[14px] align-middle ml-0.5 bg-[#38BDF8]" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Résultat */}
      {result && (
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain rounded-2xl bg-[#0B1326] border border-slate-700/70 px-3 py-2.5 text-slate-100">
          {!result.ok ? (
            <p className="m-0 text-[13px] font-bold text-[#F87171]">{result.error}</p>
          ) : (
            <>
              <div className="rounded-xl bg-[#2563EB]/15 border border-[#38BDF8]/40 px-3 py-2 text-center text-[16px] text-white">
                <MathRenderer text={`$${result.setTex}$`} />
              </div>
              {result.infinite && <p className="m-0 mt-2 text-[12.5px] text-slate-200"><MathRenderer text={result.infinite} /></p>}
              {result.solutions.length > 0 && (
                <ul className="m-0 mt-2 p-0 list-none space-y-1">
                  {result.solutions.map((s, i) => (
                    <li key={i} className="flex flex-wrap items-baseline gap-x-2 text-[14px]">
                      <MathRenderer text={`$${s.name}${s.exact ? ` = ${s.exact}` : ''}$`} />
                      {s.approx && <span className="text-[13px] font-semibold text-[#7DD3FC] tabular-nums">{s.approx}</span>}
                    </li>
                  ))}
                </ul>
              )}
              {result.complex.length > 0 && (
                <div className="mt-2 rounded-xl border border-slate-700/70 px-2.5 py-1.5">
                  <p className="m-0 text-[11px] font-black uppercase tracking-wide text-slate-400"><MathRenderer text="Dans $\mathbb{C}$ (nombres complexes)" /></p>
                  <ul className="m-0 mt-1 p-0 list-none space-y-0.5">
                    {result.complex.map((z, i) => (
                      <li key={i} className="flex flex-wrap items-baseline gap-x-2 text-[13.5px]">
                        <MathRenderer text={`$${z.name}${z.exact ? ` = ${z.exact}` : ''}$`} />
                        {z.approx && <span className="text-[12.5px] font-semibold text-[#7DD3FC] tabular-nums">{z.approx}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <button
                type="button"
                onClick={() => setShowSteps((v) => !v)}
                className="mt-2.5 w-full flex items-center justify-between rounded-lg px-1 py-1 text-[11px] font-black uppercase tracking-wide text-[#38BDF8] cursor-pointer"
              >
                <span>Étapes du calcul</span>
                {showSteps ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
              {showSteps && (
                <ol className="m-0 mt-1 pl-0 list-none space-y-1.5">
                  {result.steps.map((st, i) => (
                    <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed text-slate-200">
                      <span className="mt-[3px] shrink-0 w-4 h-4 rounded-full bg-[#131D36] border border-slate-700 text-[9.5px] font-black text-slate-400 flex items-center justify-center">{i + 1}</span>
                      <span className="min-w-0 flex-1 overflow-x-auto"><MathRenderer text={st} /></span>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
          <button
            type="button"
            onClick={() => { calcSound.switchTab(); setResult(null); }}
            className="mt-3 w-full rounded-xl bg-[#131D36] border border-slate-700/80 py-2 text-[12.5px] font-extrabold text-slate-200 cursor-pointer"
          >
            Modifier les nombres
          </button>
        </div>
      )}

      {/* Pavé de saisie */}
      {editing && (
        <div className="mt-auto shrink-0 flex flex-col gap-1.5">
          <div className="grid grid-cols-4 gap-1.5">
            {['7', '8', '9'].map((d) => <CalcKey key={d} ariaLabel={d} label={d} onClick={() => typeKey(d)} />)}
            <CalcKey ariaLabel="Effacer le dernier chiffre" label={<Delete className="w-5 h-5 text-slate-200" />} onClick={() => typeKey('⌫')} />
            {['4', '5', '6'].map((d) => <CalcKey key={d} ariaLabel={d} label={d} onClick={() => typeKey(d)} />)}
            <CalcKey tone="op" ariaLabel="Fraction (barre de fraction)" label="a/b" onClick={() => typeKey('/')} />
            {['1', '2', '3'].map((d) => <CalcKey key={d} ariaLabel={d} label={d} onClick={() => typeKey(d)} />)}
            <CalcKey tone="op" ariaLabel="Changer le signe" label="±" onClick={() => typeKey('±')} />
            <CalcKey ariaLabel="0" label="0" onClick={() => typeKey('0')} />
            <CalcKey ariaLabel="Virgule" label="," onClick={() => typeKey(',')} />
            <CalcKey tone="clear" ariaLabel="Tout effacer" label="AC" onClick={() => typeKey('AC')} />
            <CalcKey tone="accent" ariaLabel="Case suivante" label={<span className="text-[13px] font-black">Suivant</span>} onClick={() => typeKey('next')} />
          </div>
          <CalcKey tone="eq" ariaLabel="Résoudre l’équation" label={<span className="text-[15px] font-black tracking-wide">Résoudre</span>} onClick={solve} />
        </div>
      )}
    </div>
  );
};
