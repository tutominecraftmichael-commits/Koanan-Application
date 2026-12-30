/**
 * « La Positivité » : état partagé côté élève (cloche, bandeau, carte du Profil).
 * - Lien créé : l'appli regarde les nouveaux encouragements à l'ouverture, au retour dans l'appli et toutes
 *   les minutes quand elle est ouverte ; un nouvel encouragement déclenche le bandeau (une seule fois).
 * - Elle envoie aussi les efforts (bougie, leçons du jour, jours travaillés sur 7) : au plus toutes les
 *   10 minutes, et après chaque leçon (bougie). Sans lien créé : aucun appel au serveur.
 */
import { CANDLE_EVENT, getCandleHistory, getCandleSnapshot } from '../../lib/candle';
import { lessonsDoneTodayBySubject } from '../../lib/studyOrganizer';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import type { ParentEncouragement, ParentReportState, ParentShareConfig } from './parentTypes';

const CFG_KEY = (uid: string) => `konan_parent_cfg_v1_${uid}`;
const TOASTED_KEY = (uid: string) => `konan_parent_toasted_v1_${uid}`;
export const PARENT_TOAST_EVENT = 'konan-parent-encouragement';
/** Ouvrir la carte « La Positivité » du Profil (depuis le check-in) */
export const PARENT_OPEN_EVENT = 'konan-open-parent-link';

export interface ParentInboxState { encouragements: ParentEncouragement[]; unread: number; config: ParentShareConfig | null; report: ParentReportState | null }

let state: ParentInboxState = { encouragements: [], unread: 0, config: null, report: null };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
export const subscribeParent = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const getParentState = () => state;

function setState(next: Partial<ParentInboxState>) {
  const encouragements = next.encouragements ?? state.encouragements;
  state = { ...state, ...next, encouragements, unread: encouragements.filter((e) => !e.isRead).length };
  emit();
}

export function readCachedConfig(uid: string): ParentShareConfig | null {
  try { return JSON.parse(localStorage.getItem(CFG_KEY(uid)) || 'null'); } catch { return null; }
}
export function cacheConfig(uid: string, config: ParentShareConfig | null) {
  try {
    if (config) localStorage.setItem(CFG_KEY(uid), JSON.stringify(config)); else localStorage.removeItem(CFG_KEY(uid));
  } catch { /* stockage plein */ }
  setState({ config });
}

function readToasted(uid: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(TOASTED_KEY(uid)) || '[]')); } catch { return new Set(); }
}
function writeToasted(uid: string, ids: Set<string>) {
  try { localStorage.setItem(TOASTED_KEY(uid), JSON.stringify([...ids].slice(-60))); } catch { /* stockage plein */ }
}

/** Nouveaux encouragements non lus jamais montrés en bandeau : un bandeau chacun (le plus récent d'abord). */
function announce(uid: string, list: ParentEncouragement[]) {
  const toasted = readToasted(uid);
  const fresh = list.filter((e) => !e.isRead && !toasted.has(e.id));
  if (!fresh.length) return;
  fresh.forEach((e) => toasted.add(e.id));
  writeToasted(uid, toasted);
  try { window.dispatchEvent(new CustomEvent(PARENT_TOAST_EVENT, { detail: fresh[0] })); } catch { /* pas de fenêtre */ }
}

/** Relit l'état du serveur (réglages + encouragements). */
export async function refreshParent(uid: string) {
  const { fetchParentState } = await import('./parentApi');
  const r = await fetchParentState();
  if (!r.ok) return;
  cacheConfig(uid, r.data.config);
  setState({ encouragements: r.data.encouragements || [], report: r.data.report || null });
  announce(uid, r.data.encouragements || []);
}

/** Bilan e-mail : nouvel état après une invitation ou un retrait. */
export function setParentReport(report: ParentReportState | null) {
  setState({ report });
}

