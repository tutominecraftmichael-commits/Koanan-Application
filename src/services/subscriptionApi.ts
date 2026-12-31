/**
 * Appels à /api/subscription : abonnement KONAN Pro payé par Wave ou Orange Money.
 * Le serveur fait foi : l'application n'est jamais celle qui décide qu'un élève est Pro.
 */
import { auth } from '../lib/firebase';
import { getAdminAuthorizationHeader } from '../lib/adminAuth';

export type PaidTier = 'pro' | 'plus';
/** Ce qui se paie : Pro, Plus, ou une famille de 4 places KONAN Plus */
export type PurchaseTier = PaidTier | 'famille';
export type PaidPeriod = 'mois' | 'semestre';
export type PaymentProvider = 'wave' | 'orange';
/** Moyen enregistré sur un paiement (les paiements SasPay sont vérifiés automatiquement). */
export type PaymentSource = PaymentProvider | 'saspay';

export interface SubscriptionOffer { tier: PurchaseTier; period: PaidPeriod; days: number; amount: number; normalAmount: number }
export interface SubscriptionConfig {
  enabled: boolean;
  testMode: boolean;
  receiverName: string;
  receivers: Partial<Record<PaymentProvider, { label: string; number: string }>>;
  offers: SubscriptionOffer[];
  /** Paiement automatique par SasPay (Wave, Orange Money, carte) : plus de numéro à recopier */
  saspay?: boolean;
  /** SasPay en bac à sable (clé de test : aucun argent réel) */
  saspaySandbox?: boolean;
}
export interface SaspayPending { sessionId: string; period: PaidPeriod; amount: number; createdAt: string; checkoutUrl: string | null }
export interface PaymentView {
  id: string; tier: PurchaseTier; period: PaidPeriod; provider: PaymentSource; ref: string; amount: number;
  status: 'pending' | 'confirmed' | 'rejected'; declaredAt: string; checkedAt: string | null; rejectMessage: string | null;
}
export interface SubscriptionStatus {
  tier: 'free' | PaidTier;
  endsAt: string | null;
  provisional: boolean;
  /** Offre de lancement : Pro offert à tous jusqu’à graceUntil */
  grace?: boolean;
  graceUntil?: string | null;
  trustBlocked: boolean;
  pending: PaymentView | null;
  lastRejected: PaymentView | null;
  history: PaymentView[];
  /** Paiement SasPay commencé mais pas encore confirmé */
  saspayPending?: SaspayPending | null;
  /** Place en KONAN Famille : en cours ou terminée, payée par lui ou par quelqu'un d'autre */
  family?: { active: boolean; owner: boolean };
  /** Compte administrateur : formule choisie avec « Mode Pro » / « Mode Plus », sans paiement */
  admin?: boolean;
}
export interface SubscriptionInfo { config: SubscriptionConfig; status: SubscriptionStatus | null }

export const PERIOD_LABEL: Record<PaidPeriod, string> = { mois: '1 mois', semestre: '6 mois' };

