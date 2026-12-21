import React from 'react';
import { Check, Coins, Heart, Shield, Sparkles, Zap } from 'lucide-react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { AvatarFrameWrapper } from './AvatarFrameWrapper';
import {
  formatKonanCoins,
  HOLIDAY_SHOP_ITEMS,
  MAX_HOLIDAY_HEARTS,
  type HolidayShopItemId,
  type ProfileFrameId,
} from './eventConfig';
import { isXpBoostActive, msRemainingXpBoost, type HolidayEventState } from './eventState';

export interface HolidayShopPanelProps {
  state: HolidayEventState;
  coins: number;
  nowMs: number;
  studentName: string;
  photoSrc?: string;
  onBuy: (itemId: HolidayShopItemId) => void;
  onEquipFrame: (frameId: ProfileFrameId | null) => void;
}

function formatMinutesSeconds(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/**
 * Boutique spéciale Fêtes (paiement exclusif en Pièces KONAN) :
 * - +1 Vie (40), Recharge complète 5/5 (150), Bouclier de quête (70), Boost ×2 XP 15 min (100)
 * - Cadres animés permanents : Noël animé (250) & Jujutsu Kaisen (300)
 * Aucun bouclier de bougie.
 */
export const HolidayShopPanel: React.FC<HolidayShopPanelProps> = ({
  state,
  coins,
  nowMs,
  studentName,
  photoSrc,
  onBuy,
  onEquipFrame,
}) => {
  const boostActive = isXpBoostActive(state, nowMs);
  const boostMs = msRemainingXpBoost(state, nowMs);

  const consumables = HOLIDAY_SHOP_ITEMS.filter((i) => i.category === 'consumable');
  const frames = HOLIDAY_SHOP_ITEMS.filter((i) => i.category === 'frame');

  const iconFor = (id: HolidayShopItemId) => {
    if (id === 'heart_1' || id === 'heart_full') return <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />;
    if (id === 'quest_shield') return <Shield className="w-5 h-5 text-sky-400" />;
    return <Zap className="w-5 h-5 text-amber-300" />;
  };

  return (
    <div className="space-y-5">
      {/* Solde bien visible */}
      <div className="rounded-2xl bg-slate-900/80 border border-amber-400/35 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center">
            <Coins className="w-5 h-5 text-amber-300" />
          </span>
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-slate-400">Ton solde</p>
            <p className="m-0 text-base font-black text-white tabular-nums">{formatKonanCoins(coins)}</p>
          </div>
        </div>
        {boostActive && (
          <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-extrabold tabular-nums">
            ×2 XP • {formatMinutesSeconds(boostMs)}
          </span>
        )}
      </div>

      {/* Consommables */}
      <div className="space-y-2.5">
        <p className="m-0 px-1 text-xs font-extrabold uppercase tracking-wider text-slate-400">
          Vies, Bouclier &amp; Boost
        </p>
        {consumables.map((item) => {
          const isHeartItem = item.id === 'heart_1' || item.id === 'heart_full';
          const heartsFull = isHeartItem && state.hearts >= MAX_HOLIDAY_HEARTS;
          const canAfford = coins >= item.priceCoins;
          const disabled = heartsFull || !canAfford;

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-slate-900/75 border border-white/10 p-3.5 flex items-center gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                {iconFor(item.id)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="m-0 text-sm font-extrabold text-white">{item.title}</p>
                  {item.id === 'quest_shield' && state.questShields > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-extrabold">
                      {state.questShields} en stock
                    </span>
                  )}
                </div>
                <p className="m-0 mt-0.5 text-xs text-slate-300 leading-snug">{item.description}</p>
              </div>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onBuy(item.id)}
                className="shrink-0 px-3.5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-black transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {heartsFull ? '5/5' : `${item.priceCoins} P`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Encadrements de profil animés */}
      <div className="space-y-2.5">
        <p className="m-0 px-1 text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Encadrements de profil animés (conservés à vie)</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {frames.map((item) => {
            const fid = item.frameId!;
            const owned = state.ownedFrames.includes(fid);
            const equipped = state.equippedFrame === fid;
            const canAfford = coins >= item.priceCoins;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-3 ${
                  equipped
                    ? 'bg-blue-500/15 border-sky-400/50'
                    : 'bg-slate-900/75 border-white/10'
                }`}
              >
                <AvatarFrameWrapper frameId={fid} size={68}>
                  <ProfilePhoto name={studentName} src={photoSrc} size={68} />
                </AvatarFrameWrapper>

                <div className="space-y-1">
                  <p className="m-0 text-sm font-extrabold text-white">{item.title}</p>
                  <p className="m-0 text-xs text-slate-300 leading-snug">{item.description}</p>
                </div>

                {owned ? (
                  <button
                    type="button"
                    onClick={() => onEquipFrame(equipped ? null : fid)}
                    className={`w-full py-2 rounded-full text-xs font-black inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      equipped
                        ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                        : 'bg-white text-slate-950 hover:bg-slate-100'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Équipé (retirer)
                      </>
                    ) : (
                      'Équiper'
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuy(item.id)}
                    className="w-full py-2 rounded-full bg-amber-400 hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-black transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Acheter • {formatKonanCoins(item.priceCoins)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
