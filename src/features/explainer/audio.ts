/**
 * Voix des explications animées : la voix du grand frère (Gemini « Achird », vitesse normale), enregistrée UNE fois à
 * l'avance par scripts/generateExplainerAudio.ts → public/explainer-audio/<leçon>/<clé>-<empreinte>.m4a.
 * Le nom du fichier contient une empreinte du texte dit : si on change la phrase, l'ancien fichier n'est plus
 * utilisé et le script en fabrique un nouveau. Sans fichier (pas encore généré, hors ligne) : sous-titres seuls.
 */
import type { ExplainerDef, ExplainerScene } from './types';

/** Empreinte courte et stable d'un texte (FNV-1a 32 bits). */
export function textHash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** Texte écrit → texte à dire (sans les marques de mise en valeur ni les guillemets). */
export function plainSpoken(text: string): string {
  return text.replace(/\*\*/g, '').replace(/«\s*|\s*»/g, '').replace(/\s+/g, ' ').trim();
}

export interface SpokenLine {
  key: string;
  text: string;
}

/**
 * Ce que dit la voix pendant une scène. La voix parle SEULEMENT quand on fait cours : pendant une question
 * (énoncé, correction, relier), elle se tait (fondateur, 2026-12-23).
 */
export function sceneLine<S>(scene: ExplainerScene<S>): SpokenLine | null {
  if (scene.quiz) return null;
  return { key: scene.id, text: scene.say ?? plainSpoken(scene.text) };
}

export function audioPath(lessonId: string, line: SpokenLine): string {
  return `/explainer-audio/${lessonId}/${line.key}-${textHash(line.text)}.m4a`;
}

/** Toutes les phrases d'une leçon (pour le script de génération). */
export function allLines<S>(def: ExplainerDef<S>): SpokenLine[] {
  const out: SpokenLine[] = [];
  for (const sc of def.scenes) {
    const line = sceneLine(sc);
    if (line) out.push(line);
  }
  return out;
}

/** Une phrase en cours : on peut l'arrêter et savoir où en est la voix (0 → 1), pour les sous-titres. */
export interface LineHandle {
  stop: () => void;
  progress: () => number;
}

/** Petits silences au début et à la fin des fichiers de voix (s). */
const LEAD_S = 0.15;
const TAIL_S = 0.35;

/**
 * Lecteur unique : une phrase à la fois. onEnd est appelé à la fin, ou après le temps de lecture si le fichier
 * manque (src null : pas de voix voulue). progress() suit la voix, ou le temps de lecture sans voix.
 */
let el: HTMLAudioElement | null = null;

export function playLine(src: string | null, fallbackMs: number, onEnd: () => void): LineHandle {
  let done = false;
  let fallback = 0;
  let timerStart = 0;
  let mode: 'wait' | 'audio' | 'timer' = 'wait';
  const startTimer = () => {
    mode = 'timer';
    timerStart = performance.now();
    clearTimeout(fallback);
    fallback = window.setTimeout(finish, fallbackMs);
  };
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(fallback);
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.onplaying = null;
    }
    onEnd();
  };
  if (typeof window === 'undefined') {
    onEnd();
    return { stop: () => {}, progress: () => 1 };
  }
  let audio: HTMLAudioElement | null = null;
  if (!src) startTimer();
  else {
    if (!el) el = new Audio();
    audio = el;
    audio.onended = finish;
    audio.onplaying = () => {
      if (mode === 'wait') mode = 'audio';
    };
    audio.onerror = () => {
      // Pas de voix pour cette phrase : on laisse le temps de lire le sous-titre.
      if (audio) audio.onerror = null;
      if (!done) startTimer();
    };
    audio.src = src;
    audio.currentTime = 0;
    audio.play().catch(() => {
      if (!done && mode !== 'timer') startTimer();
    });
  }
  const progress = () => {
    if (done) return 1;
    if (mode === 'timer') return Math.min(1, (performance.now() - timerStart) / fallbackMs);
    if (mode === 'audio' && audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      const span = Math.max(0.3, audio.duration - LEAD_S - TAIL_S);
      return Math.max(0, Math.min(1, (audio.currentTime - LEAD_S) / span));
    }
    return 0;
  };
  return {
    stop: () => {
      done = true;
      clearTimeout(fallback);
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
        audio.onplaying = null;
        audio.pause();
      }
    },
    progress,
  };
}

export function stopAudio() {
  el?.pause();
}
