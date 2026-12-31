import React, { useState } from 'react';
import { Check, Eye, Lock, RotateCcw, Zap } from 'lucide-react';
import { CosmeticPreviewSheet, type CosmeticLook } from './CosmeticPreviewSheet';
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
import type { NoticeTone } from '../../lib/notice';

const CONSUMABLES: HolidayShopItemId[] = ['heart_1', 'heart_full', 'second_chance', 'quest_boost'];
const ALL_COSMETIC_IDS: ProfileCosmeticId[] = [...ALL_FRAMES, ...ALL_TITLES, ...ALL_BACKGROUNDS];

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
  view: HolidayView; api: HolidayApi; now: number; studentName: string; photoSrc?: string; onToast?: (m: string, tone?: NoticeTone) => void;
  /** Après l'événement : seulement les cadres, titres et fonds gagnés, à porter ou retirer. */
  framesOnly?: boolean;
  /**
   * « Ma galerie » (Paramètres, fondateur 2026-12-22 : « il va retrouver tout ce qu'il a ») : toutes les
   * récompenses de profil, celles qu'il a d'abord (à porter ou retirer), puis celles à débloquer.
   */
  gallery?: boolean;
}> = ({ view, api, now, studentName, photoSrc, onToast, framesOnly = false, gallery = false }) => {
  const [busy, setBusy] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ id: ProfileCosmeticId; slot: CosmeticSlot } | null>(null);
  const boost = remainingMs(view.boostMs, api.receivedAt, now);

  const buy = async (id: HolidayShopItemId) => {
    if (busy) return;
    unlockRaceAudio();
    setBusy(id);
    const r = await api.buy(id);
    setBusy(null);
    if (r.ok) {
      raceSfx.coin();
      onToast?.(id.startsWith('frame_') ? 'Cadre acheté et porté sur ton profil !' : id.startsWith('title_') ? 'Titre acheté et affiché sous ton nom !' : id.startsWith('bg_') ? 'Fond acheté et posé sur ton profil !' : 'Achat effectué !', 'done');
    }
    else onToast?.(holidayErrorText(r.error || ''), 'info');
  };

  const what = (slot: CosmeticSlot) => (slot === 'equipped' ? 'Cadre' : slot === 'title' ? 'Titre' : 'Fond');
  const equip = async (slot: CosmeticSlot, id: ProfileCosmeticId | null) => {
    if (busy) return;
    setBusy(id || 'none');
    const r = await api.equipCosmetic(slot, id);
    setBusy(null);
    if (r.ok) { onToast?.(id ? `${what(slot)} porté sur ton profil.` : `${what(slot)} retiré.`); }
    else onToast?.(holidayErrorText(r.error || ''), 'info');
  };

  const nameOf = (id: ProfileCosmeticId, slot: CosmeticSlot) =>
    slot === 'equipped' ? FRAME_LABELS[id as ProfileFrameId] : slot === 'title' ? TITLE_LABELS[id as ProfileTitleId] : BACKGROUND_LABELS[id as ProfileBackgroundId];

  /** Équiper / Acheter / lanternes : le même bouton sur la carte et dans l'aperçu (`big` : plus grand). */
  const actionFor = (id: ProfileCosmeticId, slot: CosmeticSlot, big = false) => {
    const owned = view.frames.owned.includes(id);
    const current = slot === 'equipped' ? view.frames.equipped : slot === 'title' ? view.frames.title : view.frames.background;
    const equipped = current === id;
    const isPath = PATH_COSMETICS.includes(id);
    const price = (view.prices as Record<string, number>)[id];
    const size = big ? 'py-3 text-sm' : 'py-2 text-xs';
    if (owned) {
      return (
        <button type="button" onClick={() => equip(slot, equipped ? null : id)} disabled={Boolean(busy)} className={`flex w-full items-center justify-center gap-1 rounded-xl font-black uppercase cursor-pointer ${size} ${equipped ? 'bg-emerald-500 text-white shadow-[0_3px_0_#047857]' : 'bg-[#2563EB] text-white shadow-[0_3px_0_#1D4ED8]'}`}>
          {equipped ? <><Check className="h-4 w-4 stroke-[3]" /> Équipé</> : 'Équiper'}
        </button>
      );
    }
    // Événement terminé : ce qui n'a pas été gagné ne s'achète plus
    if (!view.active) {
      return (
        <span className={`flex w-full items-center justify-center gap-1 rounded-xl bg-slate-200 font-black text-slate-500 dark:bg-white/10 dark:text-slate-400 ${size}`}>
          <Lock className="h-3.5 w-3.5" /> Plus disponible
        </span>
      );
    }
    if (isPath || typeof price !== 'number') {
      return (
        <span className={`flex w-full items-center justify-center gap-1 rounded-xl bg-slate-200 font-black text-slate-500 dark:bg-white/10 dark:text-slate-400 ${size}`}>
          <Lock className="h-3.5 w-3.5" />
          {view.lanterns.length >= view.lanternsForFrame ? 'À récupérer sur le chemin' : `${view.lanterns.length}/${view.lanternsForFrame} lanternes`}
        </span>
      );
    }
    return (
      <button type="button" onClick={() => buy(id as HolidayShopItemId)} disabled={Boolean(busy) || view.gold < price} className={`flex w-full items-center justify-center gap-1 rounded-xl bg-amber-400 font-black text-slate-950 shadow-[0_3px_0_#B45309] disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-white/10 cursor-pointer disabled:cursor-not-allowed ${size}`}>
        <CoinIcon size={big ? 17 : 15} /> {big ? `Acheter · ${price}` : price}
      </button>
    );
  };

  /**
   * Carte d'une récompense de profil : aperçu FIGÉ (plusieurs aperçus animés à la fois faisaient ramer les
   * téléphones), nom, puis le bouton. Toucher l'image ouvre l'aperçu animé sur le profil (et dans la ligue).
   */
  const cosmeticCard = (id: ProfileCosmeticId, slot: CosmeticSlot) => {
    const current = slot === 'equipped' ? view.frames.equipped : slot === 'title' ? view.frames.title : view.frames.background;
    const equipped = current === id;
    const isPath = PATH_COSMETICS.includes(id);
    const name = nameOf(id, slot);
    return (
      <div key={id} className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center ${equipped ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10' : 'border-slate-100 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.03]'}`}>
        <button type="button" onClick={() => setPreview({ id, slot })} aria-label={`Voir l'aperçu : ${name}`} className={`relative flex h-[92px] w-full items-center justify-center rounded-xl cursor-pointer ${gallery && !view.frames.owned.includes(id) ? 'opacity-60' : ''}`}>
          {slot === 'equipped' && (
            <AvatarFrameWrapper frameId={id as ProfileFrameId} size={64} still>
              <ProfilePhoto name={studentName} src={photoSrc} size={64} />
            </AvatarFrameWrapper>
          )}
          {slot === 'title' && (
            <span className="flex flex-col items-center gap-1.5">
              <ProfilePhoto name={studentName} src={photoSrc} size={40} />
              <ProfileTitleBadge titleId={id as ProfileTitleId} small still />
            </span>
          )}
          {slot === 'background' && (
            <span className="relative block h-[84px] w-full overflow-hidden rounded-xl">
              <ProfileBackdrop id={id as ProfileBackgroundId} still />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white">
                <ProfilePhoto name={studentName} src={photoSrc} size={40} />
              </span>
            </span>
          )}
          <span className="absolute -right-1 -top-1 z-20 flex items-center gap-0.5 rounded-full bg-white/95 px-1.5 py-0.5 text-[10px] font-black text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-white/10">
            <Eye className="h-3 w-3" strokeWidth={2.6} /> Aperçu
          </span>
        </button>
        <p className="m-0 mt-2 text-[13px] font-black leading-tight text-slate-900 dark:text-white">{name}</p>
        <p className="m-0 mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{isPath ? 'Exclusif · chemin des lanternes' : 'Gardé à vie'}</p>
        <div className="mt-2.5 w-full">{actionFor(id, slot)}</div>
      </div>
    );
  };

  // Le look essayé : la récompense dans sa case, ce qu'il porte déjà dans les autres
  const previewSheet = preview && (() => {
    const { id, slot } = preview;
    const look: CosmeticLook = {
      frame: slot === 'equipped' ? (id as ProfileFrameId) : view.frames.equipped,
      title: slot === 'title' ? (id as ProfileTitleId) : view.frames.title ?? null,
      background: slot === 'background' ? (id as ProfileBackgroundId) : view.frames.background ?? null,
    };
    return (
      <CosmeticPreviewSheet
        name={nameOf(id, slot)}
        slot={slot}
        look={look}
        studentName={studentName}
        photoSrc={photoSrc}
        action={actionFor(id, slot, true)}
        onClose={() => setPreview(null)}
      />
    );
  })();
  const section = (title: string, ids: ProfileCosmeticId[], slot: CosmeticSlot) => {
    const owns = (id: ProfileCosmeticId) => view.frames.owned.includes(id);
    // Galerie : ce qu'il a d'abord, puis ce qui reste à débloquer
    const shown = gallery ? [...ids.filter(owns), ...ids.filter((id) => !owns(id))] : ids.filter((id) => !framesOnly || owns(id));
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
      {!gallery && <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">{framesOnly ? 'Mon look de profil' : 'Boutique des Fêtes'}</h3>
        {boost > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-black tabular-nums text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
            <Zap className="h-3.5 w-3.5" /> ×2 · {formatClock(boost)}
          </span>
        )}
      </div>}
      {!framesOnly && !gallery && <p className="m-0 mt-0.5 text-[13px] text-slate-600 dark:text-slate-300">Tout se paie en Pièces KONAN.</p>}

      {!framesOnly && !gallery && <div className="mt-3 grid grid-cols-2 gap-2.5">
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

      {gallery ? (
        <p className="m-0 text-[12.5px] text-slate-600 dark:text-slate-300">
          Tu as {ALL_COSMETIC_IDS.filter((id) => view.frames.owned.includes(id)).length} sur {ALL_COSMETIC_IDS.length} récompenses, gardées à vie.
          Touche « Équiper » pour la porter, ou une image pour voir l’aperçu. Ton cadre, ton titre et ton fond se voient dans la ligue.
        </p>
      ) : (
        <p className="m-0 mt-5 text-[12.5px] text-slate-600 dark:text-slate-300">
          Cadres, titres et fonds de profil : gardés à vie, même après l’événement, et vus par les autres élèves.
          Les {view.lanternsForFrame} lanternes offrent le cadre et le titre « exclusifs ». Ton fond se voit aussi sur ta ligne de la ligue.
          Touche une image pour voir l’aperçu.
        </p>
      )}
      {section('Cadres de profil', ALL_FRAMES, 'equipped')}
      {section('Titres', ALL_TITLES, 'title')}
      {section('Fonds de profil', ALL_BACKGROUNDS, 'background')}
      {previewSheet}
    </section>
  );
};
