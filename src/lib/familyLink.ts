/**
 * Lien « /?famille=AB3K9Z » envoyé par celui qui a payé KONAN Famille : un toucher, et l'élève n'a rien à taper.
 * Le code est gardé 3 jours, car l'élève doit parfois créer son compte d'abord.
 */
const KEY = 'konan_famille_code';
const KEEP_MS = 3 * 24 * 3600 * 1000;

export const familyLink = (code: string) => `${window.location.origin}/?famille=${code}`;

export function familyInviteText(code: string): string {
  return `Je t’ai gardé une place dans ma famille KONAN : tu as KONAN Plus, sans rien payer.\n\nTouche ce lien : ${familyLink(code)}\n\nTon code : ${code}`;
}

/** Code du lien (ou gardé depuis moins de 3 jours), ou null. Retire le code de l'adresse. */
export function takeFamilyParam(): string | null {
  try {
    const url = new URL(window.location.href);
    const code = (url.searchParams.get('famille') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (url.searchParams.has('famille')) {
      url.searchParams.delete('famille');
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    }
    if (code.length === 6) {
      localStorage.setItem(KEY, JSON.stringify({ code, at: Date.now() }));
      return code;
    }
    const kept = JSON.parse(localStorage.getItem(KEY) || 'null') as { code: string; at: number } | null;
    return kept && Date.now() - kept.at < KEEP_MS ? kept.code : null;
  } catch {
    return null;
  }
}

export function forgetFamilyCode(): void {
  try { localStorage.removeItem(KEY); } catch { /* sans effet */ }
}
