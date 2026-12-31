/**
 * Quêtes du soir et gestion du temps (2026-12-31) : besoin réel de chaque matière, vrai rythme, programme raccourci.
 * Lancer : npx --yes tsx scripts/testQuetes.ts
 */
const store = new Map<string, string>();
// L'horloge de l'ordinateur ne compte pas : on est toujours le lundi 14 décembre 2026 à midi
const RealDate = Date;
class FixedDate extends RealDate {
  constructor(...args: unknown[]) { super(...((args.length ? args : [2026, 11, 14, 12]) as [number, number])); }
  static now() { return new RealDate(2026, 11, 14, 12).getTime(); }
}
globalThis.Date = FixedDate as DateConstructor;
Object.assign(globalThis, {
  localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, String(v)); }, removeItem: (k: string) => { store.delete(k); } },
  window: { dispatchEvent: () => true, addEventListener: () => {}, removeEventListener: () => {} },
});

import type { SubjectCardModel } from '../src/lib/curriculum/mastery';
import type { ReviewEntry } from '../src/lib/curriculum/reviewMemory';
import type { BurnoutPlan, ClassSlot, Subject } from '../src/types';

const { needOf, needScore, seenLevel, isSolid, isWeak } = await import('../src/lib/studyNeed');
const { paceOf, noteLessonPace, lessonMinutes } = await import('../src/lib/studyPace');
const { lateStep, lightenQuests } = await import('../src/lib/lightEvening');
const { buildDailyQuests, getDailyQuests, questProgress, addQuestLesson, setTomorrowPlanMode, tomorrowAlertDays } = await import('../src/lib/dailyQuests');
const { buildTomorrowPlan, fitToCap } = await import('../src/lib/tomorrowPlan');
const { saveCheckIn } = await import('../src/features/checkin/checkInLogic');
const { buildRevisionPlan, saveHomework } = await import('../src/lib/homework');

let failed = 0, count = 0;
const ok = (name: string, cond: boolean, extra: unknown = '') => { count++; if (!cond) { failed++; console.error(`RATÉ : ${name}`, extra); } };

// ---------------------------------------------------------------- Besoin d'une matière
type P = [status: 'done' | 'open' | 'next' | 'locked', score: number | null];
const card = (key: string, title: string, chapters: P[][], extra: Partial<SubjectCardModel> = {}): SubjectCardModel => ({
  key, title, subjectId: key.split(':')[0], tutorTitle: title, volets: [key.split(':')[1] || 'numerique'], color: '#000', glyph: 'maths',
  percent: 10, positioned: true, started: true, next: null, chaptersDone: 0, chaptersTotal: chapters.length,
  tracks: [{ volet: key.split(':')[1] || 'numerique', name: '', positioned: true, percent: 10, next: null, chapters: chapters.map((pts, i) => ({
    id: `${key}-c${i + 1}`, title: `Chapitre ${i + 1}`, number: i + 1, volet: 'numerique', percent: Math.round(pts.reduce((a, p) => a + (p[1] ?? 0), 0) / pts.length),
    status: pts.some((p) => p[0] === 'next') ? 'current' : pts.every((p) => p[0] === 'locked') ? 'locked' : 'done',
    points: pts.map(([status, score], j) => ({ id: `${key}-c${i + 1}-p${j + 1}`, title: '', index: j, status, score })),
  })) }],
  ...extra,
} as unknown as SubjectCardModel);
const TODAY = '2026-12-14'; // lundi
const at = (h: number, m = 0, ymd = TODAY) => new Date(`${ymd}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`);
const entry = (subject: string, volet: string, ko: boolean, due: string, updated = '2026-12-10'): ReviewEntry => ({
  exerciseId: `${subject}-${Math.random()}`, pointId: 'p', chapterId: 'c', subject, grade: 'terminale_d', subCategory: volet, box: 0, due,
  lastResult: ko ? 'ko' : 'ok', seen: 1, updatedAt: at(12, 0, updated).getTime(),
} as unknown as ReviewEntry);

