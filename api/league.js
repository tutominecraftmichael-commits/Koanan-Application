/**
 * KONAN AI - Ligue (classement hebdomadaire par divisions).
 * Endpoint : POST /api/league   (en-tête Authorization: Bearer <jeton Firebase de l'élève>)
 *
 * Corps JSON : { events: [ { id, kind: 'lesson'|'series'|'minilesson', amount, at, durationMinutes | level, questions, mistakes, seconds
 *                            | subjectKey, pointId, total, firstTry, seconds, inSession } ],
 *                displayName, classLabel, gradeLevel, avatar }
 * Réponse    : { success, accepted: [id], rejected: [{ id, reason }], board, gold }
 *
 * Le serveur recompte et borne chaque gain d'XP (api/_leagueRules.js) : c'est LUI qui fait foi pour le
 * classement. Les collections league_* ne sont lisibles et modifiables que par le serveur.
 * Classement : photo, nom de l'élève (vérifié, changeable une fois tous les 3 mois), classe, XP ;
 * nom jaune pour Pro, multicolore pour Plus. Réservé aux classes qui ont des cours (pas LMD ni BTS).
 */
import { isDeepStrictEqual } from 'node:util';
import { getDb, send, readBody, isAllowedOrigin, str } from './_examCommon.js';
import { loadLocalEnvIfPresent } from './_env.js';
import { isAdminPayload, verifyFirebaseIdToken } from './_firebaseToken.js';
import { nextNameChangeAt } from './_nameRules.js';
import { serverPlanTier } from './_subscriptionStore.js';
import { paymentsEnabled } from './_subscriptionRules.js';
import { feedEventsFromSync, feedLike, feedList, feedReact, postFeedItems, setShareFeed } from './_feed.js';
import { clearFriendNotices, friendsState, konanIdFromUid, normalizeKonanId, publicProfile, removeFriend, respondFriendRequest, savePrivacy, sendFriendRequest } from './_friends.js';
import {
  cancelFriendQuest, claimQuestReward, ensureUserGold, getQuestState, nudgeQuestPartner, proposeFriendQuest, recordQuestXp, respondFriendQuest,
} from './_quests.js';
import { buyAvatarItem, getAvatarState, sanitizeAvatarConfig, saveAvatarConfig } from './_avatar.js';
import { approvedAvatar, checkProfilePhoto, ensureAvatarChecked } from './_photoModeration.js';
import { BACKGROUNDS, FRAMES, TITLES } from './_holidayRules.js';
import { recordOvertakes } from './_leagueOvertake.js';
import { safeClassLabel } from './_classLabels.js';
import {
  DIVISIONS, GROUP_SIZE, ONLINE_WINDOW_MS, PROMOTE_COUNT, DEMOTE_COUNT, applyXpEvents, candleOf, clampDivision, cleanAvatar, gradeInLeague,
  isParticipant, leagueCol, publicName, rankPlayers, weekEndMs, weekIdOf,
} from './_leagueRules.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** Classement prêt d'un groupe (league_boards) : relu en entier au plus une fois par heure. */
const BOARD_FULL_MS = 60 * 60 * 1000;
/** Ligne d'un élève inchangée : réécrite au plus toutes les 4 minutes (elle sert au point vert « en ligne »). */
const BOARD_ROW_MS = 4 * 60 * 1000;
const isContention = (e) => e?.code === 10 || /ABORTED|contention|too much contention/i.test(String(e?.message || ''));

/**
 * Place l'élève dans un groupe ouvert de sa division (ou en crée un) pour la semaine en cours.
 * Beaucoup d'élèves peuvent se connecter au même moment (lundi matin) : on choisit au hasard parmi
 * les groupes ouverts pour ne pas tous écrire dans le même, et on réessaie après une courte attente
 * si Firestore refuse une écriture simultanée.
 */
