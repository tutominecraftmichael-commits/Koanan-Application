/**
 * « La Positivité » : appels au serveur (/api/league).
 * - côté élève : actions parent_* avec le compte connecté ;
 * - côté parent : parent_public_* sans compte (le lien secret suffit).
 */
import { call } from '../../services/friendsApi';
import type { ParentEncouragement, ParentPublicView, ParentReportState, ParentShareConfig } from './parentTypes';

export type ParentResult<T> = { ok: true; data: T } | { ok: false; error: string };

const wrap = async <T,>(body: Record<string, unknown>): Promise<ParentResult<T>> => {
  const r = await call<T>(body);
  return r.ok ? { ok: true, data: r.data } : { ok: false, error: r.error };
};

export const fetchParentState = () => wrap<{ config: ParentShareConfig | null; encouragements: ParentEncouragement[]; report?: ParentReportState | null }>({ action: 'parent_state' });
export const saveParentConfig = (config: Partial<Omit<ParentShareConfig, 'shareToken'>>, name?: string) =>
  wrap<{ config: ParentShareConfig }>({ action: 'parent_config', config, name });
export const resetParentLink = () => wrap<{ config: ParentShareConfig }>({ action: 'parent_reset' });
export const syncParentStats = (stats: { day: string; streak: number; litToday: boolean; lessonsToday: number; activeDays7: number; subjects7?: string[]; energyAlert?: boolean }) =>
  wrap<{ ok?: boolean; skipped?: boolean }>({ action: 'parent_sync', ...stats });
export const markParentRead = () => wrap<{ ok: boolean }>({ action: 'parent_read' });
export const simulateParentEncouragement = () => wrap<{ encouragement: ParentEncouragement }>({ action: 'parent_test' });

/** Bilan de la semaine par e-mail : inviter un parent (il doit accepter), retirer, exemple (administrateur). */
export const inviteParentEmail = (email: string, name?: string) => wrap<{ report: ParentReportState | null }>({ action: 'parent_email_invite', email, name });
export const removeParentEmail = () => wrap<{ report: null }>({ action: 'parent_email_remove' });
export const sendSampleReport = () => wrap<{ sent: boolean; to: string }>({ action: 'parent_report_test' });

/** Page du parent : sans compte. */
async function publicCall<T>(body: Record<string, unknown>): Promise<ParentResult<T>> {
  try {
    const res = await fetch('/api/league', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    let json: any = {};
    try { json = await res.json(); } catch { /* réponse vide */ }
    if (res.ok && json?.success) return { ok: true, data: json as T };
    return { ok: false, error: String(json?.error || `HTTP ${res.status}`), ...(json?.nextSendAt ? { nextSendAt: json.nextSendAt } : {}) } as ParentResult<T>;
  } catch {
    return { ok: false, error: 'NETWORK' };
  }
}

export const fetchParentView = (token: string) => publicCall<ParentPublicView>({ action: 'parent_public_view', token });
export const sendParentEncouragement = (token: string, role: string, intent: string, variant: number) =>
  publicCall<{ sent: boolean; firstName: string; message: string; nextSendAt: number }>({ action: 'parent_public_send', token, role, intent, variant });

/** Page « bilan » du parent (lien de l'e-mail) : voir, accepter ou arrêter, sans compte. */
export const fetchReportView = (token: string) => publicCall<{ firstName: string; status: 'pending' | 'confirmed' | 'stopped' }>({ action: 'parent_report_view', token });
export const decideReport = (token: string, accept: boolean) =>
  publicCall<{ firstName: string; status: 'confirmed' | 'stopped'; nextAt: number | null }>({ action: 'parent_report_decide', token, accept });

/** Lien à partager (même adresse que l'appli). */
export const parentLinkUrl = (token: string) => `${window.location.origin}/encourager/${token}`;
