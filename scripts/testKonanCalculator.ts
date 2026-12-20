/**
 * Suite de tests automatisés — Calculatrice KONAN (moteur AST, fractions exactes, erreurs humaines, détection QCM).
 */
import assert from 'node:assert/strict';
import {
  backspaceDoc,
  createEmptyDocument,
  evaluateDocument,
  insertComma,
  insertConstant,
  insertDigit,
  insertFraction,
  insertFunction,
  insertOperator,
  insertParen,
  insertPostfix,
  insertPower,
  insertSmartParen,
  insertSqrt,
  moveCursor,
  type CalcDocument,
} from '../src/components/konan-calculator/mathEngine';
import { shouldShowCalculator } from '../src/components/konan-calculator/shouldShowCalculator';
import {
  CALC_INTRO_SEEN_KEY,
  __resetIntroMemoryForTests,
  hasSeenCalculatorIntro,
  markCalculatorIntroSeen,
} from '../src/components/konan-calculator/soundEngine';
import { loadAllCurriculum, getCurriculumChapters } from '../src/lib/curriculum/curriculumRegistry';

function typeDigits(doc: CalcDocument, str: string): CalcDocument {
  let d = doc;
  for (const ch of str) {
    if (ch === ',') d = insertComma(d);
    else d = insertDigit(d, ch);
  }
  return d;
}

console.log('1) Calculs de référence obligatoires...');

// a) 2 + 2 -> 4
{
  let d = createEmptyDocument();
  d = insertDigit(d, '2');
  d = insertOperator(d, '+');
  d = insertDigit(d, '2');
  const r = evaluateDocument(d, { angleUnit: 'DEG' });
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.decimalText, '4');
}

// b) En mode DEG : cos(60°) + 3/4 (avec vraie fraction empilée) -> 5/4 et 1,25
{
  let d = createEmptyDocument();
  d = insertFunction(d, 'cos');
  d = typeDigits(d, '60');
  d = insertPostfix(d, '°');
  d = moveCursor(d, 1); // sort de cos(...)
  d = insertOperator(d, '+');
  d = insertDigit(d, '3');
  d = insertFraction(d); // absorbe 3 au numérateur, place le curseur au dénominateur !
  d = insertDigit(d, '4');
  const r = evaluateDocument(d, { angleUnit: 'DEG' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.hasNonIntegerFraction, true);
    assert.equal(r.fractionText, '5/4');
    assert.equal(r.decimalText, '1,25');
  }
}

// c) √(16) -> 4, 5! -> 120, 2(3+5) -> 16
{
  let d1 = insertSqrt(createEmptyDocument());
  d1 = typeDigits(d1, '16');
  const r1 = evaluateDocument(d1, { angleUnit: 'DEG' });
  assert.equal(r1.ok && r1.decimalText, '4');

  let d2 = insertDigit(createEmptyDocument(), '5');
  d2 = insertPostfix(d2, '!');
  const r2 = evaluateDocument(d2, { angleUnit: 'DEG' });
  assert.equal(r2.ok && r2.decimalText, '120');

  let d3 = insertDigit(createEmptyDocument(), '2');
  d3 = insertSmartParen(d3); // '('
  d3 = insertDigit(d3, '3');
  d3 = insertOperator(d3, '+');
  d3 = insertDigit(d3, '5');
  d3 = insertSmartParen(d3); // ')'
  const r3 = evaluateDocument(d3, { angleUnit: 'DEG' });
  assert.equal(r3.ok && r3.decimalText, '16');
}

