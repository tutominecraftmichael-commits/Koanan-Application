/**
 * KONAN AI — Planificateur progressif automatique de l'Agent Marketing (Phase 3).
 *
 * Appelé depuis /api/cron-notifications (déjà exécuté par cron-job.org).
 * Économie stricte du quota Firestore :
 * - Ne consulte Firestore que dans les 5 premières minutes de chaque heure (minute < 5),
 *   sauf si `force: true` est demandé explicitement.
 * - Garde-fou anti-spam : jamais plus d'1 passage par jour (minimum 18 h entre deux passages)
 *   et jamais au-delà de `config.postsPerWeek` par semaine glissante.
 *
 * Comportement selon le mode choisi par le fondateur dans sa Console Admin :
 * - `autoPublishFacebook === true` (Pilote Automatique) :
 *     génère la campagne (Facebook + WhatsApp), publie directement sur la Page Facebook KONAN,
 *     et laisse les versions WhatsApp prêtes à copier dans la Console Admin.
 * - `autoPublishFacebook === false` (Mode Validation) :
 *     prépare silencieusement 1 brouillon frais (si aucun brouillon récent n'attend déjà),
 *     prêt à être relu et publié en 1 clic dans la Console Admin.
 */

import { generateMarketingPack } from './_marketingBrain.js';
import {
  listMarketingPosts,
  listMarketingUpdates,
  markUpdateStageDone,
  readMarketingConfig,
  saveMarketingPost,
} from './_marketingStore.js';
import { getMetaConfigStatus, getRecentFacebookPosts, publishFacebookPost } from './_metaFacebook.js';

const MIN_INTERVAL_MS = 18 * 60 * 60 * 1000; // 18 h minimum entre deux exécutions automatiques
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Vérifie si le créneau actuel correspond aux jours/heure choisis par le fondateur (heure GMT = Côte d'Ivoire).
 */
export function isMarketingSlotDue(config, nowMs = Date.now()) {
  const now = new Date(nowMs);
  const day = now.getUTCDay();
  const hour = now.getUTCHours();

  const days = Array.isArray(config?.preferredDays) && config.preferredDays.length > 0
    ? config.preferredDays
    : [1, 3, 5];
  const targetHour = Number.isInteger(config?.preferredHourUtc) ? config.preferredHourUtc : 18;

  if (!days.includes(day) || hour !== targetHour) {
    return { due: false, reason: 'outside_schedule' };
  }

  if (config?.lastAutoRunAt) {
    const lastMs = Date.parse(config.lastAutoRunAt);
    if (Number.isFinite(lastMs) && nowMs - lastMs < MIN_INTERVAL_MS) {
      return { due: false, reason: 'already_ran_recently' };
    }
  }

  return { due: true };
}

export async function runScheduledMarketing(db, { nowMs = Date.now(), force = false, dry = false, env = process.env } = {}) {
  const now = new Date(nowMs);

  // Évite de lire Firestore 60 fois par heure : on vérifie uniquement dans les 5 premières minutes de l'heure
  if (!force && now.getUTCMinutes() >= 5) {
    return { due: false, reason: 'minute_guard' };
  }

  const config = await readMarketingConfig(db);
  if (!force) {
    const slot = isMarketingSlotDue(config, nowMs);
    if (!slot.due) return slot;
  }

  const [recentPosts, updates] = await Promise.all([
    listMarketingPosts(db, 15),
    listMarketingUpdates(db, 15),
  ]);

  // Plafond hebdomadaire anti-spam (posts auto publiés ou créés sur les 7 derniers jours)
  const autoThisWeek = recentPosts.filter((p) => {
    const t = Date.parse(p?.createdAt || '');
    return Number.isFinite(t) && nowMs - t < WEEK_MS && p.status !== 'archived' && String(p.source || '').startsWith('cron');
  }).length;

  const limit = Math.max(1, Math.min(5, Number(config.postsPerWeek) || 3));
  if (!force && autoThisWeek >= limit) {
    return { due: false, reason: 'weekly_cap_reached', autoThisWeek, limit };
  }

  // En Mode Validation : inutile d'empiler les brouillons si 2+ brouillons attendent déjà
  const pendingDrafts = recentPosts.filter((p) => p.status === 'draft').length;
  if (!config.autoPublishFacebook && !force && pendingDrafts >= 2) {
    return { due: false, reason: 'drafts_waiting', pendingDrafts };
  }

  const fbRecent = await getRecentFacebookPosts(5, env);
  const gen = await generateMarketingPack(
    {
      recentPosts,
      activeUpdates: updates.filter((u) => u.status === 'active'),
      defaultAudience: config.defaultAudience,
      fbTopPosts: fbRecent.ok ? fbRecent.posts : [],
    },
    env,
  );

  if (!gen.ok) {
    return { due: true, ok: false, error: gen.error, message: gen.humanMessage };
  }

  if (dry) {
    return {
      due: true,
      ok: true,
      dry: true,
      mode: config.autoPublishFacebook ? 'auto_publish' : 'validation_draft',
      pack: gen.pack,
    };
  }

  let status = 'draft';
  let metaPostId = null;
  let metaPermalink = null;
  let publishedAt = null;
  let publishError = null;

  if (config.autoPublishFacebook) {
    const metaStatus = getMetaConfigStatus(env);
    if (metaStatus.configured) {
      const pub = await publishFacebookPost(
        { message: gen.pack.facebookPost, published: true },
        env,
      );
      if (pub.ok) {
        status = 'published';
        metaPostId = pub.postId;
        metaPermalink = pub.permalink;
        publishedAt = pub.publishedAt;
      } else {
        publishError = pub.humanMessage;
      }
    } else {
      publishError = 'Meta API non configurée sur le serveur.';
    }
  }

  const saved = await saveMarketingPost(db, {
    ...gen.pack,
    status,
    model: gen.model,
    source: config.autoPublishFacebook ? 'cron_auto' : 'cron_draft',
    metaPostId,
    metaPermalink,
    publishedAt,
  });

  if (status === 'published' && saved.strategy?.updateId && saved.strategy?.updateStage) {
    await markUpdateStageDone(db, saved.strategy.updateId, saved.strategy.updateStage);
  }

  // Enregistre l'heure du dernier passage automatique
  await db.collection('marketing_config').doc('main').set(
    { lastAutoRunAt: new Date(nowMs).toISOString(), updatedAt: new Date(nowMs).toISOString() },
    { merge: true },
  );

  return {
    due: true,
    ok: true,
    mode: config.autoPublishFacebook ? 'auto_publish' : 'validation_draft',
    postId: saved.id,
    status,
    metaPermalink,
    ...(publishError ? { publishError } : {}),
  };
}
