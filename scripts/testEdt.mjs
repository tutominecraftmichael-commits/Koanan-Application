/**
 * Lecture des emplois du temps : deuxième lecture ciblée, corrections, modèles de secours. Fausse IA, aucun appel réel.
 * Lancer : node scripts/testEdt.mjs
 */
import { extractTimetable, isNonCourseLabel, postProcessTimetable, STRUCTURED_MODELS, thinkingConfigFor } from '../api/_timetableExtract.js';
import { applyCorrections, buildReviewPrompt, doubtScore, needsReview, readingDoubts } from '../api/_timetableReview.js';

let failed = 0, count = 0;
const ok = (name, cond, extra = '') => { count++; if (!cond) { failed++; console.error(`RATÉ : ${name} ${extra}`); } };

const DAYS = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI'];
const rows = [['07:30', '08:25'], ['08:25', '09:20'], ['09:35', '10:30'], ['10:30', '11:25'], ['14:00', '14:55'], ['14:55', '15:50']];
const names = ['Mathématiques', 'Français', 'Anglais', 'SVT', 'Physique-Chimie', 'Philosophie'];
/** Semaine complète et juste : 5 jours × 6 cours. */
const week = () => ({
  name: '2nde C',
  timeRows: rows.map(([start, end]) => ({ start, end })),
  cells: DAYS.flatMap((day, d) => rows.map(([start, end], r) => ({ day, start, end, label: names[(r + d) % 6], subject: names[(r + d) % 6], kind: 'cours' }))),
});
const without = (cls, ...pairs) => ({ ...cls, cells: cls.cells.filter((c) => !pairs.some(([d, s]) => c.day === d && (!s || c.start === s))) });
const score = (cls, about = {}) => doubtScore(readingDoubts(cls, { format: 'scolaire', ...about }));

// --- Repérage des doutes
ok('semaine juste : aucun doute', score(week()) === 0, JSON.stringify(readingDoubts(week(), { format: 'scolaire' })));
ok('deux matières en même temps : relire', needsReview(readingDoubts({ ...week(), cells: [...week().cells, { day: 'MARDI', start: '07:30', end: '08:25', label: 'HG', subject: 'Histoire-Géographie', kind: 'cours' }] }, { format: 'scolaire' })));
const half = { ...week(), cells: [...week().cells, { day: 'MARDI', start: '07:30', end: '08:25', label: 'HG', subject: 'Histoire-Géographie', kind: 'cours', group: 'Gr B' }] };
ok('deux demi-groupes en même temps : normal', score(half) === 0);
ok('jour vide : relire', needsReview(readingDoubts(without(week(), ['MERCREDI']), { format: 'scolaire' })));
ok('jour vide à l’université : normal', !needsReview(readingDoubts(without(week(), ['MERCREDI']), { format: 'lmd' })));
ok('une heure libre : pas de relecture', !needsReview(readingDoubts(without(week(), ['MERCREDI', '08:25']), { format: 'scolaire' })));
ok('trois trous : relire', needsReview(readingDoubts(without(week(), ['LUNDI', '08:25'], ['MARDI', '09:35'], ['JEUDI', '08:25']), { format: 'scolaire' })));
ok('fin de journée libre : aucun doute', score(without(week(), ['MERCREDI', '14:00'], ['MERCREDI', '14:55'])) === 0);
const upside = week(); upside.cells[0] = { ...upside.cells[0], start: '08:25', end: '07:30' };
ok('heures à l’envers : relire', needsReview(readingDoubts(upside, { format: 'scolaire' })));
ok('matière du tableau introuvable : relire', needsReview(readingDoubts(week(), { format: 'lmd', missing: ['Analyse 2'] })));
ok('code lu deux fois : relire', needsReview(readingDoubts(week(), { format: 'lmd', doubled: ['1MAN3250'] })));
ok('classe vide : pas de plantage', Array.isArray(readingDoubts({}, {})) && Array.isArray(readingDoubts(null)));
const holed4 = without(week(), ['LUNDI', '08:25'], ['MARDI', '08:25'], ['JEUDI', '08:25'], ['VENDREDI', '08:25']);
ok('un trou de moins = moins de doute', score(without(week(), ['LUNDI', '08:25'], ['MARDI', '08:25'], ['JEUDI', '08:25'])) < score(holed4));

// --- La consigne numérote les cases comme les corrections les attendent
const prompt = buildReviewPrompt(week(), [{ weight: 2, text: 'DOUTE-TEST' }]);
ok('consigne : case 1 et doute présents', /\n1 \| LUNDI \| 07:30-08:25 \| Mathématiques/.test(prompt) && prompt.includes('- DOUTE-TEST'));

