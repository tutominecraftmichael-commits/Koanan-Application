// Tests de api/_aiText.js : node scripts/testAiText.mjs
// (fondateur 2026-12-21 : « anglais mélangé au français et lignes de code dans les devoirs et chez KONE »)
import assert from 'node:assert/strict';
import { parseAiJson, protectLatexEscapes, restoreLatexControls, englishProblem, codeProblem, stripEnglishLines, cleanTutorText } from '../api/_aiText.js';

let n = 0;
const test = (name, fn) => { fn(); n++; console.log(`✓ ${name}`); };
const parseQ = (inner) => parseAiJson(`{"q":"${inner}"}`).q;

test('LaTeX non doublé : \\frac, \\times, \\theta, \\beta, \\rho, \\right restent du LaTeX', () => {
  assert.equal(parseQ(String.raw`$\frac{1}{2} \times 3$, $\theta$, $\beta$, $\rho$, $\left( x \right)$`),
    String.raw`$\frac{1}{2} \times 3$, $\theta$, $\beta$, $\rho$, $\left( x \right)$`);
});
test('\\neq, \\nabla, \\nu, \\ne 0 : du LaTeX', () => {
  assert.equal(parseQ(String.raw`$x \neq 0$, $\nabla f$, $\nu$, $x \ne 0$`), String.raw`$x \neq 0$, $\nabla f$, $\nu$, $x \ne 0$`);
});
test('vrais retours à la ligne gardés : items b), e), mots', () => {
  assert.equal(parseQ(String.raw`a) Calcule.\nb) Montre.\ne) Conclus.\nLa suite.\nune phrase\nnous savons`),
    'a) Calcule.\nb) Montre.\ne) Conclus.\nLa suite.\nune phrase\nnous savons');
});
test('échappement invalide (\\vec) et LaTeX valide dans le même texte', () => {
  assert.equal(parseQ(String.raw`$\vec{u} \cdot \vec{v} = \frac{1}{2}$\nb) suite`), '$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}$\nb) suite');
});
test('barres déjà doublées, guillemets, accents \\u00e9 : inchangés', () => {
  assert.equal(parseQ(String.raw`$\\frac{a}{b}$ et \"cité\" et \u00e9t\u00e9`), '$\\frac{a}{b}$ et "cité" et été');
  assert.deepEqual(parseAiJson('```json\n{"a":[1,2]}\n```'), { a: [1, 2] });
});
test('tabulation ou fin de ligne Windows réelles gardées', () => {
  assert.equal(parseQ(String.raw`ligne 1\r\nligne 2\t1`), 'ligne 1\r\nligne 2\t1');
  assert.equal(protectLatexEscapes(String.raw`\t1`), String.raw`\t1`);
});
test('anciens textes cassés réparés (« \\f » + « rac »)', () => {
  assert.equal(restoreLatexControls('$\u000Crac{1}{2} \times 3$'), '$\\frac{1}{2} \\times 3$');
});

const FR = 'Exercice 2 : on considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^2 - 4x + 3$. 1. Calcule $f(0)$. 2. Étudie le sens de variation de $f$ et dresse son tableau de variation. Le but de cet exercice est de montrer que la solution est correcte au second degré.';
test('français correct (avec « but », « solution », « second », sigle IT) : rien à signaler', () => {
  assert.equal(englishProblem(FR), '');
  assert.equal(englishProblem('Le Green IT réduit la consommation des centres de données ; le « cloud computing » aussi.'), '');
  assert.equal(englishProblem('Une surface de 3 ares ; do, ré, mi ; $x \\to 0$.'), '');
});
test('anglais signalé : brouillon, « Step 1 », phrase mélangée', () => {
  assert.ok(englishProblem('Step 1: calculate the derivative of the function.'));
  assert.ok(englishProblem(`${FR}\nTherefore the function is increasing on this interval.`));
  assert.ok(englishProblem('Calcule la dérivée. Then we find that the value is 3, so the answer is B and it is correct for the students.'));
});
test('code signalé : ```, JSON, mise en page LaTeX, programme ; formules et cases permises', () => {
  assert.ok(codeProblem('Voici :\n```python\nprint(1)\n```'));
  assert.ok(codeProblem('{"numero":1,"texte":"…"}'));
  assert.ok(codeProblem('\\begin{tabular}{|c|c|} a & b \\\\ \\hline \\end{tabular}'));
  assert.ok(codeProblem('def f(x):\n    return x'));
  assert.equal(codeProblem('$\\begin{cases} x + y = 1 \\\\ x - y = 3 \\end{cases}$ et $\\frac{a}{b}$'), '');
  assert.equal(codeProblem('def f(x):\n    return x', { programming: true }), '');
  assert.ok(codeProblem('{"numero":1}', { programming: true }));
});
test('KONE : lignes anglaises et blocs de code retirés, message gardé', () => {
  assert.equal(stripEnglishLines('Super ! On y va.\nLet me check the student answer first.\nCalcule $2 + 3$.'), 'Super ! On y va.\nCalcule $2 + 3$.');
  assert.equal(cleanTutorText('```\nOn calcule $\\frac{1}{2}$ :\n```\n{"niveau":1,"etape":"explication"}\nÀ toi !'), 'On calcule $\\frac{1}{2}$ :\nÀ toi !');
  assert.equal(cleanTutorText('Écris \\(x^2\\) puis \\[x = 2\\].'), 'Écris $x^2$ puis $$x = 2$$.');
});

