import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BatteryLow, BookX, CalendarCheck, CalendarClock, Check, FileWarning, Frown, HeartHandshake,
  Meh, MessageCircleOff, Play, RotateCcw, Smile, ThumbsUp,
} from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel, CurriculumPoint } from '../../lib/curriculum/types';
import type { PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { getVoletChapters } from '../../lib/curriculum/studentProgressService';
import { courseIdeas, courseOfQuestion, notebookPage } from '../../lib/curriculum/rendezvousCourse';
import type { CourseIdea } from '../../lib/curriculum/rendezvousCourse';
import { subjectWeight } from '../../lib/burnout/weekPlan';
import { followsIvorianProgram } from '../../lib/country';
import { classDaysByCard } from '../../lib/dailyQuests';
import { greetingAt } from '../../lib/dayPhase';
import { buildRevisionPlan, daysUntil, HOMEWORK_KIND_LABEL, homeworkPhrase, listHomework, READY_SCORE, saveHomework, type HomeworkItem } from '../../lib/homework';
import { getWrongQuestions, localYmd } from '../../lib/curriculum/reviewMemory';
import { holidayOn } from '../../lib/schoolCalendar';
import { getMinutesBySubject } from '../../lib/studyChrono';
import { readNeeds } from '../../lib/studyNeed';
import { soundFX } from '../../lib/audioEffects';
import { drawExercises, drawTest, missedPoints, recordRdvAnswer, type QuestionScope, type RdvQuestion } from '../../lib/curriculum/rendezvousQuestions';
import {
  applyExercises, applyLesson, applyTest, buildProgramme, currentLesson, dayLabel, exerciseSize, homeworkDays, hourLabel,
  lessonLevel, loadOfDay, maxLessons, newTask, nextRendezvous, nowOf, occurrences, placeTask, planExtras, programmeSpeech, startMore,
  scoreByLesson, stopReason, subjectBudget, suggestedStart, summarize, TEST_QUESTIONS, upcomingHomework, weekdayOf, type LessonLevel, type RdvTask,
} from '../../lib/rendezvous';
import { closedDays, placeKey, readRdv, readSession, writeRdv, writeSession, type RdvSession } from '../../lib/rendezvousStore';
import { hasExplainer } from '../explainer/registry';
import { PlayButton } from '../explainer/PlayButton';
import type { LaunchLessonArgs } from '../v2/MatieresV2';
import { SubjectTile } from '../v2/SubjectGlyph';
import { dismissCheckIn } from '../checkin/checkInLogic';
import { CourseBoard } from './CourseBoard';
import { withoutTrapWord } from './ideaWords';
import { Exercises } from './Exercises';
import { HomeworkForm, type HomeworkDraft } from './HomeworkForm';
import { HomeworkCountdown, LessonWall, TonightList, WallLegend, type Brick } from './LevelBoard';
import { exactName, schoolName } from './names';
import { Fluo, Paper, PaperExtras, PaperFormula, PaperText, PaperTitle, Prose } from '../../components/notebook/Paper';
import { Choice, PlacePicker, RdvScene, SubjectGrid, TextButton, type Phase } from './parts';
import { chapterName, guessPlace, openChapters, openUpTo, type Place } from './place';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

export interface RendezvousSessionProps {
  userId: string;
  grade: CurriculumGradeLevel;
  firstName: string;
  country?: string;
  cards: SubjectCardModel[];
  refresh: () => void;
  subjects: Subject[];
  classSlots: ClassSlot[];
  onLaunchLesson: (args: LaunchLessonArgs) => void;
  /** Série de questions finie : la matière compte pour la bougie du jour. */
  onRevisionDone: (info: { subjectKey: string; chapterId: string; total: number; correct: number; seconds: number }) => void;
  onOpenHomework: (subjectKey: string, homeworkId: string) => void;
  onClose: () => void;
}

/** L'accueil : comment va l'élève, puis les devoirs. Rien n'est gardé de ce qu'il confie. */
type Welcome =
  | { at: 'bonjour' }
  | { at: 'pourquoi' }
  | { at: 'fatigue' }
  | { at: 'note' }
  | { at: 'cours' }
  | { at: 'cours-lecon'; key: string }
  | { at: 'confiance'; silent: boolean }
  | { at: 'devoir'; before?: string }
  | { at: 'devoir-matiere' }
  | { at: 'devoir-fiche'; key: string };

interface Told { short: boolean; lost?: { key: string; place: Place }; badMark?: string }

export const RendezvousSession: React.FC<RendezvousSessionProps> = (props) => {
  const { userId, grade, firstName, country, cards, refresh, subjects, classSlots, onLaunchLesson, onRevisionDone, onOpenHomework, onClose } = props;
  const today = localYmd();
  const [session, setSession] = useState<RdvSession | null>(() => readSession(userId, today));
  const [welcome, setWelcome] = useState<Welcome>({ at: 'bonjour' });
  const [told, setTold] = useState<Told>({ short: false });
  const [draft, setDraft] = useState<HomeworkDraft>({ kind: 'interro', date: '', chapterIds: [] });
  const [place, setPlace] = useState<Place | null>(null);
  const [quiz, setQuiz] = useState<{ kind: 'test' | 'exercices'; questions: RdvQuestion[] } | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [offline, setOffline] = useState(false);
  const results = useRef<boolean[]>([]);
  /** Début de l'écran affiché : le temps passé est compté à chaque pas. */
  const since = useRef(0);
  useEffect(() => { since.current = Date.now(); }, []);

  const classDays = useMemo(() => classDaysByCard(cards, subjects, classSlots, grade), [cards, subjects, classSlots, grade]);
  const cardOf = (key: string) => cards.find((c) => c.key === key);
  const titleOf = (key: string) => cardOf(key)?.title || '';
  // Seulement les matières de l'emploi du temps ; sans emploi du temps : toutes
  const inTimetable = cards.filter((c) => classDays[c.key]?.length);
  const myCards = inTimetable.length ? inTimetable : cards;
  const known = (key: string) => (volet: Place['volet']) => readRdv(userId).places[placeKey(key, volet)];

  const save = (next: RdvSession) => { setSession(next); writeSession(userId, next); };
  const close = () => { if (session && session.step === 'travail') setLeaving(true); else onClose(); };

  // ------------------------------------------------------------ Le programme
  const buildSession = (info: Told) => {
    const now = nowOf();
    const data = readRdv(userId);
    const lastRdv: Record<string, string> = {};
    for (const d of data.done) for (const i of d.items) if (!lastRdv[i.subjectKey] || lastRdv[i.subjectKey] < d.ymd) lastRdv[i.subjectKey] = d.ymd;
    const hws = listHomework(userId);
    const items = buildProgramme({
      today: now.ymd,
      cards: cards.map((c) => ({ key: c.key, title: c.title, subjectId: c.subjectId, school: schoolName(c) })),
      classDays,
      classStarts: classStarts(cards, subjects, classSlots, grade),
      weights: Object.fromEntries(cards.map((c) => [c.key, subjectWeight(c.title, grade)])),
      homework: hws.filter((h) => cardOf(h.subjectKey)).map((h) => {
        const plan = buildRevisionPlan(userId, cardOf(h.subjectKey)!, h);
        return { ...h, readiness: plan.readiness, pending: plan.remaining };
      }),
      needs: readNeeds(userId, cards, grade, now.ymd),
      minutes14: getMinutesBySubject(userId, 14),
      lastRdv,
      lost: info.lost ? { subjectKey: info.lost.key } : null,
      badMark: info.badMark ? { subjectKey: info.badMark } : null,
      short: info.short,
      holiday: Boolean(holidayOn(now.ymd)),
      seed: userId,
    });
    const tasks = items.map((item) => {
      const card = cardOf(item.subjectKey);
      const chapters = item.homeworkId ? (hws.find((h) => h.id === item.homeworkId)?.chapterIds || []).filter((id) => card?.tracks.some((t) => t.chapters.some((c) => c.id === id))) : [];
      const task = newTask(item, chapters);
      if (item.kind === 'comprendre' && info.lost) return placeTask(task, info.lost.place);
      if (!card || card.tracks.length < 2) return task;
      // Deux parties (Numérique et Géométrie) : on dit laquelle dès l'annonce
      if (chapters.length) {
        const parts = card.tracks.filter((t) => t.chapters.some((c) => chapters.includes(c.id)));
        return parts.length === 1 ? { ...task, volet: parts[0].volet } : task;
      }
      const before = data.done.flatMap((d) => d.items).filter((i) => i.subjectKey === item.subjectKey && i.volet);
      const last = before[before.length - 1]?.volet;
      const other = last && card.tracks.find((t) => t.volet !== last);
      const volet = other ? other.volet : card.next?.volet || card.tracks[0].volet;
      const lastName = last && card.tracks.find((t) => t.volet === last)?.name.toLowerCase();
      return { ...task, volet, facts: [...(task.facts || []).slice(0, 1), ...(lastName ? [`La dernière fois, c’était : ${lastName}.`] : (task.facts || []).slice(1, 2))] };
    });
    // La question « Comment était ta journée ? » de l'accueil ne se pose pas une deuxième fois
    dismissCheckIn(userId);
    save({ ymd: now.ymd, short: info.short, step: 'programme', tasks, index: 0, asked: [], workedSeconds: 0, openLesson: null });
  };

  // ------------------------------------------------------------ L'accueil
  if (!session) {
    const hello = `${greetingAt(new Date().getHours())}${firstName ? ` ${firstName}` : ''}.`;
    const next = (info: Partial<Told>, to: Welcome) => { setTold((t) => ({ ...t, ...info })); setWelcome(to); };
    const hws = upcomingHomework(listHomework(userId).filter((h) => cardOf(h.subjectKey)), today, 21);

    if (welcome.at === 'bonjour') {
      return (
        <RdvScene id="bonjour" pose="wave" onClose={onClose} say={`${hello} ${nowOf().minute < 12 * 60 ? 'Comment vas-tu ?' : 'Comment s’est passée ta journée ?'}`}>
          <Choice icon={Smile} tone="emerald" label="Bien" onClick={() => next({}, { at: 'devoir', before: 'Tant mieux.' })} />
          <Choice icon={Meh} tone="amber" label="Moyen" onClick={() => next({}, { at: 'devoir', before: 'D’accord.' })} />
          <Choice icon={Frown} tone="violet" label="Pas bien" onClick={() => setWelcome({ at: 'pourquoi' })} />
        </RdvScene>
      );
    }
    if (welcome.at === 'pourquoi') {
      return (
        <RdvScene id="pourquoi" pose="encourage" onClose={onClose} say="Qu’est-ce qui n’a pas été ?" detail="Je ne garde pas ta réponse. Elle m’aide juste à préparer la séance.">
          <Choice icon={BatteryLow} tone="sky" label="La fatigue" onClick={() => next({ short: true }, { at: 'fatigue' })} />
          <Choice icon={BookX} tone="blue" label="Un cours pas compris" onClick={() => setWelcome({ at: 'cours' })} />
          <Choice icon={FileWarning} tone="amber" label="Une mauvaise note" onClick={() => setWelcome({ at: 'note' })} />
          <Choice icon={HeartHandshake} tone="rose" label="Un problème avec quelqu’un" onClick={() => next({ short: true }, { at: 'confiance', silent: false })} />
          <Choice icon={MessageCircleOff} tone="violet" label="Je préfère ne pas dire" onClick={() => next({ short: true }, { at: 'confiance', silent: true })} />
        </RdvScene>
      );
    }
    if (welcome.at === 'fatigue') {
      return (
        <RdvScene
          id="fatigue"
          pose="encourage"
          onClose={onClose}
          say="D’accord. Aujourd’hui on fait court : une seule matière, environ 20 minutes."
          detail="Et ce soir, tu dors tôt. Le sommeil fixe ce que tu viens d’apprendre."
          footer={<button type="button" onClick={() => setWelcome({ at: 'devoir' })} className="k-btn">Ça marche</button>}
        />
      );
    }
    if (welcome.at === 'note') {
      return (
        <RdvScene id="note" pose="explain" onClose={onClose} say="Une note montre ce qu’il faut retravailler. On va le faire ensemble." detail="C’était dans quelle matière ?">
          <SubjectGrid cards={myCards} onPick={(c) => next({ badMark: c.key }, { at: 'devoir' })} />
        </RdvScene>
      );
    }
    if (welcome.at === 'cours') {
      return (
        <RdvScene id="cours" pose="explain" onClose={onClose} say="On va le reprendre tout de suite." detail="C’était dans quelle matière ?">
          <SubjectGrid cards={myCards} onPick={(c) => { setPlace(guessPlace(c, known(c.key))); setWelcome({ at: 'cours-lecon', key: c.key }); }} />
        </RdvScene>
      );
    }
    if (welcome.at === 'cours-lecon') {
      const card = cardOf(welcome.key)!;
      return (
        <RdvScene
          id="cours-lecon"
          pose="notes"
          onClose={onClose}
          say={`Quelle leçon de ${card.title} n’est pas passée ?`}
          footer={<button type="button" disabled={!place} onClick={() => place && next({ lost: { key: card.key, place } }, { at: 'devoir', before: 'C’est noté : on commence par cette leçon.' })} className="k-btn">C’est celle-là</button>}
        >
          <PlacePicker card={card} value={place} onChange={setPlace} known={known(card.key)} />
        </RdvScene>
      );
    }
    if (welcome.at === 'confiance') {
      const tomorrow = () => {
        // On se voit demain : le rendez-vous d'aujourd'hui n'est pas « manqué »
        const now = nowOf();
        const data = readRdv(userId);
        const ymd = nextDay(now.ymd);
        const start = suggestedStart(classSlots, data.plan?.travel ?? 30, weekdayOf(ymd)) ?? 21 * 60;
        const planned = data.plan ? occurrences(data.plan, data.extras, ymd, 0).length > 0 : true;
        writeRdv(userId, { skipped: [...data.skipped, now.ymd], extras: planned ? data.extras : [...data.extras, { ymd, start }] });
        onClose();
      };
      return (
        <RdvScene
          id="confiance"
          pose="encourage"
          onClose={onClose}
          say={welcome.silent ? 'D’accord, je ne demande pas plus.' : 'Merci de me l’avoir dit. Tu n’as pas à porter ça sans aide.'}
          detail={welcome.silent
            ? 'Si ça pèse, parles-en à un adulte en qui tu as confiance.'
            : 'Parles-en aujourd’hui à un adulte en qui tu as confiance : un parent, un grand frère, une grande sœur, un professeur.'}
        >
          {!welcome.silent && (
            <div className="k-card p-4 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300">
              Si quelqu’un te fait du mal ou te menace, ce n’est pas ta faute.
              {followsIvorianProgram(country) && <> Tu peux appeler le <strong className="text-slate-900 dark:text-white">116</strong> (Allô Enfants en détresse). C’est gratuit et confidentiel.</>}
            </div>
          )}
          <Choice icon={ThumbsUp} tone="blue" label="On travaille un peu" hint="Une seule matière, environ 20 minutes" onClick={() => setWelcome({ at: 'devoir' })} />
          <Choice icon={CalendarClock} tone="violet" label="On se voit demain" onClick={tomorrow} />
        </RdvScene>
      );
    }
    if (welcome.at === 'devoir') {
      const say = hws.length ? 'Tu as un autre devoir ou une autre interro ?' : 'As-tu un devoir ou une interro bientôt ?';
      return (
        <RdvScene id={`devoir-${hws.length}`} pose="notes" onClose={onClose} say={welcome.before ? `${welcome.before} ${say}` : say} detail={hws.length ? 'Voilà ce que je sais déjà.' : undefined}>
          {hws.length > 0 && (
            <ul className="k-card divide-y divide-slate-100 dark:divide-white/10">
              {hws.slice(0, 4).map((h) => (
                <li key={h.id} className="flex items-center gap-3 px-3.5 py-3">
                  <SubjectTile glyph={cardOf(h.subjectKey)!.glyph} color={cardOf(h.subjectKey)!.color} size={42} />
                  <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{HOMEWORK_KIND_LABEL[h.kind]} · {titleOf(h.subjectKey)}</span>
                  <span className="shrink-0 text-[14px] font-bold text-orange-700 dark:text-orange-300">{cap(dayLabel(h.date, today))}</span>
                </li>
              ))}
            </ul>
          )}
          <Choice icon={ThumbsUp} tone="emerald" label={hws.length ? 'Non, c’est tout' : 'Non, rien de prévu'} onClick={() => buildSession(told)} />
          <Choice icon={CalendarCheck} tone="orange" label="Oui, j’en ai un" onClick={() => setWelcome({ at: 'devoir-matiere' })} />
        </RdvScene>
      );
    }
    if (welcome.at === 'devoir-matiere') {
      return (
        <RdvScene id="devoir-matiere" pose="notes" onClose={onClose} say="Dans quelle matière ?" footer={<TextButton onClick={() => setWelcome({ at: 'devoir' })}>Retour</TextButton>}>
          <SubjectGrid
            cards={myCards}
            onPick={(c) => {
              const days = homeworkDays(classDays[c.key], today, (d) => Boolean(holidayOn(d)));
              const here = guessPlace(c, known(c.key));
              setDraft({ kind: 'interro', date: days[0] || '', chapterIds: here ? [here.chapterId] : [] });
              setWelcome({ at: 'devoir-fiche', key: c.key });
            }}
          />
        </RdvScene>
      );
    }
    const card = cardOf(welcome.key)!;
    const days = homeworkDays(classDays[card.key], today, (d) => Boolean(holidayOn(d)));
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(draft.date) && draft.date > today && draft.chapterIds.length > 0;
    return (
      <RdvScene
        id="devoir-fiche"
        pose="notes"
        onClose={onClose}
        say={`${card.title} : quel jour, et sur quoi ?`}
        footer={(
          <>
            <button
              type="button"
              disabled={!ok}
              onClick={() => {
                if (openChapters(userId, grade, card, draft.chapterIds)) refresh();
                const saved = saveHomework(userId, { ...draft, subjectKey: card.key, subjectTitle: card.title });
                sfx(() => soundFX.playCheckmarkPop());
                setWelcome({ at: 'devoir', before: `C’est noté : ${homeworkPhrase(saved, card.title).replace(/^ton /, '')}, ${dayLabel(saved.date, today)}.` });
              }}
              className={ok ? 'k-btn' : 'k-btn opacity-50'}
            >
              C’est noté
            </button>
            <TextButton onClick={() => setWelcome({ at: 'devoir-matiere' })}>Retour</TextButton>
          </>
        )}
      >
        <HomeworkForm card={card} days={days} today={today} draft={draft} onChange={setDraft} />
      </RdvScene>
    );
  }

  const homeworkList = listHomework(userId);
  const homeworkOf = (t: RdvTask): HomeworkItem | undefined => homeworkList.find((h) => h.id === t.homeworkId);
  const nameOf = (t: RdvTask) => { const c = cardOf(t.subjectKey); return c ? exactName(c, t.volet) : { name: '', spoken: 'la suite' }; };
  const steps = [
    ...session.tasks.map((t, i) => ({ label: nameOf(t).name, state: session.step === 'fin' || i < session.index ? 'done' as const : i === session.index && session.step === 'travail' ? 'now' as const : 'next' as const })),
    { label: 'Bilan', state: session.step === 'fin' ? 'now' as const : 'next' as const },
  ];
  /** Quitter en cours de séance : posé par-dessus, l'élève retrouve sa page exacte s'il continue. */
  const withQuit = (screen: React.ReactNode) => (
    <>
      {screen}
      {leaving && (
        <RdvScene
          id="quitter"
          pose="watch"
          onClose={() => setLeaving(false)}
          say="On s’arrête là ?"
          detail="Ta séance t’attend jusqu’à ce soir. Pour la reprendre au même endroit, touche ma tête dans le menu."
          footer={<><button type="button" onClick={() => setLeaving(false)} className="k-btn">Continuer</button><TextButton onClick={onClose}>Quitter</TextButton></>}
        />
      )}
    </>
  );

  // ------------------------------------------------------------ L'annonce du programme
  if (session.step === 'programme') {
    const far = upcomingHomework(homeworkList.filter((h) => cardOf(h.subjectKey)), today).filter((h) => !session.tasks.some((t) => t.homeworkId === h.id))[0];
    return (
      <RdvScene
        id="programme"
        pose="explain"
        onClose={onClose}
        say={programmeSpeech(session.tasks, titleOf)}
        detail={session.short ? 'Environ 20 minutes, puis tu te reposes.' : inTimetable.length ? 'J’ai regardé ton emploi du temps, ta série, tes erreurs et ce qu’on a déjà travaillé.' : 'Je n’ai pas ton emploi du temps. J’ai regardé ta série, tes erreurs et ce qu’on a déjà travaillé.'}
        footer={<button type="button" disabled={!session.tasks.length} onClick={() => startTask({ ...session, step: 'travail' }, 0)} className="k-btn">On commence</button>}
      >
        {session.tasks.map((t, i) => {
          const card = cardOf(t.subjectKey);
          if (!card) return null;
          return (
            <section key={t.subjectKey + t.kind} className="k-card relative flex items-start gap-3.5 overflow-hidden p-4">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5" style={{ background: card.color }} />
              <SubjectTile glyph={card.glyph} color={card.color} size={56} />
              <div className="min-w-0 flex-1">
                {exactName(card, t.volet).school && <p className="text-[13px] font-bold leading-snug text-slate-600 dark:text-slate-400">{exactName(card, t.volet).school}</p>}
                <h2 className="font-display text-[21px] font-black leading-tight text-slate-900 dark:text-white">{session.tasks.length > 1 && `${i + 1}. `}{exactName(card, t.volet).name}</h2>
                <ul className="mt-1.5 space-y-1">
                  {[t.why, ...(t.facts || [])].map((f) => (
                    <li key={f} className="flex items-start gap-1.5 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300">
                      <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={3} aria-hidden="true" />
                      <span className="min-w-0">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
        {session.tasks.length > 0 && (
          <p className="px-1 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
            {session.tasks.length > 1 ? 'Pour chaque matière\u00a0: des questions, le cours' : session.tasks[0].kind === 'comprendre' ? 'Le cours' : 'Des questions, le cours'}, un exemple ensemble, des exercices.{!session.short && ` Environ ${Math.round(subjectBudget(session.tasks.length, false) / 60)} minutes${session.tasks.length > 1 ? ' chacune' : ''}.`}
          </p>
        )}
        {far && (
          <p className="px-1 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">
            {cap(homeworkPhrase(far, titleOf(far.subjectKey)))} est {/^\d|\s\d/.test(dayLabel(far.date, today)) ? 'le ' : ''}{dayLabel(far.date, today)} : c’est noté, on s’y mettra à temps.
          </p>
        )}
      </RdvScene>
    );
  }

  // ------------------------------------------------------------ Le bilan
  if (session.step === 'fin') {
    return <Summary {...{ userId, session, cards, classSlots, steps, titleOf, onOpenHomework }} onClose={() => { writeSession(userId, null); onClose(); }} />;
  }

  // ------------------------------------------------------------ Le travail, matière par matière
  const task = session.tasks[session.index];
  const card = cardOf(task.subjectKey);
  const alone = session.tasks.length === 1;

  function startTask(s: RdvSession, index: number) {
    const t = s.tasks[index];
    const c = t && cardOf(t.subjectKey);
    if (c && t.stage === 'where') setPlace(guessPlace(c, known(c.key), t.volet));
    since.current = timestamp();
    save({ ...s, index, page: 0 });
  }
  function finish(s: RdvSession, endReason: RdvSession['endReason']) {
    const data = readRdv(userId);
    const now = nowOf();
    const items = s.tasks.filter(workedOn).map((t) => ({
      subjectKey: t.subjectKey,
      ...(t.volet ? { volet: t.volet } : {}),
      kind: t.kind,
      ...(t.homeworkId ? { homeworkId: t.homeworkId } : {}),
      lessons: t.lessons.filter((l) => l.state === 'done').length,
      correct: (t.test?.correct || 0) + (t.revision?.correct || 0),
      total: (t.test?.total || 0) + (t.revision?.total || 0),
    }));
    if (items.length) {
      const done = [...data.done, { ymd: now.ymd, at: timestamp(), minutes: Math.round(s.workedSeconds / 60), items }];
      const next = { ...data, done };
      const extras = data.plan ? planExtras({ plan: data.plan, extras: data.extras, homework: homeworkList, done, closed: closedDays(next), slots: classSlots, now }) : data.extras;
      writeRdv(userId, { done, extras });
      sfx(() => soundFX.playLessonFanfare());
    }
    refresh();
    save({ ...s, step: 'fin', endReason });
  }
  /** Temps passé sur l'écran quitté (laissé ouvert, il ne compte pas plus de 3 minutes ; 8 pour écrire dans le cahier). */
  const spent = () => {
    const now = timestamp();
    const most = task.stage === 'cahier' ? 480 : 180;
    const s = since.current ? Math.min(most, Math.max(0, Math.round((now - since.current) / 1000))) : 0;
    since.current = now;
    return s;
  };
  const setTask = (t: RdvTask, patch: Partial<RdvSession> = {}) => {
    const s = spent();
    save({ ...session, ...patch, workedSeconds: session.workedSeconds + s, tasks: session.tasks.map((x, i) => (i === session.index ? { ...t, seconds: t.seconds + s } : x)) });
  };
  const goOn = () => {
    const s = spent();
    const ended = { ...session, workedSeconds: session.workedSeconds + s, tasks: session.tasks.map((x, i) => (i === session.index ? { ...x, stage: 'done' as const, seconds: x.seconds + s } : x)) };
    const next = session.index + 1;
    if (next >= session.tasks.length) { finish(ended, null); return; }
    const stop = stopReason(ended.workedSeconds, nowOf());
    if (stop) finish(ended, stop); else startTask(ended, next);
  };

  if (!card) {
    return <RdvScene id="absente" pose="notes" steps={steps} onClose={onClose} say="Cette matière n’est plus dans tes cours." footer={<button type="button" onClick={goOn} className="k-btn">Continuer</button>} />;
  }

  const name = nameOf(task);
  const volets = task.volet ? [task.volet] : card.tracks.map((t) => t.volet);
  const points = new Map<string, PointNode>(card.tracks.flatMap((t) => t.chapters.flatMap((c) => c.points.map((p) => [p.id, p] as const))));
  /** La leçon écrite (cours chargés avant l'ouverture de la séance). */
  const contentOf = (pointId: string) => {
    for (const t of card.tracks) for (const c of getVoletChapters(card.subjectId, grade, t.volet)) {
      const index = c.points.findIndex((p) => p.id === pointId);
      if (index >= 0) return { chapter: c, point: c.points[index], index, number: t.chapters.find((x) => x.id === c.id)?.number || 1 };
    }
    return null;
  };
  // Leçon ajoutée d'un chapitre d'avant : ses questions aussi
  const extraChapters = task.lessons.map((l) => contentOf(l.pointId)?.chapter.id).filter((id): id is string => Boolean(id));
  const scope: QuestionScope = { userId, grade, subject: card.subjectId, volets, chapterIds: [...new Set([...task.chapterIds, ...extraChapters])], pointId: task.pointId, scoreOf: (id) => points.get(id)?.score ?? null };
  const hw = homeworkOf(task);
  const phasesFor = (now: string): Phase[] => {
    const all = [...(task.kind === 'comprendre' ? [] : ['Questions']), 'Cours', 'Exemple', 'Exercices', 'Cahier'];
    return all.map((label, i) => ({ label, state: i < all.indexOf(now) ? 'done' : label === now ? 'now' : 'next' }));
  };
  const budget = subjectBudget(session.tasks.length, session.short, session.workedSeconds - task.seconds);
  const left = budget - task.seconds;

  /** Leçons déjà vues par la classe, de la plus fragile à la plus solide (jamais faite : la plus fragile ; chaque erreur pas réglée compte). */
  const weakest = (skip: string[]): string | null => {
    const wrong = getWrongQuestions(userId, card.subjectId, grade).map((e) => e.pointId);
    const fragile = (id: string, score: number | null) => (score ?? 0) - 8 * wrong.filter((w) => w === id).length;
    const list: { id: string; score: number; far: number }[] = [];
    for (const t of card.tracks) {
      if (!volets.includes(t.volet)) continue;
      const here = Math.max(...task.chapterIds.map((id) => t.chapters.findIndex((c) => c.id === id)));
      if (here < 0) continue;
      t.chapters.forEach((c, ci) => {
        const inside = task.chapterIds.includes(c.id);
        // Devoir : ses chapitres seulement. Sinon celui de la classe, puis les deux d'avant
        if (!inside && (task.kind === 'devoir' || ci > here || ci < here - 2)) return;
        const stop = inside && task.pointId ? c.points.findIndex((p) => p.id === task.pointId) : -1;
        c.points.forEach((p, i) => { if ((stop < 0 || i <= stop) && !skip.includes(p.id)) list.push({ id: p.id, score: fragile(p.id, p.score), far: here - ci }); });
      });
    }
    list.sort((a, b) => a.far - b.far || a.score - b.score);
    return list[0]?.id ?? null;
  };

  /** Tire les questions (cours chargés avant) ; trop peu de questions : l'étape est passée. */
  const openQuiz = async (kind: 'test' | 'exercices') => {
    try {
      const { loadCurriculumFor } = await import('../../lib/curriculum/curriculumRegistry');
      await loadCurriculumFor(grade, [card.subjectId]);
    } catch { setOffline(true); return; }
    setOffline(false);
    const asked = new Set(session.asked);
    const questions = kind === 'test'
      ? drawTest(scope, TEST_QUESTIONS, asked)
      : drawExercises(scope, exerciseSize(task, alone, session.short, left), asked, { focus: task.lessons.filter((l) => l.round === task.round && l.state === 'done').map((l) => l.pointId), unclear: task.unclear, missed: session.missed });
    if (questions.length < 2) {
      if (kind === 'exercices') setTask({ ...task, stage: 'cahier' });
      else setTask(applyTest(task, { correct: 0, total: 0 }, [], { max: 1, weakest: weakest([]) || undefined }), { page: 0 });
      return;
    }
    results.current = [];
    since.current = timestamp();
    setQuiz({ kind, questions });
  };
  const onQuizDone = (r: { correct: number; total: number; seconds: number }) => {
    if (!quiz) return;
    const answers = quiz.questions.flatMap((q, i) => (results.current[i] === undefined ? [] : [{ pointId: q.pointId, correct: results.current[i] }]));
    const missed = quiz.questions.filter((_, i) => results.current[i] === false).map((q) => q.key);
    const patch = { asked: [...session.asked, ...quiz.questions.map((q) => q.key)], missed: [...(session.missed || []), ...missed], page: 0 };
    if (quiz.kind === 'test') {
      const after = applyTest(task, r, missedPoints(scope, quiz.questions, results.current), {
        max: maxLessons(alone, session.short, budget),
        weakest: weakest([]) || undefined,
      });
      setTask({ ...after, before: scoreByLesson(answers), point: after.stage === 'lesson' }, patch);
    } else {
      const more = !session.short && task.lessons.length < (alone ? 6 : 3) ? weakest(task.lessons.map((l) => l.pointId)) : null;
      setTask({ ...applyExercises(task, r, left, more), after: scoreByLesson(answers, task.after) }, patch);
      if (r.total >= 5) onRevisionDone({ subjectKey: card.key, chapterId: quiz.questions[0].chapterId, ...r });
    }
    setQuiz(null);
    refresh();
  };
  const openLesson = (pointId: string) => {
    const track = card.tracks.find((t) => t.chapters.some((c) => c.points.some((p) => p.id === pointId)));
    const chapter = track?.chapters.find((c) => c.points.some((p) => p.id === pointId));
    if (!track || !chapter) { setTask(applyLesson(task, pointId, 'skipped')); return; }
    // La leçon doit être ouverte pour l'élève (sa classe l'a vue)
    if (openUpTo(userId, grade, card, { volet: track.volet, chapterId: chapter.id, pointId })) refresh();
    save({ ...session, openLesson: pointId });
    onLaunchLesson({ card, volet: track.volet, pointId });
  };

  if (quiz) {
    return withQuit(
      <Exercises
        key={`${session.index}-${quiz.kind}-${task.round}`}
        kind={quiz.kind}
        questions={quiz.questions}
        courseFor={(q) => { const c = contentOf(q.pointId); return c ? courseOfQuestion(c.point, q.exercise.id) : null; }}
        titleFor={(q) => points.get(q.pointId)?.title || 'En simple'}
        name={name.name}
        chapterTitle={contentOf(quiz.questions[0].pointId)?.chapter.title || name.name}
        subjectKey={card.key}
        steps={steps}
        phases={phasesFor(quiz.kind === 'test' ? 'Questions' : 'Exercices')}
        onAnswer={(i, correct, picked) => { results.current[i] = correct; const q = quiz.questions[i]; if (q) recordRdvAnswer(userId, grade, q, correct, picked); }}
        onNext={() => setTask(task)}
        onDone={onQuizDone}
        onClose={close}
      />,
    );
  }

  const connection = offline ? <p className="text-center text-[13.5px] font-semibold text-red-700 dark:text-red-300">Connexion trop faible pour charger ce cours. Réessaie dans un instant.</p> : null;

  if (task.stage === 'where') {
    // Physique ou Chimie : un seul cours dans l'emploi du temps, l'élève corrige si sa classe fait l'autre
    const twin = card.tracks.length === 1 ? cards.find((c) => c.subjectId === card.subjectId && c.key !== card.key && !session.tasks.some((t) => t.subjectKey === c.key)) : undefined;
    return withQuit(
      <RdvScene
        id={`ou-${session.index}-${card.key}`}
        pose="notes"
        steps={steps}
        onClose={close}
        say={`${session.index ? 'Maintenant' : 'On commence par'}${session.index ? ', ' : ' '}${name.spoken}. Ta classe en est où ?`}
        detail="Touche la dernière leçon vue avec ton prof."
        footer={(
          <button
            type="button"
            disabled={!place}
            onClick={() => {
              if (!place) return;
              if (openUpTo(userId, grade, card, place)) refresh();
              const data = readRdv(userId);
              writeRdv(userId, { places: { ...data.places, [placeKey(card.key, place.volet)]: { chapterId: place.chapterId, pointId: place.pointId, ymd: today, at: timestamp() } } });
              setTask(placeTask(task, place));
            }}
            className="k-btn"
          >
            C’est là
          </button>
        )}
      >
        {twin && (
          <button
            type="button"
            onClick={() => {
              setPlace(guessPlace(twin, known(twin.key)));
              setTask({ ...task, subjectKey: twin.key, volet: undefined });
            }}
            className="min-h-[40px] px-1 text-left text-[14.5px] font-bold text-blue-700 hover:underline dark:text-blue-300 cursor-pointer"
          >
            Ma classe fait plutôt {exactName(twin).spoken.replace(/^la /, 'de la ').replace(/^le /, 'du ').replace(/^l’/, 'de l’')} en ce moment
          </button>
        )}
        <PlacePicker card={card} value={place} unsure={!card.started} onChange={setPlace} known={known(card.key)} />
      </RdvScene>,
    );
  }

  if (task.stage === 'test') {
    const chapters = card.tracks.flatMap((t) => t.chapters).filter((c) => task.chapterIds.includes(c.id));
    return withQuit(
      <RdvScene
        id={`test-${session.index}`}
        pose="explain"
        compact
        steps={steps}
        phases={phasesFor('Questions')}
        onClose={close}
        say="Avant le cours, dis-moi ce que tu sais déjà."
        detail={hw ? `${TEST_QUESTIONS} questions, pour voir où tu en es avant ${homeworkPhrase(hw, card.title)}.` : `${TEST_QUESTIONS} questions, sans regarder ton cahier. Ce n’est pas une note.`}
        footer={<>{connection}<button type="button" onClick={() => { void openQuiz('test'); }} className="k-btn">C’est parti</button></>}
      >
        <ul className="k-card divide-y divide-slate-100 dark:divide-white/10">
          {chapters.map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-black tabular-nums dark:brightness-150" style={{ background: `${card.color}1F`, color: card.color }}>{c.number}</span>
              <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-slate-900 dark:text-white"><MathRenderer text={chapterName(c)} /></span>
            </li>
          ))}
        </ul>
      </RdvScene>,
    );
  }

  // ---------------------------------------------------------- Le point : ce que KONAN a vu, puis ce qu'on fait
  if (task.stage === 'lesson' && task.point) {
    const plan = readRdv(userId);
    const planned = new Set(task.lessons.map((l) => l.pointId));
    const walls = card.tracks.flatMap((t) => t.chapters).filter((c) => task.chapterIds.includes(c.id)).slice(0, 3).map((c) => {
      const here = task.pointId ? c.points.findIndex((p) => p.id === task.pointId) : -1;
      return {
        chapter: c,
        bricks: c.points.map((p, i): Brick => ({ id: p.id, title: p.title, level: lessonLevel(p.score ?? (p.status === 'done' ? 100 : null), task.before?.[p.id]), tonight: planned.has(p.id), later: here >= 0 && i > here && !planned.has(p.id) })),
      };
    });
    const seen = walls.flatMap((w) => w.bricks).filter((b) => !b.later);
    const holes = seen.filter((b) => b.level === 'revoir').length;
    const empty = seen.filter((b) => b.level === 'vide').length;
    const n = hw ? daysUntil(hw.date, today) : 0;
    const why = (id: string) => {
      const s = task.before?.[id];
      if (s && s.correct < s.total) return s.total > 1 && s.correct > 0 ? 'Tu as hésité sur une question tout à l’heure.' : 'La question d’avant a coincé.';
      if (id === task.pointId) return 'C’est la leçon où en est ta classe.';
      return 'C’est la moins solide pour l’instant.';
    };
    return withQuit(
      <RdvScene
        id={`point-${session.index}`}
        pose={holes ? 'explain' : 'encourage'}
        compact
        steps={steps}
        phases={phasesFor('Questions')}
        onClose={close}
        say={holes ? 'Je vois où ça bloque.' : empty > 1 ? 'Je vois ce qu’il reste à poser.' : 'Jusqu’ici, ton mur tient bien.'}
        detail="Un chapitre, c’est un mur : chaque leçon tient sur celles d’en dessous."
        footer={<button type="button" onClick={() => setTask({ ...task, point: false }, { page: 0 })} className="k-btn">On commence le cours</button>}
      >
        {walls.map((w) => (
          <section key={w.chapter.id} className="k-card p-4">
            <p className="mb-3 text-center text-[15px] font-bold leading-snug text-slate-900 dark:text-white"><MathRenderer text={chapterName(w.chapter)} /></p>
            <LessonWall bricks={w.bricks} />
            <WallLegend empty={w.bricks.some((b) => b.level === 'vide' || b.later)} tonight={w.bricks.some((b) => b.tonight)} />
          </section>
        ))}
        <p className="px-1 pt-1 font-display text-[17px] font-black text-slate-900 dark:text-white">Aujourd’hui, on travaille&nbsp;:</p>
        <TonightList items={task.lessons.map((l) => ({ id: l.pointId, title: points.get(l.pointId)?.title || 'La leçon', why: why(l.pointId) }))} />
        {hw && n > 0 && (
          <HomeworkCountdown
            days={n}
            meetings={plan.plan ? occurrences(plan.plan, plan.extras, today, Math.max(0, n - 1)).map((o) => daysUntil(o.ymd, today)) : []}
            dateLabel={cap(dayLabel(hw.date, today))}
            title={cap(homeworkPhrase(hw, card.title))}
          />
        )}
      </RdvScene>,
    );
  }

  const lesson = task.stage === 'lesson' ? currentLesson(task) : undefined;
  if (task.stage === 'lesson' && lesson) {
    const content = contentOf(lesson.pointId);
    const position = task.lessons.indexOf(lesson);
    // « Ce cours n'est pas passé » : la mini-leçon entière d'abord
    if (lesson.mode === 'lecon' && lesson.state === 'todo') {
      const interrupted = session.openLesson === lesson.pointId;
      const animated = hasExplainer(lesson.pointId) && points.get(lesson.pointId)?.status !== 'done';
      return withQuit(
        <RdvScene
          id={`lecon-${session.index}-${position}-${interrupted}`}
          pose={interrupted ? 'watch' : 'encourage'}
          compact
          steps={steps}
          phases={phasesFor('Cours')}
          onClose={close}
          say={interrupted ? 'La leçon n’est pas finie. On la reprend ?' : 'On reprend cette leçon depuis le début.'}
          detail={interrupted ? undefined : 'Après, tu me la récites et on fait un exemple ensemble.'}
          footer={(
            <>
              {animated
                ? <PlayButton onClick={() => openLesson(lesson.pointId)} />
                : <button type="button" onClick={() => openLesson(lesson.pointId)} className="k-btn"><Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />{interrupted ? 'Reprendre la leçon' : 'Ouvrir la leçon'}</button>}
              {interrupted && <TextButton onClick={() => setTask(summarize(task, lesson.pointId), { openLesson: null, page: 0 })}>Faire seulement l’essentiel avec KONAN</TextButton>}
            </>
          )}
        >
          <Paper>
            {content && <p className="text-[13px] font-bold leading-snug text-slate-600 dark:text-slate-400"><MathRenderer text={chapterName({ title: content.chapter.title, number: content.number })} /></p>}
            <h2 className="mt-1 font-display text-[20px] font-black leading-[1.3] text-slate-900 dark:text-white"><Fluo><MathRenderer text={points.get(lesson.pointId)?.title || 'La leçon'} /></Fluo></h2>
          </Paper>
        </RdvScene>,
      );
    }
    if (!content) {
      return withQuit(<RdvScene id="sans-cours" pose="notes" compact steps={steps} onClose={close} say="Cette leçon n’est pas encore prête. On continue." footer={<button type="button" onClick={() => setTask(applyLesson(task, lesson.pointId, 'skipped'), { page: 0 })} className="k-btn">Continuer</button>} />);
    }
    const ratio = task.test && task.test.total ? task.test.correct / task.test.total : 1;
    const intro = task.round > 0 ? 'On reprend cette leçon ensemble.'
      : position > 0 ? 'Bien. On passe à la leçon suivante.'
        : !task.test?.total ? 'On fait le cours ensemble.'
          : ratio === 1 ? 'Tout est juste. On fait quand même le cours, pour que ça reste.'
            : ratio >= 0.6 ? 'Tu connais une bonne partie. On fait le cours pour le reste.'
              : 'Il y a des trous, et c’est normal. On fait le cours ensemble.';
    return withQuit(
      <CourseBoard
        key={`${session.index}-${lesson.pointId}`}
        point={content.point}
        chapterTitle={chapterName({ title: content.chapter.title, number: content.number })}
        before={content.chapter.points.slice(Math.max(0, content.index - 2), content.index).filter((p) => p.keyRule).map((p) => ({ title: p.title, rule: p.keyRule! }))}
        explain={lesson.state !== 'seen'}
        intro={intro}
        subjectKey={card.key}
        userId={userId}
        steps={steps}
        phasesFor={phasesFor}
        page={session.page || 0}
        onPage={(page) => setTask(task, { page })}
        onDone={(unclear) => setTask(applyLesson({ ...task, unclear: [...new Set([...task.unclear, ...unclear])] }, lesson.pointId, 'done'), { page: 0 })}
        onClose={close}
      />,
    );
  }

  if (task.stage === 'more' && task.next) {
    const content = contentOf(task.next);
    const minutes = Math.max(10, Math.round(left / 300) * 5);
    const following = session.tasks[session.index + 1];
    return withQuit(
      <RdvScene
        id={`encore-${session.index}-${task.round}`}
        pose="watch"
        compact
        steps={steps}
        phases={phasesFor('Exercices')}
        onClose={close}
        say={`Il nous reste environ ${minutes} minutes.`}
        detail={task.kind === 'devoir' ? 'On prend une autre leçon du devoir.' : 'On reprend une leçon d’avant, pour ne pas l’oublier.'}
        footer={(
          <>
            <button type="button" onClick={() => setTask(startMore(task), { page: 0 })} className="k-btn">On y va</button>
            <TextButton onClick={() => setTask({ ...task, stage: 'cahier', next: undefined })}>{following ? `Passer à ${nameOf(following).spoken}`.replace('à le ', 'au ').replace('à les ', 'aux ') : 'Finir ici'}</TextButton>
          </>
        )}
      >
        {content && (
          <Paper>
            <p className="text-[13px] font-bold leading-snug text-slate-600 dark:text-slate-400"><MathRenderer text={chapterName({ title: content.chapter.title, number: content.number })} /></p>
            <h2 className="mt-1 font-display text-[20px] font-black leading-[1.3] text-slate-900 dark:text-white"><Fluo><MathRenderer text={content.point.title} /></Fluo></h2>
          </Paper>
        )}
      </RdvScene>,
    );
  }

  if (task.stage === 'exercises' || (task.stage === 'lesson' && !lesson)) {
    const size = exerciseSize(task, alone, session.short, left);
    return withQuit(
      <RdvScene
        id={`exercices-${session.index}-${task.round}`}
        pose="encourage"
        compact
        steps={steps}
        phases={phasesFor('Exercices')}
        onClose={close}
        say="Maintenant, tu fais les exercices."
        detail="Prends un brouillon. Si tu te trompes, on regarde pourquoi, et l’exercice revient à la fin."
        footer={<>{connection}<button type="button" onClick={() => { void openQuiz('exercices'); }} className="k-btn">Commencer</button></>}
      >
        <div className="k-card flex items-center gap-4 p-4">
          <SubjectTile glyph={card.glyph} color={card.color} size={60} />
          <div className="min-w-0">
            {name.school && <p className="text-[13px] font-bold text-slate-600 dark:text-slate-400">{name.school}</p>}
            <p className="font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">{name.name}</p>
            <p className="mt-1 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300">{size.chapter + size.old} exercices{size.old ? `, dont ${size.old} d’avant` : ''}</p>
          </div>
        </div>
      </RdvScene>,
    );
  }

  // Devoir : les pièges du chapitre, juste avant d'écrire dans le cahier
  const traps = hw && !task.traps ? trapsOf(task, (id) => contentOf(id)?.point, card.tracks.flatMap((t) => t.chapters).filter((c) => task.chapterIds.includes(c.id)).flatMap((c) => c.points.map((p) => p.id))) : [];
  if (hw && traps.length) {
    return withQuit(
      <RdvScene
        id={`pieges-${session.index}`}
        pose="whoa"
        compact
        steps={steps}
        phases={phasesFor('Exercices')}
        onClose={close}
        say="Le jour du devoir, fais attention à ça."
        detail="Ce sont les erreurs qui coûtent des points sur ces leçons."
        footer={<button type="button" onClick={() => setTask({ ...task, traps: true })} className="k-btn">Je ne tomberai pas dedans</button>}
      >
        {traps.map((t) => (
          <Paper key={t.title}>
            <PaperTitle kind="piege" title={t.title} />
            <PaperText text={t.text} />
            <PaperExtras figure={t.figure} />
          </Paper>
        ))}
      </RdvScene>,
    );
  }

  // Le cahier : ce qu'il faut garder de la matière
  const studied = task.lessons.filter((l) => l.state === 'done').map((l) => contentOf(l.pointId)).filter((c) => c !== null);
  const wrong = (task.test ? task.test.total - task.test.correct : 0) + (task.revision ? task.revision.total - task.revision.correct : 0);
  const following = session.tasks[session.index + 1];
  return withQuit(
    <RdvScene
      id={`cahier-${session.index}`}
      pose="notes"
      compact
      steps={steps}
      phases={phasesFor('Cahier')}
      onClose={close}
      say={studied.length ? 'Prends ton cahier et écris ça.' : `${cap(name.spoken)}, c’est fait.`}
      detail={studied.length ? 'C’est ce qu’il faut garder de notre séance.' : undefined}
      footer={<button type="button" onClick={goOn} className="k-btn">{studied.length ? 'C’est écrit' : following ? 'Continuer' : 'Voir le bilan'}</button>}
    >
      {studied.map((c) => {
        const page = notebookPage(c.point);
        return (
          <Paper key={c.point.id}>
            <h2 className="font-display text-[18px] font-black leading-[1.35] text-slate-900 dark:text-white"><Fluo><MathRenderer text={page.title} /></Fluo></h2>
            <div className="mt-2.5 space-y-2 text-[16px] leading-[1.6] text-slate-900 dark:text-slate-100">
              {page.lines.map((l) => <p key={l}><Prose text={l} /></p>)}
            </div>
            {page.formulas.map((f) => <PaperFormula key={f.formula} formula={f} />)}
          </Paper>
        );
      })}
      {wrong > 0 && <p className="px-1 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300">{wrong > 1 ? `Les ${wrong} questions ratées reviendront` : 'La question ratée reviendra'} demain dans tes révisions.</p>}
    </RdvScene>,
  );
};

/** Les pièges des leçons du devoir : celles ratées aujourd'hui d'abord ; un par leçon, quatre au plus. */
function trapsOf(task: RdvTask, pointOf: (id: string) => CurriculumPoint | undefined, all: string[]): CourseIdea[] {
  const missed = (id: string) => { const a = task.before?.[id], b = task.after?.[id]; return (a ? a.total - a.correct : 0) + (b ? b.total - b.correct : 0); };
  const done = new Set(task.lessons.map((l) => l.pointId));
  const ids = [...all].sort((a, b) => missed(b) - missed(a) || Number(done.has(b)) - Number(done.has(a)));
  const out: CourseIdea[] = [];
  for (const id of ids) {
    const point = pointOf(id);
    const trap = point && courseIdeas(point).find((i) => i.kind === 'piege' && i.text.length <= 420);
    if (trap && !out.some((t) => t.title === trap.title)) out.push({ ...trap, text: withoutTrapWord(trap.text) });
    if (out.length === 4) break;
  }
  return out;
}

const workedOn = (t: RdvTask): boolean => Boolean(t.test || t.revision || t.lessons.some((l) => l.state === 'done'));

/** Heure du premier cours de chaque jour, par matière. */
function classStarts(cards: SubjectCardModel[], subjects: Subject[], slots: ClassSlot[], grade: CurriculumGradeLevel): Record<string, Partial<Record<number, number>>> {
  const out: Record<string, Partial<Record<number, number>>> = {};
  for (let day = 0; day < 7; day++) {
    const today = slots.filter((s) => s.dayOfWeek === day);
    for (const s of today) {
      const start = loadOfDay([s], day);
      if (start.lastEnd === null) continue;
      const at = start.lastEnd - start.minutes;
      for (const key of Object.keys(classDaysByCard(cards, subjects, [s], grade))) {
        const known = (out[key] ||= {})[day];
        if (known === undefined || at < known) out[key][day] = at;
      }
    }
  }
  return out;
}

const timestamp = (): number => new Date().getTime();

function nextDay(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d + 1));
}

/** La leçon qui coinçait au début et que l'élève sait maintenant : un fait, d'après ses exercices. */
const Repaired: React.FC = () => (
  <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[12.5px] font-bold">
    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-slate-600 line-through dark:bg-white/10 dark:text-slate-400">À revoir</span>
    <span aria-hidden="true" className="text-slate-500">→</span>
    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">C’est compris</span>
  </span>
);

/** Une matière travaillée : les leçons du cours et les exercices faits (pas de note). */
const TaskLine: React.FC<{ task: RdvTask; card: SubjectCardModel }> = ({ task, card }) => {
  const titles = new Map(card.tracks.flatMap((t) => t.chapters.flatMap((c) => c.points.map((p) => [p.id, p.title] as const))));
  const lessons = task.lessons.filter((l) => l.state === 'done');
  const count = (task.test?.total || 0) + (task.revision?.total || 0);
  const { school, name } = exactName(card, task.volet);
  // Une erreur sur les exercices de la leçon n'efface pas le reste : deux bonnes réponses sur trois suffisent
  const levelNow = (id: string): LessonLevel | null => { const a = task.after?.[id]; return a?.total ? (a.correct * 3 >= a.total * 2 ? 'solide' : 'revoir') : null; };
  const again = lessons.some((l) => levelNow(l.pointId) === 'revoir');
  return (
    <div className="k-card flex items-start gap-3.5 p-4">
      <SubjectTile glyph={card.glyph} color={card.color} size={52} />
      <div className="min-w-0 flex-1">
        {school && <p className="text-[13px] font-bold leading-snug text-slate-600 dark:text-slate-400">{school}</p>}
        <p className="font-display text-[18px] font-black leading-tight text-slate-900 dark:text-white">{name}</p>
        <ul className="mt-1.5 space-y-1 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300">
          {[...lessons.map((l) => ({ id: l.pointId, line: titles.get(l.pointId) || 'Leçon' })), ...(count ? [{ id: '', line: plural(count, 'question faite', 'questions faites') }] : [])].map(({ id, line }) => {
            const level = levelNow(id);
            const b = task.before?.[id];
            return (
              <li key={line} className="flex items-start gap-1.5">
                {level === 'revoir'
                  ? <RotateCcw className="mt-[3px] h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" strokeWidth={3} aria-label="À reprendre" />
                  : <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={3} aria-hidden="true" />}
                <span className="min-w-0">
                  <MathRenderer text={line} />
                  {level === 'solide' && b && lessonLevel(null, b) === 'revoir' && <Repaired />}
                </span>
              </li>
            );
          })}
        </ul>
        {again && <p className="mt-2 text-[13.5px] font-bold leading-snug text-orange-800 dark:text-orange-300">En orange : on les reprendra ensemble.</p>}
      </div>
    </div>
  );
};

/** Le bilan : ce qui a été fait, où en est le devoir, et le prochain rendez-vous. */
const Summary: React.FC<{
  userId: string;
  session: RdvSession;
  cards: SubjectCardModel[];
  classSlots: ClassSlot[];
  steps: React.ComponentProps<typeof RdvScene>['steps'];
  titleOf: (key: string) => string;
  onOpenHomework: (subjectKey: string, homeworkId: string) => void;
  onClose: () => void;
}> = ({ userId, session, cards, steps, titleOf, onOpenHomework, onClose }) => {
  const now = nowOf();
  const data = readRdv(userId);
  const worked = session.tasks.filter(workedOn);
  const left = session.tasks.filter((t) => !worked.includes(t));
  const next = data.plan ? nextRendezvous(data.plan, data.extras, closedDays(data), now) : null;
  const homework = listHomework(userId);
  const moved = next?.extra?.homeworkId ? homework.find((h) => h.id === next.extra!.homeworkId) : undefined;
  const task = session.tasks.find((t) => t.homeworkId);
  const hw = homework.find((h) => h.id === task?.homeworkId);
  const hwCard = hw && cards.find((c) => c.key === hw.subjectKey);
  const hwPoints = hw && hwCard ? hwCard.tracks.flatMap((t) => t.chapters).filter((c) => hw.chapterIds.includes(c.id)).flatMap((c) => c.points) : [];
  const solid = hwPoints.filter((p) => (p.score ?? 0) >= READY_SCORE).length;
  const day = next ? dayLabel(next.ymd, now.ymd) : '';
  return (
    <RdvScene
      id="bilan"
      pose="jump"
      steps={steps}
      onClose={onClose}
      say={session.endReason === 'late' ? 'Il est tard, on s’arrête là. Va dormir.' : session.endReason === 'enough' ? 'Tu as assez travaillé pour aujourd’hui.' : 'C’est fini. Tu as bien travaillé.'}
      detail={left.length ? `${left.map((t) => titleOf(t.subjectKey)).join(' et ')} : on le fera au prochain rendez-vous.` : undefined}
      footer={<button type="button" onClick={onClose} className="k-btn">{next ? `À ${day}` : 'Terminer'}</button>}
    >
      {worked.map((t) => { const c = cards.find((x) => x.key === t.subjectKey); return c ? <TaskLine key={t.subjectKey + t.kind} task={t} card={c} /> : null; })}
      {hw && hwCard && hwPoints.length > 0 && (
        <button type="button" onClick={() => { onClose(); onOpenHomework(hw.subjectKey, hw.id); }} className="k-card block w-full p-4 text-left cursor-pointer">
          <span className="block text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{cap(homeworkPhrase(hw, hwCard.title))} est {dayLabel(hw.date, now.ymd)}{solid > 0 ? `\u00a0: ${solid} ${solid > 1 ? 'leçons solides' : 'leçon solide'} sur ${hwPoints.length}` : ''}</span>
          {solid > 0 && <span className="k-bar mt-2.5 block" style={{ height: 9 }}><i style={{ width: `${(100 * solid) / hwPoints.length}%`, background: '#F59E0B' }} /></span>}
          <span className="mt-2 block text-[13.5px] font-bold text-blue-700 dark:text-blue-300">Voir la page du devoir</span>
        </button>
      )}
      {next && (
        <div className="k-card flex items-center gap-4 p-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200"><CalendarClock className="h-7 w-7" aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-slate-500 dark:text-slate-400">Prochain rendez-vous</p>
            <p className="font-display text-[20px] font-black leading-tight text-slate-900 dark:text-white">{cap(day)}, {hourLabel(next.start)}</p>
            {moved && (
              <p className="mt-1 text-[13.5px] leading-snug text-slate-700 dark:text-slate-300">
                {next.extra?.replaces ? 'Je l’ai avancé' : 'Je l’ai ajouté'} : {homeworkPhrase(moved, titleOf(moved.subjectKey))} est {dayLabel(moved.date, now.ymd)}.
              </p>
            )}
          </div>
        </div>
      )}
    </RdvScene>
  );
};
