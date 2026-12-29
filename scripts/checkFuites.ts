/**
 * CONTRÔLE DES RÉPONSES VISIBLES (lancé par `npm run check:cours`, 2026-12-13).
 *
 * Une question de CALCUL ne doit pas reprendre le calcul déjà résolu dans la fiche de cours de la même étape
 * (mêmes nombres, résultat écrit) : l'élève recopierait la réponse sans rien faire. La fiche garde son exemple
 * résolu ; la question demande le même genre de calcul avec d'autres nombres (« À toi »).
 *
 * Règle mesurée : la réponse attendue (avec un chiffre) est écrite dans la fiche (texte, formule, règle, astuce)
 * ET au moins 60 % des nombres de la question y figurent aussi.
 *
 * Les questions pas encore réécrites sont listées dans scripts/fuitesConnues.json (la liste diminue lot après lot) :
 * le contrôle échoue pour toute NOUVELLE réponse visible, et signale celles de la liste qui ont été corrigées.
 */
import { registerHooks } from 'node:module';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    return nextLoad(url, context);
  },
});
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getCurriculumChapters, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
await loadAllCurriculum();
const { ENTD_L1_SUBJECT_IDS, ENTD_L2_SUBJECT_IDS, SRIT_L1_SUBJECT_IDS, SRIT_L2_SUBJECT_IDS, DROIT_RDC_L1_SUBJECT_IDS } = await import('../src/lib/curriculum/lmdTracks');

const GRADES = ['6eme', '5eme', '4eme', '3eme', 'seconde_a', 'seconde_c', 'premiere_a1', 'premiere_a2', 'premiere_c', 'premiere_d', 'terminale_a1', 'terminale_a2', 'terminale_c', 'terminale_d'] as const;
const SUBJECTS = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie'] as const;
const SUBJECTS_OF = (grade: string): readonly string[] => (grade === 'lmd_entd_l1' ? ENTD_L1_SUBJECT_IDS : grade === 'lmd_entd_l2' ? ENTD_L2_SUBJECT_IDS : grade === 'lmd_srit_l1' ? SRIT_L1_SUBJECT_IDS : grade === 'lmd_srit_l2' ? SRIT_L2_SUBJECT_IDS : grade === 'lmd_droit_l1' ? DROIT_RDC_L1_SUBJECT_IDS : SUBJECTS);
// Histoire-Géo, Français, Philosophie : les nombres sont des dates ou des repères à retenir, pas des calculs.
const CALC_SUBJECTS = (s: string) => !['histoire_geo', 'francais', 'philosophie'].includes(s);

const norm = (s: string) => (s || '').toLowerCase().replace(/\\[a-z]+/g, ' ').replace(/[{}$\s]/g, '').replace(/,/g, '.').replace(/−/g, '-');
const NUM = /\d+(?:[.,]\d+)?/g;

/** La réponse figure dans la fiche comme un nombre entier (« 10 » ne compte pas dans « −10 » ni « 105 »). */
function containsAnswer(card: string, answer: string): boolean {
  const c = norm(card);
  const a = norm(answer);
  if (a.length < 2) return false;
  let i = c.indexOf(a);
  while (i >= 0) {
    const before = c[i - 1] || '';
    // Un point ou une virgule de fin de phrase ne cache plus la réponse (2026-12-28 : 201 questions échappaient au contrôle)
    const after = c.slice(i + a.length);
    const okBefore = !/\d/.test(a[0]) || !/[\d.\-]/.test(before);
    const okAfter = !/\d/.test(a[a.length - 1]) || !/^\.?\d/.test(after);
    if (okBefore && okAfter) return true;
    i = c.indexOf(a, i + 1);
  }
  return false;
}

export function isVisibleAnswer(step: { paragraphText?: string; formula?: { formula?: string; note?: string }; keyRule?: string; konanTip?: string; tryFirst?: { prompt: string; options: string[]; reveal: string } }, ex: { prompt: string; options?: string[]; correctAnswerIndex?: number; correctAnswerText?: string }): boolean {
  const answer = ex.options && ex.correctAnswerIndex != null ? ex.options[ex.correctAnswerIndex] : ex.correctAnswerText || '';
  if (!/\d/.test(answer) || !/\d/.test(ex.prompt)) return false;
  // « Essaie d'abord » est lu juste avant la fiche : sa réponse non plus ne doit pas donner celle de la question
  const card = [step.tryFirst?.prompt, step.tryFirst?.reveal, step.paragraphText, step.formula?.formula, step.formula?.note, step.keyRule, step.konanTip].filter(Boolean).join(' ');
  if (!containsAnswer(card, answer)) return false;
  const nums = ex.prompt.match(NUM) || [];
  const cardNums = new Set(card.match(NUM) || []);
  return nums.length > 0 && nums.filter((n) => cardNums.has(n)).length / nums.length >= 0.6;
}