// --- Sujets de devoir : un sujet propre passe, un sujet mélangé est refusé (l'IA le refait) ---
const { cleanSujet, buildSujetPrompt } = await import('../api/exam-sujet.js');
const { getExamTemplate, templateForKind } = await import('../api/_examTemplates.js');
const template = templateForKind(getExamTemplate('maths', 'seconde_c'), 'devoir');
const sujetRaw = (extra = '') => ({
  titre: 'Devoir de Mathématiques',
  exercices: template.exercices.map((e) => ({
    numero: e.numero, consigne: 'Réponds aux questions suivantes.', contexte: '', documents: [], donnees: '', tableau: null,
    questions: [{ numero: '1', texte: `Calcule $\\frac{3}{4} \\times 8$ et justifie.${extra}`, points: e.points }],
  })),
  corrige: template.exercices.map((e) => ({ exercice: e.numero, question: '1', etapes: ['On multiplie : $\\frac{3}{4} \\times 8 = 6$.'], resultat: '6', points: e.points })),
});
test('sujet de maths propre (formules) : accepté, formules intactes', () => {
  // Comme l'IA l'écrit : barres NON doublées dans le JSON
  const json = JSON.stringify(sujetRaw()).replace(/\\\\/g, '\\');
  const s = cleanSujet(parseAiJson(json), template);
  assert.ok(s, 'sujet refusé à tort');
  assert.equal(s.exercices[0].questions[0].texte, 'Calcule $\\frac{3}{4} \\times 8$ et justifie.');
});
test('sujet avec de l’anglais ou du code : refusé', () => {
  assert.equal(cleanSujet(sujetRaw(' Then find the value of the result and check your answer.'), template), null);
  assert.equal(cleanSujet(sujetRaw('\n```\nprint(6)\n```'), template), null);
  assert.equal(cleanSujet(sujetRaw(' {"numero":2,"texte":"…"}'), template), null);
});
test('consigne de rédaction : français exigé (sauf cours d’anglais)', () => {
  const p = buildSujetPrompt({ template, classe: 'Seconde C', gradeId: 'seconde_c', matiere: 'Mathématiques', chapitres: [{ titre: 'Fonctions', notions: [] }] });
  assert.match(p, /LANGUE : le sujet ET le corrigé sont rédigés entièrement en français/);
  assert.match(p, /TEXTES PROPRES/);
});

// --- KONE : le message affiché est nettoyé ---
const { parseTutorReply } = await import('../api/_tutor.js');
test('KONE : brouillon anglais et JSON retirés du message', () => {
  const reply = parseTutorReply('Let me check the constraints and the format first.\nBonne question ! On calcule $\\frac{1}{2} + \\frac{1}{4}$.\nÀ toi : combien ça fait ?\n###KONAN {"niveau":1,"etape":"explication","notion":"Fractions","choix":[],"blocage":""}');
  assert.ok(reply);
  assert.equal(cleanTutorText(reply.texte), 'Bonne question ! On calcule $\\frac{1}{2} + \\frac{1}{4}$.\nÀ toi : combien ça fait ?');
});

console.log(`\n${n} tests réussis.`);
