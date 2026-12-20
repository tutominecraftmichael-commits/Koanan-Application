/**
 * KONAN AI — Connecteur officiel Meta Graph API (Page Facebook uniquement, 0 FCFA).
 *
 * Variables d'environnement SERVEUR uniquement (jamais de préfixe VITE_, jamais dans Git) :
 * - META_PAGE_ID            : identifiant numérique de la Page Facebook KONAN
 * - META_PAGE_ACCESS_TOKEN  : jeton d'accès longue durée / permanent de la Page (commence par "EAA")
 *
 * Sécurité : le jeton est transmis dans l'en-tête HTTP "Authorization: Bearer ..." (jamais dans l'URL)
 * et n'est jamais imprimé dans les journaux ni renvoyé au navigateur.
 */

const GRAPH_VERSION = 'v22.0';
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;
const FETCH_TIMEOUT_MS = 15_000;

/** Masque systématiquement un jeton éventuel dans un message d'erreur. */
function sanitizeMetaMessage(raw, token) {
  let msg = String(raw || '').trim();
  if (token) msg = msg.split(token).join('***');
  return msg.slice(0, 260);
}

/** Traduit les codes d'erreur Meta Graph API en messages clairs pour le fondateur. */
export function humanizeMetaError(metaErr, token = '') {
  const code = Number(metaErr?.code || 0);
  const subcode = Number(metaErr?.error_subcode || 0);
  const rawMsg = sanitizeMetaMessage(metaErr?.message || '', token);

  if (code === 190) {
    if (rawMsg.toLowerCase().includes('malformed')) {
      return "Le jeton META_PAGE_ACCESS_TOKEN semble incomplet ou mal copié (un jeton de Page Meta valide commence par « EAA... »). Recopie le jeton étendu en entier dans .env et Vercel.";
    }
    if (subcode === 463 || rawMsg.toLowerCase().includes('expired')) {
      return "Le jeton META_PAGE_ACCESS_TOKEN a expiré. Regénère un jeton étendu dans l'outil de débogage Meta puis mets-le à jour dans .env et Vercel.";
    }
    return "Le jeton META_PAGE_ACCESS_TOKEN a été refusé par Meta. Vérifie qu'il s'agit bien du jeton de ta Page KONAN (commençant par « EAA... »).";
  }
  if (code === 200 || code === 10) {
    return "Permissions insuffisantes sur la Page Facebook : vérifie que le jeton possède bien « pages_manage_posts » et « pages_read_engagement ».";
  }
  if (code === 100) {
    return `Paramètre refusé par Meta (vérifie META_PAGE_ID et le format du message). Détail : ${rawMsg}`;
  }
  if (code === 368 || code === 613) {
    return "Meta limite temporairement les publications sur cette Page. Patiente quelques heures avant de réessayer (l'agent évite le spam).";
  }
  return rawMsg || "Impossible de joindre l'API Facebook (Meta). Réessaie dans un instant.";
}

/**
 * Diagnostic local de la configuration Meta (ne fait aucun appel réseau et n'expose aucun secret).
 */
export function getMetaConfigStatus(env = process.env) {
  const pageId = String(env.META_PAGE_ID || '').trim();
  const token = String(env.META_PAGE_ACCESS_TOKEN || '').trim();

  const hasPageId = pageId.length > 0;
  const hasToken = token.length > 0;
  const pageIdLooksValid = /^\d{6,30}$/.test(pageId);
  const tokenLooksValid = token.startsWith('EAA') && token.length >= 60 && !/\s/.test(token);

  const issues = [];
  if (!hasPageId) issues.push('META_PAGE_ID manquant.');
  else if (!pageIdLooksValid) issues.push('META_PAGE_ID doit contenir uniquement les chiffres de l’ID de la Page.');

  if (!hasToken) issues.push('META_PAGE_ACCESS_TOKEN manquant.');
  else if (!tokenLooksValid) {
    issues.push('META_PAGE_ACCESS_TOKEN ne commence pas par « EAA » ou semble incomplet (recopie le jeton étendu en entier).');
  }

  return {
    configured: hasPageId && hasToken,
    ready: hasPageId && hasToken && pageIdLooksValid && tokenLooksValid,
    hasPageId,
    hasToken,
    pageIdLooksValid,
    tokenLooksValid,
    pageIdMasked: hasPageId ? `${pageId.slice(0, 4)}…${pageId.slice(-4)}` : '',
    issues,
  };
}

