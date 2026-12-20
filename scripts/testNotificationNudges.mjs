/**
 * Tests unitaires à blanc pour les notifications multi-vagues « bougie + quête ».
 * Exécution : node scripts/testNotificationNudges.mjs
 */
import assert from 'node:assert/strict';
import {
  buildKonanPrompt,
  buildStudentContext,
  etudiantMessageOk,
  fallbackMessage,
  REMINDER_WAVES,
  SITUATIONS,
  waveOfAlert,
} from '../api/_konanVoice.js';
import { __test as cronTest } from '../api/cron-notifications.js';
import { cleanEnvelope } from '../api/push-sync.js';

const { dailyReminderProgress, nextWeekEnvelope } = cronTest;

// Mercredi 2026-12-16 18:00 UTC (semaine : 2 quêtes attendues)
const WEEKDAY_MS = Date.parse('2026-12-16T18:00:00Z');
// Samedi 2026-12-19 18:00 UTC (week-end : 3 quêtes attendues)
const WEEKEND_MS = Date.parse('2026-12-19T18:00:00Z');

// 1. Gating serveur : bougie + quêtes du jour
{
  const fresh = dailyReminderProgress(null, WEEKDAY_MS, { sessionId: REMINDER_WAVES.matin.id });
  assert.equal(fresh.shouldSend, true);
  assert.equal(fresh.progression.bougieAllumee, false);
  assert.equal(fresh.progression.quetesRestantes, 2);
  assert.equal(fresh.progression.vague, 'matin');

  const litWithPending = dailyReminderProgress(
    { candleDay: '2026-12-16', candleSubjects: ['maths'], streak: 4, streakDay: '2026-12-16', questDay: '2026-12-16', questChests: { maths: { rarity: 'rare' } } },
    WEEKDAY_MS,
    { sessionId: REMINDER_WAVES.soir.id },
  );
  assert.equal(litWithPending.shouldSend, true);
  assert.equal(litWithPending.progression.bougieAllumee, true);
  assert.equal(litWithPending.progression.quetesRestantes, 1);
  assert.equal(litWithPending.progression.serieBougie, 4);

  const allDoneWeekday = dailyReminderProgress(
    { candleDay: '2026-12-16', candleSubjects: ['maths', 'pc'], streak: 4, streakDay: '2026-12-16', questDay: '2026-12-16', questChests: { maths: {}, pc: {} } },
    WEEKDAY_MS,
    { sessionId: REMINDER_WAVES.urgence.id },
  );
  assert.equal(allDoneWeekday.shouldSend, false);
  assert.equal(allDoneWeekday.progression.quetesRestantes, 0);

  const weekendTwoDone = dailyReminderProgress(
    { candleDay: '2026-12-19', candleSubjects: ['maths', 'pc'], questDay: '2026-12-19', questChests: { maths: {}, pc: {} } },
    WEEKEND_MS,
    { sessionId: REMINDER_WAVES.soir.id },
  );
  assert.equal(weekendTwoDone.shouldSend, true);
  assert.equal(weekendTwoDone.progression.quetesAttendues, 3);
  assert.equal(weekendTwoDone.progression.quetesRestantes, 1);

  const weekendAllDone = dailyReminderProgress(
    { candleDay: '2026-12-19', candleSubjects: ['maths', 'pc', 'svt'], questDay: '2026-12-19', questChests: { maths: {}, pc: {}, svt: {} } },
    WEEKEND_MS,
    { sessionId: REMINDER_WAVES.urgence.id },
  );
  assert.equal(weekendAllDone.shouldSend, false);
}

// 2. Zéro répétition sur 6 vagues consécutives (étudiant, bougie éteinte + quêtes restantes)
{
  const user = { studentName: 'Kouassi', userAccount: { gradeLevel: 'superieur_lmd' } };
  const recent = [];
  const seenTitles = new Set();
  const seenBodies = new Set();
  const waves = [
    { date: '2026-12-16', vague: 'matin', id: REMINDER_WAVES.matin.id, hour: '12:30' },
    { date: '2026-12-16', vague: 'soir', id: REMINDER_WAVES.soir.id, hour: '18:00' },
    { date: '2026-12-16', vague: 'urgence', id: REMINDER_WAVES.urgence.id, hour: '20:45' },
    { date: '2026-12-17', vague: 'matin', id: REMINDER_WAVES.matin.id, hour: '12:30' },
    { date: '2026-12-17', vague: 'soir', id: REMINDER_WAVES.soir.id, hour: '18:00' },
    { date: '2026-12-17', vague: 'urgence', id: REMINDER_WAVES.urgence.id, hour: '20:45' },
  ];
  for (const w of waves) {
    const alert = {
      kind: 'rappel',
      situation: SITUATIONS.RAPPEL,
      sessionId: w.id,
      date: w.date,
      etudiant: true,
      vague: w.vague,
      progression: { bougieAllumee: false, serieBougie: 0, quetesFaites: 0, quetesAttendues: 2, quetesRestantes: 2, vague: w.vague },
    };
    const ctx = buildStudentContext(user, alert, new Date(`${w.date}T${w.hour}:00Z`));
    const msg = fallbackMessage(ctx, `${w.id}|${w.date}|rappel`, recent);
    assert.ok(!seenTitles.has(msg.title), `Titre répété : ${msg.title}`);
    assert.ok(!seenBodies.has(msg.body), `Message répété : ${msg.body}`);
    assert.ok(etudiantMessageOk(`${msg.title} ${msg.body}`), `Message étudiant invalide : ${msg.title} | ${msg.body}`);
    seenTitles.add(msg.title);
    seenBodies.add(msg.body);
    recent.unshift(msg.title, msg.body);
  }
}

