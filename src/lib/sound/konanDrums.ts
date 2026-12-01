/**
 * Sons « style KONAN » du bouton Prêt (2026-12-01, demande du fondateur) — fabriqués dans le navigateur
 * (Web Audio), aucun fichier, rien de copié :
 *  - startTamTam() : petite phrase de tam-tam africain, joyeuse et DOUCE (djembé grave, claquement, shaker
 *    très léger, quelques notes de kalimba), EN BOUCLE avec un court silence entre deux reprises, tant que le
 *    bouton « Prêt » attend ; s'arrête seule après 25 s ;
 *  - playReadyHit() : le « Gbannnhh » — un coup de percussion grave et rond, avec un éclat de kalimba,
 *    au moment où l'élève touche « Prêt » ;
 *  - stopTamTam() : fondu rapide.
 * Coupé si l'élève a désactivé les sons (soundFX).
 */
import { soundFX } from '../audioEffects';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let loopTimer: number | null = null;
let stopTimer: number | null = null;
let nextBeatAt = 0;
let step = 0;

const BPM = 104;
const EIGHTH = 60 / BPM / 2;
// Motif de 8 croches : D = « doum » (grave), T = tonique, K = claquement (« tek »)
const PATTERN = ['D', '', 'K', 'T', 'D', 'T', 'K', ''];
// Kalimba (pentatonique, joyeuse) : une petite phrase toutes les 2 mesures
const KALIMBA = [523.25, 659.25, 783.99, 659.25]; // do, mi, sol, mi

