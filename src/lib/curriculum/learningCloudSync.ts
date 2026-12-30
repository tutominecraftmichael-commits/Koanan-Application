/**
 * Synchronisation de la progression des cours guidés avec le compte de l'élève (/api/learning-sync).
 *  - à l'ouverture d'un cours : on récupère la copie du compte et on la fusionne avec ce téléphone ;
 *  - à chaque changement (mini-leçon validée, réponse, marque-page) : envoi groupé, au plus un toutes les 90 secondes,
 *    et tout de suite si l'appli passe en arrière-plan ou si l'élève se déconnecte. Avant le 2026-12-30, une leçon
 *    faisait un envoi par réponse (Firestore gratuit : 20 000 écritures par jour pour tous les élèves).
 * Sans Internet, tout continue sur le téléphone ; l'envoi se refait au changement suivant.
 */
import { auth } from '../firebase';
import { getStudentProgressMap, saveStudentProgressMap } from './studentProgressService';
import { getReviewMap, localYmd, replaceReviewMap } from './reviewMemory';
import { mergeProgressMaps, mergeReviewMaps } from './learningMerge';
import { setLearningChangeListener } from './learningEvents';
import { getHomeworkMap, mergeHomeworkMaps, replaceHomeworkMap } from '../homework';
import { hasRdv, mergeRdv, parseRdv, readRdv, replaceRdv } from '../rendezvousStore';

const PUSH_EVERY_MS = 90_000;
let pushTimer: ReturnType<typeof setTimeout> | null = null;
/** `account` : compte connecté au moment du changement ; jamais envoyé vers un autre (deux élèves, un seul téléphone). */
let pending: { userId: string; account?: string } | null = null;
/**
 * Comptes dont la copie a déjà été reçue et fusionnée depuis l'ouverture de l'appli. Avant ça, on n'envoie RIEN :
 * un nouveau téléphone sur une connexion lente remplaçait la copie du compte par la sienne, presque vide (2026-12-29).
 */
const merged = new Set<string>();
const FIRST_PULL_MS = 20_000;
/** Change à la suppression du compte : un envoi déjà en route s'arrête. */
let round = 0;

async function call(body: Record<string, unknown>): Promise<any | null> {
  const user = auth?.currentUser;
  if (!user) return null;
  try {
    const token = await user.getIdToken();
    const payload = JSON.stringify(body);
    const res = await fetch('/api/learning-sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: payload,
      // L'envoi continue même si l'élève ferme l'application juste après
      // (le navigateur limite ce mode à 64 Ko : au-delà, envoi normal)
      keepalive: payload.length < 60000,
    });
    const json = await res.json().catch(() => null);
    return res.ok && json?.success ? json : null;
  } catch {
    return null;
  }
}

const sameAccount = (account?: string): boolean => !account || auth?.currentUser?.uid === account;

async function pushNow({ userId, account }: { userId: string; account?: string }): Promise<void> {
  if (!sameAccount(account)) return;
  // Rien de perdu si le compte ne répond pas : tout reste sur le téléphone, envoyé au prochain changement ou à la prochaine ouverture
  if (!merged.has(userId)) {
    const startRound = round;
    if (!(await pullLearning(userId, FIRST_PULL_MS))) return;
    // Compte supprimé ou changé pendant l'attente : on n'envoie plus rien
    if (startRound !== round || !sameAccount(account)) return;
  }
  const rdv = readRdv(userId);
  await call({
    action: 'put',
    progress: JSON.stringify(getStudentProgressMap(userId)),
    reviews: JSON.stringify(getReviewMap(userId)),
    homework: JSON.stringify(getHomeworkMap(userId)),
    ...(hasRdv(rdv) ? { rendezvous: JSON.stringify(rdv) } : {}),
  });
}

