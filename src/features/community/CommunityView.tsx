import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw, Send, Trash2, Users } from 'lucide-react';
import { ProfilePhoto } from '../profile/ProfilePhoto';
import { formatNotificationTime } from '../../lib/utils';
import { checkCommunityText, communityErrorMessage, COMMUNITY_REMINDER } from '../../../api/_communityRules.js';
import type { CommunityAnswer, CommunityPost, CommunityReaction, CommunityReply } from './communityTypes';
import { QuestionBox } from './QuestionBox';
import { MathRenderer } from '../../components/common/MathRenderer';

/**
 * Communauté d'entraide (étape 2, 2026-12-15) : « Entraide & Réussite — On avance ensemble ».
 * Deux sortes de cartes seulement, jamais de post libre :
 * - Carte Question : une question de mini-leçon partagée. Pas de commentaires ; les autres peuvent y répondre
 *   comme à un petit quiz (fondateur 2026-12-15) : coche verte ou croix pour celui qui répond, l'auteur voit
 *   seulement combien d'élèves ont répondu (jamais qui, ni juste ou faux) ;
 * - Carte Expérience : un check-in partagé (victoire ou besoin de soutien), encouragements et réponses bienveillantes.
 * Prénom, photo de profil vérifiée et classe seulement. Textes vérifiés avant l'envoi (et par le serveur).
 */

type Filter = 'all' | 'question' | 'checkin' | 'class';
const FILTERS: [Filter, string][] = [
  ['all', 'Tout'],
  ['question', 'Questions de cours'],
  ['checkin', 'Victoires & Soutien'],
  ['class', 'Ma classe / Filière'],
];

const QUESTION_REACTIONS: { id: CommunityReaction; emoji: string; label: string }[] = [
  { id: 'helpful', emoji: '💡', label: 'Utile' },
  { id: 'support', emoji: '💪', label: 'Courage' },
  { id: 'celebrate', emoji: '🔥', label: 'Bien vu' },
];
const CHECKIN_REACTIONS: { id: CommunityReaction; emoji: string; label: string }[] = [
  { id: 'celebrate', emoji: '👏', label: 'Bravo !' },
  { id: 'support', emoji: '💪', label: 'On lâche rien' },
  { id: 'helpful', emoji: '🚀', label: 'Tu vas gérer' },
];

