/**
 * CONTRÔLE DES ILLUSTRATIONS ABSENTES (lancé par `npm run check:cours`).
 *
 * Aucun texte de cours ni aucune question ne doit renvoyer à une illustration que l'élève ne voit pas :
 * « Sur le schéma… », « D'après le tableau… », « la figure A », « Exemple d'annotation du schéma »,
 * « dans le pedigree », « ci-dessous »… Une étape qui affiche elle-même un schéma, un tableau ou une
 * figure (visualSchema, tableData, flowchart, scene…) peut en parler ; les autres décrivent le contenu en mots.
 * Règle : src/lib/curriculum/visualReference.ts. Le script s'arrête avec un code d'erreur si un renvoi est trouvé.
 * Même chose pour les TEXTES absents (2026-12-21) : une question ne parle jamais du « sujet 1 », du
 * « texte d'Epictète » ou de « cet extrait » sans les redonner (src/lib/curriculum/textReference.ts).
 */
import { registerHooks } from 'node:module';
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    return nextLoad(url, context);
  },
});
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getCurriculumChapters, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
await loadAllCurriculum();
const { missingVisualRef } = await import('../src/lib/curriculum/visualReference');
const { missingTextRef } = await import('../src/lib/curriculum/textReference');
const { ENTD_L1_SUBJECT_IDS, ENTD_L2_SUBJECT_IDS, SRIT_L1_SUBJECT_IDS, SRIT_L2_SUBJECT_IDS, DROIT_RDC_L1_SUBJECT_IDS } = await import('../src/lib/curriculum/lmdTracks');

const GRADES = ['6eme', '5eme', '4eme', '3eme', 'seconde_a', 'seconde_c', 'premiere_a1', 'premiere_a2', 'premiere_c', 'premiere_d', 'terminale_a1', 'terminale_a2', 'terminale_c', 'terminale_d', 'lmd_entd_l1', 'lmd_entd_l2', 'lmd_srit_l1', 'lmd_srit_l2', 'lmd_droit_l1'];
const SUBJECTS = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie', 'anglais'];
const SUBJECTS_OF = (grade: string): readonly string[] => (grade === 'lmd_entd_l1' ? ENTD_L1_SUBJECT_IDS : grade === 'lmd_entd_l2' ? ENTD_L2_SUBJECT_IDS : grade === 'lmd_srit_l1' ? SRIT_L1_SUBJECT_IDS : grade === 'lmd_srit_l2' ? SRIT_L2_SUBJECT_IDS : grade === 'lmd_droit_l1' ? DROIT_RDC_L1_SUBJECT_IDS : SUBJECTS);
const VISUAL_KEYS = /"(visualSchema|tableData|flowchart|scene|figure|graph|image|svg|chart)"\s*:/;

const problems: string[] = [];
const seen = new Set<string>();
let texts = 0;

for (const grade of GRADES) {
  for (const subject of SUBJECTS_OF(grade)) {
    for (const chapter of getCurriculumChapters(subject as any, grade as any) as any[]) {
      for (const p of chapter.points as any[]) {
        const where = `${grade}/${subject} › ${chapter.title} › ${p.title}`;
        const pointVisual = VISUAL_KEYS.test(JSON.stringify({ ...p, structuredSteps: undefined, exercises: undefined }));
        const check = (field: string, text: unknown, hasVisual: boolean, at: string) => {
          if (typeof text !== 'string' || hasVisual) return;
          texts++;
          const ref = missingVisualRef(text);
          if (!ref) return;
          const key = `${field}|${text}`;
          if (seen.has(key)) return;
          seen.add(key);
          problems.push(`${at} [${field}] « ${ref} » : ${text.slice(0, 110)}${text.length > 110 ? '…' : ''}`);
        };
        for (const f of ['conceptExplanation', 'summary', 'conclusion', 'keyRule', 'konanTip']) check(f, p[f], pointVisual, where);
        if (p.workedExample) for (const f of ['statement', 'solution']) check(`workedExample.${f}`, p.workedExample[f], pointVisual, where);
        const promptsWithVisual = new Set<string>();
        for (const s of (p.structuredSteps || []) as any[]) {
          const stepVisual = VISUAL_KEYS.test(JSON.stringify(s));
          if (stepVisual && s.exercise?.prompt) promptsWithVisual.add(s.exercise.prompt);
          const at = `${where} › étape ${s.stepNumber}`;
          for (const f of ['stepTitle', 'stepTheme', 'paragraphText']) check(f, s[f], stepVisual, at);
          if (s.exercise) for (const f of ['prompt', 'explanation']) check(f, s.exercise[f], stepVisual, at);
          // Variante et « Essaie d'abord » : affichés sans la figure de l'étape
          for (const f of ['prompt', 'explanation']) check(`variante.${f}`, s.exercise?.variant?.[f], false, at);
          for (const f of ['prompt', 'reveal']) check(`essaie d'abord.${f}`, s.tryFirst?.[f], false, at);
        }
        // Les questions reprises dans exercises[] n'ont pas l'illustration de leur étape
        for (const q of (p.exercises || []) as any[]) {
          const shown = promptsWithVisual.has(q.prompt) || VISUAL_KEYS.test(JSON.stringify(q));
          check('exercises.prompt', q.prompt, shown, where);
          check('exercises.explanation', q.explanation, shown, where);
        }
        // Textes absents : « le sujet 1 », « le texte d'Epictète », « Selon le texte »… (aucun texte n'est affiché avec la question)
        const questions = [...((p.structuredSteps || []) as any[]).map((s) => s.exercise).filter(Boolean), ...((p.exercises || []) as any[])];
        for (const q of questions) {
          if (q.variant && missingTextRef(q.variant.prompt)) problems.push(`${where} [variante] texte absent : ${q.variant.prompt.slice(0, 110)}`);
          if (typeof q.prompt !== 'string') continue;
          const ref = missingTextRef(q.prompt);
          if (!ref) continue;
          const key = `texte|${q.prompt}`;
          if (seen.has(key)) continue;
          seen.add(key);
          problems.push(`${where} [question] texte absent « ${ref} » : ${q.prompt.slice(0, 110)}${q.prompt.length > 110 ? '…' : ''}`);
        }
      }
    }
  }
}

console.log(`Illustrations absentes : ${texts} textes contrôlés.`);
if (problems.length) {
  console.log(`${problems.length} texte(s) renvoient à une illustration que l'élève ne voit pas (décrire en mots ou donner les données) :`);
  for (const p of problems) console.log(' - ' + p);
  process.exit(1);
}
console.log('Aucun renvoi à un schéma, une figure ou un tableau absent.');
