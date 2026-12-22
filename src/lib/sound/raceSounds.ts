/**
 * Sons de la Course aux Questions (2026-12-03), tout en synthèse Web Audio : rien à télécharger.
 * Bande-son validée par le fondateur dans la maquette : pas en bois, cloche qui monte avec la série,
 * musique de course (grosse caisse, shaker, basse, balafon) qui accélère dans la dernière ligne droite,
 * fanfare de cuivres pour le gagnant, trombone triste pour le perdant.
 * Respecte les réglages « Musique » et « Sons » des Paramètres (lib/soundSettings) : plus aucun bouton
 * son sur les écrans (fondateur, 2026-12-21).
 */
import { isMusicOn, isSfxOn, SOUND_SETTINGS_EVENT } from '../soundSettings';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfx: GainNode | null = null;
let mus: GainNode | null = null;
let verb: ConvolverNode | null = null;
let hol: GainNode | null = null; // musique de l'Événement Fêtes (volume réglable à part)
let noiseBuf: AudioBuffer | null = null;

// Réglage changé dans les Paramètres : la musique des Fêtes s'arrête (ou reprend) tout de suite
if (typeof window !== 'undefined') window.addEventListener(SOUND_SETTINGS_EVENT, () => applyHolidayMusic());

function ac(): AudioContext | null {
  if (ctx) {
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  }
  const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return null;
  try {
    const c = new C();
    ctx = c;
    master = c.createGain(); master.gain.value = 0.9; master.connect(c.destination);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.connect(master);
    sfx = c.createGain(); sfx.gain.value = 0.9; sfx.connect(comp);
    mus = c.createGain(); mus.gain.value = 0.28; mus.connect(comp);
    hol = c.createGain(); hol.gain.value = 0; hol.connect(mus);
    const len = Math.floor(c.sampleRate * 1.7);
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
    }
    verb = c.createConvolver(); verb.buffer = buf;
    const wet = c.createGain(); wet.gain.value = 0.24; verb.connect(wet); wet.connect(comp);
    return c;
  } catch {
    return null;
  }
}
/** À appeler sur un geste de l'élève (le navigateur n'autorise le son qu'après un toucher). */
export function unlockRaceAudio(): void { ac(); }

const N = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
interface VoiceOpts { type?: OscillatorType; f?: number; f2?: number; t?: number; a?: number; d?: number; v?: number; music?: boolean; holiday?: boolean; rev?: number; filter?: { f: number; f2?: number; type?: BiquadFilterType; q?: number }; detune?: number; vib?: number }
function voice(o: VoiceOpts): void {
  const { type = 'sine', f = 440, f2 = 0, t = 0, a = 0.005, d = 0.2, v = 0.2, holiday = false, rev = 0, filter, detune = 0, vib = 0 } = o;
  const music = o.music || holiday;
  if (music ? !isMusicOn() : !isSfxOn()) return; // réglages « Musique » / « Sons » des Paramètres
  const c = ac(); if (!c || !sfx || !mus || !verb) return;
  const t0 = c.currentTime + t;
  const osc = c.createOscillator(); osc.type = type; osc.frequency.setValueAtTime(f, t0);
  if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t0 + a + d);
  osc.detune.value = detune;
  if (vib) {
    const l = c.createOscillator(); const lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = vib;
    l.connect(lg); lg.connect(osc.frequency); l.start(t0); l.stop(t0 + a + d + 0.1);
  }
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
  let node: AudioNode = osc;
  if (filter) {
    const fl = c.createBiquadFilter(); fl.type = filter.type || 'lowpass'; fl.frequency.setValueAtTime(filter.f, t0);
    if (filter.f2) fl.frequency.exponentialRampToValueAtTime(filter.f2, t0 + a + d);
    fl.Q.value = filter.q || 0.8; osc.connect(fl); node = fl;
  }
  node.connect(g); g.connect(holiday && hol ? hol : music ? mus : sfx);
  if (rev) {
    const s = c.createGain(); s.gain.value = rev; g.connect(s);
    // La réverbération de la musique des Fêtes passe par son propre volume (elle s'éteint avec elle)
    s.connect(holiday && hol ? holVerb() : verb);
  }
  osc.start(t0); osc.stop(t0 + a + d + 0.05);
}
interface NoiseOpts { t?: number; d?: number; v?: number; type?: BiquadFilterType; f?: number; f2?: number; q?: number; music?: boolean; holiday?: boolean }
function noise(o: NoiseOpts): void {
  const { t = 0, d = 0.1, v = 0.2, type = 'bandpass', f = 1000, f2 = 0, q = 1, music = false, holiday = false } = o;
  if (music || holiday ? !isMusicOn() : !isSfxOn()) return;
  const c = ac(); if (!c || !sfx || !mus) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const dd = noiseBuf.getChannelData(0);
    for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1;
  }
  const t0 = c.currentTime + t; const s = c.createBufferSource(); s.buffer = noiseBuf;
  const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t0); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + d); fl.Q.value = q;
  const g = c.createGain(); g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  s.connect(fl); fl.connect(g); g.connect(holiday && hol ? hol : music ? mus : sfx);
  s.start(t0); s.stop(t0 + d + 0.05);
}

