/**
 * Étape 4 de l'accueil anti-burnout : la négociation (l'écran clé).
 * - En haut, fixe : l'indice d'AUJOURD'HUI (il ne bouge pas quand on accepte une carte : rien n'a encore changé dans
 *   la vie de l'élève, fondateur 2026-12-28) et, à côté, « si tu tiens ce rythme : 42 % », mis à jour à chaque geste ;
 * - des cartes d'ajustement avec leur gain exact, si l'élève tient : Accepter / Refuser / Modifier ;
 * - « Ton rythme » : réglage libre du créneau du soir ; si le risque remonte, la conséquence s'affiche ;
 * - « Valider mon rythme ».
 * Rien n'est imposé : aucune séance n'est placée sans l'accord de l'élève.
 */
import React, { useMemo, useState } from 'react';
import { BedDouble, BookOpen, Check, Clock, Coffee, RotateCcw, SlidersHorizontal, Timer, X } from 'lucide-react';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY, type Tone } from './ui';

/** Une couleur et une icône par type de proposition (comme les matières dans l'appli). */
const CARD_LOOK: Record<CardId, { icon: React.ElementType; tone: Tone }> = {
  evening: { icon: Clock, tone: 'indigo' },
  method: { icon: Timer, tone: 'rose' },
  heavy: { icon: BookOpen, tone: 'violet' },
  break: { icon: Coffee, tone: 'amber' },
  sleep: { icon: BedDouble, tone: 'teal' },
};
import { KonanMascot } from '../../../components/common/KonanMascot';
import { formatClock, formatHours, zoneOf, ZONE_STYLE } from '../../../lib/burnout/burnoutScore';
import {
  applyCard, consequenceOf, effectiveSleep, finalizeRhythm, proposals, revisionHoursOf, scoreOf, windowLabel,
  type CardId, type NegotiatedRhythm, type NegotiationContext, type Proposal, type Rhythm,
} from '../../../lib/burnout/negotiation';
import { AnimatedNumber, BurnoutRing } from './BurnoutRing';

type NegEvent =
  | { type: 'card'; id: CardId; option: string; title: string }
  | { type: 'manual'; start: number; end: number };

/** Espace insécable avant : ; ? ! (typographie française, pas de « : » seul en début de ligne). */
const frPunct = (s: string) => s.replace(/ ([:;?!])/g, '\u00A0$1');

const METHOD_LABEL: Record<Rhythm['pauseStyle'], string> = {
  marathon: 'Sans pause',
  when_tired: 'Pause quand la fatigue arrive',
  pomodoro_25_5: 'Pomodoro 25/5',
  blocks_50_10: 'Blocs 50/10',
};

/** Rejoue les choix de l'élève dans l'ordre (annuler une carte = la retirer du fil). */
function replay(base: Rhythm, events: NegEvent[], ctx: NegotiationContext): { rhythm: Rhythm; gains: number[] } {
  let r = base;
  const gains: number[] = [];
  for (const e of events) {
    const before = scoreOf(r, ctx).score;
    r = e.type === 'card' ? applyCard(e.id, e.option, r, ctx) : { ...r, start: e.start, end: e.end };
    gains.push(before - scoreOf(r, ctx).score);
  }
  return { rhythm: r, gains };
}