/** Messages simples pour chaque refus du serveur. */
export function subscriptionErrorText(code?: string): string {
  switch (code) {
    case 'REF_USED': return 'Ce numéro de transaction a déjà été utilisé. Vérifie que tu as recopié le bon numéro.';
    case 'PENDING_EXISTS': return 'Tu as déjà un paiement en cours de vérification. Attends qu’il soit vérifié.';
    case 'BAD_REF': return 'Numéro de transaction invalide. Recopie-le exactement comme dans ton application Wave ou Orange Money.';
    case 'BAD_PHONE': return 'Numéro de téléphone invalide. Écris les 10 chiffres (exemple : 07 01 02 03 04).';
    case 'TIER_NOT_SOLD': return 'Cette formule n’est pas encore disponible.';
    case 'PRO_NOT_FOR_GRADE': return 'KONAN Pro n’est pas encore disponible pour ta classe : il est ouvert de la Seconde à la Terminale et en Licence 1 ENTD. Aucun paiement n’a été enregistré.';
    case 'PRO_NOT_FOR_COUNTRY': return 'KONAN Pro n’est pas encore disponible dans ton pays. Aucun paiement n’a été enregistré.';
    case 'OTHER_TIER_ACTIVE': return 'Tu as déjà KONAN Plus en cours : tu pourras choisir une autre formule à sa fin.';
    case 'FAMILY_ACTIVE': return 'Ta famille te donne déjà KONAN Plus : tu n’as rien à payer.';
    case 'IN_OTHER_FAMILY': return 'Tu es déjà dans une famille KONAN. Quitte-la d’abord pour en payer une autre.';
    case 'BAD_CODE': return 'Ce code ne marche pas. Vérifie-le avec la personne qui te l’a donné.';
    case 'TOO_MANY_TRIES': return 'Trop d’essais aujourd’hui. Réessaie demain.';
    case 'FAMILY_ENDED': return 'La formule de cette famille est terminée. La personne qui paie doit la prolonger.';
    case 'FAMILY_FULL': return 'Les 4 places de cette famille sont déjà prises.';
    case 'ALREADY_IN_FAMILY': return 'Tu es déjà dans une autre famille. Quitte-la d’abord.';
    case 'TOO_MANY_CHANGES': return 'Trop de changements dans cette famille ce mois-ci. Réessaie le 1er du mois prochain.';
    case 'TOO_MANY': return 'Trop d’essais aujourd’hui. Réessaie demain.';
    case 'BAD_PROVIDER': return 'Choisis Wave ou Orange Money.';
    case 'MANUAL_PAYMENT_CLOSED': return 'Le paiement se fait maintenant directement en ligne (Wave, Orange Money, MTN, Moov ou Djamo), sans numéro de transaction à recopier.';
    case 'PAYMENTS_DISABLED': return 'Le paiement n’est pas encore ouvert.';
    case 'SASPAY_NOT_CONFIGURED': return 'Le paiement en ligne n’est pas encore ouvert. Reviens bientôt.';
    case 'SASPAY_UNAVAILABLE': return 'Le service de paiement ne répond pas pour le moment. Réessaie dans quelques minutes : tu n’as rien payé.';
    case 'NO_EMAIL': return 'Ton compte n’a pas d’adresse e-mail : elle est nécessaire pour le reçu de paiement.';
    case 'UNAUTHORIZED': case 'TOKEN_EXPIRED': return 'Reconnecte-toi à ton compte, puis réessaie.';
    case 'NETWORK': return 'Pas de connexion Internet. Réessaie dans un instant.';
    default: return 'Une erreur est survenue. Réessaie dans un instant.';
  }
}

async function post(body: Record<string, unknown>, authorization: string | null): Promise<{ ok: boolean; status: number; json: any }> {
  const res = await fetch('/api/subscription', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(authorization ? { Authorization: authorization } : {}) },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  let json: any = {};
  try { json = await res.json(); } catch { /* réponse vide */ }
  return { ok: res.ok && Boolean(json?.success), status: res.status, json };
}

async function asStudent(body: Record<string, unknown>) {
  const user = auth?.currentUser;
  if (!user) return { ok: false, status: 401, json: { error: 'UNAUTHORIZED' } };
  try {
    let r = await post(body, `Bearer ${await user.getIdToken(false)}`);
    if (!r.ok && r.status === 401) r = await post(body, `Bearer ${await user.getIdToken(true)}`);
    return r;
  } catch {
    return { ok: false, status: 0, json: { error: 'NETWORK' } };
  }
}

export async function fetchSubscription(): Promise<{ success: true; info: SubscriptionInfo } | { success: false; error: string }> {
  const r = await asStudent({ action: 'status' });
  if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, info: { config: r.json.config, status: r.json.status } };
}

export async function declarePayment(input: { tier: PurchaseTier; period: PaidPeriod; provider: PaymentProvider; ref: string; payerPhone: string; gradeLevel: string; country: string }):
  Promise<{ success: true; info: SubscriptionInfo } | { success: false; error: string }> {
  const r = await asStudent({ action: 'declare', ...input });
  if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, info: { config: r.json.config, status: r.json.status } };
}

/** Ouvre une page de paiement SasPay (le prix est fixé par le serveur). */
export async function startSaspayPayment(input: { tier: PurchaseTier; period: PaidPeriod; gradeLevel: string; country: string }):
  Promise<{ success: true; checkoutUrl: string; sessionId: string } | { success: false; error: string }> {
  const r = await asStudent({ action: 'saspay_start', ...input });
  if (!r.ok || !r.json?.checkoutUrl) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, checkoutUrl: String(r.json.checkoutUrl), sessionId: String(r.json.sessionId || '') };
}