// d) Fractions imbriquées : (1/2) / (3/4) -> 2/3, et 0,1 + 0,2 -> 0,3 (sans bruit flottant)
{
  let d = insertFraction(createEmptyDocument()); // fraction principale, curseur dans num
  d = insertDigit(d, '1');
  d = insertFraction(d); // fraction 1/2 au numérateur
  d = insertDigit(d, '2');
  d = moveCursor(d, 1); // sort de 1/2 -> fin du numérateur principal
  d = moveCursor(d, 1); // descend au dénominateur principal
  d = insertDigit(d, '3');
  d = insertFraction(d); // fraction 3/4 au dénominateur
  d = insertDigit(d, '4');
  const r = evaluateDocument(d, { angleUnit: 'DEG' });
  assert.equal(r.ok && r.fractionText, '2/3');

  let dDec = typeDigits(createEmptyDocument(), '0,1');
  dDec = insertOperator(dDec, '+');
  dDec = typeDigits(dDec, '0,2');
  const rDec = evaluateDocument(dDec, { angleUnit: 'DEG' });
  assert.equal(rDec.ok && rDec.decimalText, '0,3');
  assert.equal(rDec.ok && rDec.fractionText, '3/10');
}

// e) Puissances, constantes et mode RAD
{
  let d = insertDigit(createEmptyDocument(), '3');
  d = insertPower(d, true); // 3²
  d = insertOperator(d, '+');
  d = insertDigit(d, '4');
  d = insertPower(d, true); // 4²
  const r = evaluateDocument(d, { angleUnit: 'DEG' });
  assert.equal(r.ok && r.decimalText, '25');

  let dRad = insertFunction(createEmptyDocument(), 'cos');
  dRad = insertConstant(dRad, 'pi');
  const rRad = evaluateDocument(dRad, { angleUnit: 'RAD' });
  assert.equal(rRad.ok && rRad.decimalText, '−1');
}

// f) Effacement intelligent (⌫)
{
  let d = insertDigit(createEmptyDocument(), '7');
  d = insertFraction(d); // 7 / □
  d = backspaceDoc(d);   // remonte à la fin du numérateur (après 7)
  d = backspaceDoc(d);   // efface 7 -> □ / □
  d = backspaceDoc(d);   // défait la fraction vide !
  assert.equal(d.root.nodes.length, 0);
}

console.log('   OK (tous les calculs exacts, fractions imbriquées, trigonométrie et ⌫ validés)');

console.log('2) Messages d’erreur clairs en français...');
{
  // Division par zéro
  let dZero = insertDigit(createEmptyDocument(), '8');
  dZero = insertOperator(dZero, '÷');
  dZero = insertDigit(dZero, '0');
  const rZero = evaluateDocument(dZero, { angleUnit: 'DEG' });
  assert.equal(rZero.ok, false);
  if (!rZero.ok) assert.equal(rZero.error, 'Division par zéro impossible');

  // Racine d'un nombre négatif
  let dNeg = insertSqrt(createEmptyDocument());
  dNeg = insertOperator(dNeg, '-');
  dNeg = insertDigit(dNeg, '9');
  const rNeg = evaluateDocument(dNeg, { angleUnit: 'DEG' });
  assert.equal(rNeg.ok, false);
  if (!rNeg.ok) assert.equal(rNeg.error, "Racine d'un nombre négatif");

  // Parenthèse manquante (mode strict sur =)
  let dPar = insertParen(createEmptyDocument(), '(');
  dPar = insertDigit(dPar, '2');
  dPar = insertOperator(dPar, '+');
  dPar = insertDigit(dPar, '3');
  const rPreview = evaluateDocument(dPar, { angleUnit: 'DEG', lenientPreview: true });
  assert.equal(rPreview.ok && rPreview.decimalText, '5', 'Aperçu temps réel tolérant');
  const rStrict = evaluateDocument(dPar, { angleUnit: 'DEG', lenientPreview: false });
  assert.equal(rStrict.ok, false);
  if (!rStrict.ok) assert.equal(rStrict.error, 'Parenthèse manquante');

  // Factorielle non entière
  let dFact = typeDigits(createEmptyDocument(), '2,5');
  dFact = insertPostfix(dFact, '!');
  const rFact = evaluateDocument(dFact, { angleUnit: 'DEG' });
  assert.equal(rFact.ok, false);
  if (!rFact.ok) assert.equal(rFact.error, 'Factorielle réservée aux entiers ≥ 0');
}
console.log('   OK (messages d’erreur français validés)');

