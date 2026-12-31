/**
 * Rendez-vous avec KONAN : le choix des matières (besoin, erreurs, devoirs) et les exercices (questions ratées d'abord).
 * Lancer : npx --yes tsx scripts/testRendezvous.ts
 */
const store = new Map<string, string>();
Object.assign(globalThis, {
  localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, String(v)); }, removeItem: (k: string) => { store.delete(k); } },
  window: { dispatchEvent: () => true, addEventListener: () => {}, removeEventListener: () => {} },
});

import type { SubjectNeed } from '../src/lib/studyNeed';
import type { ProgrammeInput } from '../src/lib/rendezvous';

const { buildProgramme } = await import('../src/lib/rendezvous');
const { drawExercises, drawTest } = await import('../src/lib/curriculum/rendezvousQuestions');
const { loadCurriculumFor } = await import('../src/lib/curriculum/curriculumRegistry');
const { getVoletChapters } = await import('../src/lib/curriculum/studentProgressService');
const { pointQuestions } = await import('../src/lib/curriculum/unlockTest');
const { recordReviewAnswer } = await import('../src/lib/curriculum/reviewMemory');

let failed = 0, count = 0;
const ok = (name: string, cond: boolean, extra: unknown = '') => { count++; if (!cond) { failed++; console.error(`RATÉ : ${name}`, extra); } };

const TODAY = '2026-12-14'; // lundi
const fine: SubjectNeed = { seen: 6, missing: 0, score: 92, errors: 0, due: 0 };
const hard: SubjectNeed = { seen: 6, missing: 3, score: 40, errors: 5, due: 5 };
const cards = ['maths', 'svt', 'francais', 'philosophie'].map((key) => ({ key, title: { maths: 'Maths', svt: 'SVT', francais: 'Français', philosophie: 'Philosophie' }[key]!, subjectId: key }));
const base: ProgrammeInput = {
  today: TODAY, cards, seed: 'x', homework: [], minutes14: {}, lastRdv: Object.fromEntries(cards.map((c) => [c.key, '2026-12-11'])),
  classDays: { maths: [3], svt: [3], francais: [3], philosophie: [3] }, weights: { maths: 4, svt: 4, francais: 3, philosophie: 2 },
  needs: { maths: fine, svt: fine, francais: fine, philosophie: fine },
};
const keys = (i: ProgrammeInput) => buildProgramme(i).map((t) => t.subjectKey).join(' ');
const said = (i: ProgrammeInput, key: string) => { const t = buildProgramme(i).find((x) => x.subjectKey === key); return t ? [t.why, ...(t.facts || [])].join(' | ') : ''; };

ok('tout va bien : les grosses matières', keys(base).split(' ').sort().join(' ') === 'maths svt', keys(base));
ok('français en difficulté : il passe d’abord', keys({ ...base, needs: { ...base.needs!, francais: hard } }).startsWith('francais'), keys({ ...base, needs: { ...base.needs!, francais: hard } }));
ok('cours demain : toujours plus fort qu’un petit besoin', keys({ ...base, classDays: { ...base.classDays, maths: [1] }, needs: { ...base.needs!, philosophie: { ...fine, errors: 2 } } }).startsWith('maths'));
ok('sans mesure : le programme se fait comme avant', buildProgramme({ ...base, needs: undefined }).length === 2);
const facts = said({ ...base, needs: { ...base.needs!, francais: hard } }, 'francais');
ok('la raison est un fait : erreurs et leçons pas faites', /5 questions ratées/.test(facts) && /3 leçons/.test(facts), facts);
ok('jamais de note ni de pourcentage pour un cours', !/%|\/\s*20|\b40\b/.test(facts));
ok('beaucoup d’erreurs : pas de gros chiffre qui décourage', !/\d+ questions ratées/.test(said({ ...base, needs: { ...base.needs!, maths: { ...hard, errors: 40 } } }, 'maths')));
ok('3 raisons au plus', facts.split(' | ').length <= 3, facts);

const hw = (id: string, subjectKey: string, date: string, readiness: number, pending: number) => ({ id, subjectKey, kind: 'devoir' as const, date, readiness, pending });
const two = buildProgramme({ ...base, homework: [hw('a', 'maths', '2026-12-16', 70, 2), hw('b', 'svt', '2026-12-16', 20, 6)] });
ok('deux devoirs le même jour : le moins préparé d’abord', two.map((t) => t.homeworkId).join(' ') === 'b a', two);
ok('devoir : ce qu’il reste à faire est dit', /6 mini-leçons/.test(two[0].facts?.join(' ') || ''), two[0].facts);
ok('devoir prêt : rien d’inventé', !buildProgramme({ ...base, homework: [hw('a', 'maths', '2026-12-16', 95, 0)] })[0].facts);
ok('devoir demain avant tout', buildProgramme({ ...base, needs: { ...base.needs!, francais: hard }, homework: [hw('a', 'philosophie', '2026-12-15', 50, 3)] })[0].subjectKey === 'philosophie');

// ---------------------------------------------------------------- Les exercices, avec les vrais cours de Tle D
await loadCurriculumFor('terminale_d', ['maths']);
const uid = 'rdv';
const chapters = getVoletChapters('maths', 'terminale_d', 'numerique');
const chapter = chapters[1];
const point = chapter.points[0];
const pool = pointQuestions(chapter, 0);
ok('le chapitre a assez de questions', pool.length >= 4, pool.length);
// La dernière question de la leçon a été ratée un autre jour
const old = pool[pool.length - 1];
recordReviewAnswer(uid, { subject: 'maths', grade: 'terminale_d', subCategory: 'numerique', chapterId: chapter.id, pointId: point.id }, old.id, false, '2026-12-10');
const scope = { userId: uid, grade: 'terminale_d' as const, subject: 'maths' as const, volets: ['numerique' as const], chapterIds: [chapter.id], pointId: point.id, scoreOf: () => null };
let back = 0;
for (let i = 0; i < 30; i++) if (drawExercises(scope, { chapter: 3, old: 0 }, new Set(), { focus: [point.id], today: '2026-12-10' }).some((x) => x.key === old.prompt.trim())) back++;
ok('la question ratée un autre jour revient toujours dans les exercices', back === 30, back);
const asked = new Set([old.prompt.trim()]);
ok('déjà posée aujourd’hui : elle ne revient pas', !drawExercises(scope, { chapter: 3, old: 0 }, asked, { focus: [point.id], today: '2026-12-10' }).some((x) => x.key === old.prompt.trim()));
const test = drawTest(scope, 5, new Set());
ok('5 questions au départ, sans doublon', test.length === 5 && new Set(test.map((x) => x.key)).size === 5, test.length);

console.log(failed ? `${failed} test(s) raté(s) sur ${count}` : `Rendez-vous : ${count} tests réussis`);
process.exit(failed ? 1 : 0);