/** Demande au serveur de revérifier auprès de SasPay (Pro activé seulement si le paiement est réussi). */
export async function checkSaspayPayment(): Promise<{ success: true; info: SubscriptionInfo } | { success: false; error: string }> {
  const r = await asStudent({ action: 'saspay_check' });
  if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, info: { config: r.json.config, status: r.json.status } };
}

// ---------- KONAN Famille ----------
type FamilyCounter = 'sujet' | 'correction' | 'photoCorrection' | 'count' | 'voice' | 'feynman';
export interface FamilyState {
  owner: boolean; seats: number; endsAt: string | null; active: boolean;
  /** Seulement pour celui qui a payé */
  code: string | null;
  members: Array<{ id: string; name: string; me: boolean; owner: boolean }>;
  /** Réserve commune du mois */
  left: Record<FamilyCounter, number>;
  limits: Record<FamilyCounter, number>;
}
/** Lit la famille, la rejoint avec un code, la quitte, libère une place ou change le code. */
export async function askFamily(action: 'state' | 'join' | 'leave' | 'remove' | 'code_new', extra: { code?: string; memberId?: string } = {}):
  Promise<{ family: FamilyState | null } | { error: string }> {
  const r = await asStudent({ action: `family_${action}`, ...extra });
  return r.ok ? { family: r.json.family || null } : { error: String(r.json?.error || `HTTP ${r.status}`) };
}

// ---------- KONAN Plus : objectif de l'élève (12, 16 / mention, major) ----------
// Gardé par le SERVEUR (Firestore study_goals) : KONE, les corrections, les sujets et les notifications
// adaptent leur ton à cet objectif. Seul un élève Plus (ou l'administrateur) peut le changer.
export type StudyGoal = 'target_12' | 'target_16' | 'major_promotion';

export async function fetchStudyGoal(): Promise<{ success: true; plus: boolean; goal: StudyGoal | '' } | { success: false; error: string }> {
  const r = await asStudent({ action: 'goal_get' });
  if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, plus: r.json.plus === true, goal: (r.json.goal || '') as StudyGoal | '' };
}

export async function saveStudyGoal(goal: StudyGoal): Promise<{ success: true; goal: StudyGoal } | { success: false; error: string }> {
  const r = await asStudent({ action: 'goal_set', goal });
  if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
  return { success: true, goal: r.json.goal as StudyGoal };
}

// ---------- Administrateur ----------
/** « Mode Pro » / « Mode Plus » du compte administrateur (sans paiement). */
export async function setAdminTier(tier: PaidTier): Promise<{ success: true; tier: PaidTier; error?: undefined } | { success: false; error: string; tier?: undefined }> {
  const authorization = await getAdminAuthorizationHeader();
  if (!authorization || authorization.slice(7).split('.').length !== 3) return { success: false, error: 'GOOGLE_REQUIRED' };
  try {
    const r = await post({ action: 'admin_tier_set', tier }, authorization);
    if (!r.ok) return { success: false, error: String(r.json?.error || `HTTP ${r.status}`) };
    return { success: true, tier: r.json.tier === 'plus' ? 'plus' : 'pro' };
  } catch {
    return { success: false, error: 'NETWORK' };
  }
}

export interface AdminPayment extends Omit<PaymentView, 'rejectMessage' | 'checkedAt'> {
  uid: string; payerPhone: string; studentName: string; studentEmail: string; receiverNumber: string;
  refRaw: string; checkedAt?: string; checkedBy?: string; rejectReason?: string; testMode?: boolean;
}
export type RejectReason = 'not_received' | 'wrong_amount' | 'duplicate' | 'other';

export async function adminPayments(action: 'admin_list' | 'admin_confirm' | 'admin_reject', extra: Record<string, unknown> = {}) {
  const authorization = await getAdminAuthorizationHeader();
  // Les paiements exigent la connexion administrateur par Google (jamais l'ancien mot de passe partagé)
  if (!authorization || authorization.slice(7).split('.').length !== 3) {
    return { ok: false, error: 'GOOGLE_REQUIRED', json: {} as any };
  }
  try {
    const r = await post({ action, ...extra }, authorization);
    return { ok: r.ok, error: String(r.json?.error || (r.ok ? '' : `HTTP ${r.status}`)), json: r.json };
  } catch {
    return { ok: false, error: 'NETWORK', json: {} as any };
  }
}
