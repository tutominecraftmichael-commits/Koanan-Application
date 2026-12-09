import React, { useCallback, useEffect, useState } from 'react';
import { BookOpenCheck, Gift, Heart, MessageCircle, Send, Sparkles, Trophy, Users } from 'lucide-react';
import { AnimatedAvatar } from '../avatar/AnimatedAvatar';
import { CandleIcon } from './CandleIcon';
import { formatNotificationTime } from '../../lib/utils';
import { soundFX } from '../../lib/audioEffects';
import type { FeedItem } from '../../services/friendsApi';

/**
 * Fil de la communauté (fondateur, 2026-12-09, comme Duolingo) : les réussites des élèves du monde entier.
 * Tout le monde peut féliciter ; on ne commente que ses amis. Prénom + avatar seulement (élèves mineurs).
 */

type Filter = 'all' | 'friends' | 'league';
const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

const KIND_STYLE: Record<string, { icon: React.ReactNode; tint: string }> = {
  perfect: { icon: <Sparkles className="h-3.5 w-3.5" />, tint: '#16A34A' },
  streak: { icon: <CandleIcon level={3} size={16} />, tint: '#0284C7' },
  lessons: { icon: <BookOpenCheck className="h-3.5 w-3.5" />, tint: '#2563EB' },
  chest: { icon: <Gift className="h-3.5 w-3.5" />, tint: '#DB2777' },
  quests: { icon: <Trophy className="h-3.5 w-3.5" />, tint: '#D97706' },
};

const RELATION_LABEL: Record<FeedItem['relation'], string | null> = { me: 'Toi', friend: 'Ami', league: 'Ta ligue', world: null };

const FeedCard: React.FC<{ item: FeedItem; onChange: (next: FeedItem) => void }> = ({ item, onChange }) => {
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const style = KIND_STYLE[item.kind] || KIND_STYLE.perfect;
  const relation = RELATION_LABEL[item.relation];

  const toggleLike = async () => {
    if (item.relation === 'me' || busy) return;
    click();
    const like = !item.liked;
    onChange({ ...item, liked: like, likeCount: Math.max(0, item.likeCount + (like ? 1 : -1)) });
    setBusy(true);
    const { likeFeedItem } = await import('../../services/friendsApi');
    const r = await likeFeedItem(item.id, like);
    setBusy(false);
    if (r.error) onChange(item); // pas de connexion : on remet comme avant
  };

  const send = async () => {
    const text = draft.trim();
    if (!text || busy) return;
    setBusy(true);
    setError('');
    const { commentFeedItem } = await import('../../services/friendsApi');
    const r = await commentFeedItem(item.id, text);
    setBusy(false);
    if (r.comment) {
      click();
      setDraft('');
      onChange({ ...item, comments: [...item.comments, r.comment] });
    } else {
      setError(r.error === 'NOT_ALLOWED' ? 'Pas de lien, d’adresse ni de numéro dans un commentaire.'
        : r.error === 'FRIENDS_ONLY' ? 'Tu ne peux commenter que les réussites de tes amis.'
          : r.error === 'TOO_MANY' ? 'Trop de commentaires sur cette réussite.' : 'Pas de connexion. Réessaie.');
    }
  };

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3">
        <span className="relative shrink-0">
          <AnimatedAvatar config={item.avatarConfig || undefined} seed={item.konanId || item.name} size={44} alt={item.name} />
          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-white ring-2 ring-white dark:ring-slate-900" style={{ backgroundColor: style.tint }} aria-hidden="true">
            {style.icon}
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] leading-snug text-slate-800 dark:text-slate-100">
            <span className="font-black text-slate-900 dark:text-white">{item.name}</span> {item.text}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
            {formatNotificationTime(new Date(item.at).toISOString())}
            {relation && <span className="rounded-full bg-sky-50 px-1.5 py-px text-[10.5px] font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">{relation}</span>}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLike}
          disabled={item.relation === 'me'}
          aria-pressed={item.liked}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] font-extrabold transition-colors cursor-pointer disabled:cursor-default ${
            item.liked
              ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Heart className={`h-4 w-4 ${item.liked ? 'fill-current' : ''}`} />
          {item.relation === 'me' ? 'Félicitations' : item.liked ? 'Félicité' : 'Féliciter'}
          {item.likeCount > 0 && <span className="tabular-nums">· {item.likeCount}</span>}
        </button>
        {item.canComment && (
          <button
            type="button"
            onClick={() => { click(); setOpen((o) => !o); }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            Commenter{item.comments.length > 0 && <span className="tabular-nums">· {item.comments.length}</span>}
          </button>
        )}
      </div>

      {item.canComment && (open || item.comments.length > 0) && (
        <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          {item.comments.map((c, i) => (
            <p key={`${c.at}-${i}`} className="text-[13px] leading-snug text-slate-700 dark:text-slate-200">
              <span className="font-extrabold text-slate-900 dark:text-white">{c.mine ? 'Toi' : c.name}</span> {c.text}
            </p>
          ))}
          {open && (
            <form className="flex items-center gap-2 pt-1" onSubmit={(e) => { e.preventDefault(); void send(); }}>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, 140))}
                placeholder={`Un mot pour ${item.name}…`}
                maxLength={140}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[13px] text-slate-900 outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <button type="submit" disabled={busy || !draft.trim()} aria-label="Envoyer" className="rounded-xl bg-sky-500 p-2 text-white disabled:opacity-50 cursor-pointer">
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
          {error && <p className="text-[12px] font-semibold text-rose-600 dark:text-rose-300">{error}</p>}
        </div>
      )}
    </li>
  );
};