const solid = card('maths', 'Mathématiques', [[['done', 90], ['done', 95]], [['done', 90], ['next', null]], [['locked', null], ['locked', null]]]);
const weak = card('maths', 'Mathématiques', [[['done', 30], ['done', 40]], [['done', 20], ['next', null]], [['locked', null]]]);
const never = card('maths', 'Mathématiques', [[['open', null], ['open', null]], [['open', null], ['next', null]], [['locked', null]]]);
const n = (c: SubjectCardModel, entries: ReviewEntry[] = []) => needOf(c, entries, 'terminale_d', TODAY);
ok('niveau : seulement ce que la classe a vu, pas l’année', seenLevel(n(solid)) === 92, seenLevel(n(solid)));
ok('jamais fait : niveau 0, mais pas « en difficulté »', seenLevel(n(never)) === 0 && !isWeak(n(never)) && !isSolid(n(never)));
ok('leçons mal sues : en difficulté', isWeak(n(weak)) && !isSolid(n(weak)));
ok('tout su : solide', isSolid(n(solid)) && !isWeak(n(solid)));
const wrong = [1, 2, 3].map(() => entry('maths', 'numerique', true, '2026-12-11'));
ok('3 erreurs pas réglées : en difficulté', isWeak(n(solid, wrong)) && n(solid, wrong).errors === 3 && n(solid, wrong).due === 3);
ok('erreur d’il y a deux mois : oubliée', n(solid, [entry('maths', 'numerique', true, '2026-12-11', '2026-10-01')]).errors === 0);
ok('erreur d’une autre matière ou d’un autre volet : pas comptée', n(solid, [entry('svt', 'numerique', true, TODAY), entry('maths', 'geometrie', true, TODAY)]).errors === 0);
ok('besoin : difficulté > jamais fait > solide', needScore(n(weak, wrong)) > needScore(n(solid)) && needScore(n(never)) > needScore(n(solid)) && needScore(n(weak, wrong)) <= 3);
ok('sans mesure : besoin 0', needScore(undefined) === 0);
ok('prof pas encore indiqué : rien inventé', seenLevel(needOf({ ...solid, tracks: [] }, [], null, TODAY)) === null);

// ---------------------------------------------------------------- Vrai rythme
ok('pas assez de mini-leçons : 7 min 30', paceOf([200, 300]) === 7.5);
ok('élève lent : 12 min', paceOf([720, 700, 740, 720, 60]) === 12, paceOf([720, 700, 740, 720, 60]));
ok('leçon laissée ouverte : ignorée', paceOf([300, 300, 300, 300, 9000]) === 5);
ok('bornes : 4 à 15 min', paceOf([61, 61, 61, 61]) === 4 && paceOf([1490, 1490, 1490, 1490]) === 15);
for (const s of [600, 600, 600, 600, 30, NaN]) noteLessonPace('pace', s);
ok('rythme gardé sur le téléphone', lessonMinutes('pace') === 10);

// ---------------------------------------------------------------- Programme raccourci (calcul)
const end = 22 * 60 + 30;
ok('20 h : pas tard', lateStep(20 * 60, end) === null);
ok('21 h 45 : 45 min', lateStep(21 * 60 + 45, end)?.step === '60' && lateStep(21 * 60 + 45, end)?.left === 45);
ok('22 h 10 : 20 min', lateStep(22 * 60 + 10, end)?.step === '30');
ok('23 h et 1 h du matin : fini', lateStep(23 * 60, end)?.step === 'fin' && lateStep(60, end)?.step === 'fin');
ok('créneau fini à 18 h 30 : 19 h n’est pas tard', lateStep(19 * 60, 18 * 60 + 30) === null);
const q = (key: string, target: number, homework?: unknown) => ({ key, target, homework });
const light = (list: ReturnType<typeof q>[], done: Record<string, number>, cap: number) => lightenQuests(list, (x) => done[x.key] || 0, cap).map((x) => `${x.key}${x.target}`).join(' ');
ok('6 mini-leçons pour deux matières : partagées', light([q('a', 5), q('b', 5)], {}, 6) === 'a3 b3', light([q('a', 5), q('b', 5)], {}, 6));
ok('ce qui est fait reste compté', light([q('a', 5), q('b', 5)], { a: 3 }, 2) === 'a4 b1', light([q('a', 5), q('b', 5)], { a: 3 }, 2));
ok('une seule mini-leçon : la ligne pas commencée part', light([q('a', 5), q('b', 5)], { a: 3 }, 1) === 'a4', light([q('a', 5), q('b', 5)], { a: 3 }, 1));
ok('le devoir reste en dernier', light([q('h', 5, {}), q('b', 5)], {}, 1) === 'h1' && light([q('b', 5), q('h', 5, {})], {}, 1) === 'h1');
ok('ligne finie : jamais touchée', light([q('a', 4), q('b', 5)], { a: 4 }, 1) === 'a4 b1');
ok('assez de temps : rien ne change', light([q('a', 2), q('b', 2)], {}, 6) === 'a2 b2');
ok('temps négatif ou nul : 1 mini-leçon', light([q('a', 5)], {}, 0) === 'a1');

