/**
 * Quêtes du jour : temps qui compte, et événements (fichier léger, chargé avec l'appli).
 *
 * La durée des mini-leçons TERMINÉES (et des tests de déblocage réussis), par matière et par jour :
 * exactement ce que le serveur de la ligue reçoit et vérifie avant de verser les pièces. Ainsi une barre
 * pleine sur le téléphone = une quête que le serveur paie.
 */
const TIME_KEY = (uid: string) => `konan_quest_time_v1_${uid}`;
export const QUEST_EVENT = 'konan-quests-changed';
export const GOLD_EVENT = 'konan-gold-changed';
/** Coffre ouvert : detail = { chest } (énergie à ajouter dans l'appli, tenue à recharger). */
export const CHEST_EVENT = 'konan-chest-opened';

function localYmd(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readTime(uid: string): { ymd: string; sec: Record<string, number> } | null {
  try {
    const p = JSON.parse(localStorage.getItem(TIME_KEY(uid)) || 'null');
    return p && typeof p.ymd === 'string' && p.sec && typeof p.sec === 'object' ? p : null;
  } catch {
    return null;
  }
}

/** Fin d'une mini-leçon (au plus 30 min comptées) ou d'un test réussi (au plus 20 min). */
export function addQuestTime(uid: string, subjectKey: string, seconds: number, capSec: number, today: string = localYmd()): void {
  if (!subjectKey || !Number.isFinite(seconds) || seconds <= 0) return;
  const saved = readTime(uid);
  const sec = saved && saved.ymd === today ? { ...saved.sec } : {};
  sec[subjectKey] = (Number(sec[subjectKey]) || 0) + Math.min(capSec, Math.round(seconds));
  try {
    localStorage.setItem(TIME_KEY(uid), JSON.stringify({ ymd: today, sec }));
    window.dispatchEvent(new Event(QUEST_EVENT));
  } catch {
    // stockage plein ou pas de fenêtre
  }
}

/** Secondes comptées aujourd'hui dans une matière. */
export function questSeconds(uid: string, subjectKey: string, today: string = localYmd()): number {
  const saved = readTime(uid);
  return saved && saved.ymd === today ? Number(saved.sec[subjectKey]) || 0 : 0;
}
