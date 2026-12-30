import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Lightbulb, X } from 'lucide-react';
import type { KonanMascotPose } from '../../components/common/KonanMascot';
import { VisualSchemaRenderer } from '../../components/common/MathRenderer';
import { KonanCalculatorDrawer } from '../../components/konan-calculator';
import { soundFX } from '../../lib/audioEffects';
import { exerciseForReturn } from '../../lib/curriculum/optionShuffle';
import type { CourseIdea } from '../../lib/curriculum/rendezvousCourse';
import type { RdvQuestion } from '../../lib/curriculum/rendezvousQuestions';
import { simpleOf } from '../../data/rdvSimple';
import { reportStudyAnswer, startStudyActivity } from '../../lib/studyChrono';
import { Paper, PaperExtras, PaperText, PaperTitle, Prose } from '../../components/notebook/Paper';
import { RdvScene, type Phase } from './parts';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ASK_TEST = ['Dis-moi ce que tu sais.', 'Et ça ?', 'Prends ton temps.', 'Réponds sans deviner.'];
const ASK = ['À toi.', 'Cherche bien.', 'Prends ton temps.', 'Vas-y, je regarde.', 'Et celui-ci ?'];
const RIGHT = ['Oui, c’est ça.', 'Exact.', 'Très bien.', 'C’est juste.'];
const WRONG = ['Non. Regarde pourquoi.', 'Pas encore. On regarde ensemble.', 'Ce n’est pas ça. Lis bien la correction.'];
/** Exercices ratés repris à la fin de la série. */
const MAX_AGAIN = 3;

interface Item { q: RdvQuestion; index: number; again: boolean }

export interface ExercisesProps {
  /** 'test' : les questions de départ ; 'exercices' : après le cours, les ratées reviennent à la fin. */
  kind: 'test' | 'exercices';
  questions: RdvQuestion[];
  /** Le cours qui va avec la question, montré après une erreur. */
  courseFor: (q: RdvQuestion) => CourseIdea | null;
  titleFor: (q: RdvQuestion) => string;
  /** « Géométrie », et le chapitre (calculatrice). */
  name: string;
  chapterTitle: string;
  subjectKey: string;
  steps: React.ComponentProps<typeof RdvScene>['steps'];
  phases: Phase[];
  onAnswer: (index: number, correct: boolean, picked: string) => void;
  /** Question suivante : le temps passé est compté. */
  onNext: () => void;
  onDone: (r: { correct: number; total: number; seconds: number }) => void;
  onClose: () => void;
}

/**
 * Les exercices avec KONAN à côté : il pose la question, réagit, explique l'erreur, montre le cours qui va avec, puis
 * redonne à la fin ce qui a été raté. Jamais de note affichée.
 */