/**
 * Identifiant de la question dans le fichier de cours : les étapes des anciens chapitres sont fabriquées à partir
 * de la liste `exercises` (l'étape N reprend la question N, sous un autre identifiant).
 */
function sourceId(point: { exercises?: { id: string; prompt: string }[] }, stepNumber: number, ex: { id: string; prompt: string }): string {
  const list = point.exercises || [];
  if (list.some((e) => e.id === ex.id)) return ex.id;
  const p = norm(ex.prompt);
  const byText = list.find((e) => norm(e.prompt) === p);
  if (byText) return byText.id;
  return list[stepNumber - 1]?.id || ex.id;
}

const KNOWN_FILE = new URL('./fuitesConnues.json', import.meta.url);
const known: string[] = existsSync(KNOWN_FILE) ? JSON.parse(readFileSync(KNOWN_FILE, 'utf8')).ids : [];
const knownSet = new Set(known);
const found = new Set<string>();
const fresh: string[] = [];
const seen = new Set<string>();
let checked = 0;

for (const grade of [...GRADES, 'lmd_entd_l1', 'lmd_entd_l2', 'lmd_srit_l1', 'lmd_srit_l2', 'lmd_droit_l1']) {
  for (const subject of SUBJECTS_OF(grade)) {
    if (!CALC_SUBJECTS(subject)) continue;
    for (const chapter of getCurriculumChapters(subject as any, grade as any)) {
      for (const point of chapter.points) {
        if (seen.has(point.id)) continue;
        seen.add(point.id);
        for (const step of point.structuredSteps || []) {
          const ex = step.exercise;
          if (!ex) continue;
          checked++;
          // Variante (posée au rattrapage, la fiche sous les yeux) : aucune tolérance, elle est toujours nouvelle
          if (ex.variant) {
            checked++;
            if (isVisibleAnswer(step, ex.variant)) fresh.push(`${grade}/${subject} › ${chapter.title} › ${point.title} : variante « ${ex.variant.prompt.slice(0, 90)} » (${ex.id})`);
          }
          if (!isVisibleAnswer(step, ex)) continue;
          const id = sourceId(point, step.stepNumber, ex);
          found.add(id);
          // `FUITES_VOIR=<motif>` : affiche la fiche et la question des cas dont l'identifiant correspond (pour les réécrire)
          if (process.env.FUITES_VOIR && new RegExp(process.env.FUITES_VOIR).test(id)) {
            const card = [step.paragraphText, step.formula?.formula, step.formula?.note, step.keyRule, step.konanTip].filter(Boolean).join(' ');
            const opts = (ex.options || []).map((o, i) => `  ${i === ex.correctAnswerIndex ? '*' : ' '}[${i}] ${o}`).join('\n');
            console.log(`=== ${id} [${grade}/${subject}] ${point.title} / étape ${step.stepNumber}\nFICHE: ${card}\nQ: ${ex.prompt}\n${opts}\nEXPL: ${ex.explanation}\n`);
          }
          if (!knownSet.has(id)) fresh.push(`${grade}/${subject} › ${chapter.title} › ${point.title} : « ${ex.prompt.slice(0, 90)} » (${id})`);
        }
      }
    }
  }
}

const fixed = known.filter((id) => !found.has(id));
// `FUITES_MAJ=1` : réécrit la liste d'attente avec les questions encore à réécrire (après un lot de corrections).
if (process.env.FUITES_MAJ === '1') {
  writeFileSync(new URL('./fuitesConnues.json', import.meta.url), JSON.stringify({ note: "Questions de calcul dont la réponse est encore écrite dans la fiche (à réécrire avec d'autres nombres). Ne JAMAIS ajouter d'id à la main.", ids: [...found].sort() }, null, 1) + '\n');
  console.log(`Liste d'attente mise à jour : ${found.size} question(s).`);
  process.exit(0);
}
console.log(`Réponses visibles : ${checked} questions contrôlées, ${found.size} encore à réécrire (liste d'attente).`);
if (fixed.length) console.log(`${fixed.length} question(s) corrigée(s) à retirer de scripts/fuitesConnues.json : ${fixed.slice(0, 10).join(', ')}${fixed.length > 10 ? '…' : ''}`);
if (fresh.length) {
  console.log(`${fresh.length} NOUVELLE(S) question(s) dont la réponse est déjà écrite dans la fiche (change les nombres de la question) :`);
  for (const f of fresh) console.log(' - ' + f);
  process.exit(1);
}
console.log('Aucune nouvelle question dont le calcul est déjà résolu dans la fiche.');
