/**
 * KONAN AI - Suppression définitive du compte d'un élève (bouton « Supprimer mon compte » des Paramètres).
 *
 * Appelé par POST /api/account-exists { action: 'delete' } avec le jeton Firebase de l'élève
 * (pas de nouvelle fonction Vercel : le forfait est limité à 12).
 *
 * Sécurité :
 *  - le jeton est vérifié (signature Google) : on ne peut supprimer QUE son propre compte ;
 *  - connexion récente obligatoire (moins de 10 minutes) : un téléphone resté ouvert ou un jeton volé
 *    ne suffit pas, l'élève doit retaper son mot de passe ou repasser par Google.
 *
 * Ce qui est effacé : fiche élève (et ses sous-collections), progression des cours, objectif, mémoire
 * et compteurs de KONE, batterie, compteurs de devoirs / Feynman, chronos d'examen, notifications,
 * ligue (fiche + place dans le groupe), amis (des deux côtés), quêtes entre amis, puis le compte de
 * connexion Firebase lui-même.
 * Ce qui est GARDÉ : les reçus de paiement (obligation comptable), sans lien avec la fiche effacée.
 */
import { leagueCol } from './_leagueRules.js';
import { KONE_BATTERY_COLLECTION } from './_koneBattery.js';

/** Connexion « récente » exigée pour supprimer (secondes). */
export const RECENT_LOGIN_SEC = 10 * 60;

export function isRecentLogin(payload, nowSec = Math.floor(Date.now() / 1000)) {
  const authTime = Number(payload?.auth_time || 0);
  return authTime > 0 && nowSec - authTime <= RECENT_LOGIN_SEC;
}

function serviceAccount() {
  const raw = String(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '').trim();
  if (!raw) throw new Error('MISSING_SERVICE_ACCOUNT_KEY');
  return raw.startsWith('{') ? JSON.parse(raw) : JSON.parse(Buffer.from(raw, 'base64').toString('utf-8'));
}

async function getAdmin() {
  const [appMod, fsMod] = await Promise.all([import('firebase-admin/app'), import('firebase-admin/firestore')]);
  const parsed = serviceAccount();
  const projectId = parsed.project_id || process.env.VITE_FIREBASE_PROJECT_ID || 'konanai-ed046';
  let app = appMod.getApps()[0];
  if (!app) app = appMod.initializeApp({ credential: appMod.cert(parsed), projectId });
  return { db: fsMod.getFirestore(app), FieldValue: fsMod.FieldValue, credential: app.options.credential, projectId };
}

/** Retire l'élève des listes d'amis / demandes des autres, puis efface sa fiche d'amis. */
async function removeFromFriends(db, uid) {
  const col = leagueCol(db, 'friendships');
  const mineSnap = await col.doc(uid).get();
  if (!mineSnap.exists) return;
  const mine = mineSnap.data() || {};
  const others = new Set([
    ...(mine.friends || []),
    ...(mine.incoming || []).map((o) => o?.from),
    ...(mine.outgoing || []).map((o) => o?.to),
  ].filter((u) => typeof u === 'string' && u && u !== uid));
  for (const other of others) {
    await db.runTransaction(async (tx) => {
      const ref = col.doc(other);
      const snap = await tx.get(ref);
      if (!snap.exists) return;
      const them = snap.data() || {};
      tx.set(ref, {
        ...them,
        friends: (them.friends || []).filter((u) => u !== uid),
        incoming: (them.incoming || []).filter((o) => o?.from !== uid),
        outgoing: (them.outgoing || []).filter((o) => o?.to !== uid),
        notices: (them.notices || []).filter((n) => n?.from !== uid),
      });
    });
  }
  await col.doc(uid).delete();
}

/** Retire l'élève de son groupe de ligue, puis efface sa fiche de joueur. */
async function removeFromLeague(db, FieldValue, uid) {
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  const snap = await playerRef.get();
  const groupId = snap.exists ? snap.get('groupId') : null;
  if (groupId) {
    await leagueCol(db, 'league_groups').doc(String(groupId)).update({ members: FieldValue.arrayRemove(uid) }).catch(() => {});
  }
  await playerRef.delete();
  // Alerte « … vient de te dépasser » en attente
  await leagueCol(db, 'league_alerts').doc(uid).delete().catch(() => {});
  // Notifications d'Entraide en attente (réactions, commentaires)
  await leagueCol(db, 'community_alerts').doc(uid).delete().catch(() => {});
}

async function deleteWhere(db, query) {
  const snap = await query.get();
  await Promise.all(snap.docs.map((d) => d.ref.delete()));
}

/** Supprime le compte de connexion Firebase (API Identity Toolkit, comme /api/account-exists). */
async function deleteAuthUser(credential, projectId, uid) {
  const { access_token: accessToken } = await credential.getAccessToken();
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:delete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ localId: uid }),
  });
  if (!res.ok && res.status !== 404) throw new Error(`AUTH_DELETE_FAILED_${res.status}`);
}

/** Efface toutes les données de l'élève puis son compte. Lève une erreur si une étape échoue (on peut relancer). */
export async function deleteAccountData(uid) {
  if (!uid || typeof uid !== 'string') throw new Error('BAD_UID');
  const { db, FieldValue, credential, projectId } = await getAdmin();

  await removeFromFriends(db, uid);
  await removeFromLeague(db, FieldValue, uid);
  await deleteWhere(db, leagueCol(db, 'friend_quests').where('participants', 'array-contains', uid));
  await leagueCol(db, 'quest_inbox').doc(uid).delete();

  const byUid = ['learning', 'study_goals', 'tutor_memory', 'tutor_usage', 'feynman_usage', 'exam_usage', KONE_BATTERY_COLLECTION, 'admin_mode', 'duel_stats'];
  await Promise.all(byUid.map((name) => db.collection(name).doc(uid).delete()));
  await deleteWhere(db, db.collection('exam_timers').where('uid', '==', uid));
  // Course aux Questions : parties et « fantômes » (prénom, classe, personnage) de l'élève
  await deleteWhere(db, db.collection('duel_ghosts').where('uid', '==', uid));
  await deleteWhere(db, db.collection('duel_matches').where('uid', '==', uid));
  await db.collection('duel_queue').doc(uid).delete();
  await deleteWhere(db, db.collection('duel_invites').where('from', '==', uid));
  await deleteWhere(db, db.collection('duel_invites').where('to', '==', uid));
  await deleteWhere(db, db.collection('duel_live').where('players', 'array-contains', uid));
  await db.collection('push_queue').doc(`device_${uid}`).delete();
  await deleteWhere(db, db.collection('push_queue').where('userId', '==', uid));

  // Fiche élève en dernier parmi les données (avec toutes ses sous-collections)
  await db.recursiveDelete(db.collection('users').doc(uid));

  await deleteAuthUser(credential, projectId, uid);
}
