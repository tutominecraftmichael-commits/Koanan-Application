/**
 * Événement Fêtes : état tenu par le SERVEUR (/api/league, actions holiday_*), plus rien de décisif dans
 * le téléphone. Les Pièces KONAN gagnées ou dépensées sont celles du compte (même solde que le reste).
 * Le seul stockage local : la date simulée de l'admin et les questions déjà vues aujourd'hui.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { call } from '../../services/friendsApi';
import { HOLIDAY_ERRORS, type CosmeticSlot, type HolidayCategory, type HolidayShopItemId, type HolidayView, type ProfileCosmeticId, type ProfileFrameId } from './eventConfig';

const PREVIEW_KEY = 'konan_holiday_preview_ymd';
export const HOLIDAY_PREVIEW_EVENT = 'konan:holiday-preview-changed';

/** Date simulée (admin seulement : le serveur l'ignore pour tout autre compte). */
export function readPreviewDay(): string | null {
  try {
    const v = localStorage.getItem(PREVIEW_KEY);
    return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  } catch {
    return null;
  }
}

export function writePreviewDay(day: string | null): void {
  try {
    if (day) localStorage.setItem(PREVIEW_KEY, day);
    else localStorage.removeItem(PREVIEW_KEY);
  } catch { /* stockage indisponible */ }
  window.dispatchEvent(new Event(HOLIDAY_PREVIEW_EVENT));
}

export function holidayErrorText(code: string): string {
  return HOLIDAY_ERRORS[code] || 'Action impossible pour le moment.';
}

export interface HolidayActionResult {
  ok: boolean;
  error?: string;
  view?: HolidayView;
  coinsAwarded?: number;
  dayNumber?: number;
  frameAwarded?: ProfileFrameId;
  outcome?: { correct: boolean; retry: boolean; heartLost: boolean; canRetry: boolean; progressed: string[] };
}

type Raw = HolidayView & Omit<HolidayActionResult, 'ok' | 'view' | 'error'>;

async function holidayCall(action: string, extra: Record<string, unknown>, previewDay: string | null): Promise<HolidayActionResult> {
  const r = await call<Raw>({ action, ...extra, ...(previewDay ? { previewDay } : {}) });
  if (!r.ok) return { ok: false, error: r.error };
  const { coinsAwarded, dayNumber, frameAwarded, outcome, ...view } = r.data as Raw & { success?: boolean };
  delete (view as { success?: boolean }).success;
  return { ok: true, view: view as HolidayView, coinsAwarded, dayNumber, frameAwarded, outcome };
}

/**
 * État de l'événement pour l'élève connecté. `enabled` = compte connecté (pas de mode démo).
 * Les compte à rebours (vie suivante, boost) avancent en direct à partir de l'heure du serveur.
 */
export function useHolidayEvent(enabled: boolean, allowPreview: boolean, onGold: (gold: number) => void) {
  const [view, setView] = useState<HolidayView | null>(null);
  const [receivedAt, setReceivedAt] = useState(0);
  const [previewDay, setPreviewDay] = useState<string | null>(() => (allowPreview ? readPreviewDay() : null));
  const onGoldRef = useRef(onGold);
  onGoldRef.current = onGold;

  const adopt = useCallback((v: HolidayView | undefined) => {
    if (!v) return;
    setView(v);
    setReceivedAt(Date.now());
    if (typeof v.gold === 'number') onGoldRef.current(v.gold);
  }, []);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    const r = await holidayCall('holiday_state', {}, previewDay);
    if (r.ok) adopt(r.view);
  }, [enabled, previewDay, adopt]);

  useEffect(() => {
    if (!allowPreview) { setPreviewDay(null); return; }
    const on = () => setPreviewDay(readPreviewDay());
    on();
    window.addEventListener(HOLIDAY_PREVIEW_EVENT, on);
    return () => window.removeEventListener(HOLIDAY_PREVIEW_EVENT, on);
  }, [allowPreview]);

  useEffect(() => {
    if (!enabled) { setView(null); return; }
    void refresh();
    // Retour dans l'appli : au plus toutes les 5 minutes (ouvrir l'événement ou répondre met tout de suite à jour)
    let at = Date.now();
    const onVisible = () => {
      if (document.visibilityState !== 'visible' || Date.now() - at < 5 * 60_000) return;
      at = Date.now();
      void refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [enabled, refresh]);

  const act = useCallback(async (action: string, extra: Record<string, unknown> = {}): Promise<HolidayActionResult> => {
    const r = await holidayCall(action, extra, previewDay);
    if (r.ok) adopt(r.view);
    else void refresh();
    return r;
  }, [previewDay, adopt, refresh]);

  return {
    view,
    receivedAt,
    previewDay,
    refresh,
    answer: (correct: boolean, cat: HolidayCategory, retry = false) => act('holiday_answer', { correct, cat, retry }),
    claimQuest: (questId: string) => act('holiday_claim_quest', { questId }),
    claimLogin: () => act('holiday_claim_login'),
    buy: (itemId: HolidayShopItemId) => act('holiday_buy', { itemId }),
    claimPath: () => act('holiday_claim_path'),
    equip: (frame: ProfileFrameId | null) => act('holiday_equip', { frame }),
    /** Porter (ou retirer avec null) un titre, un fond ou un cadre. */
    equipCosmetic: (slot: CosmeticSlot, id: ProfileCosmeticId | null) => act('holiday_equip', { slot, id }),
  };
}

export type HolidayApi = ReturnType<typeof useHolidayEvent>;

/** Millisecondes restantes d'un compte à rebours reçu du serveur, recalculées à l'instant `nowMs`. */
export const remainingMs = (ms: number, receivedAt: number, nowMs: number) => Math.max(0, ms - (nowMs - receivedAt));

export function formatClock(ms: number): string {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

/** Questions déjà posées aujourd'hui (pas de répétition dans la journée tant qu'il en reste de nouvelles). */
const SEEN_KEY = 'konan_holiday_seen_';
export function readSeenToday(uid: string, day: string): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_KEY + uid) || '{}');
    return new Set(raw.day === day && Array.isArray(raw.ids) ? raw.ids : []);
  } catch {
    return new Set();
  }
}
export function markSeenToday(uid: string, day: string, id: string): void {
  try {
    const seen = readSeenToday(uid, day);
    seen.add(id);
    localStorage.setItem(SEEN_KEY + uid, JSON.stringify({ day, ids: [...seen].slice(-600) }));
  } catch { /* stockage indisponible */ }
}
