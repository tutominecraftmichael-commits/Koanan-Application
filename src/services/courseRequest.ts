/**
 * Demande de cours (pays ou filière absents de KONAN) : envoi par l'élève, lecture par l'administrateur.
 * Côté serveur : api/_courseRequests.js.
 */
import { getAdminAuthorizationHeader } from '../lib/adminAuth';

export interface CourseRequestInput { country: string; level: string; courses: string; contact: string }
export interface CourseRequest extends CourseRequestInput { id: string; createdAt: string }

function errorText(code: string): string {
  switch (code) {
    case 'BAD_COUNTRY': return 'Indique ton pays.';
    case 'BAD_LEVEL': return 'Indique ta classe ou ta filière.';
    case 'BAD_COURSES': return 'Écris au moins un cours que tu veux.';
    case 'BAD_CONTACT': return 'Ce contact n’est pas complet. Écris ton numéro WhatsApp avec l’indicatif (exemple : +243…) ou ton e-mail, ou laisse vide.';
    case 'RATE_LIMITED': return 'Trop de demandes envoyées. Réessaie dans quelques minutes.';
    default: return 'Ta demande n’est pas partie. Vérifie ta connexion Internet et réessaie.';
  }
}

export async function sendCourseRequest(input: CourseRequestInput): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch('/api/account-exists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'course_request', ...input }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success) return { ok: true };
    return { ok: false, message: errorText(String(json?.error || '')) };
  } catch {
    return { ok: false, message: errorText('') };
  }
}

/** Administrateur : dernières demandes reçues, ou suppression d'une demande traitée. */
export async function adminCourseRequests(deleteId?: string): Promise<{ ok: boolean; requests: CourseRequest[] }> {
  try {
    const authorization = await getAdminAuthorizationHeader();
    if (!authorization) return { ok: false, requests: [] };
    const res = await fetch(`/api/admin-data?view=course_requests${deleteId ? `&id=${encodeURIComponent(deleteId)}` : ''}`, {
      method: deleteId ? 'DELETE' : 'GET',
      headers: { Authorization: authorization },
      cache: 'no-store',
    });
    const json = await res.json();
    return { ok: res.ok && json?.success === true, requests: Array.isArray(json?.requests) ? json.requests : [] };
  } catch {
    return { ok: false, requests: [] };
  }
}
