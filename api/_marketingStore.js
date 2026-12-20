/**
 * KONAN AI — Mémoire persistante Firestore de l'Agent Marketing (serveur uniquement).
 *
 * Collections (écrites uniquement via Firebase Admin SDK, invisibles aux élèves) :
 * - marketing_config/main   : réglages (mode validation vs auto, rythme, jours, heure GMT, cible par défaut)
 * - marketing_updates/{id}  : registre des grosses mises à jour produit (éditable sans toucher au code)
 * - marketing_posts/{id}    : historique & brouillons des campagnes (mémoire anti-répétition + suivi Meta)
 */

const CONFIG_DOC = 'main';
const COL_CONFIG = 'marketing_config';
const COL_UPDATES = 'marketing_updates';
const COL_POSTS = 'marketing_posts';

export const DEFAULT_MARKETING_CONFIG = {
  autoPublishFacebook: false, // false = Mode Validation (tu cliques Publier), true = Pilote Automatique
  postsPerWeek: 3,            // Rythme doux et progressif (jamais de spam)
  preferredDays: [1, 3, 5],   // 0=Dim, 1=Lun, 2=Mar, 3=Mer, 4=Jeu, 5=Ven, 6=Sam
  preferredHourUtc: 18,       // 18h GMT = 18h en Côte d'Ivoire (heure idéale lycée/fac)
  defaultAudience: 'mix_jeunes',
  lastAutoRunAt: null,
  updatedAt: null,
};

const cleanStr = (v, max) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '');

