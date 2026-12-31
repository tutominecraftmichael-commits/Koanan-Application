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
 * ligue (fiche + place et ligne dans le groupe), amis (des deux côtés), quêtes entre amis et messages laissés dans
 * la cloche des amis, publications et réponses d'Entraide, réussites et commentaires du fil, lien et bilan des
 * parents (e-mail du parent compris), vérifications de photo, Événement Fêtes, abonnement, pages de paiement
 * ouvertes, liste d'attente et invitations Plus, puis le compte de connexion Firebase lui-même.
 * (Audit 2026-12-30, lot 0 : avant, l'Entraide, le fil, les parents, les photos et les Fêtes étaient oubliés.)
 * Ce qui est GARDÉ : les reçus de paiement (obligation comptable), et une page de paiement payée mais jamais
 * livrée (statut FAILED : seule preuve pour rembourser l'élève).
 *
 * NOUVELLE COLLECTION avec des données d'élève : l'ajouter ICI (sinon « Supprimer mon compte » est incomplet).
 */
import { leagueCol } from './_leagueRules.js';
import { KONE_BATTERY_COLLECTION } from './_koneBattery.js';
import { konanIdFromUid } from './_friends.js';
import { payCol } from './_subscriptionStore.js';

/**
 * Les réponses d'Entraide notent leur auteur dans « replyUids » depuis le 2026-12-30. Les posts plus anciens ne
 * l'ont pas : pour ceux-là (créés avant cette date), on relit les posts un par un.
 */
const REPLY_UIDS_SAFE_FROM = Date.UTC(2027, 1, 1);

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
  return { db: fsMod.getFirestore(app), FieldValue: fsMod.FieldValue, FieldPath: fsMod.FieldPath, credential: app.options.credential, projectId };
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
async function removeFromLeague(db, { FieldValue, FieldPath }, uid) {
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  const snap = await playerRef.get();
  const groupId = snap.exists ? snap.get('groupId') : null;
  if (groupId) {
    await leagueCol(db, 'league_groups').doc(String(groupId)).update({ members: FieldValue.arrayRemove(uid) }).catch(() => {});
  }
  await playerRef.delete();
  // Sa ligne (nom, photo, classe) dans le classement gardé du groupe
  if (groupId) {
    await leagueCol(db, 'league_boards').doc(String(groupId)).update(new FieldPath('rows', uid), FieldValue.delete()).catch(() => {});
  }
  // Alerte « … vient de te dépasser » en attente
  await leagueCol(db, 'league_alerts').doc(uid).delete().catch(() => {});
  // Notifications d'Entraide en attente (réactions, commentaires)
  await leagueCol(db, 'community_alerts').doc(uid).delete().catch(() => {});
}

async function deleteWhere(db, query, keep = () => false) {
  const snap = await query.get();
  await Promise.all(snap.docs.filter((d) => !keep(d.data() || {})).map((d) => d.ref.delete()));
}

/** Messages de quête laissés par l'élève dans la cloche de ses amis (son prénom et sa photo y sont écrits). */
async function removeQuestNotices(db, friends, konanIds) {
  for (const friend of friends) {
    const ref = leagueCol(db, 'quest_inbox').doc(friend);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const notices = snap.exists && Array.isArray(snap.data()?.notices) ? snap.data().notices : [];
      const next = notices.filter((n) => !konanIds.has(n?.fromKonanId));
      if (next.length !== notices.length) tx.set(ref, { notices: next }, { merge: true });
    });
  }
}

/** Entraide : ses publications, et ses réponses sous les posts des autres. */
async function removeFromCommunity(db, uid) {
  const posts = leagueCol(db, 'community');
  await deleteWhere(db, posts.where('uid', '==', uid));
  const [tagged, old] = await Promise.all([
    posts.where('replyUids', 'array-contains', uid).get(),
    posts.where('at', '<', REPLY_UIDS_SAFE_FROM).orderBy('at', 'desc').limit(2000).get(),
  ]);
  const ids = new Set([
    ...tagged.docs.map((d) => d.id),
    ...old.docs.filter((d) => (d.data()?.replies || []).some((r) => r?.uid === uid)).map((d) => d.id),
  ]);
  for (const id of ids) {
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(posts.doc(id));
      if (!snap.exists) return;
      tx.update(posts.doc(id), {
        replies: (snap.data().replies || []).filter((r) => r?.uid !== uid),
        replyUids: (snap.data().replyUids || []).filter((u) => u !== uid),
      });
    });
  }
}

