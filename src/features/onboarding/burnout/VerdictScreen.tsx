/**
 * Étape 3 de l'accueil anti-burnout : le verdict. Le cercle monte jusqu'au score, puis apparaissent
 * la zone, une courte réaction de KONAN et les causes (écrites par l'IA si disponible, sinon par le moteur local).
 */
import React, { useState } from 'react';
import { AlertCircle, BedDouble, BookOpen, Clock, Coffee, Info, Sparkles, X } from 'lucide-react';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY, TONES, type Tone } from './ui';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { FACTOR_MAX, ZONE_STYLE, zoneOf, type BurnoutBreakdown } from '../../../lib/burnout/burnoutScore';
import { BurnoutRing } from './BurnoutRing';
import { optimisationTips } from './model';

const ZONE_TONE: Record<'healthy' | 'tension' | 'high', Tone> = { healthy: 'emerald', tension: 'amber', high: 'rose' };

/** Icône de chaque cause, selon ce dont elle parle (heure, sommeil, pauses, charge). */
function causeIcon(text: string, zone: Tone): { icon: React.ElementType; tone: Tone } {
  const n = text.toLowerCase();
  if (/jusqu|minuit|tard|heure de fin/.test(n)) return { icon: Clock, tone: 'indigo' };
  if (/dors|sommeil|nuit/.test(n)) return { icon: BedDouble, tone: 'teal' };
  if (/pause|encha/.test(n)) return { icon: Coffee, tone: 'amber' };
  if (/cours|charg|heures de/.test(n)) return { icon: BookOpen, tone: 'violet' };
  return { icon: AlertCircle, tone: zone };
}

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
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="kb-screen mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <p className="m-0 text-[13px] font-bold uppercase tracking-[0.08em] text-[#475569]">Ton indice de surcharge</p>
          <button
            type="button"
            onClick={() => setShowInfo((v) => !v)}
            aria-expanded={showInfo}
            aria-label="Comment cet indice est calculé"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#475569] shadow-sm hover:bg-slate-50 cursor-pointer"
          >
            {showInfo ? <X className="h-4 w-4" /> : <Info className="h-4 w-4" />}
          </button>
        </div>

        {showInfo && (
          <div className={`kb-screen mt-2 p-4 text-[13.5px] leading-relaxed text-slate-600 ${KB_CARD}`}>
            <p className="m-0">C’est un indice de <b className="font-semibold text-[#0F172A]">risque de surcharge</b>, pas un diagnostic médical.</p>
            <p className="m-0 mt-1.5">Il mesure 4 facteurs étudiés par la recherche : ton <b className="font-semibold text-[#0F172A]">sommeil</b>, ta <b className="font-semibold text-[#0F172A]">charge de travail</b> (cours + révisions), le travail <b className="font-semibold text-[#0F172A]">tard le soir</b> (horloge biologique) et ta <b className="font-semibold text-[#0F172A]">récupération</b> (pauses).</p>
            <p className="m-0 mt-1.5">Le calcul est fait sur ton téléphone. Il ne baisse pas avec des promesses : il baisse quand tu tiens tes soirées.</p>
          </div>
        )}

        <div className={`mt-4 flex flex-col items-center px-4 pb-5 pt-6 ${KB_CARD}`} style={{ backgroundImage: `radial-gradient(circle at 50% 42%, ${TONES[ZONE_TONE[zone]].bg} 0%, #FFFFFF 62%)` }}>
          <BurnoutRing score={breakdown.score} startFrom={0} size={208} stroke={14} durationMs={1700} pop onDone={() => setRevealed(true)} />
          <p
            className="m-0 mt-4 rounded-full px-4 py-1.5 text-[16px] font-extrabold"
            style={{ color: style.color, background: TONES[ZONE_TONE[zone]].bg, opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translate3d(0,6px,0)', transition: 'opacity 260ms cubic-bezier(0.22,1,0.36,1), transform 260ms cubic-bezier(0.22,1,0.36,1)' }}
          >
            {style.label}
          </p>
        </div>

        {revealed && (
        <div className="kb-stagger">
          <div className="mt-5 flex items-center gap-3">
            <span className="kb-mascot-in inline-flex" style={{ animationDelay: '120ms' }}><KonanMascot pose={healthy ? 'done' : 'encourage'} size={66} /></span>
            <p className={`m-0 flex-1 rounded-tl-sm px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] ${KB_CARD}`}>{!healthy && breakdown.sleep >= FACTOR_MAX.sleep ? 'Tu dors trop peu pour tenir longtemps. On commence par là.' : REACTION[zone]}</p>
          </div>

          <div className="mt-5">
            <p className="m-0 text-[13px] font-bold uppercase tracking-[0.08em] text-[#475569]">
              {healthy ? 'Pour aller encore mieux' : 'Ce qui pèse le plus'}
            </p>
            <ul key={causesKey} className="kb-stagger m-0 mt-2.5 list-none space-y-2 p-0">
              {(healthy ? optimisationTips(breakdown) : causes.slice(0, 3)).map((text, i) => (
                <li key={i} className={`flex items-center gap-3 px-3.5 py-3 text-[14.5px] leading-snug text-[#0F172A] ${KB_CARD}`}>
                  {(() => { const c = healthy ? { icon: Sparkles, tone: 'emerald' as Tone } : causeIcon(text, ZONE_TONE[zone]); return <IconTile tone={c.tone} icon={c.icon} size={40} />; })()}
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            {causesLoading && !healthy && <p className="m-0 mt-2 text-[12.5px] text-[#64748B]">KONAN affine son analyse…</p>}
          </div>
        </div>
        )}

        <div className="mt-auto min-h-[5rem] pt-6">
          {revealed && (
          <button
            type="button"
            style={{ animationDelay: '420ms' }}
            onClick={healthy ? onContinue : onNegotiate}
            className={`kb-screen ${KB_PRIMARY}`}
          >
            {healthy ? 'Continuer' : 'Chercher un rythme plus tenable'}
          </button>
          )}
        </div>
      </div>
    </div>
  );
};
