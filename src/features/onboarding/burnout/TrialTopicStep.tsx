/**
 * « Qu'est-ce qui te bloque en ce moment ? » (fondateur, 2026-12-28) : juste après la classe, avant tout le reste.
 * Un toucher ouvre une vraie mini-leçon de sa classe, sans compte.
 */
import React from 'react';
import { ArrowLeft, ChevronRight, Dices } from 'lucide-react';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { SubjectTile } from '../../v2/SubjectGlyph';
import { STEM_SUBJECTS } from '../../../lib/curriculum/types';
import type { SubjectGlyph } from '../../../lib/curriculum/mastery';
import { KB_BG, KB_CARD } from './ui';
import type { TrialTopic } from './trialTopics';

/** Mêmes dessins et couleurs que les matières de l'appli (mastery.ts). */
const LOOK: Record<string, { color: string; glyph: SubjectGlyph }> = {
  maths: { color: '#2563EB', glyph: 'maths' },
  physique: { color: '#7C3AED', glyph: 'physique' },
  chimie: { color: '#0D9488', glyph: 'chimie' },
  svt: { color: '#16A34A', glyph: 'svt' },
  francais: { color: '#DC2626', glyph: 'francais' },
  philosophie: { color: '#4F46E5', glyph: 'philosophie' },
};
const lookOf = (t: TrialTopic) => LOOK[t.volet] || LOOK[t.subjectId] || { color: STEM_SUBJECTS[t.subjectId]?.color || '#2563EB', glyph: 'lmd' as const };

export const TrialTopicStep: React.FC<{
  topics: TrialTopic[];
  onBack: () => void;
  onPick: (topic: TrialTopic) => void;
  /** Sans leçon : directement l'emploi du temps et le rythme du soir */
  onSkip: () => void;
}> = ({ topics, onBack, onPick, onSkip }) => (
  <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
    <div className="flex items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
        <ArrowLeft className="h-5 w-5" />
      </button>
    </div>
    <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-1">
      <div className="flex items-end gap-3">
        <span className="kb-mascot-in inline-flex shrink-0"><KonanMascot pose="wave" size={84} /></span>
        <h1 className="m-0 pb-1 text-[26px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Qu’est-ce qui te bloque en ce moment ?</h1>
      </div>
      <p className="m-0 mt-3 text-[15px] leading-snug text-[#475569]">Choisis : on le travaille ensemble tout de suite. Quelques minutes, sans créer de compte.</p>

      <ul className="kb-stagger m-0 mt-5 list-none space-y-2.5 p-0">
        {topics.map((t) => {
          const look = lookOf(t);
          return (
            <li key={t.pointId}>
              <button
                type="button"
                onClick={() => onPick(t)}
                className={`flex w-full items-center gap-3.5 px-3.5 py-3 text-left hover:bg-slate-50 cursor-pointer ${KB_CARD}`}
              >
                <SubjectTile glyph={look.glyph} color={look.color} size={52} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-bold" style={{ color: look.color }}>{t.subject}</span>
                  <span className="mt-0.5 block text-[15.5px] font-bold leading-snug text-[#0F172A]">{t.label.replace(/ ([:?!])/g, '\u00A0$1')}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      {topics.length > 0 && (
        <button
          type="button"
          onClick={() => onPick(topics[0])}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-200 bg-white/60 px-4 text-[14.5px] font-bold text-blue-700 hover:bg-blue-50 cursor-pointer"
        >
          <Dices className="h-5 w-5" aria-hidden="true" /> Je ne sais pas, choisis pour moi
        </button>
      )}

      <p className="m-0 mt-4 text-center text-[13px] leading-snug text-[#64748B]">Tu trouveras les autres leçons de ta classe dans l’appli.</p>

      <div className="mt-auto pt-6 text-center">
        <button type="button" onClick={onSkip} className="min-h-11 rounded-xl px-3 text-[14px] font-medium text-[#64748B] underline decoration-slate-300 underline-offset-4 hover:text-[#0F172A] cursor-pointer">
          Passer et organiser mes soirées
        </button>
      </div>
    </div>
  </div>
);
