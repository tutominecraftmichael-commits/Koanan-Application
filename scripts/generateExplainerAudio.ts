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
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { EXPLAINERS } from '../src/features/explainer/lessons/index';
import { allLines, audioPath } from '../src/features/explainer/audio';
// @ts-expect-error module JS du serveur
import { readPcm, synthesizeSpeech, timeStretch, wavFromPcm } from '../api/_tutorVoice.js';

const ROOT = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const only = args.includes('--lesson') ? args[args.indexOf('--lesson') + 1] : null;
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

  for (const def of EXPLAINERS) {
    if (only && def.id !== only) continue;
    const dir = join(ROOT, 'public', 'explainer-audio', def.id);
    mkdirSync(dir, { recursive: true });
    const expected = new Set<string>();
    expectedByDir.set(dir, expected);
    for (const line of allLines(def)) {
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
