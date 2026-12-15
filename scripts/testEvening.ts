/**
 * Tests de la soirée en minutes réelles (fondateur, 2026-12-13) : phase du soir, refus d'une nouvelle leçon,
 * ordre de l'entraînement du soir, pause obligatoire du rythme (chrono).
 * Lancer : npx --yes tsx scripts/testEvening.ts
 */
// Fenêtre et stockage minimaux pour le chrono
const store = new Map<string, string>();
const events: { type: string; detail: any }[] = [];
(globalThis as any).localStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => { store.set(k, String(v)); },
  removeItem: (k: string) => { store.delete(k); },
};
(globalThis as any).CustomEvent = class { type: string; detail: unknown; constructor(type: string, init?: { detail?: unknown }) { this.type = type; this.detail = init?.detail; } };
(globalThis as any).window = {
  dispatchEvent: (e: { type: string; detail: unknown }) => { events.push({ type: e.type, detail: e.detail }); return true; },
  addEventListener: () => {},
};

const { blockedNewLesson, eveningPhase } = await import('../src/lib/eveningProgramme');
const { orderRevisionEntries, dueEntries } = await import('../src/lib/curriculum/dailyRevision');
const chrono = await import('../src/lib/studyChrono');

let failures = 0;
function eq(label: string, got: unknown, want: unknown) {
  if (got !== want) {
    failures++;
    console.error(`ÉCHEC ${label} : obtenu ${String(got)}, attendu ${String(want)}`);
  }
}

// 1. Phase du soir
const line = (subjectKey: string, completed: boolean, reason: 'cours' | 'devoir' | 'peu_travaille' = 'cours') => ({ subjectKey, completed, reason, title: subjectKey === 'maths' ? 'Mathématiques' : 'Physique' });
eq('sans créneau : rien', eveningPhase([line('maths', true)], null, 10), 'none');
eq('lignes à faire', eveningPhase([line('maths', true), line('physique', false)], 50, 10), 'lessons');
eq('lignes faites, temps restant : entraînement', eveningPhase([line('maths', true), line('physique', true)], 50, 27), 'practice');
eq('lignes faites, temps fait : fini', eveningPhase([line('maths', true), line('physique', true)], 50, 50), 'finished');

// 2. Nouvelle leçon refusée
const done2 = [line('maths', true), line('physique', true)];
eq('entraînement : nouvelle leçon refusée', blockedNewLesson(done2, 'practice', 'maths', 23)?.canPractice, true);
eq('entraînement : minutes restantes dans le message', blockedNewLesson(done2, 'practice', 'svt', 23)?.text?.includes('23 min'), true);
eq('soirée finie : refusée sans entraînement', Boolean(blockedNewLesson(done2, 'finished', 'maths', 0) && !blockedNewLesson(done2, 'finished', 'maths', 0)!.canPractice), true);
const half = [line('maths', true), line('physique', false)];
eq('ligne de maths finie : refusée en maths', blockedNewLesson(half, 'lessons', 'maths', 30)?.text?.includes('Passe à Physique'), true);
eq('ligne de physique pas finie : ouverte', blockedNewLesson(half, 'lessons', 'physique', 30), null);
eq('matière hors programme pendant les leçons : ouverte', blockedNewLesson(half, 'lessons', 'svt', 30), null);
eq('devoir proche : jamais bloqué', blockedNewLesson([line('maths', true, 'devoir'), line('physique', true)], 'practice', 'maths', 20), null);
eq('sans créneau : jamais bloqué', blockedNewLesson(done2, 'none', 'maths', 0), null);

// 3. « Révisions » (2026-12-14) : les questions arrivées à leur date d'abord (ratées, puis les plus en retard),
// y compris les RÉUSSIES (avant, seules les erreurs revenaient), puis celles d'aujourd'hui (ratées d'abord)
const entry = (id: string, subject: string, lastResult: 'ok' | 'ko', lastDay: string, due: string, grade = 'seconde_c', box = 0) => ({
  exerciseId: id, pointId: 'p', chapterId: 'c', subject, grade, subCategory: 'numerique', box, due, lastResult, seen: 1, updatedAt: 0, lastDay,
}) as any;
const pool = [
  entry('reussie_due', 'maths', 'ok', '2026-12-07', '2026-12-14', 'seconde_c', 2), // réussie il y a 7 jours : à revoir
  entry('reussie_pas_due', 'maths', 'ok', '2026-12-12', '2026-12-19', 'seconde_c', 2), // revient le 19 : pas encore
  entry('soir_ok', 'maths', 'ok', '2026-12-14', '2026-12-15'),
  entry('autre_ko', 'svt', 'ko', '2026-12-02', '2026-12-03'), // ratée, très en retard
  entry('soir_ko', 'maths', 'ko', '2026-12-14', '2026-12-15'),
  entry('vieille_ko', 'maths', 'ko', '2026-12-12', '2026-12-13'),
  entry('autre_classe', 'maths', 'ko', '2026-12-12', '2026-12-13', 'terminale_d'),
] as any;
const ordered = orderRevisionEntries(pool, 'seconde_c' as any, ['maths', 'svt'] as any, '2026-12-14', () => 0.5);
eq('révisions : ordre', ordered.map((e) => e.exerciseId).join(','), 'autre_ko,vieille_ko,reussie_due,soir_ko,soir_ok');
eq('révisions : compteur du jour (questions dues seulement)', dueEntries(pool, 'seconde_c' as any, ['maths', 'svt'] as any, '2026-12-14').length, 3);

