import React, { useMemo, useState } from 'react';
import { Bus, ChevronDown, Footprints, Minus, Plus, TrafficCone } from 'lucide-react';
import type { ClassSlot } from '../../types';
import { checkDay, checkTime, dayLabel, DAY_NAMES, hourLabel, nextRendezvous, nowOf, proposalReason, proposeSlots, suggestedStart, type RdvPlan, type RdvSlot } from '../../lib/rendezvous';
import { closedDays, readRdv, writeRdv } from '../../lib/rendezvousStore';
import { soundFX } from '../../lib/audioEffects';
import { Choice, RdvScene, TextButton } from './parts';

const pop = () => { try { soundFX.playCheckmarkPop(); } catch { /* son indisponible */ } };
const SHORT_DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const notificationsOn = () => typeof Notification !== 'undefined' && Notification.permission === 'granted';

/**
 * Les 3 rendez-vous de la semaine : KONAN les propose d'après l'emploi du temps et le trajet, l'élève peut changer un
 * jour ou une heure, et KONAN refuse ce qui n'est pas bon (trop tard, pas encore rentré) en disant pourquoi.
 */
export const RendezvousSetup: React.FC<{ userId: string; classSlots: ClassSlot[]; onClose: () => void }> = ({ userId, classSlots, onClose }) => {
  const saved = useMemo(() => readRdv(userId).plan, [userId]);
  const [travel, setTravel] = useState<number>(saved?.travel ?? 30);
  const [step, setStep] = useState<'trajet' | 'horaires' | 'fini'>(saved || !classSlots.length ? 'horaires' : 'trajet');
  const [slots, setSlots] = useState<RdvSlot[]>(() => saved?.slots || proposeSlots(classSlots, 30));
  const [changed, setChanged] = useState(Boolean(saved));
  const [open, setOpen] = useState<number | null>(null);
  /** KONAN refuse : la raison reste affichée dans la bulle jusqu'au prochain changement. */
  const [no, setNo] = useState<string | null>(null);

  const chooseTravel = (minutes: number) => {
    setTravel(minutes);
    setSlots(proposeSlots(classSlots, minutes));
    setChanged(false);
    setOpen(null);
    setNo(null);
    setStep('horaires');
  };
  const update = (i: number, next: RdvSlot) => {
    setSlots((list) => list.map((s, k) => (k === i ? next : s)).sort((a, b) => a.day - b.day));
    setOpen([...slots.map((s, k) => (k === i ? next : s))].sort((a, b) => a.day - b.day).findIndex((s) => s.day === next.day));
    setChanged(true);
  };
  const setDay = (i: number, day: number) => {
    if (slots[i].day === day) return;
    if (slots.some((s) => s.day === day)) { setNo(`On se voit déjà le ${DAY_NAMES[day]}. Choisis un autre jour.`); return; }
    const c = checkDay(classSlots, travel, day);
    if (!c.ok) { setNo(c.message); return; }
    // Même heure si elle est bonne ce jour-là, sinon celle que KONAN conseille
    const start = checkTime(classSlots, travel, day, slots[i].start).ok ? slots[i].start : suggestedStart(classSlots, travel, day)!;
    setNo(null);
    update(i, { day, start });
  };
  const shift = (i: number, delta: number) => {
    const start = slots[i].start + delta;
    const c = checkTime(classSlots, travel, slots[i].day, start);
    if (!c.ok) { setNo(c.message); return; }
    setNo(null);
    update(i, { ...slots[i], start });
  };
  const save = () => {
    const now = nowOf();
    const plan: RdvPlan = { travel, slots, since: { ymd: now.ymd, minute: now.minute } };
    // Nouveaux horaires : les rendez-vous déplacés sont recalculés à l'accueil, ceux d'un devoir restent
    const data = readRdv(userId);
    writeRdv(userId, { plan, extras: data.extras.filter((e) => e.homeworkId).map((e) => ({ ...e, replaces: undefined })) });
    pop();
    setNo(null);
    setStep('fini');
  };

  if (step === 'trajet') {
    return (
      <RdvScene id="trajet" pose="wave" onClose={onClose} say="On se voit 3 fois par semaine, 45 minutes. Je prépare le programme." detail="D’abord, dis-moi : après les cours, tu mets combien de temps pour rentrer ?">
        <Choice icon={Footprints} tone="emerald" label="Moins de 30 minutes" onClick={() => chooseTravel(30)} />
        <Choice icon={Bus} tone="blue" label="Environ 1 heure" onClick={() => chooseTravel(60)} />
        <Choice icon={TrafficCone} tone="orange" label="1 h 30 ou plus" hint="Embouteillages, école loin de la maison" onClick={() => chooseTravel(90)} />
      </RdvScene>
    );
  }

  if (step === 'fini') {
    const now = nowOf();
    const data = readRdv(userId);
    const next = data.plan ? nextRendezvous(data.plan, data.extras, closedDays(data), now) : null;
    return (
      <RdvScene
        id="fini"
        pose="done"
        onClose={onClose}
        say={next ? `C’est noté. On se voit ${dayLabel(next.ymd, now.ymd)}, à ${hourLabel(next.start)}.` : 'C’est noté.'}
        detail={notificationsOn()
          ? 'Je t’envoie une notification 10 minutes avant. Tu la touches, et on commence.'
          : 'Active les notifications sur l’accueil : je te préviens 10 minutes avant.'}
        footer={<button type="button" onClick={onClose} className="k-btn">D’accord</button>}
      >
        <SlotList slots={slots} />
      </RdvScene>
    );
  }

  return (
    <RdvScene
      id="horaires"
      pose={no ? 'whoa' : 'watch'}
      onClose={onClose}
      say={no || (changed ? 'Tes 3 rendez-vous de la semaine.' : 'Voilà nos 3 rendez-vous. Ça te va ?')}
      detail={no ? undefined : changed ? 'Touche un rendez-vous pour le changer.' : proposalReason(classSlots, slots)}
      footer={(
        <>
          <button type="button" onClick={save} className="k-btn">{saved ? 'Garder ces horaires' : 'Ça me va'}</button>
          {classSlots.length > 0 && <TextButton onClick={() => { setNo(null); setStep('trajet'); }}>Changer mon temps de trajet</TextButton>}
        </>
      )}
    >
      {slots.map((s, i) => (
        <div key={s.day} className={`rounded-2xl ${open === i ? 'k-tile-sel' : 'k-tile'}`}>
          <button type="button" aria-expanded={open === i} onClick={() => { setNo(null); setOpen(open === i ? null : i); }} className="flex w-full min-h-[64px] items-center gap-3 px-4 py-2.5 text-left cursor-pointer">
            <span className="min-w-0 flex-1 font-display text-[18px] font-black">{cap(DAY_NAMES[s.day])}</span>
            <span className="font-display text-[22px] font-black tabular-nums text-blue-700 dark:text-blue-300">{hourLabel(s.start)}</span>
            <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          {open === i && (
            <div className="space-y-3 border-t border-slate-200 px-3.5 pb-4 pt-3 dark:border-white/10">
              <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Jour">
                {SHORT_DAYS.map((l, d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={DAY_NAMES[d]}
                    aria-pressed={s.day === d}
                    onClick={() => setDay(i, d)}
                    className={`min-h-[42px] rounded-xl text-[15px] font-black cursor-pointer ${s.day === d ? '' : slots.some((x) => x.day === d) ? 'bg-slate-200/70 text-slate-400 dark:bg-white/5 dark:text-slate-500' : 'border border-slate-300 text-slate-700 dark:border-white/20 dark:text-slate-200'}`}
                    style={s.day === d ? { background: '#2563EB', color: '#FFFFFF' } : undefined}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => shift(i, -30)} aria-label="30 minutes plus tôt" className="k-tile flex h-12 w-14 items-center justify-center rounded-2xl cursor-pointer"><Minus className="h-5 w-5" strokeWidth={3} /></button>
                <span className="font-display text-[30px] font-black tabular-nums" aria-live="polite">{hourLabel(s.start)}</span>
                <button type="button" onClick={() => shift(i, 30)} aria-label="30 minutes plus tard" className="k-tile flex h-12 w-14 items-center justify-center rounded-2xl cursor-pointer"><Plus className="h-5 w-5" strokeWidth={3} /></button>
              </div>
            </div>
          )}
        </div>
      ))}
    </RdvScene>
  );
};

const SlotList: React.FC<{ slots: RdvSlot[] }> = ({ slots }) => (
  <ul className="k-card divide-y divide-slate-100 dark:divide-white/10">
    {slots.map((s) => (
      <li key={s.day} className="flex min-h-[56px] items-center justify-between px-4">
        <span className="font-display text-[17px] font-black text-slate-900 dark:text-white">{cap(DAY_NAMES[s.day])}</span>
        <span className="font-display text-[19px] font-black tabular-nums text-blue-700 dark:text-blue-300">{hourLabel(s.start)}</span>
      </li>
    ))}
  </ul>
);
