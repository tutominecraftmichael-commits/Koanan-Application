/**
 * Événement Fêtes KONAN (22 déc. 2026 → 5 janv. 2027 inclus), tenu par le SERVEUR (refonte 2026-12-21).
 *
 * La version précédente gardait tout dans le téléphone : les pièces gagnées disparaissaient à la synchro
 * de la ligue, les achats étaient « remboursés », la date venait de l'horloge du téléphone et les cadres
 * se perdaient en changeant d'appareil. Ici :
 * - la date est celle du serveur (UTC = heure d'Abidjan) ; un admin peut simuler une date (état séparé) ;
 * - les Pièces KONAN sont lues et écrites dans users/{uid}.gold (même solde que le reste de l'appli) ;
 * - l'état du jeu est dans holiday_event_2026/{uid} ; les cadres, acquis à vie, dans users/{uid}.frames
 *   (le cadre porté est recopié dans la fiche de ligue pour être vu des autres).
 *
 * Règles (spec du fondateur, arbitrages du 2026-12-21) :
 * - 5 vies propres à l'événement, −1 par erreur, +1 toutes les 30 min, 5/5 chaque jour ; 0 vie bloque
 *   seulement les questions de l'événement.
 * - Quêtes du jour (remises à neuf chaque jour) : une erreur ne fait JAMAIS reculer une quête.
 * - « 2e chance » (remplace le bouclier de quête) : après une erreur, si une quête de la matière est en cours,
 *   l'élève peut retenter la question ; bien répondue, elle compte +1. La vie reste perdue.
 * - Boost ×2 : 15 min où chaque bonne réponse compte double sur les quêtes (jamais sur l'XP de la ligue).
 * - Lanternes : la quête « 10 bonnes réponses » finie allume la lanterne du jour ; 7 lanternes = cadre
 *   « Noël animé » + titre « Lumière des Fêtes » offerts (exclusifs). Les autres cadres,
 *   titres et fonds s'achètent (règles et prix : api/_holidayRules.js).
 * - Cadeaux J1 → J7 : un par jour calendaire, sans pénalité si un jour est manqué, puis le cycle recommence.
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league).
 */
import { FieldValue } from 'firebase-admin/firestore';
import { leagueCol } from './_leagueRules.js';
import { INITIAL_GOLD } from './_quests.js';
import {
  applyAnswer, applyEquip, applyLoginClaim, applyPathClaim, applyPurchase, applyQuestClaim, heartsFullAtOf, isEventDay, normalizeCosmetics, normalizeState, publicView, serverDay, slotOf,
} from './_holidayRules.js';

export * from './_holidayRules.js';

const COLLECTION = 'holiday_event_2026';
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

function goldOf(snap) {
  const g = snap.exists ? snap.data()?.gold : undefined;
  return typeof g === 'number' && Number.isFinite(g) ? { gold: Math.max(0, Math.floor(g)), numeric: true } : { gold: INITIAL_GOLD, numeric: false };
}

/** Cadres, titres et fonds de profil (users/{uid}.frames : owned + equipped (cadre) + title + background). */
function framesOf(snap) {
  return normalizeCosmetics(snap.exists ? snap.data()?.frames : null);
}

/**
 * Point d'entrée unique (actions holiday_*). `opts.previewDay` n'est accepté que pour un compte admin :
 * l'état simulé est rangé à part (holiday_event_2026/{uid}__apercu) pour ne pas salir le vrai.
 */