// 3. Bougie déjà allumée + quête restante : jamais « bougie éteinte », et 100 % compatible étudiant
{
  const user = { studentName: 'Aya', userAccount: { gradeLevel: 'superieur_bts' } };
  const recent = [];
  for (const vague of ['matin', 'soir', 'urgence']) {
    const alert = {
      kind: 'rappel',
      situation: SITUATIONS.RAPPEL,
      sessionId: REMINDER_WAVES[vague].id,
      date: '2026-12-16',
      etudiant: true,
      vague,
      progression: { bougieAllumee: true, serieBougie: 5, quetesFaites: 1, quetesAttendues: 2, quetesRestantes: 1, vague },
    };
    const ctx = buildStudentContext(user, alert, new Date('2026-12-16T18:00:00Z'));
    const msg = fallbackMessage(ctx, `quest-${vague}`, recent);
    assert.ok(!/bougie.*éteinte|toujours éteinte|sans flamme/i.test(`${msg.title} ${msg.body}`), `Faux message bougie éteinte : ${msg.body}`);
    assert.ok(etudiantMessageOk(`${msg.title} ${msg.body}`), `Message étudiant quête invalide : ${msg.title} | ${msg.body}`);
    const prompt = buildKonanPrompt(ctx, { angle: 'défi', recent });
    assert.ok(prompt.includes('DÉJÀ allumée'), 'Le prompt IA doit préciser que la bougie est déjà allumée');
    recent.unshift(msg.title, msg.body);
  }
}

// 4. Vague urgence avec série >= 2 : rappelle la série en danger
{
  const user = { studentName: 'Boni', userAccount: { gradeLevel: 'terminale_c' } };
  const alert = {
    kind: 'rappel',
    situation: SITUATIONS.RAPPEL,
    sessionId: REMINDER_WAVES.urgence.id,
    date: '2026-12-16',
    vague: 'urgence',
    progression: { bougieAllumee: false, serieBougie: 7, quetesFaites: 0, quetesAttendues: 2, quetesRestantes: 2, vague: 'urgence' },
  };
  const ctx = buildStudentContext(user, alert, new Date('2026-12-16T20:45:00Z'));
  const msg = fallbackMessage(ctx, 'streak-test', []);
  assert.ok(msg.body.includes('7'), `La série de 7 jours doit apparaître : ${msg.body}`);
  const prompt = buildKonanPrompt(ctx, { angle: 'faux drame', recent: [] });
  assert.ok(prompt.includes('DERNIÈRE CHANCE DU SOIR'), 'Le prompt doit indiquer la vague urgence');
  assert.ok(prompt.includes('7 jours'), 'Le prompt doit indiquer la série en danger');
}

// 5. Validation push-sync + prolongation autonome nextWeekEnvelope pour les 3 vagues
{
  for (const vague of ['matin', 'soir', 'urgence']) {
    const waveId = REMINDER_WAVES[vague].id;
    const cleaned = cleanEnvelope(
      {
        v: 3,
        kind: 'rappel',
        situation: SITUATIONS.RAPPEL,
        sendAt: WEEKDAY_MS + 3600_000,
        sessionId: waveId,
        date: '2026-12-16',
        vague,
        etudiant: true,
      },
      'uid123',
      WEEKDAY_MS,
    );
    assert.ok(cleaned, `Enveloppe refusée pour vague ${vague}`);
    assert.equal(cleaned.vague, vague);
    assert.equal(waveOfAlert(cleaned), vague);

    const docId = `uid123_${waveId}_20261216_rappel`;
    const next = nextWeekEnvelope(docId, cleaned, { lastPlanAt: WEEKDAY_MS - 8 * 86400_000 }, WEEKDAY_MS);
    assert.ok(next, `Prolongation autonome manquante pour ${vague}`);
    assert.equal(next.id, `uid123_${waveId}_20261223_rappel`);
    assert.equal(next.data.vague, vague);
    assert.equal(next.data.date, '2026-12-23');
  }
}

console.log('OK: tous les tests notifications bougie + quêtes multi-vagues ont réussi !');
