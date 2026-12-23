/**
 * Voix de l'explication animée : synthèse vocale du téléphone (immédiate, gratuite, hors ligne sur la plupart des
 * appareils). On choisit la meilleure voix française disponible. Si aucune voix française n'existe, on se tait :
 * les sous-titres suffisent.
 */

let cachedVoice: SpeechSynthesisVoice | null | undefined;

const RANK = [/natural/i, /online/i, /google/i, /denise|henri|hortense|julie|paul|amelie|thomas/i];

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('fr'));
  if (!voices.length) return null;
  const fr = voices.filter((v) => v.lang.toLowerCase() === 'fr-fr');
  const pool = fr.length ? fr : voices;
  for (const re of RANK) {
    const v = pool.find((x) => re.test(x.name));
    if (v) return v;
  }
  return pool[0];
}

/** Charge les voix (certains navigateurs les donnent après un court délai). */
export function prepareVoice(): Promise<SpeechSynthesisVoice | null> {
  if (cachedVoice !== undefined) return Promise.resolve(cachedVoice);
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve((cachedVoice = null));
  const now = pickVoice();
  if (now) return Promise.resolve((cachedVoice = now));
  return new Promise((resolve) => {
    const done = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', done);
      resolve((cachedVoice = pickVoice()));
    };
    window.speechSynthesis.addEventListener('voiceschanged', done);
    setTimeout(done, 1200);
  });
}

/** Prépare le texte pour l'oral : on retire les marques de mise en valeur et on dit les symboles. */
export function toSpoken(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/«\s*|\s*»/g, ', ')
    .replace(/ΔU/g, 'delta U')
    .replace(/ΔI/g, 'delta I')
    .replace(/(\d),(\d)/g, '$1 virgule $2')
    .replace(/\bmA\b/g, 'milliampères')
    .replace(/(\d)\s*Ω/g, '$1 ohms')
    .replace(/(\d)\s*V\b/g, '$1 volts')
    .replace(/(\d)\s*A\b/g, '$1 ampères')
    .replace(/\s×\s/g, ' fois ')
    .replace(/\s\/\s/g, ' divisé par ')
    .replace(/±/g, 'plus ou moins ')
    .replace(/%/g, ' pour cent');
}

export function stopVoice() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

/** Lit `text`. Appelle onEnd à la fin (ou tout de suite si la voix est indisponible). Renvoie une fonction d'arrêt. */
export function speak(text: string, voice: SpeechSynthesisVoice | null, onEnd: () => void): () => void {
  if (!voice || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd();
    return () => {};
  }
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    onEnd();
  };
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 1.02;
  u.pitch = 1;
  u.onend = finish;
  u.onerror = finish;
  window.speechSynthesis.speak(u);
  // Garde-fou : certains navigateurs n'envoient jamais « onend ».
  const guard = setTimeout(finish, 2500 + text.length * 110);
  return () => {
    finished = true;
    clearTimeout(guard);
    window.speechSynthesis.cancel();
  };
}
