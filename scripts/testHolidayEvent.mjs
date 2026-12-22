/**
 * Tests de l'Événement Fêtes (logique serveur, api/_holidayEvent.js) — refonte 2026-12-21.
 * Exécution : node scripts/testHolidayEvent.mjs
 */
import assert from 'node:assert/strict';
import {
  applyAnswer, applyEquip, applyLoginClaim, applyPathClaim, applyPurchase, applyQuestClaim, COSMETICS, normalizeCosmetics, PATH_REWARDS, slotOf,
  HEART_MS, heartsFullAtOf, allQuestsDone, BONUS_MAX_PER_DAY, publicView, LANTERNS_FOR_FRAME, LOGIN_REWARDS, MAX_HEARTS, MIN_ANSWER_GAP_MS, normalizeState, phaseOf, questsOfDay, SHOP,
} from '../api/_holidayRules.js';
import { __test as cronTest } from '../api/cron-notifications.js';
const { holidayHeartsPlan } = cronTest;
import { fallbackMessage, SITUATIONS } from '../api/_konanVoice.js';

const T0 = Date.UTC(2026, 11, 22, 10, 0, 0);
const gap = MIN_ANSWER_GAP_MS + 1;
let ok = 0;
const test = (name, fn) => { fn(); ok += 1; console.log(`✓ ${name}`); };

const answer = (s, correct, cat, at, retry = false) => {
  const r = applyAnswer(s, { correct, cat, retry }, at);
  assert.ok(!r.error, `réponse refusée : ${r.error}`);
  return r;
};

test('phases des 4 dates clés (du 22/12 au 05/01 inclus, fondateur 2026-12-22)', () => {
  assert.equal(phaseOf('2026-12-21'), 'post_event');
  assert.equal(phaseOf('2026-12-22'), 'winter_holiday');
  assert.equal(phaseOf('2026-12-25'), 'christmas');
  assert.equal(phaseOf('2026-12-31'), 'new_year');
  assert.equal(phaseOf('2027-01-01'), 'new_year');
  assert.equal(phaseOf('2027-01-05'), 'winter_holiday');
  assert.equal(phaseOf('2027-01-06'), 'post_event');
});

test('quêtes spéciales seulement le 25/12 et le 01/01', () => {
  assert.ok(questsOfDay('2026-12-25').some((q) => q.id === 'xmas_5'));
  assert.ok(!questsOfDay('2026-12-24').some((q) => q.id === 'xmas_5'));
  assert.ok(questsOfDay('2027-01-01').some((q) => q.id === 'ny_5'));
  assert.ok(!questsOfDay('2026-12-31').some((q) => q.id === 'ny_5'));
});

test('Bonne → Mauvaise → Bonne = 2/4 en PC et −1 vie (aucune remise à zéro)', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  s = answer(s, true, 'pc', T0).state;
  const wrong = answer(s, false, 'pc', T0 + gap);
  assert.equal(wrong.outcome.heartLost, true);
  s = answer(wrong.state, true, 'pc', T0 + 2 * gap).state;
  assert.equal(s.progress.pc_4, 2);
  assert.equal(s.progress.any_10, 2);
  assert.equal(s.hearts, MAX_HEARTS - 1);
});

test('0 vie bloque les questions de l\'événement', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  for (let i = 0; i < MAX_HEARTS; i++) s = answer(s, false, 'maths', T0 + i * gap).state;
  assert.equal(s.hearts, 0);
  assert.equal(applyAnswer(s, { correct: true, cat: 'maths' }, T0 + 10 * gap).error, 'NO_HEARTS');
});

test('+1 vie toutes les 30 min, 5/5 le lendemain', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  s = answer(s, false, 'maths', T0).state;
  s = answer(s, false, 'maths', T0 + gap).state;
  assert.equal(normalizeState(s, '2026-12-22', T0 + HEART_MS - 1).hearts, 3);
  assert.equal(normalizeState(s, '2026-12-22', T0 + HEART_MS + 1).hearts, 4);
  assert.equal(normalizeState(s, '2026-12-22', T0 + 2 * HEART_MS + 1).hearts, 5);
  const next = normalizeState(s, '2026-12-23', T0 + 60_000);
  assert.equal(next.hearts, MAX_HEARTS);
  assert.deepEqual(next.progress, {});
});