export const raceSfx = {
  tap() { voice({ f: 1100, f2: 700, d: 0.05, v: 0.07 }); },
  step() { noise({ d: 0.045, v: 0.45, f: 2300, q: 7 }); voice({ f: N(74), f2: N(79), d: 0.1, v: 0.13 }); },
  stepOpp() { noise({ d: 0.04, v: 0.14, f: 1500, q: 7 }); voice({ f: N(67), f2: N(71), d: 0.08, v: 0.05 }); },
  back() { voice({ type: 'triangle', f: N(71), f2: N(60), d: 0.2, v: 0.14 }); noise({ d: 0.1, v: 0.14, type: 'lowpass', f: 700 }); },
  backOpp() { voice({ type: 'triangle', f: N(64), f2: N(55), d: 0.16, v: 0.05 }); },
  correct(combo: number) {
    const b = N(84 + Math.min(combo, 7));
    voice({ f: b, d: 0.5, v: 0.15, rev: 0.5 }); voice({ f: b * 2.01, d: 0.22, v: 0.05 }); voice({ f: b * 1.5, t: 0.06, d: 0.45, v: 0.08, rev: 0.5 });
  },
  wrong() { voice({ type: 'square', f: 155, f2: 112, d: 0.24, v: 0.07, filter: { f: 900 } }); voice({ type: 'square', f: 116, f2: 86, t: 0.02, d: 0.26, v: 0.06, filter: { f: 700 } }); },
  tick() { voice({ type: 'square', f: 1900, d: 0.018, v: 0.035, filter: { f: 3200 } }); },
  found() { [76, 79, 84, 88].forEach((m, i) => voice({ f: N(m), t: i * 0.075, d: 0.35, v: 0.11, rev: 0.5 })); },
  slam() { voice({ f: 170, f2: 42, d: 0.55, v: 0.55 }); noise({ d: 0.4, v: 0.32, type: 'lowpass', f: 1400, f2: 180 }); },
  whoosh() { noise({ d: 0.35, v: 0.2, type: 'bandpass', f: 280, f2: 3200, q: 2 }); },
  beep(hi: boolean) { const f = hi ? N(84) : N(76); voice({ f, d: 0.18, v: 0.17, rev: 0.3 }); voice({ f: f * 2, d: 0.08, v: 0.04 }); },
  go() {
    noise({ d: 0.55, v: 0.24, type: 'highpass', f: 400, f2: 7000 });
    [72, 76, 79, 84].forEach((m) => [-8, 8].forEach((dt) => voice({ type: 'sawtooth', f: N(m), a: 0.02, d: 0.55, v: 0.03, detune: dt, filter: { f: 1200, f2: 4200 }, rev: 0.4 })));
  },
  lead(mine: boolean) { (mine ? [79, 84, 88] : [72, 67]).forEach((m, i) => voice({ type: 'triangle', f: N(m), t: i * 0.08, d: 0.2, v: 0.1, rev: 0.3 })); },
  stretch() { [72, 79, 84, 79, 84].forEach((m, i) => voice({ type: 'square', f: N(m), t: i * 0.09, d: 0.1, v: 0.04, filter: { f: 2500 } })); },
  react() { voice({ f: N(88), f2: N(93), d: 0.08, v: 0.06 }); },
  coin() { voice({ type: 'square', f: N(95), d: 0.05, v: 0.035, filter: { f: 5000 } }); voice({ type: 'square', f: N(100), t: 0.05, d: 0.14, v: 0.035, filter: { f: 5000 } }); },
  over() { [0, 0.5, 1].forEach((t) => { voice({ f: N(81), t, d: 0.32, v: 0.14, rev: 0.5 }); voice({ f: N(88), t, d: 0.2, v: 0.05 }); }); },
  win() {
    const chords = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79, 84]];
    const at = [0, 0.26, 0.52, 0.86];
    const len = [0.22, 0.22, 0.28, 1.5];
    chords.forEach((ch, i) => ch.forEach((m) => [-7, 7].forEach((dt) => voice({ type: 'sawtooth', f: N(m), t: at[i], a: 0.03, d: len[i], v: 0.04, detune: dt, filter: { f: 900, f2: 3400 }, rev: 0.35 }))));
    for (let k = 0; k < 12; k++) noise({ t: 0.86 + k * 0.03, d: 0.12, v: 0.09, type: 'lowpass', f: 240 });
    voice({ f: N(36), t: 0.86, d: 1.3, v: 0.34 });
    [88, 91, 96, 100].forEach((m, i) => voice({ f: N(m), t: 1 + i * 0.08, d: 0.7, v: 0.045, rev: 0.6 }));
  },
  lose() { [67, 66, 65, 64].forEach((m, i) => voice({ type: 'sawtooth', f: N(m - 12), t: i * 0.42, a: 0.03, d: i === 3 ? 1.4 : 0.34, v: 0.085, filter: { f: 850 }, vib: i === 3 ? 7 : 0, rev: 0.3 })); },
};