// 3 bis. Espacement réel (reviewMemory) : réussie → 1, 3, 7 jours… ; ratée → demain ; deux fois le même jour ne compte pas
{
  const { recordReviewAnswer } = await import('../src/lib/curriculum/reviewMemory');
  const ctx = { subject: 'maths', grade: 'seconde_c', subCategory: 'numerique', chapterId: 'c', pointId: 'p' } as any;
  const at = (d: string) => new Date(`${d}T18:00:00`).getTime();
  let e = recordReviewAnswer('esp', ctx, 'q1', true, '2026-12-01', at('2026-12-01'));
  eq('réussie la 1re fois : revient le lendemain', e.due, '2026-12-02');
  e = recordReviewAnswer('esp', ctx, 'q1', true, '2026-12-01', at('2026-12-01'));
  eq('réussie 2 fois le même jour : ne monte pas', e.due, '2026-12-02');
  e = recordReviewAnswer('esp', ctx, 'q1', true, '2026-12-02', at('2026-12-02'));
  eq('réussie en révision : revient 3 jours plus tard', e.due, '2026-12-05');
  e = recordReviewAnswer('esp', ctx, 'q1', true, '2026-12-05', at('2026-12-05'));
  eq('réussie encore : 7 jours plus tard', e.due, '2026-12-12');
  e = recordReviewAnswer('esp', ctx, 'q1', false, '2026-12-12', at('2026-12-12'));
  eq('ratée : revient demain, on repart du début', `${e.due}-${e.box}`, '2026-12-13-0');
}

// 4. Pause obligatoire (chrono)
chrono.__resetChrono('t1');
chrono.setWorkRhythm('pomodoro');
const stop = chrono.startStudyActivity('tutor', 't1', 'maths');
let t = Date.now();
for (let i = 0; i < 25 * 12 + 2; i++) { t += 5000; chrono.__setLastInput(t); chrono.tickChrono(t, true); }
const nudge = events.find((e) => e.type === chrono.BREAK_EVENT);
eq('25 min en Pomodoro : pause demandée', Boolean(nudge), true);
eq('pause du rythme obligatoire', nudge?.detail?.mandatory, true);
eq('pause de 5 min', nudge?.detail?.pause, 5);
chrono.takeStudyBreak(5, t);
eq('pause gardée (appli rouverte)', chrono.currentStudyBreak('t1', t + 60_000)?.leftSec, 240);
const before = chrono.getStudyMinutes('t1').today;
for (let i = 0; i < 24; i++) { t += 5000; chrono.__setLastInput(t); chrono.tickChrono(t, true); }
eq('pendant la pause, le temps de travail ne monte pas', chrono.getStudyMinutes('t1').today, before);
eq('pause finie : plus rien en cours', chrono.currentStudyBreak('t1', t + 5 * 60_000), null);
chrono.endStudyBreak();
eq('fin de pause : effacée', chrono.currentStudyBreak('t1', t), null);
stop();
// 50/10
events.length = 0;
chrono.__resetChrono('t2');
chrono.setWorkRhythm('blocks_50_10');
const stop2 = chrono.startStudyActivity('tutor', 't2', 'maths');
for (let i = 0; i < 49 * 12; i++) { t += 5000; chrono.__setLastInput(t); chrono.tickChrono(t, true); }
eq('50/10 : pas de pause avant 50 min', events.filter((e) => e.type === chrono.BREAK_EVENT).length, 0);
for (let i = 0; i < 14; i++) { t += 5000; chrono.__setLastInput(t); chrono.tickChrono(t, true); }
const n2 = events.find((e) => e.type === chrono.BREAK_EVENT);
eq('50/10 : pause de 10 min obligatoire', `${n2?.detail?.pause}-${n2?.detail?.mandatory}`, '10-true');
stop2();
// Erreurs tard le soir : simple proposition
events.length = 0;
const late = new Date(2026, 11, 14, 23, 0, 0).getTime();
chrono.__resetChrono('t3');
for (let i = 0; i < 4; i++) chrono.reportStudyAnswer(true, late + i * 1000);
for (let i = 0; i < 8; i++) chrono.reportStudyAnswer(i < 2, late + 10_000 + i * 1000);
const n3 = events.find((e) => e.type === chrono.BREAK_EVENT);
eq('erreurs tard le soir : proposition, pas obligatoire', `${n3?.detail?.reason}-${n3?.detail?.mandatory}`, 'late_errors-false');

if (failures) {
  console.error(`\n${failures} test(s) en échec.`);
  process.exit(1);
}
console.log('Soirée en minutes réelles : tous les tests passent.');
