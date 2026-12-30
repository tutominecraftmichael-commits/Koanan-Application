import React from 'react';
import { Play } from 'lucide-react';
import { KonanMascot, type KonanMascotPose } from '../../components/common/KonanMascot';
import { homeworkPhrase } from '../../lib/homework';
import { DAY_OPEN, dayLabel, hourLabel, LAST_CALL } from '../../lib/rendezvous';
import type { RdvOpen } from '../../lib/rendezvousStore';
import { keepSigns } from '../../components/notebook/typography';
import type { RendezvousToday } from './useRendezvous';

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * Ce que montre la tête-cube de KONAN quand on la touche (barre du bas) : l'heure en grand et un seul bouton.
 * Toujours des faits, jamais un reproche.
 */
export const RendezvousPanel: React.FC<{ rdv: RendezvousToday; onOpen: (what: RdvOpen) => void }> = ({ rdv, onOpen }) => {
  const { now, hasPlan, next, missed, running, doneToday, forHomework } = rdv;
  const openNow = now.minute >= DAY_OPEN && now.minute <= LAST_CALL;
  const today = next?.ymd === now.ymd ? next : null;

  let label = '';
  let title = '';
  let text = '';
  let pose: KonanMascotPose = 'watch';
  let button: { text: string; go: () => void; play?: boolean } | null = null;
  const start = () => onOpen('seance');

  if (!hasPlan) {
    pose = 'wave';
    title = '3 rendez-vous par semaine';
    text = 'Je choisis l’heure et le programme. Toi, tu viens.';
    button = { text: 'Voir mes horaires', go: () => onOpen('reglage') };
  } else if (running) {
    pose = 'explain';
    title = 'On continue ?';
    text = 'Ta séance est restée là où tu l’as laissée.';
    if (openNow) button = { text: 'Reprendre', go: start, play: true };
    else { title = 'La suite, une autre fois'; text = 'Il est trop tard pour travailler. Repose-toi.'; }
  } else if (today) {
    label = today.state === 'now' ? 'C’est l’heure' : 'Rendez-vous aujourd’hui';
    title = hourLabel(today.start);
    text = today.state === 'late' ? 'Je suis là. On commence quand tu veux.' : today.state === 'now' ? 'Je t’attends. Le programme est prêt.' : 'Libre plus tôt ? On peut commencer maintenant.';
    if (openNow) button = { text: today.state === 'today' ? 'Commencer maintenant' : 'Je suis là', go: start, play: true };
    else text = 'Je prépare le programme.';
  } else if (next) {
    pose = doneToday ? 'done' : 'idle';
    label = 'Prochain rendez-vous';
    title = `${cap(dayLabel(next.ymd, now.ymd))}, ${hourLabel(next.start)}`;
    if (doneToday) text = 'La séance d’aujourd’hui est faite.';
    else if (now.minute > LAST_CALL) text = 'Il est tard, on ne travaille plus ce soir. Repose-toi.';
    else if (missed && openNow) text = `On s’est manqués ${dayLabel(missed.ymd, now.ymd)}. On rattrape maintenant, ou on se voit ${dayLabel(next.ymd, now.ymd)}.`;
  }
  if (forHomework && next && !running) {
    const when = dayLabel(forHomework.date, now.ymd);
    text = `${text ? `${text} ` : ''}${cap(homeworkPhrase(forHomework))} est ${when} : j’ai ${next.extra?.replaces ? 'avancé' : 'ajouté'} ce rendez-vous.`;
  }
  const free = hasPlan && !running && !today && !doneToday && openNow;

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          {label && <p className="k-label">{label}</p>}
          <h2 className={`mt-1 font-display font-black leading-[1.08] text-slate-900 dark:text-white ${today && !running ? 'text-[40px] tabular-nums flat:text-[32px]' : 'text-[24px] flat:text-[20px]'}`}>{title}</h2>
          {text && <p className="mt-2 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300 flat:mt-1 flat:text-[13px]">{keepSigns(text)}</p>}
        </div>
        <KonanMascot pose={pose} size={92} still className="shrink-0 self-end" />
      </div>
      {button && (
        <button type="button" onClick={button.go} className="k-btn mt-4 flat:mt-3 flat:!min-h-[46px]">
          {button.play && <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />}
          {button.text}
        </button>
      )}
      {(free || hasPlan) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          {free && <button type="button" onClick={start} className="py-1.5 text-[14px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">Travailler maintenant</button>}
          <button type="button" onClick={() => onOpen('reglage')} className="py-1.5 text-[14px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">Changer les horaires</button>
        </div>
      )}
    </div>
  );
};
