import React, { useState } from 'react';
import { Check, Lock, RotateCcw, Zap } from 'lucide-react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { AvatarFrameWrapper } from './AvatarFrameWrapper';
import { SHOP_LABELS, type HolidayShopItemId, type HolidayView, type ProfileFrameId } from './eventConfig';
import { CoinIcon, HeartIcon } from './HolidayDecor';
import { formatClock, holidayErrorText, remainingMs, type HolidayApi } from './eventState';

const CONSUMABLES: HolidayShopItemId[] = ['heart_1', 'heart_full', 'second_chance', 'quest_boost'];

const ItemIcon: React.FC<{ id: HolidayShopItemId }> = ({ id }) => {
  if (id === 'heart_1') return <HeartIcon full size={28} />;
  if (id === 'heart_full') return <span className="flex -space-x-2"><HeartIcon full size={22} /><HeartIcon full size={22} /><HeartIcon full size={22} /></span>;
  if (id === 'second_chance') return <RotateCcw className="h-7 w-7 text-amber-500" strokeWidth={2.6} />;
  return <Zap className="h-7 w-7 fill-amber-300 text-amber-500" />;
};

/**
 * Boutique des Fêtes : paiement en Pièces KONAN seulement, aucun bouclier de bougie.
 * Cadres : « Énergie occulte » s'achète ; « Noël animé » se gagne sur le chemin des lanternes.
 */
export const HolidayShopPanel: React.FC<{
  view: HolidayView; api: HolidayApi; now: number; studentName: string; photoSrc?: string; onToast?: (m: string) => void;
  /** Après l'événement : seulement les cadres gagnés, à porter ou retirer. */
  framesOnly?: boolean;
}> = ({ view, api, now, studentName, photoSrc, onToast, framesOnly = false }) => {
  const [busy, setBusy] = useState<string | null>(null);
  const boost = remainingMs(view.boostMs, api.receivedAt, now);

  const buy = async (id: HolidayShopItemId) => {
    if (busy) return;
    unlockRaceAudio();
    setBusy(id);
    const r = await api.buy(id);
    setBusy(null);
    if (r.ok) { raceSfx.coin(); onToast?.(id === 'frame_occult' ? 'Cadre acheté et porté sur ton profil !' : 'Achat effectué !'); }
    else onToast?.(holidayErrorText(r.error || ''));
  };

  const equip = async (frame: ProfileFrameId | null) => {
    if (busy) return;
    setBusy(frame || 'none');
    const r = await api.equip(frame);
    setBusy(null);
    if (r.ok) { raceSfx.tap(); onToast?.(frame ? 'Cadre porté sur ton profil.' : 'Cadre retiré.'); }
    else onToast?.(holidayErrorText(r.error || ''));
  };

  const frameCard = (fid: ProfileFrameId) => {
    const owned = view.frames.owned.includes(fid);
    const equipped = view.frames.equipped === fid;
    const isPath = fid === 'frame_christmas';
    return (
      <div key={fid} className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center ${equipped ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10' : 'border-slate-100 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.03]'}`}>
        <AvatarFrameWrapper frameId={fid} size={64}>
          <ProfilePhoto name={studentName} src={photoSrc} size={64} />
        </AvatarFrameWrapper>
        <p className="m-0 mt-2 text-[13px] font-black leading-tight text-slate-900 dark:text-white">{isPath ? 'Noël animé' : 'Énergie occulte'}</p>
        <p className="m-0 mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{isPath ? 'Exclusif · chemin des lanternes' : 'Gardé à vie'}</p>
        <div className="mt-2.5 w-full">
          {owned ? (
            <button type="button" onClick={() => equip(equipped ? null : fid)} disabled={Boolean(busy)} className={`flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs font-black uppercase cursor-pointer ${equipped ? 'bg-emerald-500 text-white shadow-[0_3px_0_#047857]' : 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'}`}>
              {equipped ? <><Check className="h-4 w-4 stroke-[3]" /> Équipé</> : 'Équiper'}
            </button>
          ) : isPath ? (
            <span className="flex w-full items-center justify-center gap-1 rounded-xl bg-slate-200 py-2 text-xs font-black text-slate-500 dark:bg-white/10 dark:text-slate-400">
              <Lock className="h-3.5 w-3.5" /> {Math.min(view.lanterns.length, view.lanternsForFrame)}/{view.lanternsForFrame} lanternes
            </span>
          ) : (
            <button type="button" onClick={() => buy('frame_occult')} disabled={Boolean(busy) || view.gold < view.prices.frame_occult} className="flex w-full items-center justify-center gap-1 rounded-xl bg-amber-400 py-2 text-xs font-black text-slate-950 shadow-[0_3px_0_#B45309] disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-white/10 cursor-pointer disabled:cursor-not-allowed">
              <CoinIcon size={15} /> {view.prices.frame_occult}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="holiday-shop" className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">{framesOnly ? 'Mes cadres' : 'Boutique des Fêtes'}</h3>
        {boost > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-black tabular-nums text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
            <Zap className="h-3.5 w-3.5" /> ×2 · {formatClock(boost)}
          </span>
        )}
      </div>
      {!framesOnly && <p className="m-0 mt-0.5 text-[13px] text-slate-600 dark:text-slate-300">Tout se paie en Pièces KONAN.</p>}

      {!framesOnly && <div className="mt-3 grid grid-cols-2 gap-2.5">
        {CONSUMABLES.map((id) => {
          const price = view.prices[id];
          const full = (id === 'heart_1' || id === 'heart_full') && view.hearts >= view.maxHearts;
          const disabled = Boolean(busy) || full || view.gold < price;
          return (
            <div key={id} className="flex flex-col rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-3 dark:border-white/5 dark:bg-white/[0.03]">
              <div className="flex h-9 items-center"><ItemIcon id={id} /></div>
              <p className="m-0 mt-1.5 text-[13.5px] font-black text-slate-900 dark:text-white">
                {SHOP_LABELS[id].title}{id === 'second_chance' && view.chances > 0 ? ` (${view.chances})` : ''}
              </p>
              <p className="m-0 mt-0.5 flex-1 text-[11.5px] leading-snug text-slate-600 dark:text-slate-400">{SHOP_LABELS[id].description}</p>
              <button type="button" onClick={() => buy(id)} disabled={disabled} className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-xl bg-[#2563EB] py-2 text-xs font-black text-white shadow-[0_3px_0_#1D4ED8] active:translate-y-[2px] active:shadow-none disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-white/10 dark:disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed">
                {full ? '5/5' : <><CoinIcon size={15} /> {price}</>}
              </button>
            </div>
          );
        })}
      </div>}

      {!framesOnly && <h4 className="m-0 mt-5 text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Cadres de profil</h4>}
      <p className="m-0 mt-0.5 text-[12.5px] text-slate-600 dark:text-slate-300">Gardés à vie, même après l’événement.</p>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">{(['frame_christmas', 'frame_occult'] as ProfileFrameId[]).filter((f) => !framesOnly || view.frames.owned.includes(f)).map(frameCard)}</div>
    </section>
  );
};