/** Fil des réussites : les siennes, et ses anciens commentaires sous celles de ses amis (commentaires fermés depuis). */
async function removeFromFeed(db, uid, friends) {
  const feed = leagueCol(db, 'feed');
  await deleteWhere(db, feed.where('uid', '==', uid));
  for (let i = 0; i < friends.length; i += 30) {
    const snap = await feed.where('uid', 'in', friends.slice(i, i + 30)).get();
    for (const d of snap.docs) {
      const comments = Array.isArray(d.data()?.comments) ? d.data().comments : [];
      const kept = comments.filter((c) => c?.uid !== uid);
      if (kept.length !== comments.length) await d.ref.update({ comments: kept });
    }
  }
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

/**
 * Efface toutes les données de l'élève dans la base (sans toucher au compte de connexion).
 * `firestore` = { FieldValue, FieldPath } de firebase-admin ; `email` = adresse du compte.
 */
export async function eraseStudentData(db, firestore, uid, { email = '' } = {}) {
  // Lus AVANT d'effacer : ses amis et son ID KONAN (pour retrouver ce qu'il a laissé chez les autres)
  const [friendsSnap, userSnap] = await Promise.all([
    leagueCol(db, 'friendships').doc(uid).get(),
    db.collection('users').doc(uid).get(),
  ]);
  const friends = ((friendsSnap.exists && friendsSnap.data()?.friends) || []).filter((u) => typeof u === 'string' && u && u !== uid);
  const user = userSnap.exists ? userSnap.data() || {} : {};
  const konanIds = new Set([konanIdFromUid(uid), user.konanId, user.userAccount?.konanId].filter(Boolean));

  await removeQuestNotices(db, friends, konanIds);
  await removeFromFeed(db, uid, friends);
  await removeFromCommunity(db, uid);
  await removeFromFriends(db, uid);
  await removeFromLeague(db, firestore, uid);
  await Promise.all(['community_quota', 'photo_checks', 'parent_share'].map((name) => leagueCol(db, name).doc(uid).delete()));
  await Promise.all([uid, `${uid}__apercu`].map((id) => db.collection('holiday_event_2026').doc(id).delete()));
  // KONAN Famille : sa place se libère (à lire avant d'effacer sa fiche d'abonnement)
  const { forgetFamilyMember } = await import('./_family.js');
  await forgetFamilyMember(db, uid);
  // Paiements : l'abonnement et les pages de paiement ; les reçus (payments) sont gardés
  await payCol(db, 'subscriptions').doc(uid).delete();
  await deleteWhere(db, payCol(db, 'saspay_sessions').where('uid', '==', uid), (s) => s.status === 'FAILED');
  // Anciennes listes (fermées depuis le 2026-12-30) : elles contiennent des adresses e-mail
  await deleteWhere(db, db.collection('plus_invitations').where('senderUid', '==', uid));
  const mail = String(email || '').trim().toLowerCase();
  if (mail) {
    const mails = [...new Set([mail, String(email).trim()])];
    for (const m of mails) {
      await deleteWhere(db, db.collection('waitlist_pro').where('email', '==', m));
      await deleteWhere(db, db.collection('plus_invitations').where('senderEmail', '==', m));
      await deleteWhere(db, db.collection('plus_invitations').where('targetNormalized', '==', m));
      await deleteWhere(db, db.collection('course_requests').where('contact', '==', m));
    }
  }
  await deleteWhere(db, leagueCol(db, 'friend_quests').where('participants', 'array-contains', uid));
  await leagueCol(db, 'quest_inbox').doc(uid).delete();

  const byUid = ['learning', 'study_goals', 'tutor_memory', 'tutor_usage', 'feynman_usage', 'exam_usage', 'ai_usage', KONE_BATTERY_COLLECTION, 'admin_mode', 'duel_stats'];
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
}

/** Efface toutes les données de l'élève puis son compte. Lève une erreur si une étape échoue (on peut relancer). */
export async function deleteAccountData(uid, { email = '' } = {}) {
  if (!uid || typeof uid !== 'string') throw new Error('BAD_UID');
  const { db, FieldValue, FieldPath, credential, projectId } = await getAdmin();
  await eraseStudentData(db, { FieldValue, FieldPath }, uid, { email });
  await deleteAuthUser(credential, projectId, uid);
}