/* Musique de course : groove qui accélère dans la dernière ligne droite */
const BASS = [48, 48, 55, 55, 53, 53, 55, 50];
const MEL = [72, 0, 76, 79, 0, 76, 74, 0, 72, 0, 74, 76, 0, 79, 81, 0];
const music = { on: false, next: 0, step: 0, bpm: 108, intense: false, timer: 0 as unknown as ReturnType<typeof setInterval> };
export function startRaceMusic(): void {
  const c = ac(); if (!c || music.on) return;
  Object.assign(music, { on: true, bpm: 108, intense: false, step: 0, next: c.currentTime + 0.1 });
  music.timer = setInterval(() => {
    if (!ctx) return;
    const spb = 60 / music.bpm / 2;
    while (music.next < ctx.currentTime + 0.15) {
      const t = music.next - ctx.currentTime;
      const s = music.step % 16;
      if (s % 4 === 0) voice({ f: 140, f2: 44, t, d: 0.22, v: 0.55, music: true });
      if (s % 8 === 4) noise({ t, d: 0.09, v: 0.2, f: 1600, q: 0.9, music: true });
      if (s % 2 === 1 || music.intense) noise({ t, d: 0.035, v: music.intense ? 0.09 : 0.07, type: 'highpass', f: 6500, music: true });
      if (s % 2 === 0) voice({ type: 'triangle', f: N(BASS[(s / 2) % 8]), t, d: 0.2, v: 0.2, music: true });
      const m = MEL[s];
      if (m) { voice({ f: N(m), t, d: 0.26, v: 0.08, music: true }); voice({ f: N(m) * 4, t, d: 0.04, v: 0.02, music: true }); }
      music.next += spb;
      music.step++;
    }
  }, 25);
}
export function intensifyRaceMusic(): void { music.intense = true; music.bpm = 126; }
export function stopRaceMusic(): void { music.on = false; clearInterval(music.timer); }

