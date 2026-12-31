/**
 * Explications animées d'histoire-géo : chaque scénario est-il complet et dessinable ?
 *   npm run check:cours le lance avec les autres contrôles (ou : npx tsx scripts/checkHistoire.ts [bout d'id])
 * Vérifie : mini-leçon présente dans le cours, questions du cours toutes posées, pays présents sur la carte, lieux dans
 * l'image, drapeaux connus, phrases courtes, phrases dites sans chiffre ni sigle, réponse d'une question pas écrite dans son image, dessin de chaque scène.
 */
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join } from 'node:path';

registerHooks({ load(url, context, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, context); } });
(globalThis as { localStorage?: unknown }).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { createElement } = await import('react');
const { renderToStaticMarkup } = await import('react-dom/server');
const { HISTORY_LESSONS } = await import('../src/features/explainer/history/list');
const { buildHistory, mapsOf } = await import('../src/features/explainer/history/build');
const { unspoken } = await import('../src/features/explainer/history/speech');
const { allLines, audioPath } = await import('../src/features/explainer/audio');
const { loadMap, mapOf } = await import('../src/features/explainer/history/maps');
const { camIn, pointsOf, see } = await import('../src/features/explainer/history/mapGeometry');
const { loadAllCurriculum, getAuthoredChaptersRaw } = await import('../src/lib/curriculum/curriculumRegistry');

const only = process.argv[2] || '';
const problems: string[] = [];
const notes: string[] = [];
await loadAllCurriculum();
const points = new Map(getAuthoredChaptersRaw().flatMap((c) => c.points).map((p) => [p.id, p]));
let scenes = 0, questions = 0, lessons = 0, voices = 0, missing = 0;

for (const [id, load] of Object.entries(HISTORY_LESSONS)) {
  if (!id.includes(only)) continue;
  lessons++;
  const bad = (t: string) => problems.push(`${id} : ${t}`);
  const point = points.get(id);
  if (!point) { bad('mini-leçon absente du cours'); continue; }
  const l = (await load()).default;
  await Promise.all(mapsOf(l).map(loadMap));
  const steps = point.structuredSteps || [];
  const asked = l.beats.flatMap((b) => (b.kind === 'q' ? [b.step] : []));
  for (const s of asked) if (!steps[s]?.exercise || steps[s].exercise!.type === 'match') bad(`q(${s}) : pas de question à cette étape`);
  steps.forEach((s, i) => { if (s.exercise && s.exercise.type !== 'match' && !asked.includes(i)) bad(`question ${i} du cours jamais posée`); });
  if (new Set(asked).size !== asked.length) bad('question posée deux fois');
  l.beats.forEach((b, i) => {
    if (b.kind === 'q') return;
    const len = b.text.replace(/\*\*/g, '').length;
    if (len > 200) bad(`phrase ${i} trop longue (${len})`);
    if ((b.text.match(/\*\*/g) || []).length % 2) bad(`phrase ${i} : ** non fermé`);
    if (/['"]/.test(b.text)) bad(`phrase ${i} : apostrophe droite ou guillemet droit`);
  });
  if (l.keep.length < 3 || l.keep.length > 6) bad('fiche « À retenir » : 3 à 6 lignes');
  const def = buildHistory(id, l, point);
  for (const line of allLines(def)) {
    voices++;
    const hard = unspoken(line.text);
    if (hard) bad(`scène ${line.key} : la voix lirait mal « ${hard} » : ${line.text}`);
    if (!existsSync(join(import.meta.dirname, '..', 'public', audioPath(id, line)))) missing++;
  }
  def.scenes.forEach((sc, i) => {
    scenes++;
    if (sc.quiz) {
      questions++;
      // Le lecteur écrit ces textes tels quels : ni formule LaTeX, ni `code`, ni étoiles
      const quiz = sc.quiz;
      const raw = [quiz.explain, ...(quiz.kind === 'mcq' ? quiz.options : quiz.kind === 'fill' ? [quiz.sentence.replace('___', ''), ...quiz.bank] : quiz.kind === 'match' ? quiz.pairs.flat() : [])];
      for (const t of [...raw, sc.text.replace(/\*\*/g, ''), ...(quiz.details || []).map((d) => d.replace(/\*\*/g, ''))]) if (/[$`\\^{}*]|(?<!\p{Lu}{2})_/u.test(t)) bad(`scène ${sc.id} : signe de formule visible dans « ${t.slice(0, 90)} »`);
    }
    const s = sc.state;
    if (s.view === 'map' && s.map) {
      const known = mapOf(s.map.id)!.countries;
      // Le Luxembourg est trop petit pour la carte du monde
      for (const c of Object.keys(s.map.fills)) if (!known[c] && c !== 'LUX') bad(`scène ${sc.id} : ${c} absent de la carte ${s.map.id}`);
      const cam = camIn(s.map.view, { vw: 388, vh: 230 });
      if (s.tap) {
        const t = pointsOf(s.map.id, [s.tap.ok[0], ...s.tap.no.map((n) => n[0])]).map((p) => see(cam, p));
        t.forEach((a, i2) => t.slice(i2 + 1).forEach((b) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 34) bad(`scène ${sc.id} : deux endroits à toucher trop proches`); }));
      }
      const spots = [...s.map.pins.map((p) => p.v[0]), ...(s.tap ? [s.tap.ok[0], ...s.tap.no.map((n) => n[0])] : [])];
      const names = [...s.map.pins.map((p) => p.v[1]), ...(s.tap ? [s.tap.ok[1], ...s.tap.no.map((n) => n[1])] : [])];
      pointsOf(s.map.id, spots).forEach((p, k) => { const [x, y] = see(cam, p); if (Math.abs(x) > 190 || y < -78 || y > 112) (sc.quiz ? notes : problems).push(`${id} : scène ${sc.id} : « ${names[k]} » hors de l'image (${Math.round(x)}, ${Math.round(y)})`); });
    }
    try {
      const html = renderToStaticMarkup(createElement(def.Stage, { state: s, sceneIndex: i, interactive: false, onInteractiveDone() {}, still: true, fill: true, controlsHost: null }));
      if (/NaN|undefined/.test(html)) bad(`scène ${sc.id} : dessin incomplet (NaN)`);
      if (/<g[^>]*><\/g><rect width="30" height="20" fill="none"/.test(html)) bad(`scène ${sc.id} : drapeau inconnu`);
      if (sc.quiz && sc.quiz.kind !== 'match' && sc.quiz.kind !== 'true_false') {
        const right = sc.quiz.kind === 'mcq' ? sc.quiz.options[sc.quiz.answer] : sc.quiz.bank[sc.quiz.answer];
        // Ce qui se lit ou s'entend : le texte et les descriptions, pas les nombres des tracés
        const read = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]).join(' | ') + ' | ' + html.replace(/<[^>]*>/g, ' ');
        if (right.length > 3 && read.includes(right)) bad(`scène ${sc.id} : la réponse « ${right} » se lit dans l'image`);
      }
    } catch (err) { bad(`scène ${sc.id} : ${(err as Error).message}`); }
  });
}
if (notes.length && process.argv.includes('--tout')) console.log(notes.join('\n'));
if (problems.length) { console.error(problems.join('\n')); console.error(`\nHistoire-géo animée : ${problems.length} problème(s).`); process.exit(1); }
console.log(`Histoire-géo animée : ${lessons} mini-leçons, ${scenes} scènes, ${questions} questions, ${missing ? `${missing} voix à fabriquer sur ${voices}` : `${voices} voix`}, 0 problème.`);