async function assignGroup(db, uid, weekId, division) {
  const attempt = () => db.runTransaction(async (tx) => {
    // Déjà placé par une autre requête au même moment : on garde ce groupe
    const me = await tx.get(leagueCol(db, 'league_players').doc(uid));
    if (me.exists && me.get('groupId') && me.get('weekId') === weekId) return me.get('groupId');
    const open = await tx.get(
      leagueCol(db, 'league_groups').where('weekId', '==', weekId).where('division', '==', division).where('open', '==', true).limit(5),
    );
    // Groupes ouverts avec de la place, le plus rempli en premier tiré plus souvent (on finit de remplir)
    const candidates = open.docs.filter((d) => (d.get('members') || []).length < GROUP_SIZE);
    let ref;
    let members;
    if (!candidates.length) {
      ref = leagueCol(db, 'league_groups').doc(`${weekId}_d${division}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`);
      members = [uid];
      tx.set(ref, { weekId, division, members, size: 1, open: true, createdAt: new Date().toISOString() });
    } else {
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      ref = pick.ref;
      members = [...new Set([...(pick.get('members') || []), uid])];
      tx.update(ref, { members, size: members.length, open: members.length < GROUP_SIZE });
    }
    tx.update(leagueCol(db, 'league_players').doc(uid), { groupId: ref.id });
    return ref.id;
  }, { maxAttempts: 8 });

  for (let i = 0; ; i++) {
    try {
      return await attempt();
    } catch (e) {
      if (!isContention(e) || i >= 5) throw e;
      await sleep(80 + Math.random() * 400 * (i + 1));
    }
  }
}

/** Ce qu'il faut d'une fiche d'élève pour sa ligne du classement ; { skip: true } s'il n'est plus dans ce groupe. */
function boardRow(p, weekId, groupId) {
  // Seulement les membres vraiment rattachés à CE groupe (jamais un élève compté dans deux classements)
  if (!p || p.weekId !== weekId || !isParticipant(p) || (p.groupId && p.groupId !== groupId)) return { skip: true };
  const tier = ['pro', 'plus'].includes(p.planTier) ? p.planTier : 'free';
  return {
    weekXp: Number(p.weekXp) || 0,
    xpReachedAt: Number(p.xpReachedAt) || 0,
    name: p.displayName || '',
    classLabel: safeClassLabel(p.classLabel, p.gradeLevel),
    // Photo vue par les autres : seulement si elle a été vérifiée (fondateur, 2026-12-15)
    avatar: approvedAvatar(p) || '',
    avatarConfig: sanitizeAvatarConfig(p.avatarConfig, { isPro: tier === 'pro' || tier === 'plus' }) || null,
    tier,
    konanId: p.konanId || konanIdFromUid(p.uid),
    // Événement Fêtes : fond (et cadre, titre) portés, écrits par le serveur seulement → vus par tous
    frame: FRAMES.includes(p.frame) ? p.frame : null,
    title: TITLES.includes(p.title) ? p.title : null,
    background: BACKGROUNDS.includes(p.background) ? p.background : null,
    // En ligne : dernière synchronisation de l'appli
    at: Date.parse(p.updatedAt || '') || 0,
  };
}

const sameRow = (a, b) => isDeepStrictEqual({ ...a, at: 0 }, { ...b, at: 0 });

/**
 * Lignes du groupe, par uid. Le serveur garde le classement tout prêt dans league_boards/{groupe} (2026-12-30) :
 * une seule lecture au lieu d'une par élève (17). Chaque élève met à jour SA ligne à sa synchronisation ; le tout est
 * relu dans les fiches une fois par heure, ou dès qu'il manque quelqu'un.
 */
async function groupRows(db, player, group, nowMs) {
  const weekId = weekIdOf(nowMs);
  const members = group.get('members') || [];
  const mine = boardRow(player, weekId, group.id);
  const ref = leagueCol(db, 'league_boards').doc(group.id);
  const playersCol = leagueCol(db, 'league_players');

  const snap = await ref.get();
  const board = snap.exists ? snap.data() : null;
  const rows = board?.rows || {};
  const ready = board && board.weekId === weekId && nowMs - (Number(board.refreshedAt) || 0) < BOARD_FULL_MS
    && members.every((uid) => uid === player.uid || rows[uid]);
  if (ready) {
    const before = rows[player.uid];
    if (!before || !sameRow(before, mine) || mine.at - (Number(before.at) || 0) >= BOARD_ROW_MS) {
      const { FieldPath } = await import('firebase-admin/firestore');
      // Classement supprimé entre-temps (fin de semaine) : il sera refait à la prochaine synchronisation
      await ref.update(new FieldPath('rows', player.uid), mine).catch((e) => console.warn('[league/board]', e?.message || e));
    }
    return { ...rows, [player.uid]: mine };
  }

  const fromSnaps = (snaps) => Object.fromEntries([
    ...snaps.map((s, i) => [members[i], boardRow(s.exists ? { ...s.data(), uid: members[i] } : null, weekId, group.id)]),
    [player.uid, mine],
  ]);
  const refs = members.map((uid) => playersCol.doc(uid));
  try {
    // Transaction : la ligne qu'un autre élève écrit au même instant n'est jamais perdue
    return await db.runTransaction(async (tx) => {
      await tx.get(ref);
      const fresh = fromSnaps(refs.length ? await tx.getAll(...refs) : []);
      tx.set(ref, { weekId, groupId: group.id, refreshedAt: nowMs, rows: fresh });
      return fresh;
    });
  } catch (e) {
    if (!isContention(e)) throw e;
    // Trop d'élèves au même instant : on lit sans enregistrer, le classement s'affiche quand même
    return fromSnaps(refs.length ? await db.getAll(...refs) : []);
  }
}