/* ---------------------------------------------------------------------------------------------
 * Musique de l'Événement Fêtes (2026-12-21) : mélodie de boîte à musique composée pour KONAN.
 * Couplet en la mineur (doux, un peu triste : la nostalgie des fêtes), refrain en do majeur (joyeux),
 * jouée en remix pop (voir plus bas). Boucle d'environ 33 s ; coupée avec le bouton son de l'événement et le « son coupé » de l'appli.
 * --------------------------------------------------------------------------------------------- */
let holVerbNode: ConvolverNode | null = null;
let holVerbOut: GainNode | null = null;
function holVerb(): AudioNode {
  const c = ctx!;
  if (!holVerbNode && verb && hol) {
    holVerbNode = c.createConvolver(); holVerbNode.buffer = verb.buffer;
    holVerbOut = c.createGain(); holVerbOut.gain.value = 0.5;
    holVerbNode.connect(holVerbOut); holVerbOut.connect(hol);
  }
  return holVerbNode || verb!;
}

// 6 croches par mesure (3/4). 0 = silence. Mélodie originale.
const XM_MEL: number[][] = [
  // Couplet (la mineur)
  [76, 0, 77, 76, 72, 0], [69, 0, 72, 0, 77, 0], [76, 0, 74, 72, 74, 0], [71, 0, 67, 0, 0, 0],
  [76, 0, 77, 76, 72, 0], [69, 0, 72, 77, 81, 0], [80, 0, 76, 0, 71, 0], [81, 0, 0, 0, 0, 0],
  // Refrain (do majeur)
  [79, 0, 84, 0, 83, 81], [79, 0, 74, 0, 79, 0], [81, 0, 84, 0, 83, 81], [77, 0, 81, 0, 0, 0],
  [79, 0, 84, 0, 86, 84], [83, 0, 79, 0, 74, 0], [77, 0, 76, 0, 74, 0], [76, 0, 0, 0, 0, 0],
];
const XM_CHORDS: { root: number; notes: number[] }[] = [
  { root: 45, notes: [57, 60, 64] }, { root: 41, notes: [57, 60, 65] }, { root: 48, notes: [55, 60, 64] }, { root: 43, notes: [55, 59, 62] },
  { root: 45, notes: [57, 60, 64] }, { root: 41, notes: [57, 60, 65] }, { root: 40, notes: [56, 59, 64] }, { root: 45, notes: [57, 60, 64] },
  { root: 48, notes: [55, 60, 64] }, { root: 43, notes: [55, 59, 62] }, { root: 45, notes: [57, 60, 64] }, { root: 41, notes: [57, 60, 65] },
  { root: 48, notes: [55, 60, 64] }, { root: 43, notes: [55, 59, 62] }, { root: 41, notes: [57, 60, 65] }, { root: 40, notes: [56, 59, 64] },
];
const xmas = { next: 0, step: 0, timer: 0 as unknown as ReturnType<typeof setInterval> };

function musicBox(m: number, t: number, v: number): void {
  const f = N(m);
  voice({ f, t, a: 0.004, d: 1.5, v, rev: 0.7, holiday: true });
  voice({ f: f * 2, t, a: 0.003, d: 0.45, v: v * 0.22, holiday: true });
  voice({ f: f * 4.01, t, a: 0.002, d: 0.12, v: v * 0.1, holiday: true });
}

