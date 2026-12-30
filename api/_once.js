/**
 * KONAN AI - Une seule fois : prendre un document AVANT d'envoyer (notification, e-mail).
 *
 * Deux passages du cron peuvent se croiser, ou un passage être coupé au milieu. Si on efface l'alerte après l'envoi, elle
 * repart au passage suivant. On la prend donc d'abord, à condition qu'elle n'ait pas changé depuis sa lecture : une
 * seule prise réussit, sans lecture en plus.
 */

/** Condition « pas modifié depuis cette lecture » : à étaler en dernier argument de update() ou delete(). */
export const unchanged = (snap) => (snap?.updateTime ? [{ lastUpdateTime: snap.updateTime }] : []);

/** 5 : document disparu ; 9 : document modifié ; 10 : pris au même instant par un autre passage. */
const TAKEN = new Set([5, 9, 10]);

/** Vrai si l'écriture a réussi, faux si un autre passage (ou l'appli) est passé avant ; les autres erreurs remontent. */
export async function takeOnce(write) {
  try {
    await write();
    return true;
  } catch (e) {
    if (TAKEN.has(e?.code)) return false;
    throw e;
  }
}