function audio(): AudioContext | null {
  if (soundFX.getMuted()) return null;
  try {
    if (!ctx || ctx.state === 'closed') {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      ctx = new Ctx();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

/** Sortie commune : volume bas et filtre doux (jamais agressif, même fort). */
function out(c: AudioContext, volume: number): GainNode {
  const g = c.createGain();
  g.gain.value = volume;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 5200;
  g.connect(lp).connect(c.destination);
  return g;
}

let noiseBuf: AudioBuffer | null = null;
function noise(c: AudioContext): AudioBuffer {
  if (noiseBuf && noiseBuf.sampleRate === c.sampleRate) return noiseBuf;
  const b = c.createBuffer(1, Math.floor(c.sampleRate * 0.5), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noiseBuf = b;
  return b;
}

function drum(c: AudioContext, dest: AudioNode, at: number, f0: number, f1: number, decay: number, level: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(f0, at);
  o.frequency.exponentialRampToValueAtTime(f1, at + decay * 0.6);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(level, at + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  o.connect(g).connect(dest);
  o.start(at);
  o.stop(at + decay + 0.05);
}

function slap(c: AudioContext, dest: AudioNode, at: number, freq: number, decay: number, level: number) {
  const s = c.createBufferSource();
  s.buffer = noise(c);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = 1.2;
  const g = c.createGain();
  g.gain.setValueAtTime(level, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  s.connect(bp).connect(g).connect(dest);
  s.start(at);
  s.stop(at + decay + 0.02);
}

function kalimba(c: AudioContext, dest: AudioNode, at: number, f: number, level: number) {
  for (const [mult, lvl] of [[1, 1], [2.01, 0.25], [3.02, 0.08]] as const) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.value = f * mult;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level * lvl, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.9 / mult);
    o.connect(g).connect(dest);
    o.start(at);
    o.stop(at + 1);
  }
}

// En boucle avec respiration (2026-12-01, demande du fondateur) : 2 mesures jouées, puis un court silence
// (environ 2 s), puis ça reprend — tant que le bouton « Prêt » attend.
const PLAY_STEPS = PATTERN.length * 2;
const REST_STEPS = 7;
const CYCLE_STEPS = PLAY_STEPS + REST_STEPS;

function scheduleBeat(c: AudioContext, dest: AudioNode, at: number, n: number) {
  const i = n % CYCLE_STEPS;
  if (i >= PLAY_STEPS) return; // silence avant la reprise
  const hit = PATTERN[i % PATTERN.length];
  if (hit === 'D') drum(c, dest, at, 120, 62, 0.45, 0.9);
  if (hit === 'T') drum(c, dest, at, 230, 190, 0.18, 0.45);
  if (hit === 'K') slap(c, dest, at, 2600, 0.08, 0.5);
  slap(c, dest, at, 7000, 0.035, 0.07); // shaker très léger sur chaque croche
  // Kalimba : une note par temps sur la 2e mesure de la phrase
  const bar = Math.floor(i / PATTERN.length);
  if (bar === 1 && i % 2 === 0) kalimba(c, dest, at, KALIMBA[(i / 2) % KALIMBA.length], 0.32);
  // Dernière croche de la phrase : un « doum » qui conclut avant le silence
  if (i === PLAY_STEPS - 1) drum(c, dest, at, 110, 58, 0.6, 0.75);
}

/** Boucle de tam-tam douce (s'arrête seule après 25 s). */
export function startTamTam(): void {
  stopTamTam(true);
  const c = audio();
  if (!c) return;
  master = out(c, 0.0001);
  master.gain.exponentialRampToValueAtTime(0.16, c.currentTime + 0.6); // entrée en douceur
  step = 0;
  nextBeatAt = c.currentTime + 0.05;
  const tick = () => {
    if (!ctx || !master) return;
    while (nextBeatAt < ctx.currentTime + 0.25) {
      scheduleBeat(ctx, master, nextBeatAt, step);
      nextBeatAt += EIGHTH;
      step += 1;
    }
  };
  tick();
  loopTimer = window.setInterval(tick, 90);
  stopTimer = window.setTimeout(() => stopTamTam(), 25_000);
}

export function stopTamTam(immediate = false): void {
  if (loopTimer !== null) { window.clearInterval(loopTimer); loopTimer = null; }
  if (stopTimer !== null) { window.clearTimeout(stopTimer); stopTimer = null; }
  if (master && ctx) {
    const g = master;
    const now = ctx.currentTime;
    try {
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (immediate ? 0.03 : 0.25));
    } catch { /* déjà arrêté */ }
    window.setTimeout(() => { try { g.disconnect(); } catch { /* rien */ } }, 400);
  }
  master = null;
}

/**
 * Danse de la victoire (fin de leçon), style KONAN :
 *  - 'victoire' : roulement de djembé qui accélère, gros « doum », puis kalimba qui monte (do-mi-sol-do) ;
 *  - 'groove'   : une phrase de tam-tam joyeuse, puis deux notes de kalimba.
 */
export function playVictoryDrums(kind: 'victoire' | 'groove'): void {
  stopTamTam(true);
  const c = audio();
  if (!c) return;
  const dest = out(c, 0.3);
  const t0 = c.currentTime + 0.03;
  if (kind === 'victoire') {
    const roll = [0, 0.16, 0.3, 0.42, 0.52, 0.6, 0.67, 0.73];
    roll.forEach((dt, i) => (i % 2 === 0 ? slap(c, dest, t0 + dt, 2400, 0.07, 0.45) : drum(c, dest, t0 + dt, 230, 190, 0.15, 0.5)));
    drum(c, dest, t0 + 0.9, 100, 45, 1.3, 1);
    slap(c, dest, t0 + 0.9, 1400, 0.1, 0.5);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => kalimba(c, dest, t0 + 1.0 + i * 0.11, f, 0.3));
  } else {
    for (let i = 0; i < PATTERN.length * 2; i++) scheduleBeat(c, dest, t0 + i * EIGHTH, i);
    kalimba(c, dest, t0 + PATTERN.length * 2 * EIGHTH, 783.99, 0.3);
    kalimba(c, dest, t0 + PATTERN.length * 2 * EIGHTH + 0.12, 1046.5, 0.26);
  }
  window.setTimeout(() => { try { dest.disconnect(); } catch { /* rien */ } }, 6000);
}

/** « Gbannnhh » : coup de percussion grave, rond et doux + éclat de kalimba (signature KONAN). */
export function playReadyHit(): void {
  stopTamTam(true);
  const c = audio();
  if (!c) return;
  const dest = out(c, 0.42);
  const at = c.currentTime + 0.01;
  drum(c, dest, at, 95, 42, 1.5, 1); // le « Gbann » grave qui résonne
  drum(c, dest, at, 175, 120, 0.55, 0.5); // le corps du tambour
  slap(c, dest, at, 1400, 0.12, 0.55); // la frappe de la main
  kalimba(c, dest, at + 0.06, 783.99, 0.28); // éclat lumineux
  kalimba(c, dest, at + 0.12, 1046.5, 0.22);
  window.setTimeout(() => { try { dest.disconnect(); } catch { /* rien */ } }, 2200);
}