export const Exercises: React.FC<ExercisesProps> = ({ kind, questions, courseFor, titleFor, name, chapterTitle, subjectKey, steps, phases, onAnswer, onNext, onDone, onClose }) => {
  const [items, setItems] = useState<Item[]>(() => questions.map((q, index) => ({ q, index, again: false })));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  /** Première réponse fausse avec une piste : l'élève réessaie. */
  const [hint, setHint] = useState<{ pick: number; text: string } | null>(null);
  const [course, setCourse] = useState(false);
  /** « Explique-moi plus simplement », après une erreur. */
  const [easy, setEasy] = useState(false);
  const [correct, setCorrect] = useState(0);
  const startedAt = useRef(0);
  const feedback = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => startStudyActivity('rendezvous-questions', undefined, subjectKey), [subjectKey]);
  useEffect(() => { if (picked !== null || hint) feedback.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [picked, hint, course, easy]);

  const item = items[at];
  const q = item.q.exercise;
  const answered = picked !== null;
  const right = answered && picked === q.correctAnswerIndex;
  const last = at + 1 >= items.length;
  const again = items.filter((i) => i.again).length;

  const choose = (i: number) => {
    if (answered || i === hint?.pick) return;
    const ok = i === q.correctAnswerIndex;
    // Une seule réponse comptée par question : la première
    if (!hint && !item.again) {
      reportStudyAnswer(ok);
      onAnswer(item.index, ok, String(q.options?.[i] ?? ''));
      if (ok) setCorrect((n) => n + 1);
    }
    sfx(() => (ok ? soundFX.playCorrect() : soundFX.playWrong()));
    const text = !ok && !hint && !item.again && kind === 'exercices' ? q.wrongHints?.[i] : null;
    if (text) { setHint({ pick: i, text }); return; }
    setPicked(i);
    if (kind === 'exercices' && !item.again && (!ok || hint) && items.filter((x) => x.again).length < MAX_AGAIN) {
      // La question revient à la fin, réponses mélangées ou autres nombres
      setItems((list) => [...list, { q: { ...item.q, exercise: exerciseForReturn(q, list.length) }, index: item.index, again: true }]);
    }
  };

  const goOn = () => {
    if (last) { onDone({ correct, total: questions.length, seconds: Math.round((Date.now() - startedAt.current) / 1000) }); return; }
    setAt(at + 1);
    setPicked(null);
    setHint(null);
    setCourse(false);
    setEasy(false);
    onNext();
  };

  const idea = answered && !right ? courseFor(item.q) : null;
  const simple = answered && !right ? simpleOf(item.q.pointId) : null;
  let say = (kind === 'test' ? ASK_TEST : ASK)[at % (kind === 'test' ? ASK_TEST : ASK).length];
  let pose: KonanMascotPose = 'explain';
  if (item.again && !answered) say = 'On reprend celui que tu as raté.';
  if (hint && !answered) { say = 'Pas tout à fait. Je t’aide un peu.'; pose = 'notes'; }
  if (answered) { say = right ? RIGHT[at % RIGHT.length] : WRONG[at % WRONG.length]; pose = right ? 'done' : 'encourage'; }

  return (
    <RdvScene
      id={`q-${at}-${answered ? 'r' : hint ? 'p' : 'q'}`}
      pageId={`q-${at}`}
      pose={pose}
      react={answered ? (right ? 'hop' : 'nod') : null}
      reactKey={at}
      compact
      steps={steps}
      phases={phases}
      onClose={onClose}
      say={say}
      footer={<button type="button" onClick={goOn} disabled={!answered} className={answered ? 'k-btn' : 'k-btn opacity-50'}>{answered ? 'Continuer' : 'Choisis ta réponse'}</button>}
      extra={(
        <KonanCalculatorDrawer
          questionContext={{
            allowCalculator: q.allowCalculator,
            subjectId: subjectKey.split(':')[0],
            subCategory: item.q.volet,
            subjectName: name,
            chapterTitle,
            prompt: q.prompt,
            options: q.options,
          }}
        />
      )}
    >
      <div data-question={at} className="k-card p-4">
        <p className="flex items-center justify-between gap-2 text-[13px] font-bold text-slate-600 dark:text-slate-400">
          <span>{kind === 'test' ? 'Question' : 'Exercice'} {at + 1} sur {items.length}</span>
          {item.again ? <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-orange-800 dark:bg-orange-500/20 dark:text-orange-200">On reprend</span>
            : item.q.old ? <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200">Leçon d’avant</span>
              : again > 0 ? null : <span>{name}</span>}
        </p>
        <div className="mt-2 text-[17px] font-bold leading-[1.5] text-slate-900 dark:text-white flat:text-[15.5px]"><Prose text={q.prompt} /></div>
        {q.visualSchema && <VisualSchemaRenderer schema={q.visualSchema} />}
      </div>
      <div className="grid gap-2.5" role="group" aria-label="Réponses">
        {(q.options || []).map((opt, i) => {
          const good = answered && i === q.correctAnswerIndex;
          const bad = (answered && i === picked && !good) || i === hint?.pick;
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={answered || i === hint?.pick}
              className={`flex w-full min-h-[54px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left text-[16px] font-semibold leading-snug cursor-pointer disabled:cursor-default flat:min-h-[46px] flat:text-[15px] ${good ? 'k-tile-ok' : bad ? 'k-tile-bad' : answered ? 'k-tile k-tile-off' : 'k-tile'}`}
            >
              <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[14px] font-black ${good ? 'bg-emerald-600' : bad ? 'bg-orange-600' : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'}`} style={good || bad ? { color: '#FFFFFF' } : undefined}>
                {good ? <Check className="h-4 w-4" strokeWidth={3.5} /> : bad ? <X className="h-4 w-4" strokeWidth={3.5} /> : LETTERS[i]}
              </span>
              <span className="min-w-0 flex-1"><Prose text={opt} /></span>
            </button>
          );
        })}
      </div>
      {(answered || hint) && (
        <div ref={feedback} className="scroll-mb-4 space-y-3 pt-1">
          {hint && !answered && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-[15px] leading-relaxed text-slate-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-50">
              <strong className="font-extrabold">Piste&nbsp;:</strong> <Prose text={hint.text} />
            </div>
          )}
          {answered && (
            <div className={`rounded-2xl border-2 px-4 py-3 text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 ${right ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10' : 'border-orange-300 bg-orange-50 dark:border-orange-500/30 dark:bg-orange-500/10'}`}>
              {!right && q.wrongWhy?.[picked] && <p className="mb-1.5"><strong className="font-extrabold">Ton erreur&nbsp;:</strong> <Prose text={q.wrongWhy[picked]!} /></p>}
              <Prose text={q.explanation} />
              {simple && !easy && (
                <button type="button" onClick={() => setEasy(true)} className="mt-2 flex min-h-[40px] items-center gap-2 text-[14.5px] font-bold text-blue-700 hover:underline dark:text-blue-300 cursor-pointer">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" /> Explique-moi plus simplement
                </button>
              )}
              {idea && !course && (
                <button type="button" onClick={() => setCourse(true)} className="mt-2 flex min-h-[40px] items-center gap-2 text-[14.5px] font-bold text-blue-700 hover:underline dark:text-blue-300 cursor-pointer">
                  <BookOpen className="h-4 w-4" aria-hidden="true" /> Revoir ça dans le cours
                </button>
              )}
            </div>
          )}
          {simple && easy && (
            <Paper>
              <PaperTitle tag="En simple" title={titleFor(item.q)} />
              <PaperText text={simple.text} />
              <PaperExtras figure={simple.figure} />
            </Paper>
          )}
          {idea && course && (
            <Paper>
              <PaperTitle kind={idea.kind} tag={idea.kind ? undefined : 'Le cours'} title={idea.title} />
              <PaperText text={idea.text} />
              <PaperExtras formula={idea.formula} rule={idea.rule} figure={idea.figure} />
            </Paper>
          )}
        </div>
      )}
    </RdvScene>
  );
};
