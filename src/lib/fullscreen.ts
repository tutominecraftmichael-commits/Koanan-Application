/**
 * Plein écran des séances (2026-12-01, demande du fondateur : toutes les séances, 5 min comme 45 min).
 * - Le navigateur n'accepte le plein écran qu'après un TOUCHER de l'élève : enterSessionFullscreen() est appelé
 *   au moment où il lance la séance (bouton « Prêt » ou lancement direct).
 * - iPhone : Apple refuse le plein écran aux sites web ; la séance occupe alors tout l'écran de l'appli.
 */
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };

export function isFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.documentElement as FsElement;
  return Boolean(el.requestFullscreen || el.webkitRequestFullscreen);
}

export function isInFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const d = document as FsDocument;
  return Boolean(d.fullscreenElement || d.webkitFullscreenElement);
}

export function enterSessionFullscreen(): void {
  try {
    if (isInFullscreen()) return;
    const el = document.documentElement as FsElement;
    if (el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    else el.webkitRequestFullscreen?.();
  } catch {
    // refusé (iPhone, réglage du navigateur) : la séance continue normalement
  }
}

export function exitSessionFullscreen(): void {
  try {
    if (!isInFullscreen()) return;
    const d = document as FsDocument;
    if (d.exitFullscreen) d.exitFullscreen().catch(() => {});
    else d.webkitExitFullscreen?.();
  } catch {
    // rien
  }
}
