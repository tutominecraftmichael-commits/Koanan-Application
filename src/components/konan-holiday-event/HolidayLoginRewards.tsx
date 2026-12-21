import React from 'react';
import { Check, Coins, Gift } from 'lucide-react';
import { formatKonanCoins, HOLIDAY_LOGIN_REWARDS } from './eventConfig';
import { canClaimTodayLoginReward, type HolidayEventState } from './eventState';

export interface HolidayLoginRewardsProps {
  state: HolidayEventState;
  todayYmd: string;
  onClaimToday: () => void;
}

/**
 * Récompenses de connexion Jour 1 → Jour 7 (uniquement des Pièces KONAN, montants croissants).
 * Indépendantes des quêtes : aucun jour manqué n'est puni.
 */
export const HolidayLoginRewards: React.FC<HolidayLoginRewardsProps> = ({
  state,
  todayYmd,
  onClaimToday,
}) => {
  const claimable = canClaimTodayLoginReward(state, todayYmd);
  const nextDayIndex = state.loginDaysClaimed; // 0..6

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-slate-900/75 border border-white/10 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-300 shrink-0" />
            <h3 className="m-0 text-sm font-extrabold text-white">Récompenses de connexion (J1 → J7)</h3>
          </div>
          <span className="text-xs font-bold text-sky-300 tabular-nums">
            {state.loginDaysClaimed} / 7
          </span>
        </div>
        <p className="m-0 text-xs text-slate-300 leading-relaxed">
          Ouvre l’événement chaque jour pour récupérer tes Pièces KONAN. Un jour manqué ne remet pas ta progression à zéro.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {HOLIDAY_LOGIN_REWARDS.map((reward, idx) => {
          const isClaimed = idx < state.loginDaysClaimed;
          const isCurrent = idx === nextDayIndex;
          const isReady = isCurrent && claimable;

          return (
            <div
              key={reward.day}
              className={`rounded-2xl border p-3 flex flex-col justify-between gap-2.5 ${
                isReady
                  ? 'bg-amber-500/15 border-amber-400/60'
                  : isClaimed
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-slate-900/70 border-white/10'
              } ${reward.day === 7 ? 'col-span-2 sm:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-300">
                  Jour {reward.day}
                </span>
                {isClaimed && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500 text-slate-950">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-sm font-black text-white tabular-nums">
                  {formatKonanCoins(reward.coins)}
                </span>
              </div>

              {isReady ? (
                <button
                  type="button"
                  onClick={onClaimToday}
                  className="w-full py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors cursor-pointer"
                >
                  Réclamer
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-slate-400">
                  {isClaimed ? 'Réclamé' : isCurrent ? 'Reviens demain' : 'À venir'}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
