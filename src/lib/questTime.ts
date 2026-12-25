/**
 * Quêtes du jour : mini-leçons qui comptent, et événements (fichier léger, chargé avec l'appli).
 *
 * Le nombre de mini-leçons TERMINÉES, par matière et par jour : exactement ce que le serveur de la ligue
 * reçoit et vérifie avant d'ouvrir un coffre. Ainsi une barre pleine sur le téléphone = un coffre que le
 * serveur accepte.
 */
const COUNT_KEY = (uid: string) => `konan_quest_lessons_v1_${uid}`;
export const QUEST_EVENT = 'konan-quests-changed';
export const GOLD_EVENT = 'konan-gold-changed';
/** Coffre ouvert : detail = { chest } (énergie à ajouter dans l'appli, tenue à recharger). */
export const CHEST_EVENT = 'konan-chest-opened';

function localYmd(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readCounts(uid: string): { ymd: string; n: Record<string, number> } | null {
  try {
    const p = JSON.parse(localStorage.getItem(COUNT_KEY(uid)) || 'null');
    return p && typeof p.ymd === 'string' && p.n && typeof p.n === 'object' ? p : null;
  } catch {
    return null;
  }
}

/** Une mini-leçon terminée dans une matière. */
export function addQuestLesson(uid: string, subjectKey: string, today: string = localYmd()): void {
  if (!subjectKey) return;
  const saved = readCounts(uid);
  const n = saved && saved.ymd === today ? { ...saved.n } : {};
  n[subjectKey] = (Number(n[subjectKey]) || 0) + 1;
  try {
    localStorage.setItem(COUNT_KEY(uid), JSON.stringify({ ymd: today, n }));
    window.dispatchEvent(new Event(QUEST_EVENT));
  } catch {
    // stockage plein ou pas de fenêtre
  }
}

/**
 * Interrupteur « Pour demain » (fondateur, 2026-12-25 ; calcul dans tomorrowPlan.ts) : d'abord le compte
 * administrateur pour l'essai, puis tout le monde. Allumé : quête = cours de demain (1 à 3 mini-leçons par
 * matière), plus de minutes du soir ni de leçon bloquée (mode libre : l'élève peut prendre de l'avance).
 * Ici (fichier léger chargé avec l'appli) pour que l'appli l'allume sans charger le calcul des quêtes.
 */
let tomorrowMode = false;
export function setTomorrowPlanMode(on: boolean): void {
  if (tomorrowMode === on) return;
  tomorrowMode = on;
  try { window.dispatchEvent(new Event(QUEST_EVENT)); } catch { /* pas de fenêtre */ }
}
export function tomorrowPlanMode(): boolean {
  return tomorrowMode;
}

/** Mini-leçons terminées aujourd'hui dans une matière. */
export function questLessons(uid: string, subjectKey: string, today: string = localYmd()): number {
  const saved = readCounts(uid);
  return saved && saved.ymd === today ? Number(saved.n[subjectKey]) || 0 : 0;
}
