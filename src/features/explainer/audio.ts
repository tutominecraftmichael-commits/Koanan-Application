/**
 * Voix des explications animées : la voix de KONAN (Gemini « Puck », la même que KONÉ), enregistrée UNE fois à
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

/** Ce que dit la voix pendant une scène : la phrase, puis (questions) l'explication après la réponse. */
export function sceneLines<S>(scene: ExplainerScene<S>): { main: SpokenLine; explain?: SpokenLine } {
  const main = { key: scene.id, text: scene.say ?? plainSpoken(scene.text) };
  if (!scene.quiz) return { main };
  return { main, explain: { key: `${scene.id}-explication`, text: plainSpoken(scene.quiz.explain) } };
}

export function audioPath(lessonId: string, line: SpokenLine): string {
  return `/explainer-audio/${lessonId}/${line.key}-${textHash(line.text)}.m4a`;
}

/** Toutes les phrases d'une leçon (pour le script de génération). */
export function allLines<S>(def: ExplainerDef<S>): SpokenLine[] {
  const out: SpokenLine[] = [];
  for (const sc of def.scenes) {
    const { main, explain } = sceneLines(sc);
    out.push(main);
    if (explain) out.push(explain);
  }
  return out;
}

/** Lecteur unique : une phrase à la fois. onEnd est appelé à la fin, ou après le temps de lecture si le fichier manque. */
let el: HTMLAudioElement | null = null;

export function playLine(src: string, fallbackMs: number, onEnd: () => void): () => void {
  if (typeof window === 'undefined') {
    onEnd();
    return () => {};
  }
  if (!el) el = new Audio();
  const audio = el;
  let done = false;
  let fallback = 0;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(fallback);
    audio.onended = null;
    audio.onerror = null;
    onEnd();
  };
  audio.onended = finish;
  audio.onerror = () => {
    // Pas de voix pour cette phrase : on laisse le temps de lire le sous-titre.
    audio.onerror = null;
    clearTimeout(fallback);
    fallback = window.setTimeout(finish, fallbackMs);
  };
  audio.src = src;
  audio.currentTime = 0;
  audio.play().catch(() => {
    if (!done) {
      clearTimeout(fallback);
      fallback = window.setTimeout(finish, fallbackMs);
    }
  });
  return () => {
    done = true;
    clearTimeout(fallback);
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  };
}

export function stopAudio() {
  el?.pause();
}
