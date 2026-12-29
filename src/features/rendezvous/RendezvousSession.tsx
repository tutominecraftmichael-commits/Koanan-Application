import React, { useMemo, useRef, useState } from 'react';
import {
  BatteryLow, BookX, CalendarCheck, CalendarClock, CheckCircle2, CircleDashed, FileWarning, Frown, HeartHandshake,
  ListChecks, Meh, MessageCircleOff, Play, Smile, ThumbsUp,
} from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { subjectWeight } from '../../lib/burnout/weekPlan';
import { followsIvorianProgram } from '../../lib/country';
import { classDaysByCard } from '../../lib/dailyQuests';
import { greetingAt } from '../../lib/dayPhase';
import { buildRevisionPlan, HOMEWORK_KIND_LABEL, homeworkPhrase, listHomework, READY_SCORE, saveHomework, type HomeworkItem } from '../../lib/homework';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { holidayOn } from '../../lib/schoolCalendar';
import { getMinutesBySubject } from '../../lib/studyChrono';
import { soundFX } from '../../lib/audioEffects';
import { drawRevision, drawTest, missedPoints, recordRdvAnswer, type QuestionScope, type RdvQuestion } from '../../lib/curriculum/rendezvousQuestions';
import {
  applyLesson, applyRevision, applyTest, buildProgramme, dayLabel, homeworkDays, hourLabel, maxLessons, newTask,
  nextRendezvous, nowOf, occurrences, passedTest, placeTask, planExtras, programmeSpeech, revisionSize, stopReason,
  suggestedStart, TEST_QUESTIONS, upcomingHomework, weekdayOf, type RdvTask,
} from '../../lib/rendezvous';
import { closedDays, placeKey, readRdv, readSession, writeRdv, writeSession, type RdvSession } from '../../lib/rendezvousStore';
import { hasExplainer } from '../explainer/registry';
import { PlayBadge, PlayButton } from '../explainer/PlayButton';
import type { LaunchLessonArgs } from '../v2/MatieresV2';
import { SubjectTile } from '../v2/SubjectGlyph';
import { UnlockTestView } from '../v2/UnlockTestView';
import { dismissCheckIn } from '../checkin/checkInLogic';
import { HomeworkForm, type HomeworkDraft } from './HomeworkForm';
import { Choice, PlacePicker, RdvScene, SubjectGrid, TextButton } from './parts';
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
  const [quiz, setQuiz] = useState<{ kind: 'test' | 'revision'; questions: RdvQuestion[] } | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [offline, setOffline] = useState(false);
  const results = useRef<boolean[]>([]);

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
      cards,
      classDays,
      weights: Object.fromEntries(cards.map((c) => [c.key, subjectWeight(c.title, grade)])),
      homework: hws.filter((h) => cardOf(h.subjectKey)).map((h) => ({ ...h, readiness: buildRevisionPlan(userId, cardOf(h.subjectKey)!, h).readiness })),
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
      return item.kind === 'comprendre' && info.lost ? placeTask(task, info.lost.place) : task;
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

  // ------------------------------------------------------------ Quitter en cours de séance
  if (leaving) {
    return (
      <RdvScene
        id="quitter"
        pose="watch"
        onClose={() => setLeaving(false)}
        say="On s’arrête là ?"
        detail="Ta séance t’attend jusqu’à ce soir. Tu la reprends sur l’accueil, au même endroit."
        footer={<><button type="button" onClick={() => setLeaving(false)} className="k-btn">Continuer</button><TextButton onClick={onClose}>Quitter</TextButton></>}
      />
    );
  }

  const homeworkList = listHomework(userId);
  const homeworkOf = (t: RdvTask): HomeworkItem | undefined => homeworkList.find((h) => h.id === t.homeworkId);
  const steps = [
    ...session.tasks.map((t, i) => ({ label: titleOf(t.subjectKey), state: session.step === 'fin' || i < session.index ? 'done' as const : i === session.index && session.step === 'travail' ? 'now' as const : 'next' as const })),
    { label: 'Bilan', state: session.step === 'fin' ? 'now' as const : 'next' as const },
  ];

  // ------------------------------------------------------------ L'annonce du programme
  if (session.step === 'programme') {
    const far = upcomingHomework(homeworkList.filter((h) => cardOf(h.subjectKey)), today).filter((h) => !session.tasks.some((t) => t.homeworkId === h.id))[0];
    return (
      <RdvScene
        id="programme"
        pose="explain"
        onClose={onClose}
        say={programmeSpeech(session.tasks, titleOf)}
        detail={session.short ? 'Environ 20 minutes, puis tu te reposes.' : 'Environ 45 minutes.'}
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
                <h2 className="font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">{session.tasks.length > 1 && `${i + 1}. `}{card.title}</h2>
                <p className="mt-1 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300">{t.why}</p>
              </div>
            </section>
          );
        })}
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

  function startTask(s: RdvSession, index: number) {
    const t = s.tasks[index];
    const c = t && cardOf(t.subjectKey);
    if (c && t.stage === 'where') {
      // Deux volets (Algèbre et Géométrie…) : l'autre que la dernière fois
      const done = readRdv(userId).done.flatMap((d) => d.items).filter((i) => i.subjectKey === t.subjectKey && i.volet);
      const last = done[done.length - 1]?.volet;
      const other = c.tracks.length > 1 && last ? c.tracks.find((x) => x.volet !== last && x.positioned)?.volet : undefined;
      setPlace(guessPlace(c, known(c.key), other));
    }
    save({ ...s, index });
  }
  function finish(s: RdvSession, endReason: RdvSession['endReason']) {
    const data = readRdv(userId);
    const now = nowOf();
    const items = s.tasks.filter((t) => t.test || t.revision || t.lessons.some((l) => l.state === 'done')).map((t) => ({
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
  const goOn = () => {
    if (!session) return;
    const next = session.index + 1;
    if (next >= session.tasks.length) { finish(session, null); return; }
    const stop = stopReason(session.workedSeconds, nowOf());
    if (stop) finish(session, stop); else startTask(session, next);
  };
  const setTask = (t: RdvTask, patch: Partial<RdvSession> = {}) => save({ ...session, ...patch, tasks: session.tasks.map((x, i) => (i === session.index ? t : x)) });

  if (!card) {
    return <RdvScene id="absente" pose="notes" steps={steps} onClose={onClose} say="Cette matière n’est plus dans tes cours." footer={<button type="button" onClick={goOn} className="k-btn">Continuer</button>} />;
  }

  const volets = task.volet ? [task.volet] : card.tracks.map((t) => t.volet);
  const points = new Map<string, PointNode>(card.tracks.flatMap((t) => t.chapters.flatMap((c) => c.points.map((p) => [p.id, p] as const))));
  const scope: QuestionScope = { userId, grade, subject: card.subjectId, volets, chapterIds: task.chapterIds, pointId: task.pointId, scoreOf: (id) => points.get(id)?.score ?? null };
  const hw = homeworkOf(task);

  /** Tire les questions (cours chargés avant) ; trop peu de questions : l'étape est passée. */
  const openQuiz = async (kind: 'test' | 'revision') => {
    try {
      const { loadCurriculumFor } = await import('../../lib/curriculum/curriculumRegistry');
      await loadCurriculumFor(grade, [card.subjectId]);
    } catch { setOffline(true); return; }
    setOffline(false);
    const asked = new Set(session.asked);
    const questions = kind === 'test'
      ? drawTest(scope, TEST_QUESTIONS, asked)
      : drawRevision(scope, revisionSize(task, session.short), asked, task.lessons.filter((l) => l.state === 'done').map((l) => l.pointId), session.missed);
    if (questions.length < (kind === 'test' ? 3 : 2)) {
      if (kind === 'revision') { setTask(applyRevision(task, { correct: 0, total: 0 })); return; }
      const first = task.pointId || card.tracks.flatMap((t) => t.chapters).find((c) => task.chapterIds.includes(c.id))?.points[0]?.id;
      setTask(first ? { ...task, stage: 'lesson', lessons: [{ pointId: first, state: 'todo' }] } : applyRevision(task, { correct: 0, total: 0 }));
      return;
    }
    results.current = [];
    setQuiz({ kind, questions });
  };
  const onQuizDone = (r: { correct: number; total: number; seconds: number }) => {
    if (!quiz) return;
    const missed = quiz.questions.filter((_, i) => results.current[i] === false).map((q) => q.key);
    const patch = { asked: [...session.asked, ...quiz.questions.map((q) => q.key)], missed: [...(session.missed || []), ...missed], workedSeconds: session.workedSeconds + Math.min(r.seconds, 45 * 60) };
    if (quiz.kind === 'test') {
      setTask(applyTest(task, r, missedPoints(scope, quiz.questions, results.current), maxLessons(task.kind, session.tasks.length === 1, session.short)), patch);
    } else {
      setTask(applyRevision(task, r), patch);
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
    return (
      <UnlockTestView
        variant="rendezvous"
        color={card.color}
        subjectKey={card.key}
        test={{ targetChapterId: '', targetNumber: 0, targetTitle: card.title, covered: [], questions: quiz.questions.map((q) => q.exercise), passMark: Math.ceil(quiz.questions.length * 0.8) }}
        questionLabels={quiz.questions.map((q) => (q.old ? `${card.title} · Déjà vu` : card.title))}
        onAnswer={(i, correct, picked) => { results.current[i] = correct; const q = quiz.questions[i]; if (q) recordRdvAnswer(userId, grade, q, correct, picked); }}
        onFinish={onQuizDone}
        onClose={() => setQuiz(null)}
      />
    );
  }

  const connection = offline ? <p className="text-center text-[13.5px] font-semibold text-red-700 dark:text-red-300">Connexion trop faible pour charger ce cours. Réessaie dans un instant.</p> : null;
  const last = session.index + 1 >= session.tasks.length;

  if (task.stage === 'where') {
    return (
      <RdvScene
        id={`ou-${session.index}`}
        pose="notes"
        steps={steps}
        onClose={close}
        say={`Ta classe en est où en ${card.title} ?`}
        detail="La dernière leçon vue avec ton prof."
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
        <PlacePicker card={card} value={place} unsure={!card.started} onChange={setPlace} known={known(card.key)} />
      </RdvScene>
    );
  }

  if (task.stage === 'test') {
    const chapters = card.tracks.flatMap((t) => t.chapters).filter((c) => task.chapterIds.includes(c.id));
    return (
      <RdvScene
        id={`test-${session.index}`}
        pose="explain"
        steps={steps}
        onClose={close}
        say={`${TEST_QUESTIONS} questions, sans la fiche.`}
        detail={hw ? `Je regarde ce qui est déjà solide pour ${homeworkPhrase(hw, card.title)}.` : 'Je regarde ce qui est déjà solide. Après, on sait quoi faire.'}
        footer={<>{connection}<button type="button" onClick={() => { void openQuiz('test'); }} className="k-btn">Commencer</button></>}
      >
        <ul className="k-card divide-y divide-slate-100 dark:divide-white/10">
          {chapters.map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-black tabular-nums dark:brightness-150" style={{ background: `${card.color}1F`, color: card.color }}>{c.number}</span>
              <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-slate-900 dark:text-white"><MathRenderer text={chapterName(c)} /></span>
            </li>
          ))}
        </ul>
      </RdvScene>
    );
  }

  if (task.stage === 'lesson') {
    const todo = task.lessons.find((l) => l.state === 'todo');
    const done = task.lessons.filter((l) => l.state !== 'todo').length;
    const interrupted = Boolean(todo && session.openLesson === todo.pointId);
    const animated = Boolean(todo && hasExplainer(todo.pointId) && points.get(todo.pointId)?.status !== 'done');
    const say = interrupted ? 'La leçon n’est pas finie. On la reprend ?'
      : done ? 'Bien. On passe à la leçon suivante.'
        : task.kind === 'comprendre' ? 'On reprend cette leçon depuis le début.'
          : `${task.test?.correct ?? 0} sur ${task.test?.total ?? TEST_QUESTIONS}. ${task.lessons.length > 1 ? 'Ces leçons ne sont pas encore solides.' : 'Cette leçon n’est pas encore solide.'}`;
    return (
      <RdvScene
        id={`lecon-${session.index}-${done}-${interrupted}`}
        pose={interrupted ? 'watch' : done ? 'done' : 'encourage'}
        steps={steps}
        onClose={close}
        say={say}
        detail={!interrupted && !done && task.kind !== 'comprendre' ? `On ${task.lessons.length > 1 ? 'les' : 'la'} revoit maintenant, puis je te repose des questions.` : undefined}
        footer={todo && (
          <>
            {animated
              ? <PlayButton onClick={() => openLesson(todo.pointId)} />
              : <button type="button" onClick={() => openLesson(todo.pointId)} className="k-btn"><Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />{interrupted ? 'Reprendre la leçon' : 'Ouvrir la leçon'}</button>}
            {interrupted && <TextButton onClick={() => setTask(applyLesson(task, todo.pointId, 'skipped'), { openLesson: null })}>Passer aux questions</TextButton>}
          </>
        )}
      >
        <ul className="k-card divide-y divide-slate-100 dark:divide-white/10">
          {task.lessons.map((l) => (
            <li key={l.pointId} className="flex min-h-[58px] items-center gap-3 px-4 py-2.5">
              {l.state === 'done'
                ? <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label="Faite" />
                : <CircleDashed className="h-6 w-6 shrink-0 text-slate-400" aria-hidden="true" />}
              <span className={`min-w-0 flex-1 text-[15px] font-bold leading-snug ${l === todo ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}><MathRenderer text={points.get(l.pointId)?.title || 'Leçon'} /></span>
              {l === todo && animated && <PlayBadge width={30} />}
            </li>
          ))}
        </ul>
      </RdvScene>
    );
  }

  if (task.stage === 'revision') {
    const size = revisionSize(task, session.short);
    const good = task.test && passedTest(task.test);
    return (
      <RdvScene
        id={`revision-${session.index}`}
        pose={good ? 'done' : 'explain'}
        steps={steps}
        onClose={close}
        say={good ? `${task.test!.correct} sur ${task.test!.total}. C’est solide.` : 'Maintenant, sans la fiche.'}
        detail={size.old
          ? 'Une série de questions, avec quelques-unes d’avant pour ne pas les oublier.'
          : 'Quelques questions sur ce qu’on vient de revoir.'}
        footer={<>{connection}<button type="button" onClick={() => { void openQuiz('revision'); }} className="k-btn">Commencer</button></>}
      >
        <div className="k-card flex items-center gap-4 p-4">
          <SubjectTile glyph={card.glyph} color={card.color} size={60} />
          <div className="min-w-0">
            <p className="font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">{card.title}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-[14.5px] text-slate-700 dark:text-slate-300"><ListChecks className="h-4 w-4" aria-hidden="true" /> Questions sans la fiche</p>
          </div>
        </div>
      </RdvScene>
    );
  }

  // Matière finie
  const r = task.revision;
  const ratio = r && r.total ? r.correct / r.total : 0;
  return (
    <RdvScene
      id={`fini-${session.index}`}
      pose={ratio >= 0.6 ? 'jump' : 'encourage'}
      steps={steps}
      onClose={close}
      say={r?.total ? `${r.correct} sur ${r.total}. ${ratio >= 0.8 ? 'C’est dans la tête.' : ratio >= 0.6 ? 'C’est bien parti.' : 'Ce n’est pas encore fixé, et c’est normal.'}` : `${card.title}, c’est fait.`}
      detail={r?.total && r.correct < r.total ? 'Les questions ratées reviendront demain dans tes révisions.' : undefined}
      footer={<button type="button" onClick={goOn} className="k-btn">{last ? 'Voir le bilan' : `Passer à ${titleOf(session.tasks[session.index + 1].subjectKey)}`}</button>}
    >
      <TaskLine task={task} card={card} />
    </RdvScene>
  );
};

const timestamp = (): number => new Date().getTime();

function nextDay(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d + 1));
}

/** Une matière travaillée : leçons revues et réponses justes. */
const TaskLine: React.FC<{ task: RdvTask; card: SubjectCardModel }> = ({ task, card }) => {
  const lessons = task.lessons.filter((l) => l.state === 'done').length;
  const correct = (task.test?.correct || 0) + (task.revision?.correct || 0);
  const total = (task.test?.total || 0) + (task.revision?.total || 0);
  return (
    <div className="k-card flex items-center gap-3.5 p-4">
      <SubjectTile glyph={card.glyph} color={card.color} size={52} />
      <div className="min-w-0 flex-1">
        <p className="font-display text-[17px] font-black leading-tight text-slate-900 dark:text-white">{card.title}</p>
        <p className="mt-1 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
          {[lessons ? `${plural(lessons, 'leçon')} ${lessons > 1 ? 'revues' : 'revue'}` : '', total ? `${plural(correct, 'bonne réponse', 'bonnes réponses')} sur ${total}` : ''].filter(Boolean).join(' · ') || 'Pas encore commencé'}
        </p>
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
  const worked = session.tasks.filter((t) => t.test || t.revision || t.lessons.some((l) => l.state === 'done'));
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
      say={session.endReason === 'late' ? 'Il est tard, on s’arrête là. Va dormir.' : session.endReason === 'enough' ? 'Tu as assez travaillé pour aujourd’hui.' : 'C’est fini pour aujourd’hui.'}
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
