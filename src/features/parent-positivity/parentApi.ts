/**
 * « La Positivité » : appels au serveur (/api/league).
 * - côté élève : actions parent_* avec le compte connecté ;
 * - côté parent : parent_public_* sans compte (le lien secret suffit).
 */
import { call } from '../../services/friendsApi';
import type { ParentEncouragement, ParentPublicView, ParentShareConfig } from './parentTypes';

export type ParentResult<T> = { ok: true; data: T } | { ok: false; error: string };

const wrap = async <T,>(body: Record<string, unknown>): Promise<ParentResult<T>> => {
  const r = await call<T>(body);
  return r.ok ? { ok: true, data: r.data } : { ok: false, error: r.error };
};

export const fetchParentState = () => wrap<{ config: ParentShareConfig | null; encouragements: ParentEncouragement[] }>({ action: 'parent_state' });
export const saveParentConfig = (config: Partial<Omit<ParentShareConfig, 'shareToken'>>, name?: string) =>
  wrap<{ config: ParentShareConfig }>({ action: 'parent_config', config, name });
export const resetParentLink = () => wrap<{ config: ParentShareConfig }>({ action: 'parent_reset' });
export const syncParentStats = (stats: { day: string; streak: number; litToday: boolean; lessonsToday: number; activeDays7: number; energyAlert?: boolean }) =>
  wrap<{ ok?: boolean; skipped?: boolean }>({ action: 'parent_sync', ...stats });
export const markParentRead = () => wrap<{ ok: boolean }>({ action: 'parent_read' });
export const simulateParentEncouragement = () => wrap<{ encouragement: ParentEncouragement }>({ action: 'parent_test' });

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

/** Lien à partager (même adresse que l'appli). */
export const parentLinkUrl = (token: string) => `${window.location.origin}/encourager/${token}`;
