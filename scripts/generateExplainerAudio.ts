/**
 * Fabrique la voix des explications animées : un grand frère posé (Gemini TTS « Achird », voix « amicale »), UNE fois par
 * phrase, rangée dans public/explainer-audio/<leçon>/<clé>-<empreinte>.m4a (voir src/features/explainer/audio.ts).
 * Une phrase déjà fabriquée n'est jamais refaite ; une phrase modifiée change d'empreinte et est refaite ; les
 * anciens fichiers qui ne servent plus sont supprimés.
 *
 * Coût : voix Gemini ≈ 0,00025 $ par seconde de parole (≈ 0,05 $ pour une explication de 3 à 4 minutes).
 * La clé GEMINI_API_KEY est lue dans .env.local (jamais affichée).
 * Compression : Python + paquet « av » (EXPLAINER_PYTHON = chemin de ce Python, sinon « python »).
 * Ensuite, scripts/explainerTimings.py (faster-whisper, local, gratuit) note le moment de chaque mot dit, pour que les
 * sous-titres suivent exactement la voix.
 *
 * Choix du 2026-12-23 (fondateur : « grand frère, lentement ») : 5 voix masculines comparées sur la même phrase.
 * Puck (KONÉ) et Umbriel parlent vite (3,5 mots/s) ; Achird ≈ 2,9 mots/s et bien articulée. Une consigne de jeu
 * (« lis lentement… ») est LUE À VOIX HAUTE par toutes les voix : on n'en met pas. Vitesse : NORMALE (après écoute,
 * le fondateur a refusé le son ralenti de 15 %). Réglables : EXPLAINER_VOICE, EXPLAINER_SLOW (1 = normal).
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
const VOICE = process.env.EXPLAINER_VOICE || 'Achird';
const SLOW = Number(process.env.EXPLAINER_SLOW || 1);

function apiKey(): string {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  const env = readFileSync(join(ROOT, '.env.local'), 'utf8');
  const m = env.match(/^\s*(?:VITE_)?GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
  if (!m) throw new Error('GEMINI_API_KEY absente de .env.local');
  return m[1].trim();
}

async function main() {
  const python = process.env.EXPLAINER_PYTHON || 'python';
  const tmp = join(tmpdir(), 'konan-explainer-audio');
  mkdirSync(tmp, { recursive: true });
  let made = 0;
  let missing = 0;
  let seconds = 0;
  for (const def of EXPLAINERS) {
    if (only && def.id !== only) continue;
    const dir = join(ROOT, 'public', 'explainer-audio', def.id);
    mkdirSync(dir, { recursive: true });
    const expected = new Set<string>();
    for (const line of allLines(def)) {
      const rel = audioPath(def.id, line);
      const file = join(ROOT, 'public', rel);
      expected.add(rel.split('/').pop()!);
      expected.add(rel.split('/').pop()!.replace(/\.m4a$/, '.json'));
      if (existsSync(file)) continue;
      missing++;
      if (dry) {
        console.log(`[à faire] ${def.id} / ${line.key} : ${line.text}`);
        continue;
      }
      const key = apiKey();
      const res = await synthesizeSpeech(key, line.text, { voice: VOICE, totalMs: 90_000 });
      const { pcm, rate } = readPcm(Buffer.from(res.base64, 'base64'), 'audio/wav');
      const slowed = SLOW > 1.01 ? timeStretch(pcm, rate, SLOW) : pcm;
      const wav = join(tmp, `${line.key}.wav`);
      writeFileSync(wav, wavFromPcm(slowed, rate));
      res.seconds = Math.round(slowed.length / rate);
      execFileSync(python, ['-I', join(ROOT, 'scripts', 'encodeExplainerAudio.py'), wav, file], { stdio: 'inherit' });
      unlinkSync(wav);
      made++;
      seconds += res.seconds;
      console.log(`[ok] ${def.id} / ${line.key} (${res.seconds} s)`);
    }
    // Anciennes phrases qui ne servent plus
    for (const f of readdirSync(dir)) {
      if ((f.endsWith('.m4a') || f.endsWith('.json')) && !expected.has(f)) {
        if (dry) console.log(`[à supprimer] ${def.id} / ${f}`);
        else rmSync(join(dir, f));
      }
    }
    // Moments des mots (sous-titres synchronisés), calculés sur l'ordinateur : gratuit.
    if (!dry) {
      try {
        execFileSync(python, ['-I', '-W', 'ignore', join(ROOT, 'scripts', 'explainerTimings.py'), dir], { stdio: 'inherit' });
      } catch {
        console.warn(`[attention] moments des mots non calculés pour ${def.id} (faster-whisper manquant ?) : sous-titres au temps estimé.`);
      }
    }
  }
  console.log(dry ? `${missing} phrase(s) à fabriquer.` : `${made} phrase(s) fabriquée(s), ${seconds} s de voix (≈ ${(seconds * 0.00025).toFixed(3)} $).`);
}

main().catch((e) => {
  console.error(e?.message || e);
  process.exit(1);
});