/*
 * REMIX (fondateur, 2026-12-21 : « un remix, plus entraînant ») : la même mélodie de boîte à musique,
 * passée en 4/4 sur un rythme pop de Noël (132 bpm). Intro de 2 mesures (accords plaqués + grelots),
 * couplet en la mineur allégé (grosse caisse, claquement doux, grelots), montée de cloches, puis refrain
 * en do majeur à fond (claps sur 2 et 4, grelots en continu, accords plaqués « pa-pa-pa », basse qui marche,
 * cymbale à l'entrée). Rien n'est repris d'une chanson existante : mélodie et arrangement KONAN.
 */
// Place des 6 croches de la valse dans une mesure de 8 croches (la 1re note est tenue : rythme syncopé)
const REMIX_POS = [0, -1, 3, 4, 6, 7];
const XM_INTRO: { root: number; notes: number[] }[] = [{ root: 48, notes: [60, 64, 67] }, { root: 43, notes: [59, 62, 67] }];

function kick(t: number, v = 0.42): void { voice({ f: 150, f2: 46, t, a: 0.002, d: 0.24, v, holiday: true }); }
function clap(t: number, v = 0.16): void {
  noise({ t, d: 0.1, v, type: 'bandpass', f: 1700, q: 1.2, holiday: true });
  noise({ t: t + 0.012, d: 0.14, v: v * 0.7, type: 'bandpass', f: 2200, q: 1, holiday: true });
}
function bells(t: number, v: number): void { noise({ t, d: 0.06, v, type: 'highpass', f: 7200, holiday: true }); }
function stab(notes: number[], t: number, v: number): void {
  notes.forEach((n) => {
    voice({ type: 'triangle', f: N(n), t, a: 0.004, d: 0.2, v, holiday: true });
    voice({ f: N(n + 12), t, a: 0.003, d: 0.14, v: v * 0.45, holiday: true });
  });
}

/*
 * Deux musiques des Fêtes (fondateur, 2026-12-21) :
 *  - PARTOUT dans l'appli, le remix synthétisé ci-dessous joue en fond (saison des Fêtes, HolidayAmbientMusic) ;
 *  - l'ÉVÉNEMENT joue la chanson chantée « Les lumières de KONAN » (public/audio/konan-fetes.mp3,
 *    montage de 81 s : intro, couplet 1, puis le dernier refrain complet et la vraie fin).
 * Chaque écran « réclame » sa musique ; la réclamation la plus prioritaire joue (l'événement passe
 * devant le remix, qui reprend à sa fermeture ; KONÉ, l'oral et la Course demandent le silence). Rien ne
 * joue quand « Musique » est coupée dans les Paramètres ou que l'appli est en arrière-plan.
 * Sans fichier chanson, l'événement joue le remix.
 */
export type HolidayTrack = 'synth' | 'song' | 'none'; // 'none' : un écran demande le silence (ex. KONÉ qui parle)
interface HolidayClaim { owner: string; track: HolidayTrack; level: number; priority: number; order: number }
const claims: HolidayClaim[] = [];
let claimOrder = 0;
let playing: HolidayTrack | null = null;
let songRestart = false;

const SONG_URL = '/audio/konan-fetes.mp3';
let songOk: boolean | null = null;
let songCheck: Promise<boolean> | null = null;
let songEl: HTMLAudioElement | null = null;
let songSrc = SONG_URL;
/**
 * Charge la chanson EN ENTIER, une seule fois (1,1 Mo) : le Service Worker en garde la copie, donc elle
 * joue aussi hors ligne (2026-12-22). Avant, une simple vérification « HEAD » + lecture en flux : ni l'une
 * ni l'autre ne se gardent, et hors ligne l'appli croyait la chanson absente (elle jouait le remix).
 */
