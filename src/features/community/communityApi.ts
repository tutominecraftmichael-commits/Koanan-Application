/**
 * Communauté d'entraide : appels au serveur (/api/league, actions community_*). Le serveur vérifie l'élève
 * connecté, les textes et les limites du jour ; l'appli vérifie les textes avant l'envoi (mêmes règles).
 */
import { call } from '../../services/friendsApi';
import type { CommunityAnswer, CommunityPost, CommunityReaction, CommunityReply, QuestionAnswerKey, QuestionSnapshot } from './communityTypes';
import type { CheckInEntry } from '../checkin/checkInLogic';
import { markCheckInShared, readCheckInHistory } from '../checkin/checkInLogic';

export type CommunityResult<T> = { ok: true; data: T } | { ok: false; error: string };

const wrap = async <T,>(body: Record<string, unknown>): Promise<CommunityResult<T>> => {
  const r = await call<T>(body);
  return r.ok ? { ok: true, data: r.data } : { ok: false, error: r.error };
};

/** Fil gardé en mémoire : revenir sur l'onglet dans les 3 minutes ne relit pas tout (jusqu'à 80 lectures Firestore). */
const FEED_FRESH_MS = 3 * 60 * 1000;
let feed: { uid: string; at: number; posts: CommunityPost[] } | null = null;
export const recentFeed = (uid: string): CommunityPost[] | null => (feed && feed.uid === uid && Date.now() - feed.at < FEED_FRESH_MS ? feed.posts : null);
/** Réaction, réponse ou suppression faite ici : le fil gardé suit (son heure ne change pas). */
export const keepFeed = (uid: string, posts: CommunityPost[]) => { if (feed?.uid === uid) feed = { ...feed, posts }; };

export async function fetchCommunity(uid: string) {
  const r = await wrap<{ posts: CommunityPost[]; myClass: string }>({ action: 'community_list' });
  if (r.ok) feed = { uid, at: Date.now(), posts: r.data.posts };
  return r;
}

export const postCommunityQuestion = (input: { subject: string; chapterTitle: string; questionSnapshot: QuestionSnapshot; answer?: QuestionAnswerKey | null; content: string; authorClass?: string }) => {
  feed = null;
  return wrap<{ id: string; answerable?: boolean }>({ action: 'community_question', ...input });
};

/** Répondre à une question partagée (une fois) : le serveur dit si c'est juste et donne la bonne réponse. */
export const answerCommunity = (id: string, choice: number) =>
  wrap<{ myAnswer: CommunityAnswer; answerCount: number }>({ action: 'community_answer', id, choice });

export const reactCommunity = (id: string, reaction: CommunityReaction | null) =>
  wrap<{ reactions: CommunityPost['reactions']; myReaction: CommunityReaction | null }>({ action: 'community_react', id, reaction });

export const replyCommunity = (id: string, text: string) => wrap<{ reply: CommunityReply }>({ action: 'community_reply', id, text });

export const deleteCommunityPost = (id: string) => wrap<{ deleted: boolean }>({ action: 'community_delete', id });

/** Publie un check-in partagé (amis ou communauté) ; il est marqué « partagé » sur le téléphone. */
export async function shareCheckIn(uid: string, entry: CheckInEntry, authorClass?: string): Promise<CommunityResult<{ id: string }>> {
  if (entry.visibility === 'private') return { ok: false, error: 'PRIVATE' };
  feed = null;
  const r = await wrap<{ id: string }>({
    action: 'community_checkin', entryId: entry.id, mood: entry.mood, content: entry.message, visibility: entry.visibility, authorClass,
  });
  // Publié, déjà publié, ou refusé pour de bon (texte, limite) : on ne réessaie pas
  if (r.ok || !['NETWORK', 'UNAUTHORIZED'].includes(r.error) && !/^HTTP 5|SERVER/.test(r.error)) markCheckInShared(uid, entry.id);
  return r;
}

/** Check-ins partagés pas encore publiés (hors connexion au moment du check-in) : envoyés à l'ouverture du fil. */
export async function flushPendingCheckIns(uid: string, authorClass?: string) {
  const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
  const pending = readCheckInHistory(uid).entries.filter((e) => e.visibility !== 'private' && !e.sharedAt && Date.parse(e.createdAt) >= weekAgo);
  for (const e of pending.reverse()) await shareCheckIn(uid, e, authorClass);
}
