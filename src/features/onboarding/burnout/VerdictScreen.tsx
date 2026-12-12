/**
 * Étape 3 de l'accueil anti-burnout : le verdict. Le cercle monte jusqu'au score, puis apparaissent
 * la zone, une courte réaction de KONAN et les causes (écrites par l'IA si disponible, sinon par le moteur local).
 */
import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { ZONE_STYLE, zoneOf, type BurnoutBreakdown } from '../../../lib/burnout/burnoutScore';
import { BurnoutRing } from './BurnoutRing';
import { optimisationTips } from './model';

const REACTION = {
  healthy: 'Beau rythme. On peut encore l’affiner un peu.',
  tension: 'Ton rythme commence à te coûter. On peut l’alléger.',
  high: 'Ton rythme t’use. On va le rendre tenable, ensemble.',
} as const;

export const VerdictScreen: React.FC<{
  breakdown: BurnoutBreakdown;
  /** Causes à afficher (IA ou moteur local), la plus importante d'abord */
  causes: string[];
  /** Vrai tant que l'IA rédige le diagnostic (les causes locales restent affichées) */
  causesLoading?: boolean;
  /** Change quand les causes de l'IA remplacent les causes locales (fondu) */
  causesKey?: string;
  onNegotiate: () => void;
  onContinue: () => void;
}> = ({ breakdown, causes, causesLoading = false, causesKey = 'local', onNegotiate, onContinue }) => {
  const [revealed, setRevealed] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const zone = zoneOf(breakdown.score);
  const style = ZONE_STYLE[zone];
  const healthy = zone === 'healthy';

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white">
      <div className="kb-screen mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <p className="m-0 text-[13px] font-medium uppercase tracking-[0.08em] text-[#64748B]">Ton indice de surcharge</p>
          <button
            type="button"
            onClick={() => setShowInfo((v) => !v)}
            aria-expanded={showInfo}
            aria-label="Comment cet indice est calculé"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#64748B] hover:bg-slate-100 cursor-pointer"
          >
            {showInfo ? <X className="h-4 w-4" /> : <Info className="h-4 w-4" />}
          </button>
        </div>

        {showInfo && (
          <div className="kb-screen mt-2 rounded-2xl bg-slate-50 p-4 text-[13.5px] leading-relaxed text-slate-600">
            <p className="m-0">C’est un indice de <b className="font-semibold text-[#0F172A]">risque de surcharge</b>, pas un diagnostic médical.</p>
            <p className="m-0 mt-1.5">Il mesure 4 facteurs étudiés par la recherche : ton <b className="font-semibold text-[#0F172A]">sommeil</b>, ta <b className="font-semibold text-[#0F172A]">charge de travail</b> (cours + révisions), le travail <b className="font-semibold text-[#0F172A]">tard le soir</b> (horloge biologique) et ta <b className="font-semibold text-[#0F172A]">récupération</b> (pauses).</p>
            <p className="m-0 mt-1.5">Le calcul est fait sur ton téléphone et change dès que tu modifies ton rythme.</p>
          </div>
        )}

        <div className="mt-6 flex flex-col items-center">
          <BurnoutRing score={breakdown.score} startFrom={0} size={208} stroke={14} durationMs={1200} onDone={() => setRevealed(true)} />
          <p
            className="m-0 mt-4 text-[17px] font-semibold"
            style={{ color: style.color, opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translate3d(0,6px,0)', transition: 'opacity 260ms cubic-bezier(0.22,1,0.36,1), transform 260ms cubic-bezier(0.22,1,0.36,1)' }}
          >
            {style.label}
          </p>
        </div>

        <div style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translate3d(0,10px,0)', transition: 'opacity 300ms cubic-bezier(0.22,1,0.36,1) 80ms, transform 300ms cubic-bezier(0.22,1,0.36,1) 80ms' }}>
          <div className="mt-5 flex items-center gap-3">
            <KonanMascot pose={healthy ? 'done' : 'encourage'} size={52} />
            <p className="m-0 flex-1 rounded-2xl rounded-tl-sm bg-slate-50 px-3.5 py-2.5 text-[14.5px] text-[#0F172A]">{REACTION[zone]}</p>
          </div>

          <div className="mt-5">
            <p className="m-0 text-[13px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
              {healthy ? 'Pour aller encore mieux' : 'Ce qui pèse le plus'}
            </p>
            <ul key={causesKey} className="kb-screen m-0 mt-2.5 list-none space-y-2 p-0">
              {(healthy ? optimisationTips(breakdown) : causes.slice(0, 3)).map((text, i) => (
                <li key={i} className="flex gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-[14.5px] leading-snug text-[#0F172A]">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: style.color }} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            {causesLoading && !healthy && <p className="m-0 mt-2 text-[12.5px] text-[#64748B]">KONAN affine son analyse…</p>}
          </div>
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            disabled={!revealed}
            onClick={healthy ? onContinue : onNegotiate}
            className="h-14 w-full rounded-2xl bg-blue-600 text-[16px] font-semibold text-white transition-[background-color,opacity] hover:bg-blue-700 active:bg-blue-800 disabled:opacity-0 cursor-pointer"
          >
            {healthy ? 'Continuer' : 'Faire baisser mon risque ensemble'}
          </button>
        </div>
      </div>
    </div>
  );
};
