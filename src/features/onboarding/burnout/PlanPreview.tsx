/**
 * Étape 5b de l'accueil anti-burnout : aperçu de la semaine avec le rythme négocié.
 * Un soir = un créneau, ses blocs de travail, et la matière à revoir (celle du prochain cours, ou la priorité de la série).
 */
import React, { useMemo } from 'react';
import { ArrowLeft, BookOpen, Gauge, Moon, Target, Timer } from 'lucide-react';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY } from './ui';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { ZONE_STYLE, formatClock, formatHours, zoneOf } from '../../../lib/burnout/burnoutScore';
import { windowLabel } from '../../../lib/burnout/negotiation';
import { previewWeek, sessionSegments as segments } from '../../../lib/burnout/weekPlan';
import type { BurnoutPlan, ClassSlot, Subject } from '../../../types';
import { DAY_NAMES } from './model';

const METHOD: Record<BurnoutPlan['pauseStyle'], string> = {
  pomodoro_25_5: 'Pomodoro : 25 min de travail, 5 min de pause',
  blocks_50_10: 'Blocs de 50 min : 50 min de travail, 10 min de pause',
  marathon: 'Sans pause',
  when_tired: 'Pause quand la fatigue arrive',
};

export const PlanPreview: React.FC<{
  plan: BurnoutPlan;
  subjects: Subject[];
  slots: ClassSlot[];
  grade: string;
  onBack: () => void;
  onContinue: () => void;
}> = ({ plan, subjects, slots, grade, onBack, onContinue }) => {
  const days = useMemo(() => previewWeek(plan, subjects, slots, grade), [plan, subjects, slots, grade]);
  const zone = ZONE_STYLE[zoneOf(plan.initialScore)];
  const goal = ZONE_STYLE[zoneOf(plan.score)];
  const asked = Boolean(plan.follow && plan.follow.kind !== 'none');
  const longest = Math.max(60, ...days.map((d) => d.minutes));

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="flex items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>
      <div className="kb-stagger mx-auto w-full max-w-md px-5 pb-32 pt-3">
        <h1 className="m-0 text-[27px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Ta semaine avec KONAN</h1>
        <p className="m-0 mt-2 text-[15px] leading-snug text-[#64748B]">Le rythme que tu as validé, jour par jour.</p>

        <div className="kb-stagger mt-5 grid grid-cols-3 gap-2">
          <div className={`px-3 py-2.5 ${KB_CARD}`}>
            <IconTile tone="amber" icon={Gauge} size={30} />
            <p className="m-0 mt-1.5 text-[12px] font-semibold text-[#64748B]">Ton indice</p>
            <p className="m-0 text-[17px] font-semibold tabular-nums" style={{ color: zone.color }}>{plan.initialScore} %</p>
          </div>
          <div className={`px-3 py-2.5 ${KB_CARD}`}>
            <IconTile tone="violet" icon={BookOpen} size={30} />
            <p className="m-0 mt-1.5 text-[12px] font-semibold text-[#64748B]">Révision</p>
            <p className="m-0 text-[17px] font-semibold text-[#0F172A]">{formatHours((plan.end - plan.start) / 60)}</p>
          </div>
          <div className={`px-3 py-2.5 ${KB_CARD}`}>
            <IconTile tone="indigo" icon={Moon} size={30} />
            <p className="m-0 mt-1.5 text-[12px] font-semibold text-[#64748B]">Coucher</p>
            <p className="m-0 text-[17px] font-semibold text-[#0F172A]">{formatClock(plan.bedtime)}</p>
          </div>
        </div>
        {asked && (
          <div className={`mt-2 flex items-center gap-2.5 px-3 py-2.5 text-[13.5px] leading-snug text-[#0F172A] ${KB_CARD}`}>
            <IconTile tone="emerald" icon={Target} size={30} />
            <span className="min-w-0 flex-1">
              {plan.score < plan.initialScore ? (
                <>Si tu tiens tes soirées, il descend vers <b className="font-extrabold tabular-nums" style={{ color: goal.color }}>{plan.score}&nbsp;%</b>. </>
              ) : (
                <><b className="font-extrabold">Premier pas.</b> Ton indice baissera quand on avancera encore un peu. </>
              )}
              Chaque matin, KONAN te demande si tu as tenu.
            </span>
          </div>
        )}
        <p className={`m-0 mt-2 flex items-center gap-2.5 px-3 py-2.5 text-[13.5px] font-semibold text-[#0F172A] ${KB_CARD}`}><IconTile tone="rose" icon={Timer} size={30} />{METHOD[plan.pauseStyle]}</p>

        <ul className="kb-stagger m-0 mt-5 list-none space-y-2 p-0">
          {days.map((d, di) => (
            <li key={d.day} className={`px-4 py-3 ${KB_CARD}`}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[15.5px] font-extrabold text-[#0F172A]">{DAY_NAMES[d.day]}</span>
                <span className="text-[14px] tabular-nums text-[#0F172A]">{windowLabel(d.start, d.end)}</span>
              </div>
              {/* Le soir en blocs : bleu = travail, clair = pause */}
              <div className="kb-reveal mt-2 flex h-2 gap-[3px]" style={{ animationDelay: `${250 + di * 90}ms`, width: `${Math.max(18, (d.minutes / longest) * 100)}%` }} aria-hidden="true">
                {segments(d.minutes, plan.pauseStyle).map((s, si) => (
                  <span key={si} className="block h-full rounded-full" style={{ flex: s.min, background: s.work ? '#2563EB' : '#BFDBFE' }} />
                ))}
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-3 text-[13px] text-[#64748B]">
                <span>{d.blocks}</span>
                {d.capped && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[12px] font-medium text-amber-700">Jour chargé : révision courte</span>}
              </div>
              {d.subjects.length > 0 && (
                <p className="m-0 mt-2 text-[12.5px] text-[#64748B]">
                  {d.reason === 'tomorrow' && d.forDay !== undefined ? `À revoir pour ${DAY_NAMES[d.forDay].toLowerCase()}` : 'Priorité de ta série'}
                </p>
              )}
              {d.subjects.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {d.subjects.map((s) => (
                    <span key={s.id} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold text-[#0F172A]" style={{ background: `${s.color || '#2563EB'}1F` }}>
                      <span className="h-2 w-2 rounded-full" style={{ background: s.color || '#2563EB' }} />
                      {s.name}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className={`mt-3 flex items-center gap-3 px-4 py-3 text-[13.5px] leading-snug text-[#475569] ${KB_CARD}`}>
          <IconTile tone="sky" icon={Moon} size={34} />
          <span>Week-end : on reprend tes questions ratées de la semaine, sans dépasser ton heure de coucher.</span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="kb-mascot-in inline-flex" style={{ animationDelay: '500ms' }}><KonanMascot pose="cta" size={64} /></span>
          <p className={`m-0 flex-1 rounded-tl-sm px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] ${KB_CARD}`}>
            {!asked ? 'Voilà ta semaine. On la garde ?' : 'On commence doucement. Si tu tiens cette semaine, on avancera encore un peu.'}
          </p>
        </div>
      </div>

      <div className="kb-dock fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-md">
          <button type="button" onClick={onContinue} className={KB_PRIMARY}>
            Garder ce rythme
          </button>
        </div>
      </div>
    </div>
  );
};