/**
 * Classement du groupe de l'élève (photo, nom, classe, XP de la semaine).
 * `out.ranked` (facultatif) reçoit le classement avec les uid (pour les alertes « … vient de te dépasser ») ;
 * `knownGroup` : le groupe déjà lu par l'appelant.
 */
async function buildBoard(db, player, nowMs, out = null, knownGroup = null) {
  const division = clampDivision(player.division);
  const base = {
    eligible: isParticipant(player),
    reason: player.hasCourses === false ? 'no_courses' : null,
    division,
    divisionName: DIVISIONS[division - 1].name,
    weekId: weekIdOf(nowMs),
    endsAt: weekEndMs(nowMs),
    weekXp: player.weekXp || 0,
    // Total de tous les XP gagnés (toutes semaines et divisions) : affiché dans le profil
    totalXp: player.totalXp || 0,
    promoteCount: division === DIVISIONS.length ? 0 : PROMOTE_COUNT,
    keepCount: division === DIVISIONS.length ? PROMOTE_COUNT : 0,
    // Les 5 derniers descendent (Perle comprise) ; Bronze : personne
    demoteCount: division === 1 ? 0 : DEMOTE_COUNT,
    lastResult: player.lastResult || null,
    // KONAN V2 : bougie du jour et série, comptées par le serveur
    candle: candleOf(player, nowMs),
    rows: [],
  };
  if (!base.eligible || !player.groupId) return base;
  const group = knownGroup?.id === player.groupId ? knownGroup : await leagueCol(db, 'league_groups').doc(player.groupId).get();
  const members = group.exists ? (group.get('members') || []) : [];
  const rows = members.length ? await groupRows(db, player, group, nowMs) : {};
  const ranked = rankPlayers(members.filter((uid) => rows[uid] && !rows[uid].skip).map((uid) => ({ ...rows[uid], uid })));
  if (out) out.ranked = ranked.map((p) => ({ uid: p.uid, weekXp: p.weekXp, xpReachedAt: p.xpReachedAt }));
  base.rows = ranked.map((p, i) => ({
    // Photo de profil vue par tous, une fois vérifiée (fondateur, 2026-12-15) ; sinon les initiales
    // (sa propre photo, l'élève la voit toujours)
    rank: i + 1, name: p.name || 'Élève KONAN', classLabel: p.classLabel || '', avatar: p.uid === player.uid ? (player.avatar || '') : p.avatar, avatarConfig: p.avatarConfig, xp: p.weekXp, me: p.uid === player.uid, tier: p.tier, konanId: p.konanId,
    online: p.uid === player.uid || nowMs - p.at < ONLINE_WINDOW_MS,
    frame: p.frame, title: p.title, background: p.background,
  }));
  return base;
}

/**
 * Cœur de la ligue pour un élève : XP vérifiés, nom (3 mois entre deux changements),
 * photo, classe, puis place dans un groupe et classement. `user` = fiche users/{uid} (formule, classe).
 */