/** Un encouragement simulé (mode test) arrive comme un vrai. */
export function receiveLocal(uid: string, e: ParentEncouragement) {
  setState({ encouragements: [e, ...state.encouragements.filter((x) => x.id !== e.id)] });
  announce(uid, [e]);
}

/** Cloche ouverte : tout est lu (tout de suite à l'écran, puis sur le serveur). */
export async function markAllParentRead() {
  if (!state.unread) return;
  setState({ encouragements: state.encouragements.map((e) => ({ ...e, isRead: true })) });
  const { markParentRead } = await import('./parentApi');
  await markParentRead();
}

let lastSync = 0;
/** Encouragements relus toutes les 5 minutes appli ouverte (chacun arrive aussi en notification). */
const REFRESH_EVERY_MS = 5 * 60 * 1000;
/** Envoie les efforts du jour (si le lien existe et est actif). */
export async function syncParentEfforts(uid: string, { force = false, energyAlert = false } = {}) {
  const cfg = readCachedConfig(uid);
  // Efforts envoyés si le lien est actif, ou si un parent reçoit le bilan de la semaine par e-mail
  if (!cfg || (!cfg.isEnabled && state.report?.status !== 'confirmed')) return;
  if (energyAlert && !cfg.shareEnergyAlert) energyAlert = false;
  if (!force && !energyAlert && Date.now() - lastSync < 10 * 60 * 1000) return;
  lastSync = Date.now();
  const candle = getCandleSnapshot(uid);
  const history = getCandleHistory(uid);
  const today = new Date();
  let activeDays7 = 0;
  const subjects = new Set<string>();
  for (let i = 0; i < 7; i++) {
    const d = localYmd(new Date(today.getFullYear(), today.getMonth(), today.getDate() - i));
    if ((history[d] || []).length > 0) activeDays7 += 1;
    (history[d] || []).forEach((s) => subjects.add(s));
  }
  const lessonsToday = Object.values(lessonsDoneTodayBySubject(uid)).reduce((s, n) => s + n, 0);
  const { syncParentStats } = await import('./parentApi');
  await syncParentStats({ day: localYmd(today), streak: candle.streak, litToday: candle.litToday, lessonsToday, activeDays7, subjects7: [...subjects].slice(0, 12), energyAlert });
}

/** Démarre la surveillance (une fois, pour l'élève connecté). Renvoie la fonction d'arrêt. */
export function startParentRuntime(uid: string): () => void {
  const cached = readCachedConfig(uid);
  setState({ config: cached, encouragements: [], report: null });
  if (!cached) {
    // Lien peut-être créé sur un autre téléphone : une vérification par jour suffit
    const key = `konan_parent_checked_v1_${uid}`;
    try {
      if (localStorage.getItem(key) !== localYmd()) {
        localStorage.setItem(key, localYmd());
        void refreshParent(uid).catch(() => {});
      }
    } catch { /* stockage indisponible */ }
    return () => {};
  }
  let refreshedAt = 0;
  const tick = () => {
    if (document.visibilityState !== 'visible' || Date.now() - refreshedAt < REFRESH_EVERY_MS) return;
    refreshedAt = Date.now();
    void refreshParent(uid).catch(() => {});
    void syncParentEfforts(uid).catch(() => {});
  };
  tick();
  const id = window.setInterval(tick, 60_000);
  let candleTimer = 0;
  const onCandle = () => {
    window.clearTimeout(candleTimer);
    candleTimer = window.setTimeout(() => { void syncParentEfforts(uid, { force: true }).catch(() => {}); }, 3000);
  };
  document.addEventListener('visibilitychange', tick);
  window.addEventListener(CANDLE_EVENT, onCandle);
  return () => {
    window.clearInterval(id);
    window.clearTimeout(candleTimer);
    document.removeEventListener('visibilitychange', tick);
    window.removeEventListener(CANDLE_EVENT, onCandle);
  };
}