// ---------------------------------------------------------------- Quêtes (moteur de tout le monde)
const svt = card('svt', 'SVT', [[['done', 85], ['done', 90]], [['next', null]]]);
const fr = card('francais', 'Français', [[['done', 85], ['done', 90]], [['next', null]]]);
const base = { today: TODAY, classDays: { maths: [1], svt: [1], francais: [1] }, minutes14: {}, seed: 'x', weights: { maths: 4, svt: 4, francais: 3 } };
const needs = (m: SubjectCardModel, e: ReviewEntry[] = []) => ({ maths: n(m, e), svt: needOf(svt, [], null, TODAY), francais: needOf(fr, [], null, TODAY) });
const cards3 = [weak, svt, fr];
const keys = (d: { quests: { subjectKey: string }[] }) => d.quests.map((x) => x.subjectKey).join(' ');
const near = buildDailyQuests({ ...base, cards: cards3, minutes7: { maths: 45, svt: 40, francais: 40 }, needs: needs(weak, wrong) });
ok('40 et 45 min, c’est pareil : la matière en difficulté d’abord', near.quests[0].subjectKey === 'maths', keys(near));
ok('bien moins travaillée : elle passe d’abord quand même', keys(buildDailyQuests({ ...base, cards: cards3, minutes7: { maths: 200, svt: 10, francais: 20 }, needs: needs(weak, wrong) })) === 'svt francais');
const size = (m: SubjectCardModel, extra = {}) => buildDailyQuests({ ...base, classDays: { maths: [1] }, cards: [m], minutes7: { maths: 60 }, needs: { maths: n(m) }, ...extra }).quests[0].target;
ok('niveau réel : matière solide → 4, matière jamais faite → plus', size(solid) === 4 && size(never) >= 5, [size(solid), size(never)]);
ok('journée chargée sans rythme : 4 au plus', size(never, { heavy: true }) === 4);
const hw = (days: number, pending: number) => buildDailyQuests({ ...base, cards: cards3, minutes7: {}, homework: [{ id: 'h', subjectKey: 'svt', kind: 'devoir' as const, date: `2026-12-${14 + days}`, readiness: 0, pending }] }).quests.find((x) => x.homework)!.target;
ok('devoir dans 6 jours, 12 mini-leçons : 4 par soir', hw(6, 12) === 4);
ok('devoir dans 2 jours, 12 mini-leçons : 6 par soir', hw(2, 12) === 6);
ok('devoir demain, 20 mini-leçons : 7 au plus', hw(1, 20) === 7);
const slow = buildDailyQuests({ ...base, cards: cards3, minutes7: {}, session: { workMinutes: 100, catchUpMinutes: 0, pace: 12 } });
ok('élève lent, 100 min : 8 mini-leçons au plus', slow.quests.reduce((a, x) => a + x.target, 0) <= 8, slow.quests.map((x) => x.target));

const closed = card('maths', 'Mathématiques', [[['done', 90], ['next', null], ['locked', null], ['locked', null]]]);
ok('devoir : les leçons pas encore ouvertes comptent dans ce qui reste', buildRevisionPlan('hw', closed, { id: 'h', subjectKey: 'maths', kind: 'devoir', date: '2026-12-17', chapterIds: ['maths-c1'] } as never, TODAY).remaining === 3);

