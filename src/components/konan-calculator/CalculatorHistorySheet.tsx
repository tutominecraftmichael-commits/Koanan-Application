import React from 'react';
import { History, Trash2, X } from 'lucide-react';
import type { CalcDocument, ExactFraction } from './mathEngine';

export interface CalcHistoryItem {
  id: string;
  expressionText: string;
  decimalText: string;
  fractionText: string | null;
  fraction: ExactFraction | null;
  value: number;
  docSnapshot: CalcDocument;
  timestamp: number;
}

interface CalculatorHistorySheetProps {
  items: CalcHistoryItem[];
  onSelect: (item: CalcHistoryItem) => void;
  onClearHistory: () => void;
  onClose: () => void;
}

export const CalculatorHistorySheet: React.FC<CalculatorHistorySheetProps> = ({
  items,
  onSelect,
  onClearHistory,
  onClose,
}) => {
  return (
    <div
      className="absolute inset-x-3 top-[120px] bottom-4 z-30 rounded-2xl bg-[#0A1128]/98 backdrop-blur-xl border border-[#38BDF8]/35 shadow-2xl flex flex-col overflow-hidden konan-calc-node-enter"
      role="dialog"
      aria-label="Historique des calculs"
    >
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-extrabold text-white">
          <History className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>Derniers calculs ({items.length})</span>
        </div>
        <div className="flex items-center gap-1.5">
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              title="Vider l'historique"
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/60 text-slate-400 hover:text-[#F87171] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'historique"
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8 text-slate-400 space-y-1.5">
            <History className="w-6 h-6 text-slate-600" />
            <p className="text-xs font-semibold text-slate-300">Aucun calcul enregistré</p>
            <p className="text-[11px] text-slate-500">
              Appuie sur « = » pour garder tes 15 derniers résultats à portée d’un tap.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="w-full text-right p-3 rounded-xl bg-[#1E293B]/75 hover:bg-[#1E293B] border border-slate-700/70 hover:border-[#38BDF8]/50 transition-all cursor-pointer group"
            >
              <div className="text-[11.5px] text-slate-400 truncate group-hover:text-slate-300">
                {item.expressionText}
              </div>
              <div className="mt-1 flex items-center justify-end gap-2">
                {item.fractionText && item.fraction && item.fraction.den > 1n && (
                  <span className="px-2 py-0.5 rounded-md bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] text-[11px] font-bold">
                    {item.fractionText}
                  </span>
                )}
                <span className="text-base font-black text-white tabular-nums">= {item.decimalText}</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