function checkSong(): Promise<boolean> {
  if (!songCheck) {
    songCheck = fetch(SONG_URL)
      .then(async (r) => {
        if (!r.ok || !(r.headers.get('content-type') || '').startsWith('audio')) return false;
        songSrc = URL.createObjectURL(await r.blob());
        return true;
      })
      .catch(() => false)
      .then((ok) => { songOk = ok; return ok; });
  }
  return songCheck;
}
function playSong(): void {
  const c = ctx; if (!c || !hol) return;
  if (!songEl) {
    songEl = new Audio(songSrc);
    songEl.loop = true;
    songEl.preload = 'auto';
    songEl.addEventListener('error', () => { songOk = false; if (playing === 'song') { playing = null; applyHolidayMusic(); } });
    const g = c.createGain(); g.gain.value = 0.8; // chanson masterisée (bien plus forte que le remix) : ramenée au même niveau
    c.createMediaElementSource(songEl).connect(g); g.connect(hol);
  }
  if (songRestart) { songRestart = false; try { songEl.currentTime = 0; } catch { /* pas encore chargée */ } }
  void songEl.play().catch(() => { songOk = false; if (playing === 'song') { playing = null; applyHolidayMusic(); } });
}

function topClaim(): HolidayClaim | null {
  let top: HolidayClaim | null = null;
  for (const c of claims) if (!top || c.priority > top.priority || (c.priority === top.priority && c.order > top.order)) top = c;
  return top;
}

/** Met la bonne musique (ou le silence) selon les réclamations, le son coupé et l'arrière-plan. */
function applyHolidayMusic(): void {
  const c = ctx; if (!c || !hol) return;
  const top = topClaim();
  const visible = typeof document === 'undefined' || document.visibilityState === 'visible';
  let want: HolidayTrack | null = top && visible && isMusicOn() && top.track !== 'none' ? top.track : null;
  if (want === 'song' && songOk === null) {
    // Vérifie une seule fois que le fichier existe, puis recommence
    void checkSong().then(() => applyHolidayMusic());
    want = null;
  } else if (want === 'song' && songOk === false) want = 'synth';
  if (want !== playing) {
    if (playing === 'synth') clearInterval(xmas.timer);
    if (playing === 'song') songEl?.pause();
    playing = want;
    if (want === 'synth') startSynth();
    if (want === 'song') playSong();
  }
  hol.gain.cancelScheduledValues(c.currentTime);
  hol.gain.setTargetAtTime(want && top ? top.level : 0, c.currentTime, want ? 0.4 : 0.25);
}

let visHooked = false;
/**
 * Un écran réclame la musique des Fêtes : 'synth' (remix, accueil) ou 'song' (chanson, événement).
 * priority : la plus haute joue (événement 2, accueil 1). À appeler après un toucher de l'élève.
 */
export function claimHolidayMusic(owner: string, track: HolidayTrack, opts: { level?: number; priority?: number } = {}): void {
  if (track !== 'none') { const c = ac(); if (!c || !hol) return; } // le silence n'a pas besoin du son
  if (!visHooked && typeof document !== 'undefined') {
    visHooked = true;
    document.addEventListener('visibilitychange', () => applyHolidayMusic());
  }
  const existing = claims.find((x) => x.owner === owner);
  if (existing) {
    existing.track = track;
    if (opts.level !== undefined) existing.level = opts.level;
    if (opts.priority !== undefined) existing.priority = opts.priority;
  } else {
    claims.push({ owner, track, level: opts.level ?? 1.6, priority: opts.priority ?? 1, order: ++claimOrder });
    if (track === 'song') songRestart = true; // l'événement s'ouvre : la chanson repart du début
  }
  applyHolidayMusic();
}

/** L'écran se ferme : sa musique s'arrête (celle de l'écran en dessous reprend, s'il y en a une). */
export function releaseHolidayMusic(owner: string): void {
  const i = claims.findIndex((x) => x.owner === owner);
  if (i < 0) return;
  claims.splice(i, 1);
  applyHolidayMusic();
}

/** Volume d'une réclamation (ex. l'événement baisse la chanson pendant une partie). */
export function setHolidayMusicLevel(owner: string, level: number): void {
  const cl = claims.find((x) => x.owner === owner);
  if (!cl) return;
  cl.level = level;
  if (ctx && hol && topClaim() === cl && playing) hol.gain.setTargetAtTime(level, ctx.currentTime, 0.4);
}

