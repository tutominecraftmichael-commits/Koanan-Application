import React from 'react';
import { Check, Coins, Shield, Sparkles } from 'lucide-react';
import { formatKonanCoins } from './eventConfig';
import { getActiveHolidayQuests, type HolidayEventState } from './eventState';

export interface HolidayQuestsPanelProps {
  state: HolidayEventState;
  todayYmd: string;
  onClaimQuest: (questId: string) => void;
}

/**
 * Liste des quêtes de l'Événement Fêtes :
 * - Aucune remise à zéro en cas d'erreur
 * - Récompense exclusivement en Pièces KONAN
 */
export const HolidayQuestsPanel: React.FC<HolidayQuestsPanelProps> = ({
  state,
  todayYmd,
  onClaimQuest,
}) => {
  const quests = getActiveHolidayQuests(todayYmd);

  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl bg-slate-900/75 border border-white/10 p-3.5 flex items-start gap-2.5">
        <Shield className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
        <p className="m-0 text-xs text-slate-300 leading-relaxed">
          Une erreur ne remet jamais ta quête à zéro. Si tu as un <strong className="text-white">Bouclier de quête</strong> actif, il ajoute même +1 sur ta quête en cas d’erreur.
        </p>
      </div>

      <div className="space-y-2.5">
        {quests.map((q) => {
          const done = Math.min(q.target, state.questProgress[q.id] || 0);
          const pct = Math.round((done / q.target) * 100);
          const claimed = state.questClaimed.includes(q.id);
          const ready = done >= q.target && !claimed;
          const isSpecial = Boolean(q.onlyOnDate);

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-4 space-y-3 ${
                ready
                  ? 'bg-amber-500/15 border-amber-400/60'
                  : isSpecial
                    ? 'bg-rose-500/10 border-rose-400/35'
                    : 'bg-slate-900/75 border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  {isSpecial && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" /> Quête spéciale du jour
                    </span>
                  )}
                  <p className="m-0 text-sm font-extrabold text-white leading-snug">{q.title}</p>
                  <p className="m-0 text-xs font-bold text-amber-300 inline-flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5" />
                    <span>{formatKonanCoins(q.rewardCoins)}</span>
                  </p>
                </div>

                {claimed ? (
                  <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold">
                    <Check className="w-3.5 h-3.5" /> Réclamé
                  </span>
                ) : ready ? (
                  <button
                    type="button"
                    onClick={() => onClaimQuest(q.id)}
                    className="shrink-0 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors cursor-pointer"
                  >
                    Réclamer
                  </button>
                ) : (
                  <span className="shrink-0 text-xs font-extrabold text-slate-300 tabular-nums">
                    {done} / {q.target}
                  </span>
                )}
              </div>

              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    claimed ? 'bg-emerald-400' : ready ? 'bg-amber-400' : 'bg-sky-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