test('2e chance : la vie est perdue, la question retentée et réussie compte +1', () => {
  let s = { ...normalizeState(null, '2026-12-22', T0), chances: 1 };
  const wrong = answer(s, false, 'maths', T0);
  assert.equal(wrong.outcome.canRetry, true);
  assert.equal(wrong.state.hearts, MAX_HEARTS - 1);
  const retry = answer(wrong.state, true, 'maths', T0 + gap, true);
  assert.equal(retry.state.chances, 0);
  assert.equal(retry.state.progress.maths_5, 1);
  assert.equal(retry.state.hearts, MAX_HEARTS - 1, 'la 2e chance ne protège jamais les vies');
  // Sans erreur préalable, pas de 2e chance possible
  s = { ...normalizeState(null, '2026-12-22', T0), chances: 1 };
  assert.equal(applyAnswer(s, { correct: true, cat: 'maths', retry: true }, T0).error, 'NO_RETRY');
});

test('réponses trop rapides refusées', () => {
  const s = answer(normalizeState(null, '2026-12-22', T0), true, 'maths', T0).state;
  assert.equal(applyAnswer(s, { correct: true, cat: 'maths' }, T0 + 100).error, 'TOO_FAST');
});

test('boost ×2 : double la progression des quêtes', () => {
  const bought = applyPurchase(normalizeState(null, '2026-12-22', T0), 'quest_boost', 500, [], T0);
  const s = answer(bought.state, true, 'maths', T0 + gap).state;
  assert.equal(s.progress.maths_5, 2);
});

test('quête finie → réclamée une seule fois ; lanterne du jour allumée', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  for (let i = 0; i < 19; i++) s = answer(s, true, 'other', T0 + i * gap).state;
  assert.deepEqual(s.lanterns, [], '20 bonnes réponses pour la lanterne (fondateur 2026-12-22)');
  s = answer(s, true, 'other', T0 + 19 * gap).state;
  assert.deepEqual(s.lanterns, ['2026-12-22']);
  const c = applyQuestClaim(s, 'any_10');
  assert.equal(c.coins, 120);
  assert.equal(applyQuestClaim(c.state, 'any_10').error, 'ALREADY_CLAIMED');
  assert.equal(applyQuestClaim(s, 'maths_5').error, 'NOT_DONE');
});

test('quêtes difficiles (8 maths, 6 PC, 20 toutes, 10 à Noël) puis 1 pièce bonus par bonne réponse, 100 par jour', () => {
  assert.deepEqual(questsOfDay('2026-12-25').map((q) => [q.id, q.target]), [['maths_5', 8], ['pc_4', 6], ['any_10', 20], ['xmas_5', 10]]);
  let s = normalizeState(null, '2026-12-22', T0);
  let t = T0;
  const step = (correct, cat) => { t += gap; const r = answer(s, correct, cat, t); s = r.state; return r.outcome; };
  // Tant qu'une quête n'est pas finie : aucune pièce bonus
  for (let i = 0; i < 8; i++) assert.equal(step(true, 'maths').bonusCoins, 0);
  for (let i = 0; i < 6; i++) assert.equal(step(true, 'pc').bonusCoins, 0);
  for (let i = 0; i < 5; i++) assert.equal(step(true, 'other').bonusCoins, 0);
  assert.equal(allQuestsDone(s), false);
  assert.equal(step(true, 'other').bonusCoins, 0, 'la réponse qui finit la dernière quête ne donne pas de bonus');
  assert.equal(allQuestsDone(s), true);
  // Ensuite : 1 pièce par bonne réponse, rien pour une erreur
  assert.equal(step(true, 'other').bonusCoins, 1);
  assert.equal(step(false, 'other').bonusCoins, undefined);
  s = { ...s, hearts: MAX_HEARTS };
  for (let i = 0; i < 120; i++) step(true, 'maths');
  assert.equal(s.bonusToday, BONUS_MAX_PER_DAY);
  assert.equal(step(true, 'maths').bonusCoins, 0);
  assert.equal(publicView(s, { day: '2026-12-22', gold: 0, frames: normalizeCosmetics(null), nowMs: t, preview: false }).bonus.active, true);
  // Lendemain : remis à zéro
  const next = normalizeState(s, '2026-12-23', t + 60_000);
  assert.equal(next.bonusToday, 0);
  assert.equal(allQuestsDone(next), false);
});

test('bonus : une classe sans Physique-Chimie n’est pas bloquée par la quête PC', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  let t = T0;
  const step = (cat) => { t += gap; const r = answer(s, true, cat, t); s = r.state; return r.outcome; };
  for (let i = 0; i < 8; i++) step('maths');
  for (let i = 0; i < 12; i++) step('other');
  assert.equal(allQuestsDone(s), true, 'aucune question de PC reçue : la quête PC ne compte pas');
  assert.equal(step('other').bonusCoins, 1);
  // Dès qu'une question de PC sort, la quête PC redevient nécessaire
  assert.equal(step('pc').bonusCoins, 0);
  assert.equal(allQuestsDone(s), false);
});

