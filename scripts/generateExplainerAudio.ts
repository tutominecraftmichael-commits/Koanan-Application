/**
 * Fabrique la voix des explications animées, UNE fois par phrase, rangée dans
 * public/explainer-audio/<leçon>/<clé>-<empreinte>.m4a (voir src/features/explainer/audio.ts).
 * Une phrase déjà fabriquée n'est jamais refaite ; une phrase modifiée (ou une nouvelle version de voix) change
 * d'empreinte et est refaite ; les anciens fichiers qui ne servent plus sont supprimés À LA FIN.
 *
 * VOIX (fondateur, 2026-12-23 : « on va utiliser la version gratuite ») :
 * - par défaut « free » : Chatterbox, sur l'ordinateur, 0 $ (scripts/ttsFreeVoice.py), qui imite le grand frère
 *   (scripts/voices/grand-frere.wav, extrait de la voix Gemini « Achird » choisie par le fondateur).
 *   Python à part : EXPLAINER_TTS_PYTHON (torch + chatterbox-tts + soundfile). Lent sans carte graphique.
 * - « gemini » (EXPLAINER_ENGINE=gemini) : Gemini TTS « Achird », PAYANT (≈ 0,00025 $ par seconde) : seulement
 *   avec l'accord du fondateur. Clé GEMINI_API_KEY lue dans .env.local (jamais affichée).
 * Ensuite : compression AAC 32 kb/s (scripts/encodeExplainerAudio.py) et moments des mots pour les sous-titres
 * (scripts/explainerTimings.py, faster-whisper, local) : Python EXPLAINER_PYTHON (paquets av + faster-whisper).
 *
 *   npx tsx scripts/generateExplainerAudio.ts --dry            → liste ce qui manque, sans rien fabriquer
 *   npx tsx scripts/generateExplainerAudio.ts [--lesson <id>]  → fabrique ce qui manque
 *   npx tsx scripts/generateExplainerAudio.ts --export <dossier> → prépare <dossier>/konan-voix-a-faire.zip pour
 *     Google Colab (carte graphique gratuite, carnet scripts/colab/konan_voix.ipynb) ; le konan-voix-faites.zip
 *     rendu se dézippe à la racine du projet (public/explainer-audio/...). Rien n'est fabriqué ni supprimé ici.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { EXPLAINERS } from '../src/features/explainer/lessons/index';
import { allLines, audioPath, type SpokenLine } from '../src/features/explainer/audio';
// @ts-expect-error module JS du serveur
import { readPcm, synthesizeSpeech, timeStretch, wavFromPcm } from '../api/_tutorVoice.js';

const ROOT = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const only = args.includes('--lesson') ? args[args.indexOf('--lesson') + 1] : null;
const exportDir = args.includes('--export') ? args[args.indexOf('--export') + 1] : null;
const ENGINE = (process.env.EXPLAINER_ENGINE || 'free') as 'free' | 'gemini';
const VOICE = process.env.EXPLAINER_VOICE || 'Achird';
const SLOW = Number(process.env.EXPLAINER_SLOW || 1);
const python = process.env.EXPLAINER_PYTHON || 'python';
const ttsPython = process.env.EXPLAINER_TTS_PYTHON || python;

function apiKey(): string {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const env = readFileSync(join(ROOT, '.env.local'), 'utf8');
  const m = env.match(/^\s*(?:VITE_)?GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
  if (!m) throw new Error('GEMINI_API_KEY absente de .env.local');
  return m[1].trim();
}

/** Les explications d'histoire-géo sont des scénarios : les questions (muettes) n'ont pas besoin du cours ici. */
async function historyLessons(): Promise<{ id: string; lines: SpokenLine[] }[]> {
  registerHooks({ load(url, context, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, context); } });
  const { HISTORY_LESSONS } = await import('../src/features/explainer/history/list');
  const { buildHistory, mapsOf } = await import('../src/features/explainer/history/build');
  const { loadMap } = await import('../src/features/explainer/history/maps');
  const out: { id: string; lines: SpokenLine[] }[] = [];
  for (const [id, load] of Object.entries(HISTORY_LESSONS)) {
    const l = (await load()).default;
    await Promise.all(mapsOf(l).map(loadMap));
    out.push({ id, lines: allLines(buildHistory(id, l, undefined)) });
  }
  return out;
}

interface Job {
  lesson: string;
  key: string;
  text: string;
  wav: string;
  file: string;
}

const encode = (wav: string, file: string) => {
  execFileSync(python, ['-I', join(ROOT, 'scripts', 'encodeExplainerAudio.py'), wav, file], { stdio: 'inherit' });
  unlinkSync(wav);
};

