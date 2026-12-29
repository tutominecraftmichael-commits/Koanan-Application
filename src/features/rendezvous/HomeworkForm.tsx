import React, { useState } from 'react';
import { CalendarDays, Check } from 'lucide-react';
import { MathRenderer } from '../../components/common/MathRenderer';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { HOMEWORK_KIND_LABEL, type HomeworkKind } from '../../lib/homework';
import { dayLabel } from '../../lib/rendezvous';
import { chapterName } from './place';

export interface HomeworkDraft { kind: HomeworkKind; date: string; chapterIds: string[] }

const KINDS: HomeworkKind[] = ['interro', 'devoir', 'examen'];

/**
 * « As-tu un devoir ? » pendant le rendez-vous : le type, le jour (les prochains cours de la matière d'abord) et
 * les chapitres. Tous les chapitres peuvent être choisis : si la classe a une interro dessus, elle les a vus.
 */
export const HomeworkForm: React.FC<{
  card: SubjectCardModel;
  days: string[];
  today: string;
  draft: HomeworkDraft;
  onChange: (d: HomeworkDraft) => void;
}> = ({ card, days, today, draft, onChange }) => {
  const [other, setOther] = useState(false);
  const toggle = (id: string) => onChange({ ...draft, chapterIds: draft.chapterIds.includes(id) ? draft.chapterIds.filter((x) => x !== id) : [...draft.chapterIds, id] });
  return (
    <>
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-white/[0.06]" role="group" aria-label="Type">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={draft.kind === k}
            onClick={() => onChange({ ...draft, kind: k })}
            className={`min-h-[44px] rounded-xl font-display text-[14px] font-extrabold cursor-pointer ${draft.kind === k ? 'bg-[#F6F8FB] text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)] dark:bg-[#1A2A4D] dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
          >
            {k === 'interro' ? 'Interro' : HOMEWORK_KIND_LABEL[k]}
          </button>
        ))}
      </div>

      <div>
        <p className="mb-2 mt-2 px-1 font-display text-[16px] font-extrabold text-slate-900 dark:text-white">Quel jour ?</p>
        <div className="grid grid-cols-2 gap-2">
          {days.map((d) => (
            <button key={d} type="button" aria-pressed={draft.date === d} onClick={() => { setOther(false); onChange({ ...draft, date: d }); }} className={`min-h-[48px] rounded-2xl px-3 py-1.5 text-[14.5px] font-bold leading-tight cursor-pointer ${draft.date === d && !other ? 'k-tile-sel' : 'k-tile'}`}>
              {dayLabel(d, today).replace(/^./, (x) => x.toUpperCase())}
            </button>
          ))}
          {!other && (
            <button type="button" onClick={() => setOther(true)} className="k-tile min-h-[48px] rounded-2xl px-3 py-1.5 text-[14.5px] font-bold cursor-pointer">Un autre jour</button>
          )}
        </div>
        {other && (
          <label className="mt-2 flex items-center gap-2 rounded-2xl border-2 border-blue-600 bg-white/70 px-3 dark:border-blue-400 dark:bg-white/5">
            <CalendarDays className="h-[18px] w-[18px] shrink-0 text-slate-500" aria-hidden="true" />
            <span className="sr-only">Date du devoir</span>
            <input
              type="date"
              min={days[0] || today}
              value={draft.date}
              onChange={(e) => onChange({ ...draft, date: e.target.value })}
              className="w-full bg-transparent py-3 text-[15px] font-bold text-slate-900 outline-none dark:text-white dark:[color-scheme:dark]"
            />
          </label>
        )}
      </div>

      <div>
        <p className="mb-2 mt-2 px-1 font-display text-[16px] font-extrabold text-slate-900 dark:text-white">Sur quoi ?</p>
        {card.tracks.map((t) => (
          <div key={t.volet} className="mb-2">
            {card.tracks.length > 1 && <p className="px-1 pb-1.5 text-[13px] font-bold text-slate-500 dark:text-slate-400">{t.name}</p>}
            <ul className="space-y-2">
              {t.chapters.map((c) => {
                const on = draft.chapterIds.includes(c.id);
                return (
                  <li key={c.id}>
                    <button type="button" aria-pressed={on} onClick={() => toggle(c.id)} className={`flex w-full min-h-[50px] items-center gap-3 rounded-2xl px-3 py-2 text-left cursor-pointer ${on ? 'k-tile-sel' : 'k-tile'}`}>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${on ? 'border-transparent' : 'border-slate-300 dark:border-slate-600'}`} style={on ? { background: '#2563EB', color: '#FFFFFF' } : undefined}>
                        {on && <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />}
                      </span>
                      <span className="min-w-0 flex-1 text-[14.5px] font-bold leading-snug">{c.number}. <MathRenderer text={chapterName(c)} /></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};