test('cadeaux J1 → J7 croissants, un par jour, jours manqués sans pénalité', () => {
  for (let i = 1; i < LOGIN_REWARDS.length; i++) assert.ok(LOGIN_REWARDS[i] > LOGIN_REWARDS[i - 1]);
  let s = normalizeState(null, '2026-12-22', T0);
  const j1 = applyLoginClaim(s);
  assert.equal(j1.coins, 30);
  assert.equal(applyLoginClaim(j1.state).error, 'ALREADY_CLAIMED');
  s = normalizeState(j1.state, '2026-12-27', T0); // 4 jours manqués
  assert.equal(applyLoginClaim(s).coins, 50);
});

test('boutique : Pièces KONAN uniquement, pas de bouclier de bougie, cadres une fois', () => {
  assert.ok(!Object.keys(SHOP).some((k) => /bougie|candle|streak/i.test(k)));
  assert.equal(SHOP.heart_1.price, 40);
  assert.equal(SHOP.heart_full.price, 150);
  const s = normalizeState(null, '2026-12-22', T0);
  assert.equal(applyPurchase(s, 'heart_1', 500, [], T0).error, 'HEARTS_FULL');
  assert.equal(applyPurchase(s, 'frame_occult', 1999, [], T0).error, 'NOT_ENOUGH_GOLD');
  assert.equal(applyPurchase(s, 'frame_occult', 2000, [], T0).cosmetic, 'frame_occult');
  assert.equal(applyPurchase(s, 'frame_occult', 2500, ['frame_occult'], T0).error, 'ALREADY_OWNED');
  // Nouveautés du 2026-12-21 : cadre Nouvel An, titres et fond achetables une seule fois
  assert.equal(applyPurchase(s, 'frame_newyear', 999, [], T0).error, 'NOT_ENOUGH_GOLD');
  assert.equal(applyPurchase(s, 'frame_newyear', 1000, [], T0).cosmetic, 'frame_newyear');
  assert.equal(applyPurchase(s, 'title_esprit', 300, [], T0).cosmetic, 'title_esprit');
  assert.equal(applyPurchase(s, 'title_star', 300, ['title_star'], T0).error, 'ALREADY_OWNED');
  assert.equal(applyPurchase(s, 'bg_feux', 500, [], T0).cosmetic, 'bg_feux');
  assert.equal(applyPurchase(s, 'bg_nuit', 500, [], T0).cosmetic, 'bg_nuit'); // fondateur : payant
  // Tous les titres à 300 ; les récompenses du chemin ne s'achètent jamais
  assert.ok(Object.entries(SHOP).filter(([k]) => k.startsWith('title_')).every(([, v]) => v.price === 300));
  assert.ok(!SHOP.frame_christmas && !SHOP.title_lumiere);
});

test(`chemin : ${LANTERNS_FOR_FRAME} lanternes = cadre + titre offerts, une fois`, () => {
  const s = { ...normalizeState(null, '2026-12-28', T0), lanterns: ['a', 'b', 'c', 'd', 'e', 'f'] };
  assert.equal(applyPathClaim(s, []).error, 'NOT_DONE');
  const full = { ...s, lanterns: [...s.lanterns, 'g'] };
  const r = applyPathClaim(full, []);
  assert.equal(r.frame, 'frame_christmas');
  assert.deepEqual(r.rewards, PATH_REWARDS);
  assert.equal(applyPathClaim(full, ['frame_christmas']).error, 'ALREADY_CLAIMED');
});

test('porter : seulement ce qu’on possède, dans le bon emplacement', () => {
  const c = normalizeCosmetics({ owned: ['frame_occult', 'title_esprit', 'bg_feux', 'inconnu'], equipped: 'title_esprit', title: 'title_esprit', background: 'bg_nuit' });
  assert.deepEqual(c.owned, ['frame_occult', 'title_esprit', 'bg_feux']);
  assert.equal(c.equipped, null); // un titre n'est pas un cadre
  assert.equal(c.title, 'title_esprit');
  assert.equal(c.background, null); // pas possédé
  assert.equal(applyEquip(c, 'background', 'bg_feux').cosmetics.background, 'bg_feux');
  assert.equal(applyEquip(c, 'title', 'title_star').error, 'NOT_OWNED');
  assert.equal(applyEquip(c, 'equipped', 'title_esprit').error, 'NOT_OWNED');
  assert.equal(applyEquip(c, 'title', null).cosmetics.title, null);
  assert.equal(applyEquip(c, 'chapeau', null).error, 'BAD_SLOT');
  assert.deepEqual(COSMETICS.map(slotOf).filter((x) => !x), []);
});