async function main() {
  const tmp = join(tmpdir(), 'konan-explainer-audio');
  mkdirSync(tmp, { recursive: true });
  const jobs: Job[] = [];
  const expectedByDir = new Map<string, Set<string>>();

  for (const def of [...EXPLAINERS.map((d) => ({ id: d.id, lines: allLines(d) })), ...(await historyLessons())]) {
    if (only && def.id !== only) continue;
    const dir = join(ROOT, 'public', 'explainer-audio', def.id);
    mkdirSync(dir, { recursive: true });
    const expected = new Set<string>();
    expectedByDir.set(dir, expected);
    for (const line of def.lines) {
      const rel = audioPath(def.id, line);
      const file = join(ROOT, 'public', rel);
      const name = rel.split('/').pop()!;
      expected.add(name);
      expected.add(name.replace(/\.m4a$/, '.json'));
      if (existsSync(file)) continue;
      jobs.push({ lesson: def.id, key: line.key, text: line.text, wav: join(tmp, `${def.id}__${line.key}.wav`), file });
      if (dry) console.log(`[à faire] ${def.id} / ${line.key} : ${line.text}`);
    }
  }

  if (exportDir) {
    // Paquet pour Colab : les phrases, la voix du grand frère et les deux programmes, tout à la racine du zip (un zip
    // fait par Windows écrit les dossiers avec « \ », que Colab lirait comme un nom de fichier).
    const pack = join(tmp, 'colab-paquet');
    rmSync(pack, { recursive: true, force: true });
    mkdirSync(pack, { recursive: true });
    // Une phrase qui revient dans plusieurs leçons n'est fabriquée qu'une fois ; « copies » dit où la recopier au retour.
    const travaux = [...new Set(jobs.map((j) => j.text))].map((text) => {
      const [out, ...copies] = jobs.filter((j) => j.text === text).map((j) => relative(ROOT, j.file).split(sep).join('/'));
      return copies.length ? { text, out, copies } : { text, out };
    });
    writeFileSync(join(pack, 'travaux.json'), JSON.stringify(travaux, null, 1), 'utf8');
    copyFileSync(join(ROOT, 'scripts', 'voices', 'grand-frere.wav'), join(pack, 'grand-frere.wav'));
    for (const f of ['fabrique.py', 'moments.py']) copyFileSync(join(ROOT, 'scripts', 'colab', f), join(pack, f));
    mkdirSync(exportDir, { recursive: true });
    const zip = join(exportDir, 'konan-voix-a-faire.zip');
    rmSync(zip, { force: true });
    execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${join(pack, '*')}' -DestinationPath '${zip}'`], { stdio: 'inherit' });
    copyFileSync(join(ROOT, 'scripts', 'colab', 'konan_voix.ipynb'), join(exportDir, 'konan_voix.ipynb'));
    console.log(`${travaux.length} phrase(s) dans ${zip} (+ konan_voix.ipynb), pour ${jobs.length} voix.`);
    return;
  }

  if (!dry && jobs.length) {
    if (ENGINE === 'free') {
      // Toutes les phrases d'un coup : le modèle n'est chargé qu'une fois.
      const list = join(tmp, 'travaux.json');
      writeFileSync(list, JSON.stringify(jobs.map((j) => ({ text: j.text, wav: j.wav }))), 'utf8');
      execFileSync(ttsPython, ['-W', 'ignore', join(ROOT, 'scripts', 'ttsFreeVoice.py'), list], { stdio: 'inherit' });
      for (const j of jobs) encode(j.wav, j.file);
      console.log(`${jobs.length} phrase(s) fabriquée(s) avec la voix gratuite (0 $).`);
    } else {
      let seconds = 0;
      for (const j of jobs) {
        const res = await synthesizeSpeech(apiKey(), j.text, { voice: VOICE, totalMs: 90_000 });
        const { pcm, rate } = readPcm(Buffer.from(res.base64, 'base64'), 'audio/wav');
        const slowed = SLOW > 1.01 ? timeStretch(pcm, rate, SLOW) : pcm;
        writeFileSync(j.wav, wavFromPcm(slowed, rate));
        seconds += slowed.length / rate;
        encode(j.wav, j.file);
        console.log(`[ok] ${j.lesson} / ${j.key}`);
      }
      console.log(`${jobs.length} phrase(s) fabriquée(s), ${Math.round(seconds)} s de voix Gemini (≈ ${(seconds * 0.00025).toFixed(3)} $).`);
    }
  }

  for (const [dir, expected] of expectedByDir) {
    // Anciennes phrases qui ne servent plus (après la fabrication : rien n'est perdu si elle échoue)
    for (const f of readdirSync(dir)) {
      if ((f.endsWith('.m4a') || f.endsWith('.json')) && !expected.has(f)) {
        if (dry) console.log(`[à supprimer] ${f}`);
        else rmSync(join(dir, f));
      }
    }
    // Moments des mots (sous-titres synchronisés), calculés sur l'ordinateur : gratuit.
    if (!dry) {
      try {
        execFileSync(python, ['-I', '-W', 'ignore', join(ROOT, 'scripts', 'explainerTimings.py'), dir], { stdio: 'inherit' });
      } catch {
        console.warn(`[attention] moments des mots non calculés dans ${dir} (faster-whisper manquant ?) : sous-titres au temps estimé.`);
      }
    }
  }
  if (dry) console.log(`${jobs.length} phrase(s) à fabriquer.`);
}

main().catch((e) => {
  console.error(e?.message || e);
  process.exit(1);
});