export function sanitizeMarketingConfig(raw, prev = DEFAULT_MARKETING_CONFIG) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const postsPerWeek = Number.isFinite(Number(input.postsPerWeek))
    ? Math.max(1, Math.min(5, Math.round(Number(input.postsPerWeek))))
    : prev.postsPerWeek;

  const preferredHourUtc = Number.isFinite(Number(input.preferredHourUtc))
    ? Math.max(7, Math.min(22, Math.round(Number(input.preferredHourUtc))))
    : prev.preferredHourUtc;

  let preferredDays = prev.preferredDays;
  if (Array.isArray(input.preferredDays)) {
    const valid = [...new Set(input.preferredDays.map(Number).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort();
    if (valid.length > 0) preferredDays = valid.slice(0, 5);
  }

  const allowedAudiences = new Set(['mix_jeunes', 'lycee_bac', 'bepc_3eme', 'etudiants_lmd_bts']);
  const defaultAudience = allowedAudiences.has(input.defaultAudience) ? input.defaultAudience : prev.defaultAudience;

  return {
    autoPublishFacebook: typeof input.autoPublishFacebook === 'boolean' ? input.autoPublishFacebook : prev.autoPublishFacebook,
    postsPerWeek,
    preferredDays,
    preferredHourUtc,
    defaultAudience,
    lastAutoRunAt: prev.lastAutoRunAt || null,
    updatedAt: new Date().toISOString(),
  };
}

export async function readMarketingConfig(db) {
  const snap = await db.collection(COL_CONFIG).doc(CONFIG_DOC).get();
  if (!snap.exists) return { ...DEFAULT_MARKETING_CONFIG };
  return { ...DEFAULT_MARKETING_CONFIG, ...(snap.data() || {}) };
}

export async function saveMarketingConfig(db, patch) {
  const current = await readMarketingConfig(db);
  const next = sanitizeMarketingConfig(patch, current);
  await db.collection(COL_CONFIG).doc(CONFIG_DOC).set(next, { merge: true });
  return next;
}

export async function listMarketingUpdates(db, limit = 25) {
  const snap = await db.collection(COL_UPDATES).orderBy('createdAt', 'desc').limit(limit).get();
  return snap.docs.map((doc) => ({ id: doc.id, ...(doc.data() || {}) }));
}

export async function addMarketingUpdate(db, { title, summary, targetAudience = 'mix_jeunes', priority = 'major' } = {}) {
  const cleanTitle = cleanStr(title, 120);
  const cleanSummary = cleanStr(summary, 900);
  if (cleanTitle.length < 3 || cleanSummary.length < 10) {
    throw new Error('Donne un titre (3+ car.) et une courte description (10+ car.) de la mise à jour.');
  }

  const now = new Date().toISOString();
  const payload = {
    title: cleanTitle,
    summary: cleanSummary,
    targetAudience: cleanStr(targetAudience, 30) || 'mix_jeunes',
    priority: priority === 'minor' ? 'minor' : 'major',
    status: 'active',
    stagesDone: [],
    createdAt: now,
    updatedAt: now,
  };

  const ref = await db.collection(COL_UPDATES).add(payload);
  return { id: ref.id, ...payload };
}

export async function markUpdateStageDone(db, updateId, stage) {
  if (!updateId || !stage) return;
  const ref = db.collection(COL_UPDATES).doc(updateId);
  const snap = await ref.get();
  if (!snap.exists) return;
  const data = snap.data() || {};
  const stages = Array.isArray(data.stagesDone) ? [...data.stagesDone] : [];
  if (!stages.includes(stage)) stages.push(stage);
  const status = stages.length >= 4 ? 'completed' : data.status || 'active';
  await ref.set({ stagesDone: stages, status, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function setMarketingUpdateStatus(db, updateId, status) {
  const ref = db.collection(COL_UPDATES).doc(String(updateId || ''));
  const cleanStatus = status === 'completed' ? 'completed' : 'active';
  await ref.set({ status: cleanStatus, updatedAt: new Date().toISOString() }, { merge: true });
  const snap = await ref.get();
  return snap.exists ? { id: snap.id, ...(snap.data() || {}) } : null;
}

export async function deleteMarketingUpdate(db, updateId) {
  await db.collection(COL_UPDATES).doc(String(updateId || '')).delete();
}

export async function listMarketingPosts(db, limit = 25) {
  const snap = await db.collection(COL_POSTS).orderBy('createdAt', 'desc').limit(limit).get();
  return snap.docs.map((doc) => ({ id: doc.id, ...(doc.data() || {}) }));
}

export async function saveMarketingPost(db, postData) {
  const now = new Date().toISOString();
  const payload = {
    status: postData.status || 'draft',
    title: cleanStr(postData.title, 100),
    whyThisAngle: cleanStr(postData.whyThisAngle, 450),
    facebookPost: cleanStr(postData.facebookPost, 2400),
    whatsappStatus: cleanStr(postData.whatsappStatus, 700),
    whatsappGroup: cleanStr(postData.whatsappGroup, 1100),
    needsImage: Boolean(postData.needsImage),
    imageReason: cleanStr(postData.imageReason || '', 300),
    visualBrief: cleanStr(postData.visualBrief, 550),
    bestPostingTip: cleanStr(postData.bestPostingTip, 400),
    imageUrl: cleanStr(postData.imageUrl || '', 500),
    strategy: postData.strategy || {},
    model: cleanStr(postData.model || '', 60),
    source: cleanStr(postData.source || 'admin', 30),
    metaPostId: postData.metaPostId || null,
    metaPermalink: postData.metaPermalink || null,
    publishedAt: postData.publishedAt || null,
    createdAt: now,
    updatedAt: now,
  };
  const ref = await db.collection(COL_POSTS).add(payload);
  return { id: ref.id, ...payload };
}

export async function getMarketingPost(db, postId) {
  const snap = await db.collection(COL_POSTS).doc(String(postId || '')).get();
  return snap.exists ? { id: snap.id, ...(snap.data() || {}) } : null;
}

export async function updateMarketingPost(db, postId, patch) {
  const ref = db.collection(COL_POSTS).doc(String(postId || ''));
  const snap = await ref.get();
  if (!snap.exists) return null;

  const allowed = {};
  if (typeof patch.title === 'string') allowed.title = cleanStr(patch.title, 100);
  if (typeof patch.facebookPost === 'string') allowed.facebookPost = cleanStr(patch.facebookPost, 2400);
  if (typeof patch.whatsappStatus === 'string') allowed.whatsappStatus = cleanStr(patch.whatsappStatus, 700);
  if (typeof patch.whatsappGroup === 'string') allowed.whatsappGroup = cleanStr(patch.whatsappGroup, 1100);
  if (typeof patch.imageUrl === 'string') allowed.imageUrl = cleanStr(patch.imageUrl, 500);
  if (patch.status && ['draft', 'published', 'archived'].includes(patch.status)) allowed.status = patch.status;
  if (patch.metaPostId !== undefined) allowed.metaPostId = patch.metaPostId;
  if (patch.metaPermalink !== undefined) allowed.metaPermalink = patch.metaPermalink;
  if (patch.publishedAt !== undefined) allowed.publishedAt = patch.publishedAt;
  allowed.updatedAt = new Date().toISOString();

  await ref.set(allowed, { merge: true });
  return { id: snap.id, ...(snap.data() || {}), ...allowed };
}
