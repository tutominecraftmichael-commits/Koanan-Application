/**
 * Quand l'appli s'arrête sur une erreur (écran d'erreur général), trois pas, du plus doux au plus fort :
 *  1. recharger ;
 *  2. si l'erreur revient : réparer, c'est-à-dire retélécharger les fichiers de l'appli (rien de l'élève n'est touché) ;
 *  3. en dernier recours : repartir de la copie en ligne du compte.
 *
 * Règle : on n'efface JAMAIS le travail de l'élève. L'ancien bouton vidait toute la mémoire du téléphone, donc
 * aussi les leçons faites sans Internet et pas encore envoyées.
 */
const FLAG = 'konan_crash_reload_at';
const RECENT_MS = 10 * 60 * 1000;
const USER_COPY = 'konan_ai_user_';
const ASIDE_COPY = 'konan_secours_';

const isOnline = () => typeof navigator === 'undefined' || navigator.onLine !== false;

/** L'élève a-t-il déjà rechargé à cause d'une erreur il y a moins de 10 minutes ? */
export function crashCameBack(nowMs = Date.now()): boolean {
  try {
    const last = Number(sessionStorage.getItem(FLAG) || 0);
    return last > 0 && nowMs - last < RECENT_MS;
  } catch {
    return false;
  }
}

function reload(nowMs = Date.now()): void {
  try { sessionStorage.setItem(FLAG, String(nowMs)); } catch { /* stockage indisponible : on recharge quand même */ }
  window.location.replace(window.location.origin);
}

export function reloadAfterCrash(): void {
  reload();
}

/**
 * Retélécharge l'appli. Sans Internet, on garde les fichiers du téléphone : les effacer empêcherait KONAN de s'ouvrir.
 * Les voix des leçons restent (elles sont lourdes et ne causent jamais ce genre d'erreur).
 */
export async function repairAfterCrash(): Promise<void> {
  if (isOnline() && 'caches' in window) {
    try {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => !n.startsWith('konan-voices-')).map((n) => caches.delete(n)));
    } catch { /* on recharge quand même */ }
  }
  reload();
}

/** Met de côté (sans l'effacer) la copie du compte gardée sur ce téléphone : l'appli reprend celle qui est en ligne. */
export function restartFromAccountCopy(): void {
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(USER_COPY)) continue;
      const value = localStorage.getItem(key);
      localStorage.removeItem(key);
      if (value !== null) localStorage.setItem(`${ASIDE_COPY}${key.slice(USER_COPY.length)}`, value);
    }
  } catch { /* on recharge quand même */ }
  reload();
}