function startSynth(): void {
  const c = ctx; if (!c || playing !== 'synth') return;
  clearInterval(xmas.timer);
  xmas.step = 0;
  xmas.next = c.currentTime + 0.12;
  const eighth = 60 / 132 / 2;
  const introSteps = XM_INTRO.length * 8;
  xmas.timer = setInterval(() => {
    if (!ctx) return;
    while (xmas.next < ctx.currentTime + 0.2) {
      const t = xmas.next - ctx.currentTime;
      const step = xmas.step;
      const s = step % 8;
      if (step < introSteps) {
        // Intro : accords plaqués sur chaque temps, grelots qui montent
        const ch = XM_INTRO[Math.floor(step / 8)];
        if (s % 2 === 0) stab(ch.notes, t, s === 0 ? 0.04 : 0.03);
        if (s === 0) voice({ type: 'triangle', f: N(ch.root), t, a: 0.01, d: 0.7, v: 0.14, holiday: true });
        bells(t, 0.015 + (step / introSteps) * 0.03);
        if (step === introSteps - 2) [84, 88, 91, 96].forEach((m, i) => musicBox(m, t + i * 0.055, 0.05));
      } else {
        const bar = Math.floor((step - introSteps) / 8) % XM_MEL.length;
        const ch = XM_CHORDS[bar];
        const chorus = bar >= 8;
        // Batterie
        if (s === 0 || s === 4) kick(t, chorus ? 0.46 : 0.34);
        if (chorus && s === 7 && bar % 2 === 1) kick(t, 0.22);
        if (s === 2 || s === 6) { if (chorus) clap(t); else if (s === 6) clap(t, 0.07); }
        if (chorus) bells(t, s % 2 ? 0.05 : 0.03); else if (s % 2) bells(t, 0.028);
        if (chorus && bar === 8 && s === 0) noise({ t, d: 1.4, v: 0.07, type: 'highpass', f: 4500, holiday: true });
        // Basse qui marche : fondamentale / quinte (croches au refrain)
        const root = N(ch.root);
        if (chorus) { if (s % 2 === 0) voice({ type: 'triangle', f: s === 4 ? root * 1.5 : s === 6 ? root * 2 : root, t, a: 0.005, d: 0.2, v: 0.16, holiday: true }); }
        else if (s === 0 || s === 4) voice({ type: 'triangle', f: s === 4 ? root * 1.5 : root, t, a: 0.01, d: 0.5, v: 0.14, holiday: true });
        // Accords : nappe au couplet, « pa-pa-pa » plaqués au refrain
        if (chorus) { if (s === 2 || s === 4 || s === 6) stab(ch.notes, t, 0.03); }
        else if (s === 0) ch.notes.forEach((n) => voice({ f: N(n), t, a: 0.25, d: 1.6, v: 0.022, rev: 0.5, holiday: true }));
        // Montée de cloches à la fin du couplet, juste avant le refrain
        if (bar === 7 && s === 4) [76, 79, 81, 84, 88].forEach((m, i) => musicBox(m, t + i * 0.07, 0.055));
        // Mélodie : la boîte à musique, doublée d'un petit synthé lumineux au refrain
        const k = REMIX_POS.indexOf(s);
        const m = k >= 0 ? XM_MEL[bar][k] : 0;
        if (m) {
          musicBox(m, t, chorus ? 0.095 : 0.085);
          if (chorus) voice({ type: 'square', f: N(m), t, a: 0.01, d: 0.3, v: 0.022, filter: { f: 2600 }, rev: 0.3, holiday: true });
        }
      }
      xmas.next += eighth;
      xmas.step = step + 1 >= introSteps + XM_MEL.length * 8 ? introSteps : step + 1; // boucle sans réjouer l'intro
    }
  }, 30);
}

