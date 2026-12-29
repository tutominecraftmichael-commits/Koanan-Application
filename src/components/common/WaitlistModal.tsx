import React from 'react';
import { X } from 'lucide-react';
import { KonanMascot } from './KonanMascot';
import { DISPLAY_PLANS, formatFcfa } from '../../lib/subscriptionPlans';
import type { PlanTier } from '../../types';

export interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureTitle?: string;
  featureDescription?: string;
  requiredTier?: PlanTier;
  /** Ouvre la page des formules (absent = pas de bouton) */
  onSeePlans?: () => void;
}

/**
 * « Cette option fait partie de KONAN Plus / Pro » : ce que c'est, le vrai prix, un bouton vers les formules.
 * Refaite le 2026-12-28 : c'était une liste d'attente (« Bientôt disponible », 1 200 F et 2 500 F), alors que Pro
 * et Plus sont en vente à 2 500 F et 5 000 F. Le prix vient maintenant de lib/subscriptionPlans, jamais écrit ici.
 */
export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen, onClose, featureTitle = 'Une option en plus', featureDescription, requiredTier = 'pro', onSeePlans,
}) => {
  if (!isOpen) return null;
  const isPlus = requiredTier === 'plus';
  const plan = DISPLAY_PLANS.find((p) => p.id === (isPlus ? 'plus' : 'pro'))!;
  const name = isPlus ? 'KONAN Plus' : 'KONAN Pro';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-4" role="dialog" aria-modal="true" aria-label={name}>
      <div className="relative w-full max-w-sm rounded-[24px] k-keep-white bg-white p-5 text-center shadow-2xl dark:bg-[#0F1B36]">
        <button type="button" onClick={onClose} aria-label="Fermer" className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
        <KonanMascot pose="explain" size={92} still className="mx-auto flat:hidden" />
        <h3 className="m-0 mt-2 font-display text-[20px] font-black leading-tight text-slate-900 dark:text-white flat:px-9">{featureTitle}</h3>
        {featureDescription && <p className="m-0 mt-2 text-[14px] leading-snug text-slate-700 dark:text-slate-300">{featureDescription}</p>}
        <p className="m-0 mt-3 rounded-xl bg-slate-100 px-3 py-2.5 text-[14px] font-bold text-slate-900 dark:bg-white/[0.07] dark:text-white">
          Avec {name} : {formatFcfa(plan.prices.monthly)} F par mois
        </p>
        {onSeePlans && <button type="button" onClick={() => { onClose(); onSeePlans(); }} className="k-btn mt-4">Voir les formules</button>}
        <button type="button" onClick={onClose} className="mt-2 min-h-11 w-full cursor-pointer text-[14.5px] font-bold text-slate-600 dark:text-slate-300">Plus tard</button>
      </div>
    </div>
  );
};
