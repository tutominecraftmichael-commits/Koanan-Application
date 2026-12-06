import React from 'react';
import { Check, Lock, Play } from 'lucide-react';
import type { PointNode } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';

interface Props {
  points: PointNode[];
  color: string;
  onOpen: (point: PointNode) => void;
  onLocked?: (point: PointNode) => void;
}

/**
 * Chemin vertical des mini-leçons d'un chapitre : 1 → 2 → 3…
 * Faite = pastille pleine avec son score réel · Prochaine = anneau + « Commencer » ·
 * Ouverte = à faire quand tu veux · Verrouillée = cadenas.
 */
export const LessonPath: React.FC<Props> = ({ points, color, onOpen, onLocked }) => (
  <ol className="relative">
    {points.map((p, i) => {
      const isLast = i === points.length - 1;
      const reachable = p.status !== 'locked';
      const lineDone = p.status === 'done' && points[i + 1] && points[i + 1].status !== 'locked';
      return (
        <li key={p.id} className="relative flex gap-3.5">
          {/* Trait vertical vers la mini-leçon suivante */}
          {!isLast && (
            <span
              aria-hidden="true"
              className="absolute left-[23px] top-[50px] bottom-0 w-[2px] rounded-full bg-slate-200 dark:bg-slate-800"
              style={lineDone ? { backgroundColor: color } : undefined}
            />
          )}
          <button
            type="button"
            onClick={() => (reachable ? onOpen(p) : onLocked?.(p))}
            aria-label={`Mini-leçon ${i + 1} : ${p.title}${p.status === 'locked' ? ' (verrouillée)' : ''}`}
            className="group relative z-[1] flex w-full items-center gap-3.5 pb-4 text-left cursor-pointer"
          >
            <span className="relative shrink-0">
              {p.status === 'next' && (
                <span aria-hidden="true" className="absolute -inset-1.5 rounded-full animate-ping opacity-20" style={{ backgroundColor: color }} />
              )}
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-full text-sm font-extrabold tabular-nums transition-transform group-active:scale-95 ${
                  p.status === 'done'
                    ? 'text-white'
                    : p.status === 'next'
                      ? 'bg-white dark:bg-slate-900 border-[3px]'
                      : p.status === 'open'
                        ? 'bg-white dark:bg-slate-900 border-2 border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200'
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-800/80 dark:text-slate-500'
                }`}
                style={
                  p.status === 'done'
                    ? { backgroundColor: color }
                    : p.status === 'next'
                      ? { borderColor: color, color }
                      : undefined
                }
              >
                {p.status === 'done' ? <Check className="h-5 w-5" strokeWidth={3} /> : p.status === 'locked' ? <Lock className="h-4 w-4" /> : i + 1}
              </span>
            </span>

            <span className="min-w-0 flex-1">
              <span className={`block text-[14px] leading-snug ${
                p.status === 'locked' ? 'font-semibold text-slate-400 dark:text-slate-500' : p.status === 'next' ? 'font-extrabold text-slate-900 dark:text-white' : 'font-semibold text-slate-800 dark:text-slate-200'
              }`}>
                <MathRenderer text={p.title} />
              </span>
              <span className="mt-0.5 block text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                {p.status === 'done' && (p.score !== null
                  ? <>Score : <span className="tabular-nums">{p.score} %</span> · refaire</>
                  : 'Faite · refais-la pour mesurer ton score')}
                {p.status === 'next' && 'Prochaine mini-leçon'}
                {p.status === 'open' && 'Ouverte · à faire quand tu veux'}
                {p.status === 'locked' && 'Verrouillée'}
              </span>
            </span>

            {p.status === 'next' && (
              <span className="shrink-0 inline-flex items-center gap-1 rounded-xl px-3 py-2 text-[12px] font-extrabold text-white" style={{ backgroundColor: color }}>
                <Play className="h-3.5 w-3.5 fill-current" />
                Commencer
              </span>
            )}
          </button>
        </li>
      );
    })}
  </ol>
);