export async function holidayAction(db, uid, action, body, { admin = false, nowMs = Date.now() } = {}) {
  const preview = admin && typeof body?.previewDay === 'string' && YMD_RE.test(body.previewDay) ? body.previewDay : null;
  const day = preview || serverDay(nowMs);
  const stateRef = db.collection(COLLECTION).doc(preview ? `${uid}__apercu` : uid);
  const userRef = db.collection('users').doc(uid);
  const leagueRef = leagueCol(db, 'league_players').doc(uid);

  return db.runTransaction(async (tx) => {
    const [sSnap, uSnap, lSnap] = await Promise.all([tx.get(stateRef), tx.get(userRef), tx.get(leagueRef)]);
    // Cadre, titre et fond portés recopiés dans la fiche de ligue (vus par les autres) : seulement si l'élève y a
    // déjà une fiche
    const showCosmetics = (c) => { if (lSnap.exists) tx.set(leagueRef, { frame: c.equipped || null, title: c.title || null, background: c.background || null }, { merge: true }); };
    let s = normalizeState(sSnap.exists ? sSnap.data() : null, day, nowMs);
    const { gold, numeric } = goldOf(uSnap);
    let frames = framesOf(uSnap);
    let goldDelta = 0;
    let extra = {};
    const active = isEventDay(day);

    const fail = (error) => ({ error, ...publicView(s, { day, gold, frames, nowMs, preview }) });

    if (action === 'holiday_state') {
      // lecture seule (l'état normalisé est enregistré pour garder la recharge des vies cohérente)
    } else if (action === 'holiday_equip') {
      // { frame } (ancien appel, cadre) ou { slot: 'equipped' | 'title' | 'background', id } ; null = retirer
      const slot = typeof body?.slot === 'string' ? body.slot : 'equipped';
      const rawId = typeof body?.slot === 'string' ? body?.id : body?.frame;
      const id = rawId === null || rawId === '' || rawId === undefined ? null : String(rawId);
      const eq = applyEquip(frames, slot, id);
      if (eq.error) return fail(eq.error);
      frames = eq.cosmetics;
      tx.set(userRef, { frames }, { merge: true });
      showCosmetics(frames);
    } else {
      if (!active) return fail('EVENT_CLOSED');
      let r;
      if (action === 'holiday_answer') {
        r = applyAnswer(s, { correct: body?.correct === true, cat: String(body?.cat || ''), retry: body?.retry === true }, nowMs);
        if (!r.error) {
          extra = { outcome: r.outcome };
          // Pièce bonus (quêtes du jour toutes finies) : ajoutée au solde
          if (r.outcome.bonusCoins > 0) { goldDelta = r.outcome.bonusCoins; extra.coinsAwarded = r.outcome.bonusCoins; }
        }
      } else if (action === 'holiday_claim_quest') {
        r = applyQuestClaim(s, String(body?.questId || ''));
        if (!r.error) { goldDelta = r.coins; extra = { coinsAwarded: r.coins }; }
      } else if (action === 'holiday_claim_login') {
        r = applyLoginClaim(s);
        if (!r.error) { goldDelta = r.coins; extra = { coinsAwarded: r.coins, dayNumber: r.dayNumber }; }
      } else if (action === 'holiday_buy') {
        r = applyPurchase(s, String(body?.itemId || ''), gold, frames.owned, nowMs);
        if (!r.error) {
          goldDelta = -r.price;
          // Récompense de profil achetée : gardée à vie et portée tout de suite dans son emplacement
          if (r.cosmetic) frames = { ...frames, owned: [...frames.owned, r.cosmetic], [slotOf(r.cosmetic)]: r.cosmetic };
          extra = { bought: String(body?.itemId || '') };
        }
      } else if (action === 'holiday_claim_path') {
        r = applyPathClaim(s, frames.owned);
        if (!r.error) {
          // Cadre + titre + fond du chemin des lanternes, tous portés tout de suite
          frames = { ...frames, owned: [...frames.owned, ...r.rewards] };
          for (const id of r.rewards) frames[slotOf(id)] = id;
          extra = { frameAwarded: r.frame, rewardsAwarded: r.rewards };
        }
      } else {
        return fail('BAD_ACTION');
      }
      if (r.error) return fail(r.error);
      s = r.state;
      const cosmeticsChanged = Boolean(r.cosmetic || r.rewards);
      if (goldDelta !== 0 || cosmeticsChanged) {
        const patch = {};
        if (goldDelta !== 0) patch.gold = numeric ? FieldValue.increment(goldDelta) : gold + goldDelta;
        if (cosmeticsChanged) patch.frames = frames;
        tx.set(userRef, patch, { merge: true });
        if (cosmeticsChanged) showCosmetics(frames);
      }
    }

    // Notification « Tes vies sont rechargées » (cron) : heure des vies pleines ; la marque « déjà prévenu
    // aujourd'hui » est gardée (une seule par jour). Jamais pour l'état simulé de l'admin.
    const raw = sSnap.exists ? sSnap.data() : {};
    tx.set(stateRef, {
      ...s,
      updatedAt: nowMs,
      heartsFullAt: preview ? null : heartsFullAtOf(s, nowMs),
      heartsNotifiedDay: typeof raw?.heartsNotifiedDay === 'string' ? raw.heartsNotifiedDay : null,
    });
    return { ...extra, ...publicView(s, { day, gold: gold + goldDelta, frames, nowMs, preview }) };
  });
}