// --- Corrections
const moved = applyCorrections(week(), [{ action: 'modifier', numero: 1, start: '14:00', end: '14:55' }]);
ok('modifier : seulement les champs donnés', moved.cells[0].start === '14:00' && moved.cells[0].subject === 'Mathématiques');
ok('modifier : l’original ne bouge pas', week().cells[0].start === '07:30');
ok('modifier le texte seul : la matière suit', applyCorrections(week(), [{ action: 'modifier', numero: 1, label: 'HG' }]).cells[0].subject === 'HG');
ok('ajouter une case complète', applyCorrections(week(), [{ action: 'ajouter', numero: 0, day: 'SAMEDI', start: '08:00', end: '09:00', subject: 'HG' }]).cells.length === 31);
ok('ajouter sans heure : refusé', applyCorrections(week(), [{ action: 'ajouter', numero: 0, day: 'SAMEDI', subject: 'HG' }]) === null);
ok('supprimer', applyCorrections(week(), [{ action: 'supprimer', numero: 30 }]).cells.length === 29);
ok('rien à changer : null', applyCorrections(week(), []) === null && applyCorrections(week(), undefined) === null);
ok('numéro inconnu : ignoré', applyCorrections(week(), [{ action: 'supprimer', numero: 99 }]) === null);
ok('jour ou heure impossible : ignoré', applyCorrections(week(), [{ action: 'modifier', numero: 1, day: 'BLABLA', start: '99:99' }]) === null);
ok('relecture qui efface tout : refusée', applyCorrections(week(), week().cells.map((_, i) => ({ action: 'supprimer', numero: i + 1 }))) === null);
ok('relecture qui réécrit tout : refusée', applyCorrections(week(), week().cells.map((_, i) => ({ action: 'modifier', numero: i + 1, subject: 'HG' }))) === null);

// --- Lecture complète avec une fausse IA
const warn = console.warn; console.warn = () => {};
const fake = (answers) => {
  const calls = [];
  return { calls, models: { generateContent: async (req) => {
    calls.push(req);
    const a = answers[calls.length - 1];
    if (a instanceof Error) throw a;
    return { text: typeof a === 'string' ? a : JSON.stringify(a) };
  } } };
};
const doc = (cls, extra = {}) => ({ documentType: 'scolaire', classes: [cls], ...extra });
const read = async (answers, options = {}) => {
  const ai = fake(answers); let paid = 0;
  const result = await extractTimetable({ apiKey: 'x', data: 'AAAA', mimeType: 'image/jpeg', format: 'scolaire', onAnswer: () => { paid++; }, ai, ...options });
  return { result, calls: ai.calls, paid };
};

let r = await read([doc(week())]);
ok('lecture juste : un seul appel', r.calls.length === 1 && r.paid === 1 && r.result.classes[0].slotCount === 30, `${r.calls.length}`);
ok('le premier modèle est le 3.8, sans réglage périmé', r.calls[0].model === 'gemini-3.8-flash' && !('temperature' in r.calls[0].config) && r.calls[0].config.thinkingConfig.thinkingLevel === 'low');
ok('les détails internes ne partent pas à l’appli', !('review' in r.result) && !('index' in r.result.classes[0]));

const holedWeek = without(week(), ['MERCREDI']);
const addDay = { corrections: rows.map(([start, end], i) => ({ action: 'ajouter', numero: 0, day: 'MERCREDI', start, end, label: names[i], subject: names[i], kind: 'cours' })) };
r = await read([doc(holedWeek), addDay]);
ok('jour oublié retrouvé à la deuxième lecture', r.calls.length === 2 && r.paid === 2 && r.result.classes[0].slotCount === 30 && /JOUR: MERCREDI/.test(r.result.text));
ok('deuxième lecture : même document, réflexion plus forte', r.calls[1].contents[0].parts[0].inlineData.data === 'AAAA' && r.calls[1].config.thinkingConfig.thinkingLevel === 'medium' && /mercredi/i.test(r.calls[1].contents[0].parts[1].text));
r = await read([doc(holedWeek), { corrections: [] }]);
ok('rien trouvé : la première lecture reste', r.result.classes[0].slotCount === 24);
r = await read([doc(holedWeek), new Error('503 overloaded')]);
ok('deuxième lecture en panne : la première reste', r.calls.length === 2 && r.result.classes[0].slotCount === 24 && r.result.model === 'gemini-3.8-flash');
r = await read([doc(holedWeek), 'pas du json']);
ok('deuxième lecture illisible : la première reste', r.result.classes[0].slotCount === 24);
r = await read([doc(holedWeek), { corrections: [{ action: 'modifier', numero: 1, subject: 'Latin', label: 'Latin' }] }]);
ok('correction qui ne règle aucun doute : refusée', !/Latin/.test(r.result.text));