export async function syncPlayer(db, uid, body, user, nowMs = Date.now(), opts = {}) {
  const weekId = weekIdOf(nowMs);
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  // Formule réelle donnée par le serveur (abonnement payé) ; sinon ancienne formule enregistrée par l'application
  const rawTier = String(opts.planTier || user?.planTier || user?.userAccount?.planTier || 'free').toLowerCase();
  const planTier = rawTier === 'pro' || rawTier === 'plus' ? rawTier : 'free';
  const grade = str(body.gradeLevel, 40) || user?.preferences?.gradeLevel || user?.userAccount?.gradeLevel || '';
  const wantedName = publicName(str(body.displayName, 60) || user?.studentName || '');

  const result = await db.runTransaction(async (tx) => {
    const snap = await tx.get(playerRef);
    // Anciennes fiches : la réputation et le gel ont été supprimés le 2026-11-22 (champs effacés à la prochaine écriture)
    const { reputation: _rep, repCredits: _repCredits, repV2: _repV2, dayRepSeries: _dayRepSeries, ...prev } =
      snap.exists ? snap.data() : { uid, division: 1 };
    if (prev.weekId && prev.weekId !== weekId) prev.groupId = null; // nouvelle semaine : nouveau groupe
    // Énergie vérifiée seulement quand la formule est sûre (paiement allumé)
    const applied = applyXpEvents(prev, body.events, { nowMs, planTier, enforceEnergy: paymentsEnabled() });
    // Nom : changement accepté seulement 3 mois après le précédent
    let displayName = prev.displayName || wantedName;
    let nameChangedAt = prev.nameChangedAt || null;
    if (prev.displayName && wantedName !== prev.displayName && !nextNameChangeAt(prev.nameChangedAt, nowMs)) {
      displayName = wantedName;
      nameChangedAt = new Date(nowMs).toISOString();
    }
    const avatar = body.avatar === undefined ? (prev.avatar || '') : cleanAvatar(body.avatar);
    const next = {
      ...applied.player,
      uid,
      division: clampDivision(prev.division),
      displayName,
      nameChangedAt,
      avatar,
      // Skins payants non achetés jamais montrés dans le classement (anti-triche : liste des achats du serveur)
      avatarConfig: sanitizeAvatarConfig(user?.avatarConfig, { isPro: planTier === 'pro' || planTier === 'plus', owned: user?.unlockedItems || [] })
        || sanitizeAvatarConfig(prev.avatarConfig, { isPro: planTier === 'pro' || planTier === 'plus', owned: user?.unlockedItems || [] })
        || null,
      // Jamais le texte envoyé par l'appli : la classe vient d'une liste fixe (audit sécurité 2026-12-30)
      classLabel: safeClassLabel(grade, grade),
      gradeLevel: grade,
      // ID KONAN (public) : toucher un élève dans le classement ouvre sa fiche
      konanId: normalizeKonanId(user?.konanId || user?.userAccount?.konanId) || prev.konanId || konanIdFromUid(uid),
      hasCourses: gradeInLeague(grade), // « admis dans la ligue » (LMD et BTS compris)
      planTier,
      updatedAt: new Date(nowMs).toISOString(),
    };
    tx.set(playerRef, next);
    // Quête en duo : tous les XP vérifiés (leçons et entraînement) comptent dans la quête active
    const validQuestXp = Math.max(0, Number(applied.xpGained) || 0);
    return { next, prev, accepted: applied.accepted, rejected: applied.rejected, validQuestXp };
  });

  // Quête d'XP en duo : les XP vérifiés (leçons + entraînement) incrémentent la quête active de la semaine
  if (result.validQuestXp > 0) {
    await recordQuestXp(db, uid, result.validQuestXp, nowMs).catch((e) => console.warn('[quests/xp]', e?.message || e));
  }

  // Fil de la communauté : réussites détectées ici (XP vérifiés), prénom + avatar seulement
  try {
    const feedItems = feedEventsFromSync(result.prev, result.next, body.events, result.accepted, nowMs);
    if (feedItems.length) await postFeedItems(db, uid, feedItems, { name: result.next.displayName, konanId: result.next.konanId, avatarConfig: result.next.avatarConfig }, nowMs);
  } catch (e) { console.warn('[feed]', e?.message || e); }

  // Photo de profil : vérifiée une fois (contenu inapproprié jamais montré aux autres)
  try {
    const check = await ensureAvatarChecked(db, uid, result.next, { apiKey: String(process.env.GEMINI_API_KEY || '').trim(), nowMs });
    if (check) result.next = { ...result.next, avatarCheck: check };
  } catch (e) { console.warn('[photo]', e?.message || e); }

  // Place dans un groupe : toute classe admise dans la ligue
  let player = result.next;
  let group = null;
  // Groupe vidé par le regroupement de la semaine (ou élève absent de sa liste) : on le replace
  if (isParticipant(player) && player.groupId) {
    group = await leagueCol(db, 'league_groups').doc(player.groupId).get();
    if (!group.exists || group.get('mergedInto') || !(group.get('members') || []).includes(uid)) {
      await playerRef.update({ groupId: null });
      player = { ...player, groupId: null };
      group = null;
    }
  }
  if (isParticipant(player) && !player.groupId) {
    try {
      const groupId = await assignGroup(db, uid, weekId, clampDivision(player.division));
      player = { ...player, groupId };
    } catch (e) {
      // Trop d'élèves au même instant : pas d'erreur pour l'élève, il sera placé à la prochaine synchronisation
      if (!isContention(e)) throw e;
    }
  }
  const rankOut = {};
  const [board, gold] = await Promise.all([
    buildBoard(db, player, nowMs, rankOut, group),
    // Pièces déjà dans la fiche lue par l'appelant : pas de deuxième lecture
    typeof user?.gold === 'number' && Number.isFinite(user.gold)
      ? Math.max(0, Math.floor(user.gold))
      : ensureUserGold(db, uid).catch(() => 100),
  ]);
  // « … vient de te dépasser ! » : alerte rangée pour chaque élève du groupe que ces XP font passer derrière
  if (rankOut.ranked?.length && (Number(player.weekXp) || 0) > (result.prev?.weekId === weekId ? Number(result.prev.weekXp) || 0 : 0)) {
    try {
      const { FieldValue } = await import('firebase-admin/firestore');
      await recordOvertakes(db, FieldValue, { prev: result.prev, next: { ...player, uid }, ranked: rankOut.ranked, nowMs });
    } catch (e) { console.warn('[league/overtake]', e?.message || e); }
  }
  return { accepted: result.accepted, rejected: result.rejected, board, gold };
}

