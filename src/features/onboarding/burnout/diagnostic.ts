/**
 * Diagnostic personnalisé du verdict, écrit par Gemini côté serveur (appel n° 2 sur 2 du parcours).
 * Seuls des chiffres partent (sommeil, heures, points du score) : ni nom, ni classe, ni photo.
 * Pas de réponse en 6 s, ou erreur : null, et le verdict garde les causes écrites sur le téléphone.
 * En développement, aucun appel (quota de production) sauf si localStorage « konan_diag_dev » = « 1 ».
 */
import type { BurnoutBreakdown, BurnoutInputs, SchoolDayLoad } from '../../../lib/burnout/burnoutScore';

const CLIENT_TIMEOUT_MS = 6000;

export async function fetchDiagnostic(
  inputs: BurnoutInputs,
  breakdown: BurnoutBreakdown,
  loads: SchoolDayLoad[],
  firstClass: number | null,
): Promise<string[] | null> {
  if (import.meta.env.DEV) {
    try { if (localStorage.getItem('konan_diag_dev') !== '1') return null; } catch { return null; }
  }
  const heavyDays = [...loads].sort((a, b) => b.hours - a.hours).slice(0, 2).map((d) => ({ day: d.day, hours: d.hours }));
  const facts = {
    ...inputs,
    score: breakdown.score,
    points: { sleep: breakdown.sleep, late: breakdown.late, load: breakdown.load, pauses: breakdown.pauses, decompression: breakdown.decompression },
    heavyDays,
    firstClass,
  };
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
  try {
    const res = await fetch('/api/extract-timetable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'burnout-diagnostic', facts }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const causes = Array.isArray(data?.causes) ? data.causes.filter((c: unknown) => typeof c === 'string' && c.trim()) : [];
    return causes.length ? causes.slice(0, 3) : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
