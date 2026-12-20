/**
 * KONAN CALCULATOR — Synthétiseur sonore hors-ligne (Web Audio API, 0 fichier MP3) & Haptique légère.
 *
 * - Chiffres & virgule : « pop » feutré et doux (~45 ms)
 * - Opérateurs & f(x)  : clic cristallin (~48 ms)
 * - Touche « = »       : court carillon positif à 2 notes
 * - « AC » / erreur    : doux « whoosh » grave non agressif
 *
 * Persiste le choix ON/OFF dans localStorage ('konan_calc_sound_muted').
 */

const STORAGE_KEY = 'konan_calc_sound_muted';
export const CALC_INTRO_SEEN_KEY = 'konan_calc_intro_seen_v2';

let seenIntroInMemory = false;

/** Vrai si la séquence d'ouverture unique ("Boot Tech") a déjà été vue au moins une fois. */
export function hasSeenCalculatorIntro(): boolean {
  if (seenIntroInMemory) return true;
  if (typeof window === 'undefined' && typeof globalThis === 'undefined') return false;
  try {
    const store = typeof window !== 'undefined' ? window.localStorage : (globalThis as unknown as { localStorage?: Storage }).localStorage;
    if (store?.getItem(CALC_INTRO_SEEN_KEY) === 'true') {
      seenIntroInMemory = true;
      return true;
    }
  } catch {
    // Stockage indisponible
  }
  return false;
}

/**
 * Marque IMMÉDIATEMENT la séquence d'intro comme vue (dès t = 0 ms à la 1ère ouverture),
 * afin qu'elle ne se rejoue plus jamais, même si l'élève ferme, passe ou quitte la leçon.
 */
export function markCalculatorIntroSeen(): void {
  seenIntroInMemory = true;
  try {
    const store = typeof window !== 'undefined' ? window.localStorage : (globalThis as unknown as { localStorage?: Storage }).localStorage;
    store?.setItem(CALC_INTRO_SEEN_KEY, 'true');
  } catch {
    // Stockage indisponible : seenIntroInMemory empêche toute répétition dans la session
  }
}

/** Pour les tests unitaires uniquement : réinitialise le drapeau en mémoire. */
export function __resetIntroMemoryForTests(): void {
  seenIntroInMemory = false;
}

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => { /* repris au prochain geste */ });
  }
  return audioCtx;
}

export function isCalculatorSoundMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setCalculatorSoundMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
  } catch {
    // Stockage indisponible
  }
}

export function triggerLightHaptic(durationMs = 10): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Non supporté sur iOS Safari / desktop
  }
}

export const calcSound = {
  /** Petit pop doux feutré (~45 ms) pour les chiffres et la virgule. */
  digit(): void {
    triggerLightHaptic(8);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.044);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.048);
  },

  /** Clic clair et cristallin (~48 ms) pour les opérateurs et fonctions f(x). */
  operator(): void {
    triggerLightHaptic(10);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.052);
  },

  /** Court carillon positif doux à 2 notes pour « = ». */
  equals(): void {
    triggerLightHaptic(14);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 523.25, start: 0, dur: 0.075 },     // Do5
      { freq: 783.99, start: 0.055, dur: 0.115 }, // Sol5
    ];

    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.start);

      gain.gain.setValueAtTime(0.0001, now + note.start);
      gain.gain.linearRampToValueAtTime(0.07, now + note.start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.start);
      osc.stop(now + note.start + note.dur + 0.005);
    }
  },

  /** Doux whoosh grave non agressif pour « AC » ou une erreur de calcul. */
  clearOrError(): void {
    triggerLightHaptic(12);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(88, now + 0.115);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.125);
  },

  /** Micro-clic soyeux pour basculer Standard | f(x), DEG | RAD ou S⇔D. */
  switchTab(): void {
    triggerLightHaptic(7);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.028);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.034);
  },

  /** Très léger whoosh d'entrée (0 ms) lors de l'unique séquence "Boot Tech". */
  bootWhoosh(): void {
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(265, now + 0.095);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.036, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.105);
  },

  /**
   * Son doux « pim » synchronisé avec les 3 LED vertes de l'intro unique :
   * - step 1 (150 ms) : Do5 (~523,25 Hz)
   * - step 2 (330 ms) : Mi5 (~659,25 Hz)
   * - step 3 (510 ms) : Sol5 (~783,99 Hz, légèrement plus brillant avec court fondu)
   */
  bootPim(step: 1 | 2 | 3): void {
    triggerLightHaptic(step === 3 ? 10 : 6);
    if (isCalculatorSoundMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const freq = step === 1 ? 523.25 : step === 2 ? 659.25 : 783.99;
    const dur = step === 3 ? 0.145 : 0.095;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(step === 3 ? 0.062 : 0.048, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.006);

    // Harmonique cristalline douce (+1 octave) uniquement sur le 3e point vert (Sol5 -> Sol6)
    if (step === 3) {
      const shimmer = ctx.createOscillator();
      const sGain = ctx.createGain();
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(freq * 2, now);

      sGain.gain.setValueAtTime(0.0001, now);
      sGain.gain.linearRampToValueAtTime(0.016, now + 0.006);
      sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);

      shimmer.connect(sGain);
      sGain.connect(ctx.destination);
      shimmer.start(now);
      shimmer.stop(now + 0.13);
    }
  },
};
