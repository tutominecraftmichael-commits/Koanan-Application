/**
 * Morceaux de l'application chargés à la demande : après une mise à jour du site, une page restée ouverte peut
 * réclamer d'anciens fichiers qui n'existent plus. On recharge alors l'appli UNE fois, au lieu d'une erreur.
 */
const RELOAD_FLAG = 'konan_chunk_reload_at';

function isChunkError(err: unknown): boolean {
  const msg = String((err as Error)?.message || err || '');
  return /dynamically imported module|Importing a module script failed|Failed to fetch|error loading dynamically|ChunkLoadError/i.test(msg);
}

export async function loadWithRecovery<T>(loader: () => Promise<T>): Promise<T> {
  try {
    return await loader();
  } catch (err) {
    if (isChunkError(err)) {
      try {
        const last = Number(sessionStorage.getItem(RELOAD_FLAG) || 0);
        if (Date.now() - last > 60_000) {
          sessionStorage.setItem(RELOAD_FLAG, String(Date.now()));
          window.location.reload();
          return new Promise<T>(() => {}); // la page se recharge
        }
      } catch {
        // stockage indisponible : on laisse l'erreur remonter
      }
    }
    throw err;
  }
}