async function graphFetch(endpoint, { method = 'GET', token, body } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    let payload;
    if (body && method !== 'GET') {
      headers['Content-Type'] = 'application/json';
      payload = JSON.stringify(body);
    }
    const res = await fetch(`${GRAPH_BASE}${endpoint}`, {
      method,
      headers,
      body: payload,
      signal: controller.signal,
    });
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    return { status: res.status, ok: res.ok && !data?.error, data };
  } catch (err) {
    const isAbort = err?.name === 'AbortError';
    return {
      status: 0,
      ok: false,
      data: {
        error: {
          code: 0,
          message: isAbort ? 'Délai dépassé en contactant Facebook (Meta).' : sanitizeMetaMessage(err?.message, token),
        },
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Vérifie en direct que META_PAGE_ID et META_PAGE_ACCESS_TOKEN donnent bien accès à la Page KONAN.
 */
export async function verifyMetaPageConnection(env = process.env) {
  const status = getMetaConfigStatus(env);
  if (!status.configured) {
    return {
      ok: false,
      status,
      error: 'META_NOT_CONFIGURED',
      humanMessage: status.issues.join(' '),
    };
  }

  const pageId = String(env.META_PAGE_ID).trim();
  const token = String(env.META_PAGE_ACCESS_TOKEN).trim();

  const res = await graphFetch(`/${encodeURIComponent(pageId)}?fields=id,name,followers_count,fan_count,link`, {
    method: 'GET',
    token,
  });

  if (!res.ok) {
    return {
      ok: false,
      status,
      httpStatus: res.status,
      error: 'META_API_ERROR',
      metaCode: res.data?.error?.code || null,
      humanMessage: humanizeMetaError(res.data?.error, token),
    };
  }

  return {
    ok: true,
    status,
    page: {
      id: String(res.data.id || pageId),
      name: String(res.data.name || 'Page Facebook KONAN'),
      followersCount: typeof res.data.followers_count === 'number' ? res.data.followers_count : null,
      fanCount: typeof res.data.fan_count === 'number' ? res.data.fan_count : null,
      link: typeof res.data.link === 'string' ? res.data.link : `https://www.facebook.com/${pageId}`,
    },
  };
}

/**
 * Publie un post organique sur la Page Facebook KONAN (texte seul, texte + lien, ou photo + légende).
 */
export async function publishFacebookPost(
  { message, link = '', imageUrl = '', published = true } = {},
  env = process.env,
) {
  const status = getMetaConfigStatus(env);
  if (!status.configured) {
    return {
      ok: false,
      error: 'META_NOT_CONFIGURED',
      humanMessage: status.issues.join(' '),
    };
  }

  const cleanMessage = String(message || '').trim();
  if (cleanMessage.length < 10) {
    return {
      ok: false,
      error: 'INVALID_MESSAGE',
      humanMessage: 'Le texte du post Facebook est trop court pour être publié.',
    };
  }

  const pageId = String(env.META_PAGE_ID).trim();
  const token = String(env.META_PAGE_ACCESS_TOKEN).trim();
  const cleanImage = String(imageUrl || '').trim();
  const cleanLink = String(link || '').trim();

  const usePhotoEndpoint = Boolean(cleanImage && /^https?:\/\//i.test(cleanImage));
  const endpoint = usePhotoEndpoint
    ? `/${encodeURIComponent(pageId)}/photos`
    : `/${encodeURIComponent(pageId)}/feed`;

  const body = usePhotoEndpoint
    ? {
        url: cleanImage,
        caption: cleanMessage,
        published: Boolean(published),
      }
    : {
        message: cleanMessage,
        ...(cleanLink && /^https?:\/\//i.test(cleanLink) ? { link: cleanLink } : {}),
        published: Boolean(published),
      };

  const res = await graphFetch(endpoint, { method: 'POST', token, body });
  if (!res.ok) {
    return {
      ok: false,
      httpStatus: res.status,
      error: 'META_PUBLISH_FAILED',
      metaCode: res.data?.error?.code || null,
      humanMessage: humanizeMetaError(res.data?.error, token),
    };
  }

  const postId = String(res.data?.post_id || res.data?.id || '');
  const permalink = postId
    ? `https://www.facebook.com/${postId.replace('_', '/posts/')}`
    : `https://www.facebook.com/${pageId}`;

  return {
    ok: true,
    postId,
    permalink,
    published: Boolean(published),
    publishedAt: new Date().toISOString(),
  };
}

/**
 * Lit les dernières publications de la Page (permet à l'agent de voir ce qui a déjà été posté
 * et quels sujets ont généré des réactions ou commentaires).
 */
export async function getRecentFacebookPosts(limit = 5, env = process.env) {
  const status = getMetaConfigStatus(env);
  if (!status.ready) return { ok: false, posts: [] };

  const pageId = String(env.META_PAGE_ID).trim();
  const token = String(env.META_PAGE_ACCESS_TOKEN).trim();
  const safeLimit = Math.max(1, Math.min(15, Number(limit) || 5));

  const res = await graphFetch(
    `/${encodeURIComponent(pageId)}/posts?fields=id,message,created_time,permalink_url,shares,reactions.summary(true),comments.summary(true)&limit=${safeLimit}`,
    { method: 'GET', token },
  );

  if (!res.ok || !Array.isArray(res.data?.data)) {
    return { ok: false, posts: [] };
  }

  const posts = res.data.data.map((item) => ({
    id: String(item.id || ''),
    message: String(item.message || '').slice(0, 500),
    createdAt: item.created_time || null,
    permalink: item.permalink_url || '',
    reactions: Number(item.reactions?.summary?.total_count || 0),
    comments: Number(item.comments?.summary?.total_count || 0),
    shares: Number(item.shares?.count || 0),
  }));

  return { ok: true, posts };
}