/** Gain si l'élève tient ce changement ; 0 = premier petit pas, l'indice ne bouge pas encore. */
const GainPill: React.FC<{ gain: number }> = ({ gain }) => (
  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-semibold tabular-nums ${gain > 0 ? 'bg-emerald-50 text-emerald-700' : gain < 0 ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
    {gain > 0 ? `−${gain} %` : gain < 0 ? `+${-gain} %` : 'Premier pas'}
  </span>
);

const ProposalCard: React.FC<{
  card: Proposal;
  expanded: boolean;
  /** 'accept' : la carte part vers le haut en vert ; 'refuse' : elle s'efface */
  leaving?: 'accept' | 'refuse' | null;
  onOption: (key: string) => void;
  onAccept: () => void;
  onRefuse: () => void;
  onToggle: () => void;
}> = ({ card, expanded, leaving = null, onOption, onAccept, onRefuse, onToggle }) => (
  <li className={`rounded-2xl border p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-colors duration-200 ${leaving === 'accept' ? 'kb-leave-up border-emerald-300 bg-emerald-50' : leaving === 'refuse' ? 'kb-leave border-[#E2E8F0] bg-white' : 'border-[#E2E8F0] bg-white'}`}>
    <div className="flex items-center justify-between gap-3">
      <IconTile tone={CARD_LOOK[card.id].tone} icon={CARD_LOOK[card.id].icon} size={42} />
      <p className="m-0 min-w-0 flex-1 text-[16px] font-extrabold leading-snug text-[#0F172A]">{card.title}</p>
      <GainPill gain={card.gain} />
    </div>
    <p className="m-0 mt-1.5 text-[14.5px] leading-snug text-[#0F172A]">{frPunct(card.detail)}</p>
    <p className="m-0 mt-1 text-[13px] leading-snug text-[#64748B]">{frPunct(card.why)}</p>
    {expanded && card.options.length > 1 && (
      <div className="mt-3 flex flex-wrap gap-1.5">
        {card.options.map((o) => (
          <button key={o.key} type="button" onClick={() => onOption(o.key)} aria-pressed={o.key === card.option}
            className={`h-9 rounded-full px-3.5 text-[13.5px] font-medium transition-colors cursor-pointer ${o.key === card.option ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-slate-50 text-[#0F172A]'}`}>
            {o.label}
          </button>
        ))}
      </div>
    )}
    <div className="mt-3.5 grid grid-cols-3 gap-2">
      <button type="button" onClick={onRefuse} className="h-11 rounded-xl border border-slate-200 bg-white text-[14px] font-medium text-[#64748B] hover:bg-slate-50 cursor-pointer">Refuser</button>
      <button type="button" onClick={onToggle} disabled={card.options.length < 2} aria-expanded={expanded}
        className="h-11 rounded-xl border border-slate-200 bg-white text-[14px] font-medium text-blue-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
        {expanded ? 'Fermer' : 'Modifier'}
      </button>
      <button type="button" onClick={onAccept} className="h-11 rounded-xl bg-blue-600 text-[14px] font-bold text-white shadow-[0_3px_0_#1E40AF] hover:bg-blue-700 active:translate-y-[2px] active:shadow-[0_1px_0_#1E40AF] cursor-pointer">Accepter</button>
    </div>
  </li>
);

// Créneau du soir réglé à la main : début 16 h → 2 h, fin jusqu'à 3 h 30
const START_STEPS = Array.from({ length: 21 }, (_, i) => 16 * 60 + i * 30);
const END_STEPS = Array.from({ length: 23 }, (_, i) => 16 * 60 + 30 + i * 30);
/** L'heure déjà choisie est visible à l'ouverture (la liste est longue). */
const showPicked = (el: HTMLDivElement | null) => {
  const on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (el && on) el.scrollLeft = on.offsetLeft - el.offsetLeft - 90;
};

const EveningSheet: React.FC<{
  rhythm: Rhythm;
  preview: (start: number, end: number) => number;
  onSave: (start: number, end: number) => void;
  onClose: () => void;
}> = ({ rhythm, preview, onSave, onClose }) => {
  const [start, setStart] = useState(rhythm.start);
  const [end, setEnd] = useState(rhythm.end);
  const fixedEnd = end <= start ? start + 60 : end;
  const score = preview(start, fixedEnd);
  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-[#0F172A]/40" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Régler mon créneau du soir" onClick={(e) => e.stopPropagation()} className="kb-sheet w-full max-w-md rounded-t-3xl bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
        <div className="flex items-center justify-between">
          <p className="m-0 text-[17px] font-semibold text-[#0F172A]">Mon créneau du soir</p>
          <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-9 w-9 items-center justify-center rounded-full text-[#64748B] hover:bg-slate-100 cursor-pointer"><X className="h-5 w-5" /></button>
        </div>
        <p className="m-0 mt-1 text-[14px] text-[#64748B]">{windowLabel(start, fixedEnd)} · {formatHours((fixedEnd - start) / 60)} · si tu tiens : <b className="font-semibold" style={{ color: ZONE_STYLE[zoneOf(score)].color }}>{score} %</b></p>
        <p className="m-0 mt-4 text-[13px] font-medium text-[#64748B]">Je commence à</p>
        <div ref={showPicked} className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          {START_STEPS.map((m) => (
            <button key={m} type="button" onClick={() => { setStart(m); if (end <= m) setEnd(m + 60); }} aria-pressed={start === m}
              className={`h-10 shrink-0 rounded-full px-3.5 text-[14px] font-medium tabular-nums cursor-pointer ${start === m ? 'bg-blue-600 text-white' : 'bg-slate-100 text-[#0F172A]'}`}>
              {formatClock(m)}
            </button>
          ))}
        </div>
        <p className="m-0 mt-4 text-[13px] font-medium text-[#64748B]">J’arrête à</p>
        <div ref={showPicked} className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          {END_STEPS.filter((m) => m > start).map((m) => (
            <button key={m} type="button" onClick={() => setEnd(m)} aria-pressed={fixedEnd === m}
              className={`h-10 shrink-0 rounded-full px-3.5 text-[14px] font-medium tabular-nums cursor-pointer ${fixedEnd === m ? 'bg-blue-600 text-white' : 'bg-slate-100 text-[#0F172A]'}`}>
              {formatClock(m)}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => onSave(start, fixedEnd)} className="mt-5 h-14 w-full rounded-2xl bg-blue-600 text-[16px] font-semibold text-white hover:bg-blue-700 cursor-pointer">Enregistrer</button>
      </div>
    </div>
  );
};

export const NegotiationScreen: React.FC<{
  base: Rhythm;
  ctx: NegotiationContext;
  initialScore: number;
  onValidate: (r: NegotiatedRhythm) => void;
}> = ({ base, ctx, initialScore, onValidate }) => {
  const [events, setEvents] = useState<NegEvent[]>([]);
  const [choices, setChoices] = useState<Partial<Record<CardId, string>>>({});
  const [refused, setRefused] = useState<CardId[]>([]);
  const [expanded, setExpanded] = useState<CardId | null>(null);
  const [consequence, setConsequence] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState(false);

  const { rhythm, gains } = useMemo(() => replay(base, events, ctx), [base, events, ctx]);
  const score = scoreOf(rhythm, ctx).score;
  const accepted = events.map((e, i) => ({ e, gain: gains[i], i })).filter((x) => x.e.type === 'card');
  const acceptedIds = accepted.map((x) => (x.e as Extract<NegEvent, { type: 'card' }>).id);
  const cards = proposals(rhythm, ctx, choices, [...refused, ...acceptedIds]);

  const commit = (next: NegEvent[]) => {
    const prevRhythm = rhythm;
    const nextRhythm = replay(base, next, ctx).rhythm;
    const before = scoreOf(prevRhythm, ctx).score;
    const after = scoreOf(nextRhythm, ctx).score;
    setEvents(next);
    setConsequence(consequenceOf(prevRhythm, nextRhythm, ctx));
    // Micro-réaction de KONAN quand le rythme devient sain
    if (before > 35 && after <= 35) {
      setToast(true);
      window.setTimeout(() => setToast(false), 2600);
    }
  };

  // La carte joue sa sortie (240 ms) avant que la liste ne change
  const [leaving, setLeaving] = useState<{ id: CardId; action: 'accept' | 'refuse' } | null>(null);
  const leave = (id: CardId, action: 'accept' | 'refuse', then: () => void) => {
    if (leaving) return;
    setLeaving({ id, action });
    window.setTimeout(() => { setLeaving(null); then(); }, 240);
  };
  const accept = (card: Proposal) => leave(card.id, 'accept', () => {
    setExpanded(null);
    commit([...events, { type: 'card', id: card.id, option: card.option, title: card.title }]);
  });
  const refuse = (card: Proposal) => leave(card.id, 'refuse', () => {
    setRefused((s) => [...s, card.id]);
    setExpanded(null);
  });
  const undo = (index: number) => commit(events.filter((_, i) => i !== index));

  const sleep = effectiveSleep(rhythm, ctx);

  return (
    <div className={`min-h-[100dvh] ${KB_BG}`}>
      {/* En-tête fixe : l'indice d'aujourd'hui (il ne bouge pas) et l'indice visé, en direct */}
      <div className="fixed inset-x-0 top-0 z-30 border-b border-slate-100 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3 px-5 py-2.5">
          <BurnoutRing score={initialScore} size={52} stroke={6} durationMs={650} fontSize={14} />
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[12px] font-medium text-[#64748B]">Aujourd’hui</p>
            <p className="m-0 text-[14px] font-semibold leading-tight text-[#0F172A]">Ton indice de surcharge</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="m-0 text-[12px] font-medium text-[#64748B]">Si tu tiens ce rythme</p>
            <p className="m-0 text-[18px] font-semibold tabular-nums" style={{ color: ZONE_STYLE[zoneOf(score)].color, transition: 'color 400ms' }}><AnimatedNumber value={score} startFrom={initialScore} durationMs={650} /> %</p>
          </div>
        </div>
      </div>

      <div className="kb-stagger mx-auto max-w-md px-5 pb-36 pt-[calc(env(safe-area-inset-top)+5.5rem)]">
        <h1 className="m-0 text-[25px] font-extrabold leading-tight tracking-tight text-[#0F172A]">On l’ajuste ensemble</h1>
        <p className="m-0 mt-1.5 text-[14.5px] text-[#64748B]">Un petit pas cette semaine, à partir de ta vraie heure de coucher. Accepter ne fait pas baisser ton indice : le tenir, si.</p>

        {consequence && (
          <p role="status" className="kb-screen m-0 mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-[14px] font-medium text-red-700">{frPunct(consequence)}</p>
        )}

        <ul className="kb-stagger m-0 mt-5 list-none space-y-3 p-0">
          {cards.map((c) => (
            <ProposalCard
              key={c.id}
              card={c}
              expanded={expanded === c.id}
              leaving={leaving?.id === c.id ? leaving.action : null}
              onOption={(key) => setChoices((s) => ({ ...s, [c.id]: key }))}
              onAccept={() => accept(c)}
              onRefuse={() => refuse(c)}
              onToggle={() => setExpanded((x) => (x === c.id ? null : c.id))}
            />
          ))}
        </ul>
        {cards.length === 0 && (
          <p className={`m-0 mt-5 px-4 py-3.5 text-[14.5px] text-[#0F172A] ${KB_CARD}`}>
            C’est tout pour cette semaine. Tu peux encore régler ton créneau ci-dessous.
          </p>
        )}
        {refused.length > 0 && (
          <button type="button" onClick={() => setRefused([])} className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-[13.5px] font-medium text-[#64748B] hover:text-[#0F172A] cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" /> Revoir les propositions refusées ({refused.length})
          </button>
        )}

        {/* Mon rythme actuel, réglable à la main */}
        <section className={`mt-6 p-4 ${KB_CARD}`}>
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-[15px] font-extrabold text-[#0F172A]">Ton rythme</h2>
            <button type="button" onClick={() => setSheet(true)} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13.5px] font-semibold text-blue-600 hover:bg-blue-50 cursor-pointer">
              <SlidersHorizontal className="h-4 w-4" /> Régler mon créneau
            </button>
          </div>
          <dl className="m-0 mt-2.5 space-y-1.5 text-[14px]">
            <div className="flex justify-between gap-3"><dt className="text-[#64748B]">Révision du soir</dt><dd className="m-0 text-right font-medium text-[#0F172A]">{windowLabel(rhythm.start, rhythm.end)} ({formatHours(revisionHoursOf(rhythm))})</dd></div>
            {rhythm.heavyDayCap !== null && <div className="flex justify-between gap-3"><dt className="text-[#64748B]">Jours chargés</dt><dd className="m-0 text-right font-medium text-[#0F172A]">{formatHours(rhythm.heavyDayCap)} max</dd></div>}
            <div className="flex justify-between gap-3"><dt className="text-[#64748B]">Pauses</dt><dd className="m-0 text-right font-medium text-[#0F172A]">{METHOD_LABEL[rhythm.pauseStyle]}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-[#64748B]">Pause après les cours</dt><dd className="m-0 text-right font-medium text-[#0F172A]">{formatHours(rhythm.breakMinutes / 60)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-[#64748B]">Sommeil</dt><dd className="m-0 text-right font-medium text-[#0F172A]">{formatHours(Math.round(sleep * 4) / 4)}{sleep > ctx.declaredSleep ? ` (${formatHours(ctx.declaredSleep)} aujourd’hui)` : ''}</dd></div>
          </dl>
        </section>

        {accepted.length > 0 && (
          <section className="mt-5">
            <h2 className="m-0 text-[13px] font-medium uppercase tracking-[0.08em] text-[#64748B]">Accepté</h2>
            <ul className="m-0 mt-2 list-none space-y-1.5 p-0">
              {accepted.map(({ e, gain, i }) => (
                <li key={i} className={`kb-pop flex items-center gap-2.5 px-3.5 py-2.5 ${KB_CARD}`}>
                  <Check className="h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} />
                  <span className="min-w-0 flex-1 text-[14px] leading-snug text-[#0F172A]">{(e as Extract<NegEvent, { type: 'card' }>).title}</span>
                  {gain !== 0 && <GainPill gain={gain} />}
                  <button type="button" onClick={() => undo(i)} className="shrink-0 rounded-lg px-1.5 py-1 text-[13px] text-[#64748B] hover:text-[#0F172A] cursor-pointer">Annuler</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {toast && (
        <div className="fixed inset-x-0 bottom-28 z-40 flex justify-center px-5" role="status">
          <div className="kb-toast flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-white py-2 pl-2 pr-4 shadow-lg">
            <span className="kb-mascot-in inline-flex" style={{ animationDelay: '120ms' }}><KonanMascot pose="done" size={40} /></span>
            <span className="text-[14.5px] font-medium text-[#0F172A]">Si tu tiens ça, ton rythme devient tenable.</span>
          </div>
        </div>
      )}

      <div className="kb-dock fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-md">
          <button type="button" onClick={() => onValidate(finalizeRhythm(rhythm, ctx, initialScore))} className={KB_PRIMARY}>
            Valider mon rythme
          </button>
        </div>
      </div>

      {sheet && (
        <EveningSheet
          rhythm={rhythm}
          preview={(start, end) => scoreOf({ ...rhythm, start, end }, ctx).score}
          onClose={() => setSheet(false)}
          onSave={(start, end) => { setSheet(false); if (start !== rhythm.start || end !== rhythm.end) commit([...events, { type: 'manual', start, end }]); }}
        />
      )}
    </div>
  );
};
