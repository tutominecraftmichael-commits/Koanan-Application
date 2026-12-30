import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { KonanMascotPose } from '../../components/common/KonanMascot';
import { VisualSchemaRenderer } from '../../components/common/MathRenderer';
import type { CurriculumPoint, StepKind } from '../../lib/curriculum/types';
import { courseIdeas, workedCase } from '../../lib/curriculum/rendezvousCourse';
import { soundFX } from '../../lib/audioEffects';
import { startStudyActivity } from '../../lib/studyChrono';
import { simpleOf } from '../../data/rdvSimple';
import { hasExplainer, markExplainerSeen } from '../explainer/registry';
import { PlayButton } from '../explainer/PlayButton';
import { VideoPoster } from '../explainer/VideoPoster';
import { Paper, PaperExtras, PaperLabel, PaperText, PaperTitle, Prose } from '../../components/notebook/Paper';
import { CourseMap, IdeaText } from './CourseMap';
import { RdvScene, TextButton, type Phase } from './parts';

const LessonExplainer = React.lazy(() => import('../explainer/LessonExplainer'));

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

/** Ce que dit KONAN en montrant une idée, selon sa nature. */
const SAY: Record<StepKind | 'autre', string[]> = {
  definition: ['D’abord, le mot à connaître.', 'Un autre mot à connaître.', 'Ce mot-là aussi, il faut le connaître.'],
  propriete: ['Ça, c’est à savoir par cœur.', 'Retiens bien celle-là.', 'Lis-la deux fois.'],
  methode: ['Voilà comment on fait.', 'Suis la méthode, dans l’ordre.', 'On fait toujours comme ça.'],
  piege: ['Attention, c’est ici que beaucoup se trompent.', 'Encore un piège à éviter.'],
  exemple: ['Regarde cet exemple.', 'Un autre exemple.'],
  autre: ['Écoute bien.', 'On continue.', 'Ça aussi, c’est important.'],
};
const POSE: Partial<Record<StepKind, KonanMascotPose>> = { piege: 'whoa', exemple: 'encourage' };
const STEP_SAY = ['On commence comme ça.', 'Ensuite, on fait ça.', 'On continue.', 'Encore une étape.'];

type Page = { k: 'intro' } | { k: 'film' } | { k: 'simple' } | { k: 'rappel' } | { k: 'idee'; i: number } | { k: 'recite' } | { k: 'exemple' };

export interface CourseBoardProps {
  point: CurriculumPoint;
  chapterTitle: string;
  /** Leçons juste avant dans le chapitre : leur règle, à avoir en tête. */
  before: { title: string; rule: string }[];
  /** Le cours est expliqué ici ; sinon l'élève sort de la mini-leçon entière : récitation et exemple seulement. */
  explain: boolean;
  /** Ce que dit KONAN avant de commencer le cours. */
  intro: string;
  subjectKey: string;
  userId: string;
  steps: React.ComponentProps<typeof RdvScene>['steps'];
  phasesFor: (now: 'Cours' | 'Exemple') => Phase[];
  /** Page gardée si l'appli se ferme. */
  page: number;
  onPage: (page: number) => void;
  /** Cours fini ; idées pas claires ou oubliées (identifiants de leurs exercices). */
  onDone: (unclear: string[]) => void;
  onClose: () => void;
}

/**
 * KONAN fait le cours sur le cahier : ce qu'il faut déjà savoir, les idées une par une, puis l'élève récite à voix
 * haute, et ils font un exemple ensemble, une étape à la fois. Aucune note ici.
 */