const MOOD_BADGE: Record<string, { label: string; tone: string }> = {
  great: { label: '🔥 Victoire', tone: 'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/10 dark:text-orange-200 dark:border-orange-400/25' },
  ok: { label: '🙂 Belle journée', tone: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-400/25' },
  tired: { label: '😮‍💨 Besoin de force', tone: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:border-sky-400/25' },
  hard: { label: '😞 Besoin de soutien', tone: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:border-violet-400/25' },
};

const badge = 'inline-flex items-center rounded-full px-2 py-px text-[11px] font-bold';
const timeOf = (iso: string) => { try { return formatNotificationTime(iso); } catch { return ''; } };

/** Actions possibles sur un post ; en aperçu (sans serveur) elles réussissent toujours. */
interface Api {
  react: (id: string, r: CommunityReaction | null) => Promise<{ ok: boolean; reactions?: CommunityPost['reactions']; error?: string }>;
  reply: (id: string, text: string) => Promise<{ ok: boolean; reply?: CommunityReply; error?: string }>;
  remove: (id: string) => Promise<{ ok: boolean; error?: string }>;
  answer: (id: string, choice: number) => Promise<{ ok: boolean; myAnswer?: CommunityAnswer; answerCount?: number; error?: string }>;
}

const serverApi: Api = {
  react: async (id, r) => { const m = await import('./communityApi'); const x = await m.reactCommunity(id, r); return x.ok ? { ok: true, reactions: x.data.reactions } : { ok: false, error: x.error }; },
  reply: async (id, t) => { const m = await import('./communityApi'); const x = await m.replyCommunity(id, t); return x.ok ? { ok: true, reply: x.data.reply } : { ok: false, error: x.error }; },
  remove: async (id) => { const m = await import('./communityApi'); const x = await m.deleteCommunityPost(id); return x.ok ? { ok: true } : { ok: false, error: x.error }; },
  answer: async (id, c) => { const m = await import('./communityApi'); const x = await m.answerCommunity(id, c); return x.ok ? { ok: true, ...x.data } : { ok: false, error: x.error }; },
};

const previewApi: Api = {
  react: async () => ({ ok: true }),
  reply: async (_id, text) => ({ ok: true, reply: { id: `r_${Date.now()}`, authorName: 'Toi', text, createdAt: new Date().toISOString(), mine: true } }),
  remove: async () => ({ ok: true }),
  // Aperçu : la bonne réponse est la première proposition
  answer: async (_id, choice) => ({ ok: true, myAnswer: { choice, correct: choice === 0, correctIndex: 0, explanation: 'Exemple d’explication affichée après la réponse.' } }),
};

const answeredLine = (n: number) => (n <= 0 ? '' : n === 1 ? '1 élève a répondu' : `${n} élèves ont répondu`);

/** Sous une question-quiz : mon résultat (coche ou croix), ou pour l'auteur seulement le nombre de réponses. */
const QuizStatus: React.FC<{ post: CommunityPost; mine: boolean }> = ({ post, mine }) => {
  const n = post.answerCount || 0;
  if (mine) {
    return (
      <p className="mt-2.5 rounded-2xl bg-slate-50 px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 dark:bg-[#0F172A] dark:text-slate-300">
        {n > 0 ? `👥 ${answeredLine(n)} à ta question.` : 'Personne n’a encore répondu. Tu verras ici combien d’élèves ont répondu, jamais leurs réponses.'}
      </p>
    );
  }
  const a = post.myAnswer;
  if (!a) {
    return (
      <p className="mt-2 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
        Touche ta réponse{n > 0 ? ` · ${answeredLine(n)}` : ''} · facultatif
      </p>
    );
  }
  const letter = String.fromCharCode(65 + a.correctIndex);
  return (
    <div
      role="status"
      className={`mt-2.5 rounded-2xl border px-3.5 py-3 ${a.correct
        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-100'
        : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-400/25 dark:bg-rose-500/10 dark:text-rose-100'}`}
    >
      <p className="text-[14px] font-extrabold">{a.correct ? '✅ Bonne réponse !' : `❌ Pas tout à fait. La bonne réponse est ${letter}.`}</p>
      {!a.correct && a.explanation && (
        <div className="mt-1 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200"><MathRenderer text={a.explanation} /></div>
      )}
      {n > 0 && <p className="mt-1.5 text-[11.5px] font-semibold opacity-70">{answeredLine(n)}. Toi seul vois ton résultat.</p>}
    </div>
  );
};

const PostCard: React.FC<{ post: CommunityPost; api: Api; onChange: (p: CommunityPost | null) => void; focused?: boolean }> = ({ post, api, onChange, focused = false }) => {
  const isQuestion = post.type === 'question';
  const reactions = isQuestion ? QUESTION_REACTIONS : CHECKIN_REACTIONS;
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showReplies, setShowReplies] = useState(post.replies.length > 0 && post.replies.length <= 2);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const mine = Boolean(post.mine);
  const cardRef = useRef<HTMLLIElement>(null);

  // Ouvert depuis une notification (réaction, commentaire) : ses réponses s'ouvrent, il brille 3 s et vient à l'écran
  const [wasFocused, setWasFocused] = useState(focused);
  if (focused !== wasFocused) {
    setWasFocused(focused);
    if (focused) setShowReplies(true);
  }
  useEffect(() => {
    if (!focused) return;
    const t = window.setTimeout(() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    return () => window.clearTimeout(t);
  }, [focused]);
  const glow = focused;

  const react = async (r: CommunityReaction) => {
    if (mine || busy) return;
    const next = post.myReaction === r ? null : r;
    const counts = { ...post.reactions };
    if (post.myReaction) counts[post.myReaction] = Math.max(0, counts[post.myReaction] - 1);
    if (next) counts[next] += 1;
    onChange({ ...post, reactions: counts, myReaction: next });
    setBusy(true);
    const res = await api.react(post.id, next);
    setBusy(false);
    if (!res.ok) onChange(post);
    else if (res.reactions) onChange({ ...post, reactions: res.reactions, myReaction: next });
  };

  const send = async () => {
    if (busy) return;
    const check = checkCommunityText(draft, 400);
    if (!check.ok) { setError(communityErrorMessage(check.reason)); return; }
    setBusy(true);
    setError('');
    const res = await api.reply(post.id, check.text);
    setBusy(false);
    if (!res.ok || !res.reply) { setError(communityErrorMessage(res.error)); return; }
    setDraft('');
    setShowReplies(true);
    onChange({ ...post, replies: [...post.replies, res.reply] });
  };

  /** Répondre au quiz : une seule fois ; le résultat n'est montré qu'à moi. */
  const answer = async (choice: number) => {
    if (mine || busy || post.myAnswer) return;
    setBusy(true);
    setError('');
    const res = await api.answer(post.id, choice);
    setBusy(false);
    if (!res.ok || !res.myAnswer) { setError(communityErrorMessage(res.error)); return; }
    onChange({ ...post, myAnswer: res.myAnswer, answerCount: res.answerCount ?? (post.answerCount || 0) + 1 });
  };

  const remove = async () => {
    setBusy(true);
    const res = await api.remove(post.id);
    setBusy(false);
    if (res.ok) onChange(null); else setError(communityErrorMessage(res.error));
  };

  const replies = post.replies;
  const mood = post.mood ? MOOD_BADGE[post.mood] : null;
  const total = post.reactions.support + post.reactions.helpful + post.reactions.celebrate;

  return (
    <li
      ref={cardRef}
      className={`rounded-3xl border bg-white p-4 shadow-sm transition-[box-shadow,border-color] duration-500 dark:bg-[#1E293B] dark:shadow-none ${
        glow ? 'border-[#2563EB] ring-4 ring-blue-200 dark:border-blue-400 dark:ring-blue-500/30' : 'border-slate-200 dark:border-white/[0.06]'
      }`}
    >
      {/* En-tête : prénom, classe, matière, heure */}
      <div className="flex items-start gap-3">
        <ProfilePhoto name={post.authorName} src={post.avatar} size={40} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[14.5px] font-extrabold text-slate-900 dark:text-white">{mine ? 'Toi' : post.authorName}</span>
            {post.authorClass && <span className={`${badge} bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300`}>{post.authorClass}</span>}
            {isQuestion && post.subject && <span className={`${badge} bg-blue-50 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-300`}>{post.subject}</span>}
            {post.relation === 'friend' && <span className={`${badge} bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300`}>Ami</span>}
          </div>
          <p className="mt-0.5 text-[11.5px] font-semibold text-slate-400 dark:text-slate-500">
            {timeOf(post.createdAt)}{post.visibility === 'friends' ? ' · visible par les amis' : ''}
          </p>
        </div>
        {mine && (
          confirmDelete ? (
            <span className="flex items-center gap-1">
              <button type="button" onClick={() => void remove()} disabled={busy} className="rounded-full bg-rose-600 px-2.5 py-1 text-[11.5px] font-bold text-white cursor-pointer">Retirer</button>
              <button type="button" onClick={() => setConfirmDelete(false)} className="rounded-full px-2 py-1 text-[11.5px] font-semibold text-slate-500 cursor-pointer">Non</button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirmDelete(true)} aria-label="Retirer mon post" className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {/* Corps */}
      {!isQuestion && mood && <span className={`mt-3 inline-flex rounded-full border px-2.5 py-0.5 text-[12.5px] font-bold ${mood.tone}`}>{mood.label}</span>}
      {post.content && <p className="mt-2.5 whitespace-pre-line text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">{post.content}</p>}
      {isQuestion && post.questionSnapshot && (
        <QuestionBox
          subject={post.subject}
          chapterTitle={post.chapterTitle}
          snapshot={post.questionSnapshot}
          className="mt-3"
          onPick={post.answerable && !mine ? (i) => void answer(i) : undefined}
          answer={post.myAnswer}
          busy={busy}
        />
      )}
      {isQuestion && post.answerable && <QuizStatus post={post} mine={mine} />}

      {/* Réactions en 1 geste */}
      <div className="mt-3 flex flex-wrap gap-2">
        {reactions.map((r) => {
          const on = post.myReaction === r.id;
          const n = post.reactions[r.id];
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => void react(r.id)}
              disabled={mine}
              aria-pressed={on}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-bold transition-transform active:scale-95 disabled:cursor-default ${
                on
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
              } ${mine ? '' : 'cursor-pointer'}`}
            >
              <span aria-hidden>{r.emoji}</span>{r.label}{n > 0 && <span className="tabular-nums opacity-80">{n}</span>}
            </button>
          );
        })}
      </div>
      {mine && total === 0 && <p className="mt-1.5 text-[11.5px] text-slate-400 dark:text-slate-500">Les réactions des autres élèves s'afficheront ici.</p>}

      {/* Réponses bienveillantes : seulement sous un check-in (une question partagée se regarde seulement) */}
      {!isQuestion && (
      <div className="mt-3 border-t border-slate-100 pt-3 dark:border-white/[0.06]">
        {replies.length > 0 && !showReplies && (
          <button type="button" onClick={() => setShowReplies(true)} className="text-[13px] font-bold text-[#2563EB] dark:text-blue-300 cursor-pointer">
            Voir les {replies.length} réponse{replies.length > 1 ? 's' : ''}
          </button>
        )}
        {showReplies && replies.length > 0 && (
          <ul className="space-y-2">
            {replies.map((r) => (
              <li key={r.id} className="rounded-2xl bg-slate-50 px-3 py-2.5 dark:bg-[#0F172A]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-extrabold text-slate-900 dark:text-white">{r.mine ? 'Toi' : r.authorName}</span>
                  {r.authorClass && <span className="text-[11px] font-semibold text-slate-400">{r.authorClass}</span>}
                </div>
                <p className="mt-1 whitespace-pre-line text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">{r.text}</p>
              </li>
            ))}
          </ul>
        )}
        <form className="mt-2.5 flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); void send(); }}>
          <textarea
            value={draft}
            onChange={(e) => { setDraft(e.target.value.slice(0, 400)); setError(''); }}
            rows={1}
            maxLength={400}
            placeholder={mine ? 'Répondre…' : 'Un mot bienveillant…'}
            className="min-h-[42px] min-w-0 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#0F172A] dark:text-white dark:placeholder:text-slate-500"
          />
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Envoyer" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white disabled:opacity-40 cursor-pointer">
            <Send className="h-4 w-4" />
          </button>
        </form>
        {error && <p className="mt-1.5 text-[12px] font-semibold text-rose-600 dark:text-rose-300" role="alert">{error}</p>}
      </div>
      )}
      {isQuestion && error && <p className="mt-1.5 text-[12px] font-semibold text-rose-600 dark:text-rose-300" role="alert">{error}</p>}
    </li>
  );
};

interface Props {
  userId: string;
  isLoggedIn: boolean;
  classLabel?: string;
  /** Aperçu sans serveur (tests visuels) */
  preview?: CommunityPost[];
  /** Post à montrer (notification Entraide touchée), puis onFocused une fois montré. */
  focusPostId?: string | null;
  onFocused?: () => void;
}

export const CommunityView: React.FC<Props> = ({ userId, isLoggedIn, classLabel, preview, focusPostId = null, onFocused }) => {
  const [posts, setPosts] = useState<CommunityPost[] | null>(preview || null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const api = preview ? previewApi : serverApi;

  // Notification touchée : le fil est relu (nouveau commentaire), puis tout est affiché et le post vient à l'écran
  const pendingFocusRef = useRef<string | null>(null);
  const [seenFocus, setSeenFocus] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  if (focusPostId !== seenFocus) {
    setSeenFocus(focusPostId);
    if (focusPostId) setReloadTick((t) => t + 1);
  }
  useEffect(() => {
    if (!focusPostId) return;
    pendingFocusRef.current = focusPostId;
    onFocused?.();
  }, [focusPostId, onFocused]);
  // Le post brille 3 s ; une autre notification sur le même post pourra le remontrer
  useEffect(() => {
    if (!focused) return;
    const t = window.setTimeout(() => setFocused(null), 3000);
    return () => window.clearTimeout(t);
  }, [focused]);

  const load = useCallback(async (fresh = false) => {
    if (preview) {
      // Aperçu : même mise en avant d'un post, sans serveur
      const want = pendingFocusRef.current;
      pendingFocusRef.current = null;
      if (want) setFocused(preview.some((p) => p.id === want) ? want : null);
      return;
    }
    if (!isLoggedIn) { setPosts([]); return; }
    setLoading(true);
    const m = await import('./communityApi');
    // Check-ins partagés hors connexion : publiés maintenant
    await m.flushPendingCheckIns(userId, classLabel).catch(() => {});
    // Fil lu il y a moins de 3 minutes : gardé (sauf bouton « Actualiser » ou notification touchée)
    const recent = fresh || pendingFocusRef.current ? null : m.recentFeed(userId);
    const r = recent ? { ok: true as const, data: { posts: recent } } : await m.fetchCommunity(userId);
    setLoading(false);
    if (!r.ok) { setFailed(true); setPosts((p) => p || []); return; }
    setFailed(false);
    setPosts(r.data.posts);
    const want = pendingFocusRef.current;
    if (want) {
      pendingFocusRef.current = null;
      setFilter('all');
      setFocused(r.data.posts.some((p) => p.id === want) ? want : null);
    }
  }, [preview, isLoggedIn, userId, classLabel]);

  useEffect(() => { void load(); }, [load, reloadTick]);
  // Ses réactions et ses réponses restent visibles en revenant sur l'onglet
  useEffect(() => {
    if (posts && !preview && isLoggedIn) void import('./communityApi').then((m) => m.keepFeed(userId, posts));
  }, [posts, preview, isLoggedIn, userId]);

  const shown = (posts || []).filter((p) => filter === 'all' || (filter === 'class' ? p.sameClass || p.mine : p.type === filter));
  const change = (id: string) => (next: CommunityPost | null) =>
    setPosts((list) => (list || []).flatMap((x) => (x.id === id ? (next ? [next] : []) : [x])));

  const empty = failed ? 'Pas de connexion : la communauté s’affichera dès que tu seras en ligne.'
    : !isLoggedIn ? 'Connecte-toi pour rejoindre la communauté.'
      : filter === 'question' ? 'Aucune question pour le moment. Dans une leçon, touche « Montrer à la communauté » au-dessus d’une question.'
        : filter === 'checkin' ? 'Aucune victoire partagée pour le moment. Le soir, après une grosse journée, KONAN te demande comment elle s’est passée.'
          : filter === 'class' ? 'Personne de ta classe n’a encore publié. Lance-toi !'
            : 'La communauté démarre. Partage une question depuis une leçon ou raconte ta journée !';

  return (
    <section className="mx-auto w-full max-w-xl pb-8 duo:grid duo:max-w-none flat:grid-cols-[minmax(0,1fr)_minmax(210px,30%)] lg:grid-cols-[minmax(0,46rem)_minmax(240px,1fr)] duo:items-start flat:gap-3 duo:pb-2 lg:gap-6" aria-label="Communauté">
      {/* Ordinateur et téléphone couché (fondateur 2026-12-28) : le fil à gauche, les filtres et le rappel à droite */}
      <div className="duo:col-start-2 duo:row-start-1">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display duo:hidden flex items-center gap-2 text-[22px] font-bold text-slate-900 dark:text-white">
            <Users className="h-6 w-6 text-[#2563EB] dark:text-blue-400" aria-hidden /> Entraide & Réussite
          </h1>
          <p className="mt-0.5 text-[14px] font-medium text-slate-500 dark:text-slate-400">On avance ensemble.</p>
        </div>
        {!preview && isLoggedIn && (
          <button type="button" onClick={() => void load(true)} aria-label="Actualiser" className="rounded-full border border-slate-200 bg-white p-2 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 cursor-pointer">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        )}
      </header>

      <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1 duo:mt-2.5 duo:flex-wrap" role="tablist" aria-label="Filtrer">
        {FILTERS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            onClick={() => setFilter(id)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-colors cursor-pointer ${
              filter === id
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="mt-3 rounded-2xl bg-amber-50 px-3.5 py-2 text-[12.5px] font-medium text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{COMMUNITY_REMINDER}</p>
      </div>

      <div className="min-w-0 duo:col-start-1 duo:row-start-1">
      {posts === null ? (
        <ul className="mt-4 space-y-3 duo:mt-0" aria-hidden>
          {[0, 1, 2].map((i) => <li key={i} className="h-[160px] animate-pulse rounded-3xl bg-slate-100 dark:bg-[#1E293B]" />)}
        </ul>
      ) : shown.length === 0 ? (
        <p className="mt-4 duo:mt-0 rounded-3xl border border-dashed border-slate-300 px-4 py-8 text-center text-[13.5px] font-semibold text-slate-500 dark:border-white/10 dark:text-slate-400">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-3 duo:mt-0">
          {shown.map((p) => <PostCard key={p.id} post={p} api={api} onChange={change(p.id)} focused={focused === p.id} />)}
        </ul>
      )}
      </div>
    </section>
  );
};

export default CommunityView;
