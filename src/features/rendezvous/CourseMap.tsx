import React from 'react';
import { BookOpen, Lightbulb, ListOrdered, Star, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { StepKind } from '../../lib/curriculum/types';
import type { CourseIdea } from '../../lib/curriculum/rendezvousCourse';
import { PaperText, Prose } from '../../components/notebook/Paper';
import { withoutTrapWord } from './ideaWords';

/** Couleur et signe de chaque sorte d'idée : les mêmes que dans les cours. */
const LOOK: Record<StepKind | 'autre', { color: string; icon: LucideIcon; word: string }> = {
  definition: { color: '#2563EB', icon: BookOpen, word: 'Le mot' },
  propriete: { color: '#7C3AED', icon: Star, word: 'À savoir' },
  methode: { color: '#16A34A', icon: ListOrdered, word: 'La méthode' },
  piege: { color: '#EA580C', icon: TriangleAlert, word: 'Le piège' },
  exemple: { color: '#475569', icon: Lightbulb, word: 'L’exemple' },
  autre: { color: '#2563EB', icon: BookOpen, word: 'L’idée' },
};

/** La leçon d'un seul coup d'œil : le titre en haut, une branche par idée. */
export const CourseMap: React.FC<{ title: string; ideas: CourseIdea[] }> = ({ title, ideas }) => (
  <div>
    <p className="inline-block max-w-full rounded-2xl px-4 py-2.5 font-display text-[17.5px] font-black leading-[1.3]" style={{ background: '#2563EB', color: '#FFFFFF' }}><Prose text={title} /></p>
    <ol className="ml-5">
      {ideas.map((idea, i) => {
        const { color, icon: Icon, word } = LOOK[idea.kind || 'autre'];
        const last = i === ideas.length - 1;
        return (
          <li key={idea.id} className="relative pl-7 pt-3.5">
            {/* Le tronc et la branche */}
            <span aria-hidden="true" className="absolute left-0 top-0 w-[3px] rounded-full bg-blue-300 dark:bg-blue-400/40" style={{ height: last ? 34 : '100%' }} />
            <span aria-hidden="true" className="absolute left-0 top-[33px] h-[3px] w-6 rounded-full bg-blue-300 dark:bg-blue-400/40" />
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: color, color: '#FFFFFF' }}><Icon className="h-[18px] w-[18px]" strokeWidth={2.6} aria-hidden="true" /></span>
              <span className="min-w-0">
                <span className="block text-[12px] font-bold leading-tight text-slate-600 dark:text-slate-400">{word}</span>
                <span className="block text-[15.5px] font-bold leading-snug text-slate-900 dark:text-white"><Prose text={idea.title} /></span>
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  </div>
);

const bulletOf = (line: string) => (/^[-•]\s*/.test(line) ? line.replace(/^[-•]\s*/, '') : null);
/** « terme : explication », jamais coupé au milieu d'une formule. */
function split(line: string): [string, string] | null {
  const at = line.search(/\s?:\s/);
  if (at <= 0 || at > 42 || (line.slice(0, at).match(/\$/g) || []).length % 2) return null;
  return [line.slice(0, at).trim(), line.slice(at).replace(/^\s?:\s*/, '').trim()];
}

/**
 * Le texte d'une idée, dessiné quand il s'y prête : une méthode devient un chemin numéroté, deux notions opposées se
 * mettent face à face. Le reste s'écrit normalement. Aucun mot n'est changé.
 */
export const IdeaText: React.FC<{ text: string; kind?: StepKind }> = ({ text, kind }) => {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const first = lines.findIndex((l) => bulletOf(l) !== null);
  const run = first < 0 ? [] : lines.slice(first).map(bulletOf);
  const end = run.findIndex((b) => b === null);
  const items = (end < 0 ? run : run.slice(0, end)) as string[];
  const before = first > 0 ? lines.slice(0, first).join('\n') : '';
  const after = first >= 0 ? lines.slice(first + items.length).join('\n') : '';

  if (kind === 'methode' && items.length >= 2) {
    return (
      <>
        {before && <PaperText text={before} />}
        <ol className={before ? 'mt-3' : ''}>
          {items.map((t, i) => (
            <li key={i} className="relative flex items-start gap-3 pb-3.5 last:pb-0">
              {i < items.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-7 w-[3px] rounded-full bg-emerald-200 dark:bg-emerald-400/25" />}
              <span className="relative flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-full text-[14.5px] font-black" style={{ background: '#16A34A', color: '#FFFFFF' }}>{i + 1}</span>
              <span className="min-w-0 pt-0.5 text-[16px] leading-[1.5] text-slate-800 dark:text-slate-100 flat:text-[15px]"><Prose text={t} /></span>
            </li>
          ))}
        </ol>
        {after && <div className="mt-3"><PaperText text={after} /></div>}
      </>
    );
  }

  const pair = items.length === 2 ? items.map(split) : [];
  if (pair.length === 2 && pair[0] && pair[1] && items.every((t) => t.length <= 130)) {
    return (
      <>
        {before && <PaperText text={before} />}
        <div className={`grid grid-cols-2 gap-2.5 ${before ? 'mt-3' : ''}`}>
          {(pair as [string, string][]).map(([term, body], i) => (
            <div key={term} className="rounded-2xl border-2 px-3 py-2.5" style={{ borderColor: i ? '#EA580C' : '#2563EB', background: i ? 'rgba(234,88,12,0.07)' : 'rgba(37,99,235,0.07)' }}>
              <p className="font-display text-[15.5px] font-black leading-tight text-slate-900 dark:text-white"><Prose text={term} /></p>
              <p className="mt-1 text-[14.5px] leading-snug text-slate-800 dark:text-slate-200"><Prose text={body} /></p>
            </div>
          ))}
        </div>
        {after && <div className="mt-3"><PaperText text={after} /></div>}
      </>
    );
  }
  return <PaperText text={kind === 'piege' ? withoutTrapWord(text) : text} />;
};