export const CourseBoard: React.FC<CourseBoardProps> = ({ point, chapterTitle, before, explain, intro, subjectKey, userId, steps, phasesFor, page, onPage, onDone, onClose }) => {
  const ideas = useMemo(() => courseIdeas(point), [point]);
  const example = useMemo(() => workedCase(point), [point]);
  const film = hasExplainer(point.id);
  const simple = simpleOf(point.id);
  const pages = useMemo<Page[]>(() => [
    ...(explain ? [{ k: 'intro' as const }, ...(before.length ? [{ k: 'rappel' as const }] : []), ...(film ? [{ k: 'film' as const }] : []), ...(simple ? [{ k: 'simple' as const }] : []), ...ideas.map((_, i) => ({ k: 'idee' as const, i }))] : []),
    ...(ideas.length ? [{ k: 'recite' as const }] : []),
    ...(example ? [{ k: 'exemple' as const }] : []),
  ], [explain, before.length, film, simple, ideas, example]);
  const [playing, setPlaying] = useState(false);
  const [unclear, setUnclear] = useState<string[]>([]);
  /** Idée dont l'exemple est montré. */
  const [shown, setShown] = useState<string | null>(null);
  const [opened, setOpened] = useState<string[]>([]);
  const [recited, setRecited] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState(0);
  const tail = useRef<HTMLDivElement>(null);

  useEffect(() => startStudyActivity('rendezvous-cours', undefined, subjectKey), [subjectKey]);
  // Exemple montré ou étape suivante : on descend dessus
  useEffect(() => { if (shown || revealed) tail.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, [shown, revealed]);

  const at = Math.min(page, pages.length - 1);
  const now = pages[at];
  const flag = (id: string) => setUnclear((u) => (u.includes(id) ? u : [...u, id]));
  const next = (more: string[] = unclear) => {
    sfx(() => soundFX.playClick());
    setShown(null);
    if (at + 1 >= pages.length) onDone(more);
    else onPage(at + 1);
  };

  if (!now) {
    return <RdvScene id="cours-vide" pose="notes" compact steps={steps} phases={phasesFor('Cours')} onClose={onClose} say="Ce cours arrive bientôt. On passe aux exercices." footer={<button type="button" onClick={() => onDone([])} className="k-btn">Continuer</button>} />;
  }

  if (now.k === 'intro') {
    return (
      <RdvScene
        id="cours-debut"
        pose="explain"
        compact
        steps={steps}
        phases={phasesFor('Cours')}
        onClose={onClose}
        say={intro}
        footer={<button type="button" onClick={() => next()} className="k-btn">Ouvrir le cahier</button>}
      >
        <Paper>
          <p className="text-[13px] font-bold leading-snug text-slate-600 dark:text-slate-400"><Prose text={chapterTitle} /></p>
          <div className="mt-2.5"><CourseMap title={point.title} ideas={ideas} /></div>
        </Paper>
      </RdvScene>
    );
  }

  if (now.k === 'rappel') {
    return (
      <RdvScene
        id="cours-rappel"
        pose="notes"
        compact
        steps={steps}
        phases={phasesFor('Cours')}
        onClose={onClose}
        say="Avant, il faut avoir ça en tête."
        detail="C’est ce que ta classe a vu juste avant."
        footer={<button type="button" onClick={() => next()} className="k-btn">Je m’en souviens</button>}
      >
        <Paper>
          <ul className="space-y-4">
            {before.map((b) => (
              <li key={b.title}>
                <p className="font-display text-[16px] font-black leading-snug text-slate-900 dark:text-white"><Prose text={b.title} /></p>
                <p className="mt-1 text-[15.5px] leading-[1.55] text-slate-800 dark:text-slate-200"><Prose text={b.rule} /></p>
              </li>
            ))}
          </ul>
        </Paper>
      </RdvScene>
    );
  }

  if (now.k === 'film') {
    const play = () => { sfx(() => soundFX.playClick()); setPlaying(true); };
    return (
      <>
        <RdvScene
          id="cours-film"
          pose="watch"
          compact
          steps={steps}
          phases={phasesFor('Cours')}
          onClose={onClose}
          say="Regarde d’abord ce qui se passe."
          detail="Quand on l’a vu, le cours est plus facile."
          footer={<><PlayButton onClick={play} /><TextButton onClick={() => next()}>Je l’ai déjà regardée</TextButton></>}
        >
          <VideoPoster pointId={point.id} onPlay={play} />
        </RdvScene>
        {playing && (
          <React.Suspense fallback={null}>
            <LessonExplainer pointId={point.id} onFinish={(r) => { setPlaying(false); if (r) markExplainerSeen(userId, point.id); next(); }} />
          </React.Suspense>
        )}
      </>
    );
  }

  if (now.k === 'simple' && simple) {
    return (
      <RdvScene
        id="cours-simple"
        pose="explain"
        compact
        steps={steps}
        phases={phasesFor('Cours')}
        onClose={onClose}
        say="Avant les grands mots, je t’explique simplement."
        footer={<button type="button" onClick={() => next()} className="k-btn">Je vois l’idée</button>}
      >
        <Paper>
          <PaperTitle tag="En simple" title={point.title} />
          <PaperText text={simple.text} />
          <PaperExtras figure={simple.figure} />
        </Paper>
      </RdvScene>
    );
  }

  if (now.k === 'idee') {
    const idea = ideas[now.i];
    const kind = idea.kind || 'autre';
    const rank = ideas.slice(0, now.i).filter((x) => (x.kind || 'autre') === kind).length;
    const showing = shown === idea.id;
    return (
      <RdvScene
        id={`cours-idee-${now.i}${showing ? '-ex' : ''}`}
        pageId={`cours-idee-${now.i}`}
        pose={showing ? 'encourage' : (idea.kind && POSE[idea.kind]) || 'explain'}
        compact
        steps={steps}
        phases={phasesFor('Cours')}
        onClose={onClose}
        say={showing ? 'Avec un exemple, c’est plus clair.' : SAY[kind][rank % SAY[kind].length]}
        detail={now.i === 0 && !showing ? 'Lis doucement, à voix haute si tu peux.' : undefined}
        footer={(
          <>
            <button type="button" onClick={() => next()} className="k-btn">J’ai compris</button>
            {idea.examples.length > 0 && !showing
              ? <TextButton onClick={() => setShown(idea.id)}>Montre-moi un exemple</TextButton>
              : <TextButton onClick={() => { flag(idea.id); next([...unclear, idea.id]); }}>Pas encore clair, on y reviendra</TextButton>}
          </>
        )}
      >
        <Paper count={`${now.i + 1}/${ideas.length}`}>
          <PaperTitle kind={idea.kind} tag={idea.kind ? undefined : 'Le cours'} title={idea.title} />
          <IdeaText text={idea.text} kind={idea.kind} />
          <PaperExtras formula={idea.formula} rule={idea.rule} tip={idea.tip} figure={idea.figure} />
        </Paper>
        {showing && (
          <div ref={tail} className="space-y-3">
            {idea.examples.map((e) => (
              <Paper key={e.title}>
                <PaperTitle kind="exemple" title={e.title} />
                <PaperText text={e.text} />
                <PaperExtras figure={e.figure} />
              </Paper>
            ))}
          </div>
        )}
      </RdvScene>
    );
  }

  if (now.k === 'recite') {
    const left = ideas.filter((i) => recited[i.id] === undefined).length;
    return (
      <RdvScene
        id="cours-recite"
        pose="notes"
        compact
        steps={steps}
        phases={phasesFor('Cours')}
        onClose={onClose}
        say={explain ? 'Ferme le cahier. Récite-moi la leçon.' : 'Bien. Maintenant, récite-moi la leçon.'}
        detail="Dis chaque idée à voix haute, puis touche-la pour vérifier."
        footer={<button type="button" disabled={left > 0} onClick={() => next()} className={left > 0 ? 'k-btn opacity-50' : 'k-btn'}>{left > 0 ? `Encore ${left} à réciter` : 'C’est récité'}</button>}
      >
        {ideas.map((idea, i) => {
          const open = opened.includes(idea.id);
          const known = recited[idea.id];
          if (!open) {
            return (
              <button key={idea.id} type="button" onClick={() => { sfx(() => soundFX.playTap()); setOpened((o) => [...o, idea.id]); }} className="k-tile flex w-full min-h-[58px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left cursor-pointer">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[14px] font-black text-blue-800 dark:bg-blue-500/25 dark:text-blue-100">{i + 1}</span>
                <span className="min-w-0 flex-1 text-[16px] font-bold leading-snug"><Prose text={idea.title} /></span>
                <span className="shrink-0 text-[13px] font-bold text-blue-700 dark:text-blue-300">Vérifier</span>
              </button>
            );
          }
          const judge = (ok: boolean) => {
            sfx(() => soundFX.playTap());
            setRecited((r) => ({ ...r, [idea.id]: ok }));
            if (!ok) flag(idea.id);
          };
          return (
            <Paper key={idea.id}>
              <PaperTitle title={idea.title} />
              <PaperText text={idea.text} />
              {idea.formula && <PaperExtras formula={idea.formula} />}
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {([[true, 'Je savais'], [false, 'J’avais oublié']] as const).map(([value, label]) => (
                  <button key={label} type="button" aria-pressed={known === value} onClick={() => judge(value)} className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-2 text-[14.5px] font-bold cursor-pointer ${known === value ? (value ? 'k-tile-ok' : 'k-tile-bad') : 'k-tile'}`}>
                    {known === value && <Check className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />}{label}
                  </button>
                ))}
              </div>
            </Paper>
          );
        })}
      </RdvScene>
    );
  }

  // L'exemple fait ensemble : une étape à la fois
  const total = example!.steps.length;
  const finished = revealed >= total;
  return (
    <RdvScene
      id={`cours-exemple-${revealed}`}
      pageId="cours-exemple"
      pose={finished ? 'done' : revealed ? 'explain' : 'notes'}
      compact
      steps={steps}
      phases={phasesFor('Exemple')}
      onClose={onClose}
      say={finished ? 'Voilà. Tu pourrais le refaire sans moi ?' : revealed ? STEP_SAY[(revealed - 1) % STEP_SAY.length] : 'On en fait un ensemble.'}
      detail={revealed ? undefined : 'Lis l’énoncé et cherche. Tu commencerais comment ?'}
      footer={finished ? (
        <>
          <button type="button" onClick={() => next()} className="k-btn">Oui, à moi maintenant</button>
          <TextButton onClick={() => setRevealed(0)}><RotateCcw className="mr-1.5 inline h-4 w-4" aria-hidden="true" />Le refaire depuis le début</TextButton>
        </>
      ) : (
        <button type="button" onClick={() => { sfx(() => soundFX.playTap()); setRevealed((n) => n + 1); }} className="k-btn">{revealed ? 'Étape suivante' : 'Montre-moi la première étape'}</button>
      )}
    >
      <Paper>
        <PaperLabel>L’énoncé</PaperLabel>
        <PaperText text={example!.statement} />
        {example!.figure && <VisualSchemaRenderer schema={example!.figure} />}
      </Paper>
      {revealed > 0 && (
        <Paper>
          <ol className="space-y-3.5">
            {example!.steps.slice(0, revealed).map((s, i) => (
              <li key={i}>
                <div ref={i === revealed - 1 ? tail : undefined} className="flex items-start gap-3">
                  <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[14px] font-black ${i === revealed - 1 ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800 dark:bg-blue-500/25 dark:text-blue-100'}`} style={i === revealed - 1 ? { color: '#FFFFFF' } : undefined}>{i + 1}</span>
                  <div className="min-w-0 flex-1"><PaperText text={s} /></div>
                </div>
              </li>
            ))}
          </ol>
          {finished && example!.conclusion && (
            <div className="mt-4 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-3.5 py-2.5 dark:bg-emerald-500/10">
              <p className="text-[12px] font-black uppercase tracking-[0.06em] text-emerald-800 dark:text-emerald-300">Résultat</p>
              <div className="mt-0.5"><PaperText text={example!.conclusion} /></div>
            </div>
          )}
        </Paper>
      )}
    </RdvScene>
  );
};
