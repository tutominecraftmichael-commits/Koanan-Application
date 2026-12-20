/**
 * KONAN AI — Contrôleur API de l'Agent Marketing (appelé depuis /api/admin-data?scope=marketing).
 *
 * Reste sous le préfixe « _ » pour respecter la limite de 12 fonctions serverless Vercel Hobby,
 * tout en héritant automatiquement de l'authentification Google Admin + 2FA d'admin-data.js.
 */

import {
  generateMarketingPack,
  KONAN_FEATURES,
  MARKETING_FRAMEWORKS,
  MARKETING_TONES,
  TARGET_AUDIENCES,
} from './_marketingBrain.js';
import {
  addMarketingUpdate,
  deleteMarketingUpdate,
  getMarketingPost,
  listMarketingPosts,
  listMarketingUpdates,
  markUpdateStageDone,
  readMarketingConfig,
  saveMarketingConfig,
  saveMarketingPost,
  setMarketingUpdateStatus,
  updateMarketingPost,
} from './_marketingStore.js';
import {
  getMetaConfigStatus,
  getRecentFacebookPosts,
  publishFacebookPost,
  verifyMetaPageConnection,
} from './_metaFacebook.js';

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 200_000) throw new Error('BODY_TOO_LARGE');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return {};
  }
}