console.log('3) Détection intelligente sur les vrais cours de KONAN (Droit pénal vs Calculs)...');
(globalThis as unknown as { localStorage?: unknown }).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
await loadAllCurriculum();

// Droit pénal des affaires : AUCUNE question ne doit afficher la calculatrice
const droitChapters = getCurriculumChapters('lmd_droit_penal_affaires', 'lmd_entd_l2');
assert.ok(droitChapters.length > 0, 'Chapitres de Droit pénal chargés');
let droitQuestions = 0;
for (const ch of droitChapters) {
  for (const pt of ch.points) {
    for (const ex of pt.exercises || []) {
      droitQuestions++;
      const shown = shouldShowCalculator({
        allowCalculator: ex.allowCalculator,
        subjectId: 'lmd_droit_penal_affaires',
        subjectName: 'Droit pénal des affaires',
        chapterTitle: ch.title,
        prompt: ex.prompt,
        options: ex.options,
      });
      assert.equal(shown, false, `La calculatrice ne doit PAS apparaître en Droit pénal (${ex.id})`);
    }
  }
}
console.log(`   OK (0 / ${droitQuestions} questions de Droit pénal des affaires n'affichent la calculatrice)`);

// Analyse convexe & Maths : DOIT afficher la calculatrice
assert.equal(
  shouldShowCalculator({
    subjectId: 'lmd_analyse_convexe',
    prompt: 'Quelle est la norme euclidienne du vecteur (3 ; 4) ?',
    options: ['5', '7', '12', '25'],
  }),
  true,
);

// Référencement Web : OUI sur la similarité cosinus, NON sur une question purement textuelle WCAG
assert.equal(
  shouldShowCalculator({
    subjectId: 'lmd_referencement_web',
    prompt: 'Deux textes ont pour vecteurs simplifiés u = (1 ; 2) et v = (2 ; 1). Quelle est leur similarité cosinus ?',
    options: ['0,4', '0,8', '1', '4'],
  }),
  true,
);
assert.equal(
  shouldShowCalculator({
    subjectId: 'lmd_referencement_web',
    prompt: 'Quel principe des WCAG impose de fournir un texte alternatif aux images ?',
    options: ['Perceptible', 'Utilisable', 'Compréhensible', 'Robuste'],
  }),
  false,
);

// Surcharge explicite allowCalculator
assert.equal(shouldShowCalculator({ allowCalculator: true, subjectId: 'lmd_droit_penal_affaires', prompt: 'Texte' }), true);
assert.equal(shouldShowCalculator({ allowCalculator: false, subjectId: 'maths', prompt: 'Calcule 2 + 2' }), false);
console.log('   OK (détection hybride SEO/Maths/Droit et allowCalculator validés)');

console.log('4) Séquence d’ouverture unique "Boot Tech" (règle stricte 1 seule fois)...');
{
  const fakeStore = new Map<string, string>();
  (globalThis as unknown as { localStorage: unknown }).localStorage = {
    getItem: (k: string) => fakeStore.get(k) ?? null,
    setItem: (k: string, v: string) => { fakeStore.set(k, String(v)); },
    removeItem: (k: string) => { fakeStore.delete(k); },
  };
  __resetIntroMemoryForTests();

  assert.equal(hasSeenCalculatorIntro(), false, 'Avant la 1ère ouverture, intro non vue');
  markCalculatorIntroSeen();
  assert.equal(fakeStore.get(CALC_INTRO_SEEN_KEY), 'true', 'Doit écrire immédiatement konan_calc_intro_seen=true');
  assert.equal(hasSeenCalculatorIntro(), true, 'Après démarrage, ne doit plus jamais rejouer');

  // Simule un redémarrage complet de l'application (mémoire vive réinitialisée, localStorage conservé)
  __resetIntroMemoryForTests();
  assert.equal(hasSeenCalculatorIntro(), true, 'Même après redémarrage de l’app, l’intro ne se rejoue jamais');
}
console.log('   OK (persistance stricte konan_calc_intro_seen=true validée)');
