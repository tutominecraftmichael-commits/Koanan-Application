import { getAdminAuthorizationHeader } from '../lib/adminAuth';

export interface MetaConfigStatus {
  configured: boolean;
  ready: boolean;
  hasPageId: boolean;
  hasToken: boolean;
  pageIdLooksValid: boolean;
  tokenLooksValid: boolean;
  pageIdMasked: string;
  issues: string[];
}

export interface MetaPageInfo {
  id: string;
  name: string;
  followersCount: number | null;
  fanCount: number | null;
  link: string;
}

export interface MarketingConfig {
  autoPublishFacebook: boolean;
  postsPerWeek: number;
  preferredDays: number[];
  preferredHourUtc: number;
  defaultAudience: 'mix_jeunes' | 'lycee_bac' | 'bepc_3eme' | 'etudiants_lmd_bts';
  lastAutoRunAt: string | null;
  updatedAt: string | null;
}

export interface MarketingUpdate {
  id: string;
  title: string;
  summary: string;
  targetAudience: string;
  priority: 'major' | 'minor';
  status: 'active' | 'completed';
  stagesDone: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MarketingPostStrategy {
  framework?: string;
  frameworkLabel?: string;
  tone?: string;
  toneLabel?: string;
  audience?: string;
  audienceLabel?: string;
  featureFocus?: string;
  featureLabel?: string;
  updateId?: string | null;
  updateTitle?: string | null;
  updateStage?: string | null;
}

export interface MarketingPost {
  id: string;
  status: 'draft' | 'published' | 'archived';
  title: string;
  whyThisAngle: string;
  facebookPost: string;
  whatsappStatus: string;
  whatsappGroup: string;
  needsImage: boolean;
  imageReason: string;
  visualBrief: string;
  bestPostingTip: string;
  imageUrl?: string;
  strategy: MarketingPostStrategy;
  model?: string;
  source?: string;
  metaPostId?: string | null;
  metaPermalink?: string | null;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MarketingCatalogItem {
  id: string;
  label: string;
  description?: string;
  guidance?: string;
  detail?: string;
  pitch?: string;
}

export interface MarketingDashboardData {
  metaStatus: MetaConfigStatus;
  config: MarketingConfig;
  updates: MarketingUpdate[];
  posts: MarketingPost[];
  catalog: {
    features: MarketingCatalogItem[];
    frameworks: MarketingCatalogItem[];
    tones: MarketingCatalogItem[];
    audiences: MarketingCatalogItem[];
  };
}

async function buildHeaders(adminPassword?: string): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const auth = adminPassword ? `Bearer ${adminPassword}` : await getAdminAuthorizationHeader();
  if (auth) headers['Authorization'] = auth;
  return headers;
}

async function requestMarketing<T>(
  method: 'GET' | 'POST',
  body?: Record<string, unknown>,
  adminPassword?: string,
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const headers = await buildHeaders(adminPassword);
    const res = await fetch('/api/admin-data?scope=marketing', {
      method,
      headers,
      cache: 'no-store',
      ...(method === 'POST' ? { body: JSON.stringify({ scope: 'marketing', ...(body || {}) }) } : {}),
    });

    let json: any = null;
    try {
      json = await res.json();
    } catch {
      json = null;
    }

    if (!res.ok || !json?.success) {
      return {
        ok: false,
        error: json?.message || json?.humanMessage || json?.error || `Erreur serveur (${res.status})`,
      };
    }

    return { ok: true, data: json as T };
  } catch {
    return {
      ok: false,
      error: 'Impossible de contacter le serveur. Vérifie ta connexion internet puis réessaie.',
    };
  }
}

export function fetchMarketingState(adminPassword?: string) {
  return requestMarketing<MarketingDashboardData>('GET', undefined, adminPassword);
}

export function verifyMetaPage(adminPassword?: string) {
  return requestMarketing<{ ok: boolean; page?: MetaPageInfo; humanMessage?: string }>(
    'POST',
    { action: 'verify_meta' },
    adminPassword,
  );
}

export function saveMarketingSettings(config: Partial<MarketingConfig>, adminPassword?: string) {
  return requestMarketing<{ config: MarketingConfig }>('POST', { action: 'save_config', config }, adminPassword);
}

export function createMarketingUpdate(
  update: { title: string; summary: string; targetAudience: string; priority: 'major' | 'minor' },
  adminPassword?: string,
) {
  return requestMarketing<{ update: MarketingUpdate }>('POST', { action: 'add_update', update }, adminPassword);
}

export function toggleMarketingUpdateStatus(updateId: string, status: 'active' | 'completed', adminPassword?: string) {
  return requestMarketing<{ update: MarketingUpdate }>(
    'POST',
    { action: 'set_update_status', updateId, status },
    adminPassword,
  );
}

export function removeMarketingUpdate(updateId: string, adminPassword?: string) {
  return requestMarketing<Record<string, never>>('POST', { action: 'delete_update', updateId }, adminPassword);
}

export function generateMarketingCampaign(
  options: {
    audience?: string;
    tone?: string;
    framework?: string;
    featureFocus?: string;
    updateId?: string;
    customBrief?: string;
  },
  adminPassword?: string,
) {
  return requestMarketing<{ post: MarketingPost }>('POST', { action: 'generate', ...options }, adminPassword);
}

export function editMarketingPost(
  postId: string,
  patch: Partial<Pick<MarketingPost, 'title' | 'facebookPost' | 'whatsappStatus' | 'whatsappGroup' | 'imageUrl'>>,
  adminPassword?: string,
) {
  return requestMarketing<{ post: MarketingPost }>('POST', { action: 'update_post', postId, patch }, adminPassword);
}

export function archiveMarketingPost(postId: string, adminPassword?: string) {
  return requestMarketing<{ post: MarketingPost }>('POST', { action: 'archive_post', postId }, adminPassword);
}

export function publishPostToFacebook(
  postId: string,
  payload?: { facebookPost?: string; imageUrl?: string },
  adminPassword?: string,
) {
  return requestMarketing<{ post: MarketingPost; meta: { postId: string; permalink: string; publishedAt: string } }>(
    'POST',
    { action: 'publish_facebook', postId, ...(payload || {}) },
    adminPassword,
  );
}
