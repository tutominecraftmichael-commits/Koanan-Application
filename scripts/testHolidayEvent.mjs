/**
 * Tests unitaires complets pour l'Événement Fêtes / Noël (21 déc. 2026 → 4 janv. 2027).
 * Exécution : npx --yes tsx scripts/testHolidayEvent.mjs
 */
import assert from 'node:assert/strict';
import {
  formatKonanCoins,
  HOLIDAY_LOGIN_REWARDS,
  HOLIDAY_SHOP_ITEMS,
  MAX_HOLIDAY_HEARTS,
} from '../src/components/konan-holiday-event/eventConfig.ts';
import {
  getHolidayPhase,
  getHolidayThemeConfig,
} from '../src/components/konan-holiday-event/eventDateTheme.ts';
import {
  applyHolidayAnswer,
  claimHolidayQuest,
  claimTodayLoginReward,
  createInitialHolidayState,
  equipHolidayFrame,
  getActiveHolidayQuests,
  purchaseHolidayItem,
  syncHolidayHearts,
} from '../src/components/konan-holiday-event/eventState.ts';
import {
  buildStudentContext,
  etudiantMessageOk,
  fallbackMessage,
  SITUATIONS,
} from '../api/_konanVoice.js';

// 1. Les 4 phases de date
assert.equal(getHolidayPhase('2026-12-21'), 'winter_holiday');
assert.equal(getHolidayPhase('2026-12-24'), 'winter_holiday');
assert.equal(getHolidayPhase('2026-12-25'), 'christmas');
assert.equal(getHolidayPhase('2026-12-28'), 'winter_holiday');
assert.equal(getHolidayPhase('2026-12-31'), 'new_year');
assert.equal(getHolidayPhase('2027-01-01'), 'new_year');
assert.equal(getHolidayPhase('2027-01-04'), 'winter_holiday');
assert.equal(getHolidayPhase('2027-01-05'), 'post_event');
assert.equal(getHolidayThemeConfig('2027-01-05').isActive, false);
assert.equal(getHolidayThemeConfig('2026-12-25').particles, 'snow');
assert.equal(getHolidayThemeConfig('2027-01-01').particles, 'confetti');

// 2. Quête Physique-Chimie : Bonne → Mauvaise → Bonne = 2/4 (jamais 0/4) et -1 vie
{
  let st = createInitialHolidayState('2026-12-21');
  const t0 = Date.parse('2026-12-21T14:00:00Z');
  const r1 = applyHolidayAnswer(st, { subjectId: 'physique_chimie', isCorrect: true, nowMs: t0, todayYmd: '2026-12-21' });
  st = r1.nextState;
  assert.equal(st.questProgress.q_pc_4, 1);
  assert.equal(st.hearts, 5);

  const r2 = applyHolidayAnswer(st, { subjectId: 'physique_chimie', isCorrect: false, nowMs: t0 + 1000, todayYmd: '2026-12-21' });
  st = r2.nextState;
  assert.equal(st.questProgress.q_pc_4, 1, 'Une erreur ne doit JAMAIS remettre la quête à 0');
  assert.equal(st.hearts, 4, 'Une erreur doit retirer 1 vie');
  assert.equal(r2.shieldConsumed, false);

  const r3 = applyHolidayAnswer(st, { subjectId: 'physique_chimie', isCorrect: true, nowMs: t0 + 2000, todayYmd: '2026-12-21' });
  st = r3.nextState;
  assert.equal(st.questProgress.q_pc_4, 2);
  assert.equal(st.hearts, 4);

  // 3. Bouclier de quête actif : mauvaise réponse consomme le bouclier, compte +1 sur la quête, ET retire -1 vie
  const bought = purchaseHolidayItem(st, 'quest_shield', 200, t0 + 3000, '2026-12-21');
  assert.equal(bought.ok, true);
  assert.equal(bought.nextCoins, 130);
  st = bought.nextState;
  assert.equal(st.questShields, 1);

  const r4 = applyHolidayAnswer(st, { subjectId: 'physique_chimie', isCorrect: false, nowMs: t0 + 4000, todayYmd: '2026-12-21' });
  st = r4.nextState;
  assert.equal(r4.shieldConsumed, true);
  assert.equal(st.questShields, 0);
  assert.equal(st.questProgress.q_pc_4, 3, 'Le bouclier doit compter +1 sur la quête malgré l’erreur');
  assert.equal(st.hearts, 3, 'Le bouclier ne protège JAMAIS les vies (-1 vie quand même)');

  // Recharge automatique +1 vie après 30 min, et 5/5 à minuit
  const after30 = syncHolidayHearts(st, t0 + 30 * 60_000 + 5000, '2026-12-21');
  assert.equal(after30.hearts, 4);
  const nextMidnight = syncHolidayHearts(after30, Date.parse('2026-12-22T00:05:00Z'), '2026-12-22');
  assert.equal(nextMidnight.hearts, MAX_HOLIDAY_HEARTS);

  // Complète et réclame la quête PC (4/4 → +70 Pièces KONAN)
  const r5 = applyHolidayAnswer(st, { subjectId: 'physique_chimie', isCorrect: true, nowMs: t0 + 5000, todayYmd: '2026-12-21' });
  st = r5.nextState;
  assert.equal(st.questProgress.q_pc_4, 4);
  const claimed = claimHolidayQuest(st, 'q_pc_4', '2026-12-21');
  assert.equal(claimed.ok, true);
  assert.equal(claimed.coinsAwarded, 70);
}