/** Fonctions internes exposées pour les tests (base simulée ou collections de test). */
export const __test = { assignGroup, buildBoard, boardRow };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { success: false, error: 'METHOD_NOT_ALLOWED' });
  }
  if (!isAllowedOrigin(req)) return send(res, 403, { success: false, error: 'FORBIDDEN_ORIGIN' });
  loadLocalEnvIfPresent();
  let body;
  try {
    body = await readBody(req, 200_000);
  } catch (e) {
    return send(res, e?.code === 413 ? 413 : 400, { success: false, error: 'BAD_BODY' });
  }

  // « La Positivité » (étape 3, 2026-12-15) : page du PARENT, sans compte. Seules ces deux actions passent
  // sans élève connecté ; le lien secret (jeton aléatoire) remplace la connexion.
  if (body?.action === 'parent_public_view' || body?.action === 'parent_public_send') {
    try {
      const db = await getDb();
      const p = await import('./_parentPositivity.js');
      const tok = str(String(body.token || ''), 60);
      const out = body.action === 'parent_public_view'
        ? await p.parentPublicView(db, tok)
        : await p.parentPublicSend(db, tok, { role: body.role, intent: body.intent, variant: body.variant });
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/parent-public]', err?.message || err);
      return send(res, 500, { success: false, error: 'SERVER_ERROR' });
    }
  }

  // Bilan de la semaine par e-mail (fondateur, 2026-12-15) : le parent accepte ou arrête, sans compte (jeton de l'e-mail)
  if (body?.action === 'parent_report_view' || body?.action === 'parent_report_decide') {
    try {
      const db = await getDb();
      const r = await import('./_parentReport.js');
      const tok = str(String(body.token || ''), 60);
      const out = body.action === 'parent_report_view' ? await r.reportView(db, tok) : await r.reportDecide(db, tok, body.accept === true);
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/parent-report]', err?.message || err);
      return send(res, 500, { success: false, error: 'SERVER_ERROR' });
    }
  }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  let uid;
  let admin = false;
  let userEmail = '';
  try {
    const payload = await verifyFirebaseIdToken(token);
    uid = payload.sub;
    userEmail = String(payload.email || '');
    admin = isAdminPayload(payload); // compte administrateur : Pro (énergie illimitée, avatars Pro…)
  } catch (e) {
    return send(res, 401, { success: false, error: e?.message === 'TOKEN_EXPIRED' ? 'TOKEN_EXPIRED' : 'UNAUTHORIZED' });
  }

  // Amis (2026-11-17) : mêmes contrôles (élève connecté), sans toucher à la ligue
  const FRIEND_ACTIONS = ['friends', 'profile', 'friend_request', 'friend_respond', 'friend_remove', 'friend_clear_notices', 'privacy'];
  if (FRIEND_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const id = str(String(body.konanId || ''), 20);
      let out;
      if (body.action === 'friends') out = await friendsState(db, uid, str(String(body.sig || ''), 40));
      else if (body.action === 'profile') out = await publicProfile(db, uid, id);
      else if (body.action === 'friend_request') out = await sendFriendRequest(db, uid, id);
      else if (body.action === 'friend_respond') out = await respondFriendRequest(db, uid, id, body.accept === true);
      else if (body.action === 'friend_remove') out = await removeFriend(db, uid, id);
      else if (body.action === 'friend_clear_notices') out = await clearFriendNotices(db, uid);
      else out = await savePrivacy(db, uid, { allowRequests: body.allowRequests, profileVisibility: body.profileVisibility });
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 400, { success: false, error: out.error });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/amis]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Quêtes d'XP entre amis & Or (Gold) : mêmes contrôles d'authentification, sans créer de nouvelle fonction Vercel
  const QUEST_ACTIONS = ['quest_state', 'quest_propose', 'quest_respond', 'quest_cancel', 'quest_claim', 'quest_nudge'];
  if (QUEST_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const questId = str(String(body.questId || ''), 120);
      const friendKonanId = str(String(body.friendKonanId || body.konanId || ''), 20);
      const tierId = str(String(body.tierId || ''), 20);
      let out;
      if (body.action === 'quest_state') out = await getQuestState(db, uid);
      else if (body.action === 'quest_propose') out = await proposeFriendQuest(db, uid, friendKonanId, tierId || undefined);
      else if (body.action === 'quest_respond') out = await respondFriendQuest(db, uid, questId, body.accept === true);
      else if (body.action === 'quest_cancel') out = await cancelFriendQuest(db, uid, questId);
      else if (body.action === 'quest_claim') out = await claimQuestReward(db, uid, questId);
      else out = await nudgeQuestPartner(db, uid, questId);
      if (out?.error) {
        const status = out.error === 'NOT_FOUND' ? 404 : out.error === 'FORBIDDEN' ? 403 : out.error === 'NUDGE_COOLDOWN' ? 429 : 400;
        return send(res, status, { success: false, ...out });
      }
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/quests]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Quêtes du jour (2026-12-08) : un coffre par quête finie, après vérification des minutes par le serveur
  const DAILY_ACTIONS = ['daily_state', 'daily_import_claim', 'daily_chest'];
  if (DAILY_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const { claimImportQuest, dailyQuestState, openQuestChest } = await import('./_dailyQuests.js');
      let out;
      if (body.action === 'daily_state') out = await dailyQuestState(db, uid);
      else if (body.action === 'daily_import_claim') out = await claimImportQuest(db, uid);
      else {
        // Énergie inutile aux élèves Pro / Plus (illimitée) : leur coffre donne des pièces à la place
        const userSnap = await db.collection('users').doc(uid).get();
        const tier = admin ? 'pro' : await serverPlanTier(db, uid, userSnap.exists ? userSnap.data() : {});
        out = await openQuestChest(db, uid, {
          subjectKey: str(String(body.subjectKey || ''), 60),
          target: body.target,
          unlimitedEnergy: tier === 'pro' || tier === 'plus',
        });
        // Fil de la communauté : seulement un coffre Légendaire (rare) ; plus les coffres Épiques ni les quêtes
        // du jour (fondateur, 2026-12-10 : publier rarement, comme Duolingo)
        if (out?.chest && !out.error) {
          const day = new Date().toISOString().slice(0, 10);
          const items = [];
          if (out.chest.rarity === 'legendaire') {
            items.push({ key: `chest_${str(String(body.subjectKey || ''), 60)}_${day}`, kind: 'chest', text: 'a ouvert un coffre Légendaire' });
          }
          if (items.length) {
            const lp = await leagueCol(db, 'league_players').doc(uid).get();
            await postFeedItems(db, uid, items, { name: lp.get('displayName'), konanId: lp.get('konanId'), avatarConfig: lp.get('avatarConfig') }).catch(() => {});
          }
        }
      }
      // Coffre déjà ouvert (autre appareil) : on renvoie son contenu comme une réussite
      if (out?.error === 'ALREADY_OPENED') return send(res, 200, { success: true, alreadyOpened: true, chest: out.chest, gold: out.gold });
      if (out?.error) return send(res, out.error === 'BAD_QUEST' ? 400 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/daily]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Événement Fêtes (22 déc. 2026 → 5 janv. 2027 inclus) : vies, quêtes, cadeaux, boutique et cadres tenus par le serveur
  const HOLIDAY_ACTIONS = ['holiday_state', 'holiday_answer', 'holiday_claim_quest', 'holiday_claim_login', 'holiday_buy', 'holiday_claim_path', 'holiday_equip'];
  if (HOLIDAY_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const { holidayAction } = await import('./_holidayEvent.js');
      const out = await holidayAction(db, uid, body.action, body, { admin });
      if (out?.error) return send(res, out.error === 'TOO_FAST' ? 429 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/holiday]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Fil de la communauté (2026-12-09) : réussites du monde entier et réactions. Les commentaires libres sont FERMÉS
  // (audit sécurité 2026-12-30) : aucun écran ne les montrait plus, mais la porte du serveur restait ouverte.
  const FEED_ACTIONS = ['feed_list', 'feed_like', 'feed_react', 'feed_share'];
  if (FEED_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const id = str(String(body.id || ''), 140);
      let out;
      if (body.action === 'feed_list') out = await feedList(db, uid);
      else if (body.action === 'feed_like') out = await feedLike(db, uid, id, body.like !== false);
      else if (body.action === 'feed_react') out = await feedReact(db, uid, id, body.reaction ?? null);
      else out = await setShareFeed(db, uid, body.share === true);
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/feed]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Communauté d'entraide (étape 2, 2026-12-15) : questions de cours montrées (sans réponses) et check-ins, réactions
  // Photo de profil choisie dans la galerie : vérifiée tout de suite (refusée si inappropriée)
  if (body?.action === 'photo_check') {
    try {
      const db = await getDb();
      const out = await checkProfilePhoto(db, uid, body.photo, { apiKey: String(process.env.GEMINI_API_KEY || '').trim() });
      if (out?.error) return send(res, 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/photo]', err?.message || err);
      return send(res, 500, { success: false, error: 'SERVER_ERROR' });
    }
  }

  const COMMUNITY_ACTIONS = ['community_list', 'community_question', 'community_checkin', 'community_react', 'community_reply', 'community_delete', 'community_answer'];
  if (COMMUNITY_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const c = await import('./_community.js');
      const id = str(String(body.id || ''), 140);
      const a = body.action;
      let out;
      if (a === 'community_list') out = await c.communityList(db, uid);
      else if (a === 'community_question') out = await c.postQuestion(db, uid, body);
      else if (a === 'community_checkin') out = await c.postCheckIn(db, uid, body);
      else if (a === 'community_react') out = await c.reactPost(db, uid, id, body.reaction ?? null);
      else if (a === 'community_reply') out = await c.replyPost(db, uid, id, body.text);
      else if (a === 'community_answer') out = await c.answerPost(db, uid, id, body.choice);
      else out = await c.deletePost(db, uid, id);
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/community]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // « La Positivité » (étape 3) : côté élève (lien parents, efforts partagés, encouragements reçus)
  const PARENT_ACTIONS = ['parent_state', 'parent_config', 'parent_reset', 'parent_sync', 'parent_read', 'parent_test', 'parent_email_invite', 'parent_email_remove', 'parent_report_test'];
  if (PARENT_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const p = await import('./_parentPositivity.js');
      const a = body.action;
      let out;
      if (a === 'parent_state') out = await p.parentState(db, uid);
      else if (a === 'parent_config') {
        const lp = await leagueCol(db, 'league_players').doc(uid).get().catch(() => null);
        out = await p.saveParentConfig(db, uid, body.config || {}, { name: (lp?.exists && lp.get('displayName')) || str(String(body.name || ''), 60) });
      } else if (a === 'parent_reset') out = await p.resetParentToken(db, uid);
      else if (a === 'parent_sync') out = await p.syncParentStats(db, uid, body);
      else if (a === 'parent_read') out = await p.markParentRead(db, uid);
      else if (a === 'parent_email_invite' || a === 'parent_email_remove' || a === 'parent_report_test') {
        const r = await import('./_parentReport.js');
        if (a === 'parent_report_test') {
          // Administrateur : un exemple de bilan envoyé à sa propre adresse (pour voir l'e-mail)
          out = admin ? await r.sendSampleReport(db, uid, userEmail, { origin: String(req.headers.origin || '') }) : { error: 'ADMIN_ONLY' };
        } else if (a === 'parent_email_remove') out = await r.removeParentEmail(db, uid);
        else {
          const lp = await leagueCol(db, 'league_players').doc(uid).get().catch(() => null);
          out = await r.inviteParentByEmail(db, uid, str(String(body.email || ''), 254), {
            name: (lp?.exists && lp.get('displayName')) || str(String(body.name || ''), 60),
            origin: String(req.headers.origin || ''),
          });
        }
      }
      else out = admin ? await p.testParentEncouragement(db, uid) : { error: 'ADMIN_ONLY' };
      if (out?.error) return send(res, out.error === 'NOT_FOUND' ? 404 : 409, { success: false, ...out });
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/parent]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Course aux Questions (mini-jeu, 2026-12-03) : le serveur arbitre la course et verse les récompenses
  const DUEL_ACTIONS = ['duel_stats', 'duel_start', 'duel_finish', 'duel_search', 'duel_search_cancel', 'duel_live_state', 'duel_play', 'duel_react',
    'duel_invite', 'duel_invite_status', 'duel_invite_cancel', 'duel_invite_respond'];
  if (DUEL_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      const { duelStats, finishDuel, startDuel } = await import('./_duel.js');
      const live = await import('./_duelLive.js');
      const a = body.action;
      // Charges : Pro, Plus et administrateur illimités ; vérifiées seulement quand le paiement est actif
      const energyOpts = async () => {
        const userSnap = await db.collection('users').doc(uid).get();
        const tier = admin ? 'pro' : await serverPlanTier(db, uid, userSnap.exists ? userSnap.data() : {});
        return { unlimited: tier === 'pro' || tier === 'plus', enforce: paymentsEnabled() };
      };
      const matchId = str(String(body.matchId || ''), 40);
      const inviteId = str(String(body.inviteId || ''), 40);
      let out;
      if (a === 'duel_stats') out = { ...(await duelStats(db, uid)), invites: await live.incomingInvites(db, uid) };
      else if (a === 'duel_start') {
        const o = await energyOpts();
        out = await startDuel(db, uid, { unlimited: o.unlimited, enforceEnergy: o.enforce });
      } else if (a === 'duel_search') out = await live.searchLive(db, uid, await energyOpts());
      else if (a === 'duel_search_cancel') out = await live.cancelSearch(db, uid);
      else if (a === 'duel_live_state') out = await live.liveState(db, uid, matchId);
      else if (a === 'duel_play') out = await live.playLive(db, uid, { matchId, action: str(String(body.move || 'move'), 10), delta: Number(body.delta) });
      else if (a === 'duel_react') out = await live.reactLive(db, uid, { matchId, text: str(String(body.text || ''), 30) });
      else if (a === 'duel_invite') out = await live.inviteFriend(db, uid, str(String(body.konanId || ''), 20), await energyOpts());
      else if (a === 'duel_invite_status') out = await live.inviteStatus(db, uid, inviteId);
      else if (a === 'duel_invite_cancel') out = await live.cancelInvite(db, uid, inviteId);
      else if (a === 'duel_invite_respond') out = await live.respondInvite(db, uid, inviteId, body.accept === true, await energyOpts());
      else {
        out = await finishDuel(db, uid, {
          matchId: str(String(body.matchId || ''), 40),
          moves: Array.isArray(body.moves) ? body.moves.slice(0, 301) : [],
          abandoned: body.abandoned === true,
        });
      }
      if (out?.error) {
        const status = out.error === 'NOT_FOUND' ? 404 : out.error === 'FORBIDDEN' ? 403 : out.error === 'NO_ENERGY' ? 402 : 400;
        return send(res, status, { success: false, ...out });
      }
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/duel]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Avatars animés & Boutique de skins (Pièces d'or) : mêmes contrôles d'authentification
  const AVATAR_ACTIONS = ['avatar_state', 'avatar_buy', 'avatar_save'];
  if (AVATAR_ACTIONS.includes(body?.action)) {
    try {
      const db = await getDb();
      let out;
      if (body.action === 'avatar_state') out = await getAvatarState(db, uid, { admin });
      else if (body.action === 'avatar_buy') out = await buyAvatarItem(db, uid, str(String(body.itemId || ''), 60));
      else out = await saveAvatarConfig(db, uid, body.avatarConfig, { admin });
      if (out?.error) {
        const status = out.error === 'INSUFFICIENT_GOLD' ? 402
          : (out.error === 'ITEM_LOCKED' || out.error === 'PRO_REQUIRED' || out.error === 'PRO_ONLY_ITEM') ? 403
            : 400;
        return send(res, status, { success: false, ...out });
      }
      return send(res, 200, { success: true, ...out });
    } catch (err) {
      console.error('[league/avatar]', err?.message || err);
      return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
    }
  }

  // Action inconnue (ou fermée) : refusée, jamais prise pour une synchronisation de la ligue
  if (body?.action) return send(res, 400, { success: false, error: 'UNKNOWN_ACTION' });

  try {
    const db = await getDb();
    const userSnap = await db.collection('users').doc(uid).get();
    const userData = userSnap.exists ? userSnap.data() : {};
    // Énergie illimitée et nom en couleur : seulement pour un abonnement réellement payé (vérifié par le serveur).
    // Administrateur : sa formule choisie (Mode Pro = nom doré, Mode Plus = nom multicolore), jamais un paiement.
    let planTier;
    if (admin) {
      const { readAdminTier } = await import('./_adminMode.js');
      planTier = await readAdminTier(db, uid);
    } else planTier = await serverPlanTier(db, uid, userData);
    const out = await syncPlayer(db, uid, body || {}, userData, Date.now(), { planTier });
    return send(res, 200, { success: true, ...out });
  } catch (err) {
    console.error('[league]', err?.message || err);
    return send(res, 500, { success: false, error: String(err?.message || 'SERVER_ERROR').slice(0, 120) });
  }
}