/** Le fil, avec ses filtres et le réglage « Montrer mes réussites ». */
export const ActivityFeed: React.FC<{ isLoggedIn: boolean; /** Aperçu sans serveur (tests visuels) */ preview?: FeedItem[] }> = ({ isLoggedIn, preview }) => {
  const [items, setItems] = useState<FeedItem[] | null>(preview || null);
  const [failed, setFailed] = useState(false);
  const [share, setShare] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');

  const load = useCallback(async () => {
    if (preview) return;
    if (!isLoggedIn) { setItems([]); return; }
    const { fetchFeed } = await import('../../services/friendsApi');
    const r = await fetchFeed();
    if (!r) { setFailed(true); setItems((prev) => prev || []); return; }
    setFailed(false);
    setItems(r.items);
    setShare(r.shareFeed);
  }, [isLoggedIn, preview]);

  useEffect(() => { void load(); }, [load]);

  const toggleShare = async () => {
    click();
    const next = !share;
    setShare(next);
    const { setFeedSharing } = await import('../../services/friendsApi');
    if (!(await setFeedSharing(next))) setShare(!next);
    else void load();
  };

  const shown = (items || []).filter((it) => filter === 'all' || (filter === 'friends' ? it.relation === 'friend' || it.relation === 'me' : it.relation === 'league' || it.relation === 'me'));
  const replace = (next: FeedItem) => setItems((list) => (list || []).map((x) => (x.id === next.id ? next : x)));

  return (
    <section aria-label="Communauté">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-[16px] font-black text-slate-900 dark:text-white"><Users className="h-5 w-5 text-sky-600 dark:text-sky-300" /> Communauté</h2>
      </div>
      <div className="mt-2.5 flex gap-2" role="tablist" aria-label="Filtrer le fil">
        {([['all', 'Tout le monde'], ['friends', 'Amis'], ['league', 'Ma ligue']] as [Filter, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            onClick={() => { click(); setFilter(id); }}
            className={`rounded-full border px-3 py-1.5 text-[12.5px] font-extrabold transition-colors cursor-pointer ${
              filter === id
                ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {items === null ? (
        <ul className="mt-3 space-y-2.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <li key={i} className="h-[92px] animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/70" />)}
        </ul>
      ) : shown.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-slate-300 px-4 py-6 text-center text-[13px] font-semibold text-slate-500 dark:border-slate-700 dark:text-slate-400">
          {failed ? 'Pas de connexion : le fil de la communauté s’affichera dès que tu seras en ligne.'
            : filter === 'friends' ? 'Aucune réussite de tes amis pour le moment. Ajoute des amis depuis ton profil !'
              : 'Aucune réussite pour le moment. Fais une mini-leçon sans faute pour apparaître ici !'}
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {shown.map((it) => <FeedCard key={it.id} item={it} onChange={replace} />)}
        </ul>
      )}

      {isLoggedIn && (
        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/60">
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-extrabold text-slate-800 dark:text-slate-100">Montrer mes réussites</span>
            <span className="block text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">Seuls ton prénom et ton avatar apparaissent, jamais ton école ni ta ville.</span>
          </span>
          <input type="checkbox" checked={share} onChange={toggleShare} className="peer sr-only" />
          <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${share ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`} aria-hidden="true">
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${share ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </span>
        </label>
      )}
    </section>
  );
};