// Deux classes : seule celle de l'élève est relue, l'autre ne change pas
const other = { ...week(), name: '2nde A', cells: week().cells.slice(0, 18) };
r = await read([{ documentType: 'scolaire', classes: [other, holedWeek] }, addDay], { classHint: '2nde C' });
ok('plusieurs classes : la bonne est corrigée', r.result.chosenClass === '2nde C' && r.result.classes.find((c) => c.name === '2nde C').slotCount === 30 && r.result.classes.find((c) => c.name === '2nde A').slotCount === 18);

r = await read([new Error('400 INVALID_ARGUMENT: response_json_schema is not supported'), doc(week())]);
ok('format refusé : même modèle, format écrit dans la consigne', r.calls.length === 2 && r.calls[1].model === r.calls[0].model && !r.calls[1].config.responseJsonSchema && /schéma/.test(r.calls[1].contents[0].parts[1].text));
r = await read([new Error('400 INVALID_ARGUMENT: Unable to process input image'), doc(week())]);
ok('image refusée : modèle suivant, sans réessai', r.calls.length === 2 && r.calls[1].model === 'gemini-3.6-flash');
r = await read([new Error('503'), new Error('503'), doc(week())]);
ok('modèles saturés : le petit modèle prend le relais', r.result.model === 'gemini-3.5-flash-lite' && r.calls[2].config.thinkingConfig.thinkingLevel === 'medium');
r = await read([new Error('503'), new Error('503'), new Error('503'), 'JOUR: LUNDI\n- 08:00 - 09:00 : Maths']);
ok('dernier recours : texte libre', /LUNDI/.test(r.result?.text || '') && r.result.classes.length === 0);
r = await read([new Error('503'), new Error('503'), new Error('503'), new Error('503')]);
ok('tout en panne : null, rien de compté', r.result === null && r.paid === 0);
console.warn = warn;

// --- « Contrôle de gestion » est une matière, « Contrôle continu » n'en est pas une (essai réel du 2026-12-31)
for (const s of ['Contrôle de gestion', 'CONTROLE DE GESTION', 'Contrôle qualité', 'Contrôle interne', 'Évaluation des entreprises', 'Évaluation de projets', 'Composition française', 'Examen clinique', 'Contrôle de maths']) ok(`« ${s} » est un cours`, !isNonCourseLabel(s));
for (const s of ['Contrôle', 'Contrôles', 'Contrôle continu', 'Contrôle commun', 'Évaluation', 'Évaluations communes', 'Composition', 'Compositions du 1er trimestre', 'Examens semestre 4', 'Examen blanc', 'Devoir surveillé', 'Devoirs surveillés toutes disciplines', 'DS commun']) ok(`« ${s} » n'est pas un cours`, isNonCourseLabel(s));
const gestion = postProcessTimetable({ classes: [{ name: 'L2', cells: [{ day: 'LUNDI', start: '7h30', end: '10h00', label: '1GES4110', subject: 'Contrôle de gestion', code: '1GES4110', kind: 'cours', weeks: '1-5' }] }], legend: [{ abbr: '1GES4110', meaning: 'Contrôle de gestion' }] }, 'lmd', '');
ok('« Contrôle de gestion » reste dans la grille lue', /07:30 - 10:00 : Contrôle de gestion \[1GES4110\]/.test(gestion.text), gestion.text);

// --- Modèles : aucun nom retiré par Google
ok('aucun modèle retiré', STRUCTURED_MODELS.every((m) => !/2\.5|3\.5-flash$|3\.7|latest/.test(m)));
ok('plusieurs pages : réflexion plus forte', thinkingConfigFor('gemini-3.8-flash', { multiPage: true }).thinkingLevel === 'medium');
ok('même jour, même début : le plus court d’abord', (() => {
  const t = postProcessTimetable(doc({ name: 'A', cells: [{ day: 'LUNDI', start: '08:00', end: '10:00', label: 'SVT', subject: 'SVT', kind: 'cours', group: 'Gr A' }, { day: 'LUNDI', start: '08:00', end: '09:00', label: 'PC', subject: 'PC', kind: 'cours', group: 'Gr B' }] }), 'scolaire', '').text;
  return t.indexOf('Physique') < t.indexOf('SVT');
})());

console.log(failed ? `${failed} test(s) raté(s) sur ${count}` : `Emploi du temps : ${count} tests réussis`);
process.exit(failed ? 1 : 0);