// ---------------------------------------------------------------- « Pour demain »
const plan = (m: SubjectCardModel, e: ReviewEntry[] = [], extra = {}) => buildTomorrowPlan({ ...base, cards: [m, svt, fr], heavy: false, homework: [], needs: needs(m, e), ...extra });
const targets = (d: { quests: { subjectKey: string; target: number }[] }) => Object.fromEntries(d.quests.map((x) => [x.subjectKey, x.target]));
ok('en difficulté : 3 ; le total reste à 6 au plus', targets(plan(weak, wrong)).maths === 3 && plan(weak, wrong).quests.reduce((a, x) => a + x.target, 0) <= 6, targets(plan(weak, wrong)));
ok('solide : 1 seule', targets(plan(solid)).maths === 1, targets(plan(solid)));
ok('sans mesure : comme avant (2 pour une grosse matière)', targets(plan(solid, [], { needs: undefined })).maths === 2);
ok('jour chargé : 1 partout, 3 au plus', Object.values(targets(plan(weak, wrong, { heavy: true }))).every((t) => t === 1));
ok('jour chargé : la matière en difficulté reste', plan(weak, wrong, { heavy: true, classDays: { maths: [1], svt: [1], francais: [1], a: [1], b: [1] }, cards: [weak, svt, fr, { ...svt, key: 'a', subjectId: 'a' }, { ...svt, key: 'b', subjectId: 'b' }], weights: { maths: 4, svt: 4, francais: 3, a: 4, b: 4 } }).quests.some((x) => x.subjectKey === 'maths'));
const cap = fitToCap([3, 3, 2, 2].map((target, i) => ({ card: { key: `${i}` } as never, reason: 'cours' as const, target, weight: 5 - i })), 6, TODAY).map((i) => i.target).join('');
ok('plafond : partagé, pas tout pour une matière', cap === '2211', cap);
const hwT = (days: number, pending: number, heavy = false) => plan(solid, [], { heavy, homework: [{ id: 'h', subjectKey: 'svt', kind: 'devoir' as const, date: `2026-12-${14 + days}`, readiness: 40, pending }] }).quests.find((x) => x.homework)!.target;
ok('devoir réparti : J-6 et 6 leçons → 1, J-3 et 6 → 2, J-1 et 6 → 3', hwT(6, 6) === 1 && hwT(3, 6) === 2 && hwT(1, 6) === 3, [hwT(6, 6), hwT(3, 6), hwT(1, 6)]);
ok('devoir déjà prêt : 1', hwT(1, 0) === 1);

// ---------------------------------------------------------------- La journée entière, avec le téléphone
const subjects = [{ id: 's1', name: 'Mathématiques' }, { id: 's2', name: 'SVT' }, { id: 's3', name: 'Français' }] as unknown as Subject[];
const slots = subjects.flatMap((s, i) => [{ id: `t${i}`, subjectId: s.id, dayOfWeek: 1, startTime: `${8 + i}:00`.padStart(5, '0'), endTime: `${9 + i}:00`.padStart(5, '0') }]) as unknown as ClassSlot[];
const table = { subjects, classSlots: slots, grade: 'terminale_d' as const };
const total = (d: { quests: { target: number }[] } | null) => (d?.quests || []).reduce((a, x) => a + x.target, 0);
const cardsT = [never, card('svt', 'SVT', [[['open', null]], [['next', null]]]), card('francais', 'Français', [[['open', null]], [['next', null]]])];

const morning = getDailyQuests('u1', cardsT, table, TODAY, at(18));
ok('18 h : programme entier, rien à dire', total(morning) >= 8 && !morning?.shortened, total(morning));
ok('19 h : figé', JSON.stringify(getDailyQuests('u1', cardsT, table, TODAY, at(19))?.quests) === JSON.stringify(morning?.quests));
const key1 = morning!.quests[0].subjectKey;
addQuestLesson('u1', key1, TODAY); addQuestLesson('u1', key1, TODAY);
const late = getDailyQuests('u1', cardsT, table, TODAY, at(21, 45));
const left = (d: typeof late) => questProgress('u1', d!, TODAY).reduce((a, x) => a + x.target - x.done, 0);
ok('21 h 45 : 6 mini-leçons au plus, et on le dit', left(late) <= 6 && late?.shortened === 'tard', left(late));
ok('ce qui est fait reste', questProgress('u1', late!, TODAY).find((x) => x.subjectKey === key1)?.done === 2);
const late2 = getDailyQuests('u1', cardsT, table, TODAY, at(21, 50));
ok('5 min plus tard : la barre ne bouge pas', JSON.stringify(late2) === JSON.stringify(late));
ok('23 h : une dernière mini-leçon', left(getDailyQuests('u1', cardsT, table, TODAY, at(23))) === 1);