// 4. Aucun bouclier de bougie, devise exacte, J1→J7 strictement croissants
{
  assert.ok(!HOLIDAY_SHOP_ITEMS.some((i) => /bougie|candle/i.test(`${i.id} ${i.title} ${i.description}`)), 'Aucun bouclier de bougie autorisé');
  assert.equal(formatKonanCoins(1), '1 Pièce KONAN');
  assert.equal(formatKonanCoins(250), '250 Pièces KONAN');
  for (let i = 1; i < HOLIDAY_LOGIN_REWARDS.length; i++) {
    assert.ok(HOLIDAY_LOGIN_REWARDS[i].coins > HOLIDAY_LOGIN_REWARDS[i - 1].coins, `J${i + 1} doit dépasser J${i}`);
  }

  let st = createInitialHolidayState('2026-12-21');
  const c1 = claimTodayLoginReward(st, '2026-12-21');
  assert.equal(c1.ok, true);
  assert.equal(c1.coinsAwarded, 30);
  // Même jour : pas de double réclamation
  assert.equal(claimTodayLoginReward(c1.nextState, '2026-12-21').ok, false);
  // 3 jours plus tard (jour manqué non puni) : avance au Jour 2 (50)
  const c2 = claimTodayLoginReward(c1.nextState, '2026-12-24');
  assert.equal(c2.ok, true);
  assert.equal(c2.day, 2);
  assert.equal(c2.coinsAwarded, 50);
}

// 5. Quêtes spéciales 25/12 et 01/01 + achat & conservation des cadres animés
{
  assert.ok(getActiveHolidayQuests('2026-12-25').some((q) => q.id === 'q_xmas_5'));
  assert.ok(!getActiveHolidayQuests('2026-12-21').some((q) => q.id === 'q_xmas_5'));
  assert.ok(getActiveHolidayQuests('2027-01-01').some((q) => q.id === 'q_ny_5'));

  let st = createInitialHolidayState('2026-12-25');
  const buyJjk = purchaseHolidayItem(st, 'frame_jjk', 400, Date.parse('2026-12-25T10:00:00Z'), '2026-12-25');
  assert.equal(buyJjk.ok, true);
  assert.equal(buyJjk.nextCoins, 100);
  st = buyJjk.nextState;
  assert.ok(st.ownedFrames.includes('frame_jjk'));
  assert.equal(st.equippedFrame, 'frame_jjk');
  // Après le 4 janvier, le cadre reste acquis et équipable
  const afterEvent = syncHolidayHearts(st, Date.parse('2027-01-10T10:00:00Z'), '2027-01-10');
  assert.ok(afterEvent.ownedFrames.includes('frame_jjk'));
  assert.equal(equipHolidayFrame(afterEvent, null).equippedFrame, null);
  assert.equal(equipHolidayFrame(afterEvent, 'frame_jjk').equippedFrame, 'frame_jjk');
}

// 6. Notifications dédiées 25/12 et 01/01 (compatibles étudiant)
{
  const user = { studentName: 'Kouassi', userAccount: { gradeLevel: 'superieur_lmd' } };
  const xmasCtx = buildStudentContext(user, { kind: 'rappel', situation: SITUATIONS.RAPPEL, sessionId: 'rappel-libre', etudiant: true }, new Date('2026-12-25T10:00:00Z'));
  const xmasMsg = fallbackMessage(xmasCtx, 'xmas', []);
  assert.ok(/Noël/i.test(`${xmasMsg.title} ${xmasMsg.body}`));
  assert.ok(etudiantMessageOk(`${xmasMsg.title} ${xmasMsg.body}`));

  const nyCtx = buildStudentContext(user, { kind: 'rappel', situation: SITUATIONS.RAPPEL, sessionId: 'rappel-libre', etudiant: true }, new Date('2027-01-01T10:00:00Z'));
  const nyMsg = fallbackMessage(nyCtx, 'ny', []);
  assert.ok(/2027|année/i.test(`${nyMsg.title} ${nyMsg.body}`));
  assert.ok(etudiantMessageOk(`${nyMsg.title} ${nyMsg.body}`));
}

console.log('OK: tous les tests de l’Événement Fêtes / Noël (21/12 → 04/01) ont réussi !');
