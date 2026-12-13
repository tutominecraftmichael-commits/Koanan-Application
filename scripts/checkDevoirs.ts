/**
 * CONTRÔLE DES « EXERCICES TYPE DEVOIR » (2026-12-13) — lancé avec `npm run check:cours` :
 * - chaque exercice de src/data/devoirs/*.ts est accroché à une mini-leçon qui existe ;
 * - structure : 3 ou 4 questions, une correction par question, 3 ou 4 propositions distinctes, bonne réponse valide ;
 * - aucun renvoi à une figure, un schéma ou un tableau qui ne serait pas affiché ;
 * - identifiants uniques.
 * (L'affichage des formules est contrôlé par scripts/checkDisplay.ts.)
 */
import { registerHooks } from 'node:module';
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
registerHooks({ load(url, c, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, c); } });
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getAuthoredChaptersRaw, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
const { expandChapterTo6MiniLessons } = await import('../src/lib/curriculum/curriculumExpander');
const { devoirProblems } = await import('../src/lib/curriculum/devoirs');
await loadAllCurriculum();

const pointIds = new Set<string>();
for (const ch of getAuthoredChaptersRaw()) for (const p of expandChapterTo6MiniLessons(ch).points) pointIds.add(p.id);

const dir = join(process.cwd(), 'src', 'data', 'devoirs');
const problems: string[] = [];
const ids = new Set<string>();
let count = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts'))) {
  const mod = await import(pathToFileURL(join(dir, file)).href);
  for (const [pointId, d] of Object.entries(mod.DEVOIRS || {}) as [string, any][]) {
    count++;
    if (!pointIds.has(pointId)) problems.push(`${file} :: ${pointId} : mini-leçon introuvable`);
    if (ids.has(d.id)) problems.push(`${file} :: ${d.id} : identifiant en double`);
    ids.add(d.id);
    for (const p of devoirProblems(d, pointId)) problems.push(`${file} :: ${pointId} : ${p}`);
  }
}

console.log(`Exercices type devoir : ${count} contrôlés.`);
if (problems.length) {
  for (const p of problems.slice(0, 40)) console.log('  ✗ ' + p);
  console.log(`\n${problems.length} problème(s) dans les exercices type devoir.`);
  process.exit(1);
}
console.log('Aucun problème : chaque exercice est complet et accroché à sa mini-leçon.');
