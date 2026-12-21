/**
 * Aperçu d'une récompense de profil avant de l'acheter (fondateur 2026-12-21 : « lorsqu'il va cliquer… il voit
 * comment ça se fait. S'il achète, il va voir comment ça va apparaître dans la ligue »).
 * - « Sur ton profil » : le haut de son profil avec la récompense essayée, et ce qu'il porte déjà pour le reste ;
 * - « Dans la ligue » (fonds) : sa ligne du classement avec le fond, comme les autres élèves la verront.
 * Seul cet aperçu est animé : les cartes de la boutique restent figées pour ne pas ralentir le téléphone.
 */
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { AvatarFrameWrapper } from './AvatarFrameWrapper';
import { LeagueRowBackdrop } from './LeagueRowBackdrop';
import { LeagueAvatar } from './LeagueAvatar';
import { ProfileBackdrop, ProfileTitleBadge } from './ProfileCosmetics';
import type { CosmeticSlot, ProfileBackgroundId, ProfileFrameId, ProfileTitleId } from './eventConfig';

export interface CosmeticLook {
  frame: ProfileFrameId | null;
  title: ProfileTitleId | null;
  background: ProfileBackgroundId | null;
}

/** Ligne grise d'un autre élève (sans nom : seulement pour situer sa ligne dans le classement). */
const GhostRow: React.FC<{ rank: number }> = ({ rank }) => (
  <li aria-hidden="true" className="flex items-center gap-3 px-3.5 py-2.5">
    <span className="w-6 text-center text-[15px] font-semibold tabular-nums text-slate-400 dark:text-slate-500">{rank}</span>
    <span className="h-10 w-10 shrink-0 rounded-full bg-slate-200 dark:bg-white/10" />
    <span className="flex-1">
      <span className="block h-3 w-28 rounded bg-slate-200 dark:bg-white/10" />
      <span className="mt-1.5 block h-2.5 w-16 rounded bg-slate-100 dark:bg-white/[0.06]" />
    </span>
    <span className="h-3 w-12 rounded bg-slate-200 dark:bg-white/10" />
  </li>
);

export const CosmeticPreviewSheet: React.FC<{
  name: string;
  slot: CosmeticSlot;
  /** Le look essayé : la récompense dans sa case, ce qu'il porte déjà pour les autres. */
  look: CosmeticLook;
  studentName: string;
  photoSrc?: string;
  /** Bouton Acheter / Équiper / lanternes, le même que sur la carte. */
  action: React.ReactNode;
  onClose: () => void;
}> = ({ name, slot, look, studentName, photoSrc, action, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const kind = slot === 'equipped' ? 'Cadre' : slot === 'title' ? 'Titre' : 'Fond';
  // Portail : au-dessus de tout, même si la boutique est dans un bloc animé ou qui défile
  return createPortal(
    // keep-dark : toutes les couleurs sont déjà écrites jour d'abord puis dark: ; le filet de sécurité du mode jour
    // (index.css) éclaircissait le voile et assombrissait le texte blanc de la ligne de ligue
    <div className="keep-dark fixed inset-0 z-[130] flex items-end justify-center bg-slate-950/60 sm:items-center" role="dialog" aria-modal="true" aria-label={`Aperçu : ${name}`} onClick={onClose}>
      <div
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl dark:bg-slate-900 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-[12px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Aperçu · {kind}</p>
            <h3 className="m-0 mt-0.5 truncate text-[18px] font-black text-slate-900 dark:text-white">{name}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Fermer l'aperçu" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Sur ton profil */}
        <p className="m-0 mt-4 text-[13px] font-black text-slate-700 dark:text-slate-200">Sur ton profil</p>
        <div className="relative mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white pb-4 pt-5 dark:border-white/10 dark:bg-[#0B1120]">
          {look.background && (
            // Comme sur la page Profil : le fond s'arrête juste au-dessus du nom
            <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" style={{ height: look.frame ? 132 : 110 }}>
              <ProfileBackdrop id={look.background} />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-white dark:to-[#0B1120]" />
            </div>
          )}
          <div className="relative flex flex-col items-center text-center">
            <AvatarFrameWrapper frameId={look.frame} size={84}>
              <ProfilePhoto name={studentName} src={photoSrc} size={84} />
            </AvatarFrameWrapper>
            <p className="m-0 mt-2 max-w-full truncate px-4 text-[18px] font-semibold text-slate-900 dark:text-white">{studentName}</p>
            {look.title && <ProfileTitleBadge titleId={look.title} className="mt-1" />}
          </div>
        </div>

        {/* Dans la ligue : sa ligne avec son cadre et son fond, vue par tous les élèves du groupe */}
        {(slot === 'background' || slot === 'equipped') && (
          <>
            <p className="m-0 mt-4 text-[13px] font-black text-slate-700 dark:text-slate-200">Dans la ligue</p>
            <ol className="m-0 mt-2 list-none divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 p-0 dark:divide-white/[0.06] dark:border-white/10">
              <GhostRow rank={2} />
              {look.background ? (
                // data-contrast-skip : le fond est un dessin, le garde-fou de contraste croirait le texte blanc sur fond clair
                <li data-contrast-skip="" className="keep-dark relative flex items-center gap-3 px-3.5 py-2.5">
                  <LeagueRowBackdrop id={look.background} />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-2 border-sky-300" />
                  <span className="relative w-6 text-center text-[15px] font-semibold tabular-nums text-emerald-300" style={{ textShadow: '0 1px 2px rgba(0,0,0,.8)' }}>3</span>
                  <span className="relative shrink-0"><LeagueAvatar name={studentName} src={photoSrc} frame={look.frame} /></span>
                  <span className="relative min-w-0 flex-1" style={{ textShadow: '0 1px 3px rgba(0,0,0,.85)' }}>
                    <span className="block truncate text-[15px] font-medium text-white">{studentName} (moi)</span>
                    <span className="block truncate text-[12px] text-slate-100">Ta ligne dans le classement</span>
                  </span>
                  <span aria-hidden="true" className="relative h-3 w-12 shrink-0 rounded bg-white/45" />
                </li>
              ) : (
                <li className="relative flex items-center gap-3 bg-blue-50 px-3.5 py-2.5 dark:bg-blue-500/10">
                  <span className="w-6 text-center text-[15px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">3</span>
                  <span className="relative shrink-0"><LeagueAvatar name={studentName} src={photoSrc} frame={look.frame} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-medium text-slate-900 dark:text-slate-100">{studentName} (moi)</span>
                    <span className="block truncate text-[12px] text-slate-500 dark:text-slate-400">Ta ligne dans le classement</span>
                  </span>
                  <span aria-hidden="true" className="h-3 w-12 shrink-0 rounded bg-blue-200/70 dark:bg-blue-400/20" />
                </li>
              )}
              <GhostRow rank={4} />
            </ol>
            <p className="m-0 mt-1.5 text-[12px] text-slate-500 dark:text-slate-400">
              {slot === 'background' ? 'Tous les élèves de ton groupe voient ce fond sur ta ligne.' : 'Tous les élèves de ton groupe voient ce cadre autour de ta photo.'}
            </p>
          </>
        )}
        {slot === 'title' && (
          <p className="m-0 mt-2 text-[12px] text-slate-500 dark:text-slate-400">Les autres élèves le voient quand ils ouvrent ton profil.</p>
        )}

        <div className="mt-4">{action}</div>
      </div>
    </div>,
    document.body,
  );
};