const night = getDailyQuests('u2', cardsT, table, TODAY, at(1));
ok('1 h du matin : une seule mini-leçon', total(night) === 1);
ok('le matin : programme entier', total(getDailyQuests('u2', cardsT, table, TODAY, at(7))) >= 8);

getDailyQuests('u3', cardsT, table, TODAY, at(17));
saveCheckIn('u3', { mood: 'tired', message: '', visibility: 'private', dayLoadHours: 7 }, at(17, 30));
const tired = getDailyQuests('u3', cardsT, table, TODAY, at(17, 31));
ok('« Fatigué » : 4 mini-leçons, et on le dit', total(tired) === 4 && tired?.shortened === 'fatigue', total(tired));
ok('« Fatigué » hier : programme normal aujourd’hui', total(getDailyQuests('u3', cardsT, table, '2026-12-15', at(17, 0, '2026-12-15'))) >= 8);
saveCheckIn('u4', { mood: 'great', message: '', visibility: 'private', dayLoadHours: 7 }, at(17));
ok('« Top » : rien ne change', !getDailyQuests('u4', cardsT, table, TODAY, at(18))?.shortened);

getDailyQuests('u5', cardsT, table, TODAY, at(22));
saveHomework('u5', { subjectKey: 'svt', subjectTitle: 'SVT', kind: 'devoir', date: '2026-12-15', chapterIds: ['svt-c1'] } as never);
const hwLate = getDailyQuests('u5', cardsT, table, TODAY, at(22, 5));
ok('devoir noté à 22 h : sa quête est là, courte', Boolean(hwLate?.quests.some((x) => x.homework)) && total(hwLate) <= 4, [total(hwLate), hwLate?.quests.map((x) => x.reason)]);

const rhythm = { start: 19 * 60, end: 21 * 60, bedtime: 22 * 60, pauseStyle: 'pomodoro_25_5', heavyDayCap: null, heavyDays: [], validatedAt: '2026-12-01T10:00:00Z' } as unknown as BurnoutPlan;
ok('créneau 19 h – 21 h : à 19 h 30, programme entier', !getDailyQuests('u6', cardsT, { ...table, rhythm }, TODAY, at(19, 30))?.light?.length);
ok('créneau 19 h – 21 h : à 20 h 40, raccourci', total(getDailyQuests('u6', cardsT, { ...table, rhythm }, TODAY, at(20, 40))) <= 3);

const longDay = [{ id: 'l', subjectId: 's1', dayOfWeek: 0, startTime: '08:00', endTime: '17:00' }, ...slots] as unknown as ClassSlot[];
ok('journée finie à 17 h, sans rythme : 8 mini-leçons au plus', total(getDailyQuests('u7', cardsT, { ...table, classSlots: longDay }, TODAY, at(18))) <= 8);

setTomorrowPlanMode(true);
const tm = getDailyQuests('u8', cardsT, table, TODAY, at(18));
ok('« Pour demain » : 6 au plus', total(tm) >= 3 && total(tm) <= 6, total(tm));
ok('« Pour demain » à 22 h 20 : 1', total(getDailyQuests('u8', cardsT, table, TODAY, at(22, 20))) === 1);
const alerts = tomorrowAlertDays('u9', cardsT, table, 3, at(1));
ok('notification préparée la nuit : le programme entier du soir', alerts[0].items.reduce((a, x) => a + x.n, 0) >= 3, alerts[0].items);
setTomorrowPlanMode(false);

console.log(failed ? `${failed} test(s) raté(s) sur ${count}` : `Quêtes et temps : ${count} tests réussis`);
process.exit(failed ? 1 : 0);
