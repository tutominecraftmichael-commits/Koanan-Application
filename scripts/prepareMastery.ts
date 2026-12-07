/**
 * Prépare À L'AVANCE les questions de maîtrise des mini-leçons (fondateur, 2026-12-07 : l'élève ne doit pas attendre).
 * Même code que l'appli (api/_mastery.js : rédaction + relecture par l'IA) et même document Firestore
 * (mastery_banks/<id>) : l'élève qui appuie sur « Maîtriser » reçoit ses questions tout de suite.
 *
 *   npx tsx scripts/prepareMastery.ts --grade premiere_c --subject maths [--dry] [--limit 5] [--workers 4] [--report out.json]
 *
 * --dry : liste seulement les mini-leçons (déjà prêtes ou à préparer), sans appeler l'IA ni écrire.
 * Les réserves déjà présentes ne sont jamais refaites. Compte les jetons Gemini utilisés (pour estimer le coût).
 */
import { writeFileSync } from 'node:fs';

const store: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } };
(globalThis as any).window = { dispatchEvent() {}, addEventListener() {}, removeEventListener() {} };

const args = process.argv.slice(2);
const arg = (name: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const grade = arg('grade');
const subject = arg('subject');
const dry = args.includes('--dry');
const limit = Number(arg('limit') || Infinity);
const workers = Math.max(1, Math.min(8, Number(arg('workers') || 4)));
const reportPath = arg('report');
if (!grade || !subject) {
  console.log('Usage : npx tsx scripts/prepareMastery.ts --grade premiere_c --subject maths [--dry] [--limit N] [--workers 4] [--report out.json]');
  process.exit(1);
}

const { loadLocalEnvIfPresent } = await import('../api/_env.js');
loadLocalEnvIfPresent();
const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
if (!apiKey && !dry) { console.log('Clé Gemini absente'); process.exit(1); }

const srv = await import('../api/_mastery.js');
const { getDb } = await import('../api/_examCommon.js');
const reg = await import('../src/lib/curriculum/curriculumRegistry');
const mastery = await import('../src/lib/curriculum/mastery');
const sps = await import('../src/lib/curriculum/studentProgressService');
const cm = await import('../src/lib/curriculum/chapterMastery');
const { studentClassLabel } = await import('../src/lib/curriculum/curriculumMatcher');

await reg.loadCurriculumFor(grade as any, mastery.subjectIdsToLoad(grade as any));
const classe = studentClassLabel(grade) || grade;

// Toutes les mini-leçons de la matière (chaque volet), sans doublon
type Job = { input: any; id: string; label: string };
const jobs: Job[] = [];
const seenPoints = new Set<string>();
for (const def of mastery.getSubjectCardDefs(grade as any).filter((d: any) => d.subjectId === subject || d.key === subject)) {
  for (const volet of def.volets) {
    for (const ch of sps.getVoletChapters(def.subjectId, grade as any, volet)) {
      ch.points.forEach((p: any, i: number) => {
        if (seenPoints.has(p.id)) return;
        seenPoints.add(p.id);
        const input = srv.readMasteryInput(cm.masteryRequestBody(ch, i, grade as any, classe, def.title));
        jobs.push({ input, id: srv.masteryBankId(input), label: `${ch.title} › ${p.title}` });
      });
    }
  }
}
if (!jobs.length) { console.log('Aucune mini-leçon trouvée pour', grade, subject); process.exit(1); }

const db = await getDb();
const col = db.collection('mastery_banks');
const todo: Job[] = [];
for (const j of jobs) {
  const snap = await col.doc(j.id).get();
  const n = snap.exists ? (snap.get('questions') || []).length : 0;
  if (n < srv.MASTERY_MIN_KEEP) todo.push(j);
}
console.log(`${classe} · ${subject} : ${jobs.length} mini-leçons, ${jobs.length - todo.length} déjà prêtes, ${todo.length} à préparer`);
if (dry) { todo.slice(0, 50).forEach((j) => console.log('  -', j.label)); process.exit(0); }

// Compteur de jetons (coût) : on passe notre propre appel à Gemini
const { GoogleGenAI } = await import('@google/genai');
const ai = new GoogleGenAI({ apiKey });
const tokens: Record<string, { calls: number; input: number; output: number; thinking: number }> = {};
const generate = async (req: any) => {
  const r: any = await ai.models.generateContent(req);
  const u = r?.usageMetadata || {};
  const t = (tokens[req.model] ||= { calls: 0, input: 0, output: 0, thinking: 0 });
  t.calls += 1;
  t.input += u.promptTokenCount || 0;
  t.output += u.candidatesTokenCount || 0;
  t.thinking += u.thoughtsTokenCount || 0;
  return r;
};

const queue = todo.slice(0, limit);
const totalJobs = queue.length;
const results: any[] = [];
const t0 = Date.now();
let done = 0;
async function worker() {
  for (;;) {
    const j = queue.shift();
    if (!j) return;
    let line = '';
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const r = await srv.prepareMasteryQuestions(apiKey, j.input, { generate });
        if (r.checked.length >= srv.MASTERY_MIN_KEEP) {
          await col.doc(j.id).set(srv.masteryBankDoc(j.input, r.checked, 'preparation'));
          results.push({ label: j.label, written: r.written, kept: r.checked.length, seconds: r.seconds, ok: true });
          line = `OK ${r.checked.length}/${r.written} (${r.seconds} s)`;
          break;
        }
        line = `trop peu de questions sûres (${r.checked.length}/${r.written})`;
      } catch (e: any) {
        line = `ÉCHEC ${e?.step || ''} : ${String(e?.message || e).slice(0, 120)}`;
      }
      if (attempt === 2) results.push({ label: j.label, ok: false, error: line });
    }
    done += 1;
    console.log(`[${done}/${totalJobs}] ${j.label} — ${line}`);
  }
}
await Promise.all(Array.from({ length: workers }, worker));

const ok = results.filter((r) => r.ok);
const summary = {
  classe, subject, total: results.length, ok: ok.length, failed: results.length - ok.length,
  questions: ok.reduce((a, r) => a + r.kept, 0),
  minutes: Math.round((Date.now() - t0) / 60_000),
  tokens,
};
console.log(JSON.stringify(summary, null, 1));
if (reportPath) writeFileSync(reportPath, JSON.stringify({ summary, results }, null, 1));
process.exit(0);