function schedulePush(userId: string, account = auth?.currentUser?.uid): void {
  pending = { userId, account };
  // Le compte à rebours ne repart pas à chaque réponse : tout ce qui change d'ici là part dans le même envoi
  if (!pushTimer) pushTimer = setTimeout(flushPendingPush, PUSH_EVERY_MS);
}

/** Envoie tout de suite ce qui attend (compte à rebours fini, appli mise en arrière-plan ou fermée). */
function flushPendingPush(): void {
  flushLearningPush().catch(() => {});
}

/** Même chose, en attendant la fin de l'envoi (déconnexion) : 5 secondes au plus. */
export async function flushLearningPush(): Promise<void> {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = null;
  const next = pending;
  pending = null;
  if (next) await Promise.race([pushNow(next), new Promise<void>((r) => setTimeout(r, 5000))]);
}

/** Annule l'envoi en attente (suppression du compte : rien ne doit repartir vers le serveur). */
export function cancelPendingLearningPush(): void {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = null;
  pending = null;
  round += 1;
}

let flushListenersOn = false;

/** Active l'envoi automatique vers le compte à chaque changement. */
export function startLearningSync(): void {
  setLearningChangeListener((userId) => schedulePush(userId));
  if (flushListenersOn || typeof document === 'undefined') return;
  flushListenersOn = true;
  // setTimeout 0 : laisse d'abord le cours enregistrer le marque-page, puis envoie le tout
  const onHide = () => { if (document.visibilityState === 'hidden') setTimeout(flushPendingPush, 0); };
  document.addEventListener('visibilitychange', onHide);
  window.addEventListener('pagehide', () => setTimeout(flushPendingPush, 0));
}

/**
 * Récupère la copie du compte et la fusionne avec ce téléphone (au plus `timeoutMs`).
 * Renvoie true si la fusion a eu lieu.
 */
export async function pullLearning(userId: string, timeoutMs = 3500): Promise<boolean> {
  const [startRound, account] = [round, auth?.currentUser?.uid];
  const remote = await Promise.race([
    call({ action: 'get' }),
    new Promise<null>((r) => setTimeout(() => r(null), timeoutMs)),
  ]);
  if (!remote || startRound !== round || !sameAccount(account)) return false;
  merged.add(userId);
  try {
    const remoteProgress = remote.progress ? JSON.parse(remote.progress) : {};
    const remoteReviews = remote.reviews ? JSON.parse(remote.reviews) : {};
    const localProgress = getStudentProgressMap(userId);
    const localReviews = getReviewMap(userId);
    const mergedProgress = mergeProgressMaps(localProgress, remoteProgress);
    const mergedReviews = mergeReviewMaps(localReviews, remoteReviews);
    // KONAN V2 : « Mes devoirs » voyage avec la progression
    const remoteHomework = remote.homework ? JSON.parse(remote.homework) : {};
    const mergedHomework = mergeHomeworkMaps(getHomeworkMap(userId), remoteHomework);
    // Rendez-vous avec KONAN : avant les devoirs, qui peuvent en déplacer un
    const remoteRdv = parseRdv(remote.rendezvous ? JSON.parse(remote.rendezvous) : null);
    const mergedRdv = mergeRdv(readRdv(userId), remoteRdv, localYmd());
    saveStudentProgressMap(userId, mergedProgress, { silent: true });
    replaceReviewMap(userId, mergedReviews);
    replaceRdv(userId, mergedRdv);
    replaceHomeworkMap(userId, mergedHomework);
    // Si ce téléphone avait du nouveau, le compte reçoit la version fusionnée
    if (JSON.stringify(mergedProgress) !== JSON.stringify(remoteProgress) || JSON.stringify(mergedReviews) !== JSON.stringify(remoteReviews)
      || JSON.stringify(mergedHomework) !== JSON.stringify(remoteHomework) || JSON.stringify(mergedRdv) !== JSON.stringify(remoteRdv)) {
      schedulePush(userId, account);
    }
    return true;
  } catch {
    return false;
  }
}
