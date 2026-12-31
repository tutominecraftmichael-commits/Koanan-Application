/**
 * « Ma galerie » (fondateur 2026-12-22 : « un coin spécial… dans les paramètres… il va retrouver tout ce qu'il
 * a ») : tous ses cadres, titres et fonds de profil, à porter ou retirer, avec l'aperçu. Ce qui reste à
 * débloquer est montré à la suite, avec son prix ou le chemin des lanternes.
 * Ouvert depuis Paramètres → « Ma galerie ». Données tenues par le serveur (users.frames).
 */
import React, { useEffect } from 'react';
import { ArrowLeft, Images } from 'lucide-react';
import { HolidayShopPanel } from './HolidayShopPanel';
import type { HolidayApi } from './eventState';
import type { NoticeTone } from '../../lib/notice';

export const GalleryPage: React.FC<{
  api: HolidayApi;
  studentName: string;
  photoSrc?: string;
  onClose: () => void;
  onToast?: (m: string, tone?: NoticeTone) => void;
}> = ({ api, studentName, photoSrc, onClose, onToast }) => {
  useEffect(() => { void api.refresh(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  const view = api.view;
  return (
    <div className="fixed inset-0 z-[96] overflow-y-auto overscroll-contain bg-slate-50 dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-label="Ma galerie">
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur dark:border-white/[0.08] dark:bg-[#0B1120]/95">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <button type="button" onClick={onClose} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
            <ArrowLeft className="h-6 w-6" strokeWidth={2.2} />
          </button>
          <h2 className="m-0 flex items-center gap-2 text-[18px] font-black text-slate-900 dark:text-white">
            <Images className="h-5 w-5 text-blue-600 dark:text-blue-400" /> Ma galerie
          </h2>
        </div>
      </div>
      <div className="mx-auto max-w-xl px-4 pb-16 pt-4">
        {view ? (
          <HolidayShopPanel view={view} api={api} now={Date.now()} studentName={studentName} photoSrc={photoSrc} onToast={onToast} gallery />
        ) : (
          <p className="m-0 rounded-2xl border border-slate-200 bg-white p-5 text-center text-[14px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            Je charge ta galerie… Il faut être connecté à Internet.
          </p>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;
