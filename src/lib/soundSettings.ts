/**
 * Réglages « Sons et musique » (fondateur, 2026-12-21 : pas de bouton son sur les écrans, tout se règle
 * dans les Paramètres). Deux interrupteurs, mémorisés sur l'appareil, activés par défaut :
 *  - Musique : musique de fond des Fêtes, chanson de l'événement, musique de la Course aux Questions ;
 *  - Sons : les petits sons quand on touche, bonnes / mauvaises réponses, tambours, calculatrice.
 * Les voix (KONE, oral) ne sont pas concernées.
 */
import { soundFX } from './audioEffects';
import { setCalculatorSoundMuted } from '../components/konan-calculator/soundEngine';

const MUSIC_KEY = 'konan_music_on';
const SFX_KEY = 'konan_sfx_on';
export const SOUND_SETTINGS_EVENT = 'konan-sound-settings';

function read(key: string): boolean {
  try { return localStorage.getItem(key) !== '0'; } catch { return true; }
}
let musicOn = read(MUSIC_KEY);
let sfxOn = read(SFX_KEY);
soundFX.setMuted(!sfxOn);

export function isMusicOn(): boolean { return musicOn; }
export function isSfxOn(): boolean { return sfxOn; }

function changed(): void {
  try { window.dispatchEvent(new Event(SOUND_SETTINGS_EVENT)); } catch { /* hors navigateur */ }
}

export function setMusicOn(on: boolean): void {
  musicOn = on;
  try { localStorage.setItem(MUSIC_KEY, on ? '1' : '0'); } catch { /* stockage indisponible */ }
  changed();
}

// Vibrations (fondateur 2026-12-25) : bonnes réponses, séries, comptage des XP. Activées par défaut.
const VIBRATE_KEY = 'konan_vibrate_on';
let vibrateOn = read(VIBRATE_KEY);
export function isVibrateOn(): boolean { return vibrateOn; }
/** Le navigateur sait faire vibrer (Android) ; l'iPhone ne le permet pas aux sites. */
export function canVibrate(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
}
export function setVibrateOn(on: boolean): void {
  vibrateOn = on;
  try { localStorage.setItem(VIBRATE_KEY, on ? '1' : '0'); } catch { /* stockage indisponible */ }
  changed();
}

export function setSfxOn(on: boolean): void {
  sfxOn = on;
  try { localStorage.setItem(SFX_KEY, on ? '1' : '0'); } catch { /* stockage indisponible */ }
  soundFX.setMuted(!on);
  setCalculatorSoundMuted(!on);
  changed();
}