export async function handleMarketingAdminRequest({ req, db, sendJson, env = process.env }) {
  const method = String(req.method || 'GET').toUpperCase();
  const metaStatus = getMetaConfigStatus(env);

  // GET /api/admin-data?scope=marketing : état complet du studio marketing
  if (method === 'GET') {
    const [config, updates, posts] = await Promise.all([
      readMarketingConfig(db),
      listMarketingUpdates(db, 25),
      listMarketingPosts(db, 25),
    ]);

    return sendJson(200, {
      success: true,
      metaStatus,
      config,
      updates,
      posts,
      catalog: {
        features: KONAN_FEATURES,
        frameworks: MARKETING_FRAMEWORKS,
        tones: MARKETING_TONES,
        audiences: TARGET_AUDIENCES,
      },
    });
  }

  if (method !== 'POST') {
    return sendJson(405, { success: false, error: 'METHOD_NOT_ALLOWED', message: 'Méthode non autorisée.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(400, { success: false, error: 'INVALID_BODY', message: 'Requête JSON invalide.' });
  }

  const action = String(body?.action || '').trim();

  // 1. Vérifier en direct la connexion à la Page Facebook KONAN
  if (action === 'verify_meta') {
    const check = await verifyMetaPageConnection(env);
    return sendJson(200, {
      success: check.ok,
      ...check,
    });
  }

  // 2. Sauvegarder les réglages (Validation vs Pilote Automatique, rythme, jours, heure, cible)
  if (action === 'save_config') {
    const config = await saveMarketingConfig(db, body?.config || body);
    return sendJson(200, { success: true, config });
  }

  // 3. Ajouter une grosse mise à jour produit (sans toucher au code)
  if (action === 'add_update') {
    try {
      const update = await addMarketingUpdate(db, body?.update || body);
      return sendJson(200, { success: true, update });
    } catch (err) {
      return sendJson(400, { success: false, error: 'INVALID_UPDATE', message: err.message });
    }
  }

  // 4. Changer le statut d'une mise à jour (active / completed)
  if (action === 'set_update_status') {
    const update = await setMarketingUpdateStatus(db, body?.updateId, body?.status);
    if (!update) return sendJson(404, { success: false, error: 'NOT_FOUND', message: 'Mise à jour introuvable.' });
    return sendJson(200, { success: true, update });
  }

  // 5. Supprimer une mise à jour
  if (action === 'delete_update') {
    if (!body?.updateId) return sendJson(400, { success: false, error: 'MISSING_ID', message: 'Identifiant manquant.' });
    await deleteMarketingUpdate(db, body.updateId);
    return sendJson(200, { success: true });
  }

  // 6. Générer une nouvelle campagne intelligente (Facebook + Statut WhatsApp + Groupe WhatsApp)
  if (action === 'generate') {
    const [config, recentPosts, updates, fbRecent] = await Promise.all([
      readMarketingConfig(db),
      listMarketingPosts(db, 12),
      listMarketingUpdates(db, 15),
      getRecentFacebookPosts(5, env),
    ]);

    const result = await generateMarketingPack(
      {
        recentPosts,
        activeUpdates: updates.filter((u) => u.status === 'active'),
        overrides: {
          framework: body?.framework || undefined,
          tone: body?.tone || undefined,
          audience: body?.audience || undefined,
          featureFocus: body?.featureFocus || undefined,
          updateId: body?.updateId || undefined,
        },
        customBrief: String(body?.customBrief || ''),
        defaultAudience: config.defaultAudience,
        fbTopPosts: fbRecent.ok ? fbRecent.posts : [],
      },
      env,
    );

    if (!result.ok) {
      return sendJson(502, {
        success: false,
        error: result.error,
        message: result.humanMessage,
      });
    }

    const saved = await saveMarketingPost(db, {
      ...result.pack,
      status: 'draft',
      model: result.model,
      source: 'admin_manual',
    });

    return sendJson(200, { success: true, post: saved });
  }

  // 7. Modifier un brouillon avant publication
  if (action === 'update_post') {
    const updated = await updateMarketingPost(db, body?.postId, body?.patch || body);
    if (!updated) return sendJson(404, { success: false, error: 'NOT_FOUND', message: 'Post introuvable.' });
    return sendJson(200, { success: true, post: updated });
  }

  // 8. Archiver un brouillon
  if (action === 'archive_post') {
    const updated = await updateMarketingPost(db, body?.postId, { status: 'archived' });
    if (!updated) return sendJson(404, { success: false, error: 'NOT_FOUND', message: 'Post introuvable.' });
    return sendJson(200, { success: true, post: updated });
  }

  // 9. Publier un brouillon sur la Page Facebook KONAN via Meta Graph API
  if (action === 'publish_facebook') {
    const post = await getMarketingPost(db, body?.postId);
    if (!post) {
      return sendJson(404, { success: false, error: 'NOT_FOUND', message: 'Post introuvable.' });
    }
    if (post.status === 'published' && post.metaPostId) {
      return sendJson(409, {
        success: false,
        error: 'ALREADY_PUBLISHED',
        message: 'Ce post a déjà été publié sur ta Page Facebook.',
        post,
      });
    }

    const messageToPublish = typeof body?.facebookPost === 'string' && body.facebookPost.trim()
      ? body.facebookPost.trim()
      : post.facebookPost;

    const imageUrl = typeof body?.imageUrl === 'string' ? body.imageUrl.trim() : post.imageUrl || '';

    const pub = await publishFacebookPost(
      {
        message: messageToPublish,
        imageUrl,
        published: true,
      },
      env,
    );

    if (!pub.ok) {
      return sendJson(502, {
        success: false,
        error: pub.error,
        metaCode: pub.metaCode || null,
        message: pub.humanMessage,
      });
    }

    const updated = await updateMarketingPost(db, post.id, {
      facebookPost: messageToPublish,
      imageUrl,
      status: 'published',
      metaPostId: pub.postId,
      metaPermalink: pub.permalink,
      publishedAt: pub.publishedAt,
    });

    if (post.strategy?.updateId && post.strategy?.updateStage) {
      await markUpdateStageDone(db, post.strategy.updateId, post.strategy.updateStage);
    }

    return sendJson(200, {
      success: true,
      post: updated,
      meta: pub,
    });
  }

  return sendJson(400, {
    success: false,
    error: 'UNKNOWN_ACTION',
    message: `Action marketing inconnue : ${action || '(vide)'}`,
  });
}