test('notifications de fête (25/12 et 01/01)', () => {
  const base = { situation: SITUATIONS.RAPPEL, prenom: 'Élève', etudiant: true, historique: {}, moment: 'matin' };
  const xmas = fallbackMessage({ ...base, feteDuJour: 'noel' }, 'a');
  assert.match(`${xmas.title} ${xmas.body}`, /No[eë]l/i);
  const ny = fallbackMessage({ ...base, feteDuJour: 'nouvel_an' }, 'a');
  assert.match(`${ny.title} ${ny.body}`, /2027/);
});

test('heure des vies pleines (notification) : jamais si pleines ou après minuit', () => {
  let s = normalizeState(null, '2026-12-22', T0);
  assert.equal(heartsFullAtOf(s, T0), null);
  s = answer(s, false, 'maths', T0 + gap).state; // 4/5 à 10 h
  assert.equal(heartsFullAtOf(s, T0 + gap), T0 + gap + HEART_MS);
  s = answer(s, false, 'maths', T0 + 2 * gap).state; // 3/5 : la recharge part de la 1re erreur
  assert.equal(heartsFullAtOf(s, T0 + 2 * gap), T0 + gap + 2 * HEART_MS);
  const late = normalizeState({ day: '2026-12-22', hearts: 0, heartAt: Date.UTC(2026, 11, 22, 22, 30) }, '2026-12-22', Date.UTC(2026, 11, 22, 22, 30));
  assert.equal(heartsFullAtOf(late, Date.UTC(2026, 11, 22, 22, 30)), null); // minuit remet 5/5 avant
});

test('notification des vies : une par jour, jamais la nuit (reportée à 7 h)', () => {
  const at = Date.UTC(2026, 11, 22, 15, 0);
  assert.equal(holidayHeartsPlan({ heartsFullAt: at + 60000 }, 'Africa/Abidjan', at).action, 'wait');
  assert.deepEqual(holidayHeartsPlan({ heartsFullAt: at - 60000 }, 'Africa/Abidjan', at), { action: 'send', day: '2026-12-22' });
  assert.equal(holidayHeartsPlan({ heartsFullAt: at - 60000, heartsNotifiedDay: '2026-12-22' }, 'Africa/Abidjan', at).action, 'drop');
  assert.equal(holidayHeartsPlan({ heartsFullAt: at - 45 * 60000 }, 'Africa/Abidjan', at).action, 'drop');
  const night = Date.UTC(2026, 11, 22, 23, 10);
  assert.deepEqual(holidayHeartsPlan({ heartsFullAt: night - 60000 }, 'Africa/Abidjan', night), { action: 'defer', at: Date.UTC(2026, 11, 23, 7, 0) });
});

test('vœux des Fêtes : 25/12 et 01/01 seulement, de 9 h à 21 h, jamais la nuit chez l’élève', () => {
  const { holidayGreetingNow, greetingHourOk } = cronTest;
  assert.equal(holidayGreetingNow(Date.UTC(2026, 11, 24, 12)), null);
  assert.equal(holidayGreetingNow(Date.UTC(2026, 11, 25, 8, 59)), null);
  const xmas = holidayGreetingNow(Date.UTC(2026, 11, 25, 9, 0));
  assert.equal(xmas.day, '2026-12-25');
  assert.match(xmas.title, /Noël/);
  assert.match(xmas.body, /150 Pièces KONAN/);
  assert.equal(holidayGreetingNow(Date.UTC(2026, 11, 25, 21, 0)), null);
  const ny = holidayGreetingNow(Date.UTC(2027, 0, 1, 10));
  assert.equal(ny.day, '2027-01-01');
  assert.match(ny.title, /2027/);
  assert.equal(holidayGreetingNow(Date.UTC(2027, 0, 2, 10)), null);
  assert.equal(greetingHourOk('Africa/Abidjan', Date.UTC(2026, 11, 25, 9)), true);
  assert.equal(greetingHourOk('Europe/Paris', Date.UTC(2026, 11, 25, 9)), true); // 10 h
  assert.equal(greetingHourOk('America/Montreal', Date.UTC(2026, 11, 25, 9)), false); // 4 h du matin
  assert.equal(greetingHourOk(undefined, Date.UTC(2026, 11, 25, 9)), true);
});

console.log(`\n${ok} tests réussis.`);
