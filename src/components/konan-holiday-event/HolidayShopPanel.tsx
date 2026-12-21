import React, { useState } from 'react';
import { Check, Lock, RotateCcw, Zap } from 'lucide-react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { AvatarFrameWrapper } from './AvatarFrameWrapper';
import {
  ALL_BACKGROUNDS, ALL_FRAMES, ALL_TITLES, BACKGROUND_LABELS, FRAME_LABELS, PATH_COSMETICS, SHOP_LABELS, TITLE_LABELS,
  type CosmeticSlot, type HolidayShopItemId, type HolidayView, type ProfileBackgroundId, type ProfileCosmeticId, type ProfileFrameId, type ProfileTitleId,
} from './eventConfig';
import { ProfileBackdrop, ProfileTitleBadge } from './ProfileCosmetics';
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
 * Récompenses de profil (cadres, titres, fonds) : le chemin des lanternes offre « Noël animé » et « Lumière des
 * Fêtes » ; les autres s'achètent.
 */
export const HolidayShopPanel: React.FC<{
  view: HolidayView; api: HolidayApi; now: number; studentName: string; photoSrc?: string; onToast?: (m: string) => void;
  /** Après l'événement : seulement les cadres, titres et fonds gagnés, à porter ou retirer. */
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
    if (r.ok) {
      raceSfx.coin();
      onToast?.(id.startsWith('frame_') ? 'Cadre acheté et porté sur ton profil !' : id.startsWith('title_') ? 'Titre acheté et affiché sous ton nom !' : id.startsWith('bg_') ? 'Fond acheté et posé sur ton profil !' : 'Achat effectué !');
    }
    else onToast?.(holidayErrorText(r.error || ''));
  };

  const what = (slot: CosmeticSlot) => (slot === 'equipped' ? 'Cadre' : slot === 'title' ? 'Titre' : 'Fond');
  const equip = async (slot: CosmeticSlot, id: ProfileCosmeticId | null) => {
    if (busy) return;
    setBusy(id || 'none');
    const r = await api.equipCosmetic(slot, id);
    setBusy(null);
    if (r.ok) { raceSfx.tap(); onToast?.(id ? `${what(slot)} porté sur ton profil.` : `${what(slot)} retiré.`); }
    else onToast?.(holidayErrorText(r.error || ''));
  };

  /** Carte d'une récompense de profil : aperçu, nom, puis Équiper / Acheter / lanternes. */
  const cosmeticCard = (id: ProfileCosmeticId, slot: CosmeticSlot) => {
    const owned = view.frames.owned.includes(id);
    const current = slot === 'equipped' ? view.frames.equipped : slot === 'title' ? view.frames.title : view.frames.background;
    const equipped = current === id;
    const isPath = PATH_COSMETICS.includes(id);
    const price = (view.prices as Record<string, number>)[id];
    const name = slot === 'equipped' ? FRAME_LABELS[id as ProfileFrameId] : slot === 'title' ? TITLE_LABELS[id as ProfileTitleId] : BACKGROUND_LABELS[id as ProfileBackgroundId];
    return (
      <div key={id} className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center ${equipped ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10' : 'border-slate-100 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.03]'}`}>
        <div className="flex h-[92px] w-full items-center justify-center">
          {slot === 'equipped' && (
            <AvatarFrameWrapper frameId={id as ProfileFrameId} size={64}>
              <ProfilePhoto name={studentName} src={photoSrc} size={64} />
            </AvatarFrameWrapper>
          )}
          {slot === 'title' && (
            <div className="flex flex-col items-center gap-1.5">
              <ProfilePhoto name={studentName} src={photoSrc} size={40} />
              <ProfileTitleBadge titleId={id as ProfileTitleId} small />
            </div>
          )}
          {slot === 'background' && (
            <div className="relative h-[84px] w-full overflow-hidden rounded-xl">
              <ProfileBackdrop id={id as ProfileBackgroundId} />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white">
                <ProfilePhoto name={studentName} src={photoSrc} size={40} />
              </span>
            </div>
          )}
        </div>
        <p className="m-0 mt-2 text-[13px] font-black leading-tight text-slate-900 dark:text-white">{name}</p>
        <p className="m-0 mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{isPath ? 'Exclusif · chemin des lanternes' : 'Gardé à vie'}</p>
        <div className="mt-2.5 w-full">
          {owned ? (
            <button type="button" onClick={() => equip(slot, equipped ? null : id)} disabled={Boolean(busy)} className={`flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs font-black uppercase cursor-pointer ${equipped ? 'bg-emerald-500 text-white shadow-[0_3px_0_#047857]' : 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'}`}>
              {equipped ? <><Check className="h-4 w-4 stroke-[3]" /> Équipé</> : 'Équiper'}
            </button>
          ) : isPath || typeof price !== 'number' ? (
            <span className="flex w-full items-center justify-center gap-1 rounded-xl bg-slate-200 py-2 text-xs font-black text-slate-500 dark:bg-white/10 dark:text-slate-400">
              <Lock className="h-3.5 w-3.5" />
              {view.lanterns.length >= view.lanternsForFrame ? 'À récupérer sur le chemin' : `${view.lanterns.length}/${view.lanternsForFrame} lanternes`}
            </span>
          ) : (
            <button type="button" onClick={() => buy(id as HolidayShopItemId)} disabled={Boolean(busy) || view.gold < price} className="flex w-full items-center justify-center gap-1 rounded-xl bg-amber-400 py-2 text-xs font-black text-slate-950 shadow-[0_3px_0_#B45309] disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-white/10 cursor-pointer disabled:cursor-not-allowed">
              <CoinIcon size={15} /> {price}
            </button>
          )}
        </div>
      </div>
    );
  };
  const section = (title: string, ids: ProfileCosmeticId[], slot: CosmeticSlot) => {
    const shown = ids.filter((id) => !framesOnly || view.frames.owned.includes(id));
    if (!shown.length) return null;
    return (
      <>
        <h4 className="m-0 mt-5 text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</h4>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">{shown.map((id) => cosmeticCard(id, slot))}</div>
      </>
    );
  };

  return (
    <section id="holiday-shop" className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">{framesOnly ? 'Mon look de profil' : 'Boutique des Fêtes'}</h3>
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

      <p className="m-0 mt-5 text-[12.5px] text-slate-600 dark:text-slate-300">
        Cadres, titres et fonds de profil : gardés à vie, même après l’événement, et vus par les autres élèves.
        Les {view.lanternsForFrame} lanternes offrent le cadre et le titre « exclusifs ». Ton fond se voit aussi sur ta ligne de la ligue.
      </p>
      {section('Cadres de profil', ALL_FRAMES, 'equipped')}
      {section('Titres', ALL_TITLES, 'title')}
      {section('Fonds de profil', ALL_BACKGROUNDS, 'background')}
    </section>
  );
};
