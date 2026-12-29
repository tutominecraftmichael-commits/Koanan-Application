import { useCallback, useEffect, useState } from 'react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { CANDLE_EVENT } from '../../lib/candle';

const LAST_SUBJECT_KEY = 'konan_v2_last_subject';

export function rememberLastSubject(key: string): void {
  try { localStorage.setItem(LAST_SUBJECT_KEY, key); } catch { /* stockage indisponible */ }
}
export function readLastSubject(): string | null {
  try { return localStorage.getItem(LAST_SUBJECT_KEY); } catch { return null; }
}

/**
 * Volet en cours par matière (Algèbre / Géométrie, Histoire / Géographie…). Fondateur, 2026-12-10 : quand l'élève
 * fait de la Géométrie, on le laisse se concentrer dessus ; l'accueil ne bascule plus sur l'autre volet
 * dès qu'il finit une mini-leçon.
 */
const LAST_VOLET_KEY = 'konan_v2_last_volet';
export function rememberLastVolet(subjectKey: string, volet: string): void {
  try {
    const map = JSON.parse(localStorage.getItem(LAST_VOLET_KEY) || '{}') || {};
    map[subjectKey] = volet;
    localStorage.setItem(LAST_VOLET_KEY, JSON.stringify(map));
  } catch { /* stockage indisponible */ }
}
export function readLastVolet(subjectKey: string): string | null {
  try { return (JSON.parse(localStorage.getItem(LAST_VOLET_KEY) || '{}') || {})[subjectKey] || null; } catch { return null; }
}

/*
 * Vitesse (fondateur, 2026-12-10 : « l'accueil et les autres sections durent à charger ») :
 * avant, CHAQUE composant qui affichait les matières (accueil, sac à dos, quêtes, EDT) attendait jusqu'à 3,5 s
 * la progression du compte avant de calculer, et recommençait à chaque changement d'onglet.
 * Maintenant :
 * - les cartes déjà calculées sont gardées en mémoire (et sur le téléphone) → affichage immédiat ;
 * - la progression du compte est récupérée UNE fois par session, en arrière-plan, puis les cartes sont mises à jour ;
 * - un seul calcul à la fois pour tous les composants.
 */
const memo = new Map<string, SubjectCardModel[]>();
const inflight = new Map<string, Promise<SubjectCardModel[]>>();
const pulled = new Map<string, Promise<void>>();
const CARDS_EVENT = 'konan-subject-cards';
const STORE_KEY = (key: string) => `konan_v2_cards_v1_${key}`;

function readStored(key: string): SubjectCardModel[] | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY(key)) || 'null');
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function computeCards(userId: string, grade: CurriculumGradeLevel): Promise<SubjectCardModel[]> {
  const key = `${userId}|${grade}`;
  const running = inflight.get(key);
  if (running) return running;
  const job = (async () => {
    const [{ loadCurriculumFor }, mastery] = await Promise.all([
      import('../../lib/curriculum/curriculumRegistry'),
      import('../../lib/curriculum/mastery'),
    ]);
    await loadCurriculumFor(grade, mastery.subjectIdsToLoad(grade));
    const cards = mastery.buildAllSubjectCards(userId, grade);
    memo.set(key, cards);
    try { localStorage.setItem(STORE_KEY(key), JSON.stringify(cards)); } catch { /* stockage plein */ }
    window.dispatchEvent(new CustomEvent(CARDS_EVENT, { detail: { key } }));
    return cards;
  })();
  inflight.set(key, job);
  try {
    return await job;
  } finally {
    inflight.delete(key);
  }
}

/**
 * Cartes des matières hors d'un écran (notifications « Pour demain ») : celles déjà calculées si possible,
 * sinon un calcul complet (le même que l'accueil).
 */
export async function loadSubjectCards(userId: string, grade: CurriculumGradeLevel): Promise<SubjectCardModel[]> {
  const key = `${userId}|${grade}`;
  return memo.get(key) || readStored(key) || computeCards(userId, grade);
}

/** Progression du compte (autre téléphone) : une seule fois par session, sans bloquer l'affichage. */
function pullOnce(userId: string): Promise<void> {
  let p = pulled.get(userId);
  if (!p) {
    p = (async () => {
      try {
        const sync = await import('../../lib/curriculum/learningCloudSync');
        sync.startLearningSync();
        // En arrière-plan : une connexion lente a le temps de répondre (nouveau téléphone)
        await sync.pullLearning(userId, 20_000).catch(() => false);
      } catch { /* hors ligne : progression de ce téléphone */ }
    })();
    pulled.set(userId, p);
  }
  return p;
}

/**
 * Cartes des matières de la classe, avec leur maîtrise. Affichées tout de suite si elles ont déjà été
 * calculées, puis recalculées à chaque retour sur l'appli et après chaque mini-leçon.
 */
export function useSubjectCards(userId: string, grade: CurriculumGradeLevel | null) {
  const key = `${userId}|${grade}`;
  const [cards, setCards] = useState<SubjectCardModel[] | null>(() => (grade ? memo.get(key) || readStored(key) : []));
  const [failed, setFailed] = useState(false);

  const compute = useCallback(async () => {
    if (!grade) { setCards([]); return; }
    try {
      setCards(await computeCards(userId, grade));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [grade, userId]);

  useEffect(() => {
    let alive = true;
    setCards(grade ? memo.get(key) || readStored(key) : []);
    const firstPull = !pulled.has(userId);
    // 1) tout de suite avec la progression de ce téléphone (les cartes en mémoire restent affichées pendant le calcul)
    void compute();
    // 2) une fois la progression du compte récupérée (une seule fois par session) : mise à jour
    if (firstPull) void pullOnce(userId).then(() => { if (alive) void compute(); });
    // Un autre composant a recalculé : on prend le résultat sans refaire le calcul
    const onCards = (e: Event) => { if ((e as CustomEvent).detail?.key === key && alive) setCards(memo.get(key) || null); };
    const onVisible = () => { if (document.visibilityState === 'visible') compute(); };
    window.addEventListener(CARDS_EVENT, onCards);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener(CANDLE_EVENT, compute as EventListener);
    return () => {
      alive = false;
      window.removeEventListener(CARDS_EVENT, onCards);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener(CANDLE_EVENT, compute as EventListener);
    };
  }, [compute, userId, key, grade]);

  return { cards, failed, refresh: compute };
}
