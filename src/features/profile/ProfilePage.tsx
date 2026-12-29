/**
 * PAGE PROFIL (2026-11-17), comme sur Duolingo : toucher sa photo ouvre son profil (photo, nom, classe, ID,
 * XP au total, amis, abonnement Pro / Plus / Gratuit), avec les accès : mode jour / nuit, modèle de paiement,
 * ajouter des amis, mes amis, confidentialité (avec nombre d'amis), paramètres.
 * La fiche publique d'un élève (ligue, liste d'amis) est ici aussi.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Camera, Check, ChevronRight, Copy, CreditCard, Images, Moon, Search, Settings, Settings2, Shield, Sun, Trophy, UserCheck, UserPlus, Users, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useScreenShape } from '../../lib/useScreenShape';
import { resizeImageToAvatar } from '../../lib/avatar';
import { ProfilePhoto } from './ProfilePhoto';
import { AvatarFrameWrapper } from '../../components/konan-holiday-event/AvatarFrameWrapper';
import {
  BACKGROUND_LABELS, FRAME_LABELS, isBackgroundId, isFrameId, isTitleId, TITLE_LABELS,
  type CosmeticSlot, type ProfileBackgroundId, type ProfileCosmeticId, type ProfileFrameId, type ProfileTitleId,
} from '../../components/konan-holiday-event/eventConfig';
import { ProfileBackdrop, ProfileTitleBadge } from '../../components/konan-holiday-event/ProfileCosmetics';
import {
  fetchPublicProfile, friendErrorMessage, readLocalFriendPrivacy, removeFriend, respondFriendRequest, saveFriendPrivacy, sendFriendRequest,
  type FriendCard, type FriendsState,
} from '../../services/friendsApi';

export const tierLabel = (t?: string) => (t === 'pro' ? 'Pro' : t === 'plus' ? 'Plus' : 'Gratuit');
// KONAN sérieux (2026-12-12) : noms sans reflet doré ni multicolore, formule en bleu sobre
const nameTone = (_t?: string, _limited?: boolean) => 'text-slate-900 dark:text-white';
const tierTone = (t?: string) =>
  t === 'plus' || t === 'pro' ? 'text-blue-600 dark:text-blue-300' : 'text-slate-600 dark:text-slate-300';
const fr = (n?: number) => (n ?? 0).toLocaleString('fr-FR');

/** Photo de l'élève (ou ses initiales). La photo des autres n'arrive que si elle a été vérifiée (serveur). */
export const Avatar: React.FC<{ name: string; src?: string; size?: number; className?: string }> = ({ name, src, size = 44, className = '' }) => (
  <ProfilePhoto name={name} src={src} size={size} className={className} />
);

/** ID KONAN avec bouton « copier » (pour le donner à un ami). */
const KonanIdChip: React.FC<{ id: string }> = ({ id }) => {
  const [copied, setCopied] = useState(false);
  if (!id) return null;
  return (
    <button
      type="button"
      onClick={() => { navigator.clipboard?.writeText(id).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-[12px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:border-blue-300 transition-colors"
      aria-label={`Copier l'ID ${id}`}
    >
      <span>ID</span>
      <span className="font-mono font-extrabold">{id}</span>
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
    </button>
  );
};

/** Bouton carré à côté de « Ajouter des amis » : copie mon ID KONAN pour le donner à un camarade. */
const KonanIdCopySquare: React.FC<{ id: string }> = ({ id }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => { navigator.clipboard?.writeText(id).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }}
      aria-label={`Copier mon ID ${id}`}
      title="Copier mon ID"
      className={`${raisedButton} h-12 w-12 shrink-0`}
    >
      {copied ? <Check className="h-5 w-5 text-emerald-500" /> : <Copy className="h-5 w-5" />}
    </button>
  );
};

/** Un chiffre du profil : valeur, petit mot gris dessous, dans une case blanche. */
const DuoStat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-white/[0.08] dark:bg-slate-900">
    <p className="m-0 truncate text-[17px] font-semibold tabular-nums text-slate-900 dark:text-white">{value}</p>
    <p className="m-0 text-[12.5px] text-slate-500 dark:text-slate-400">{label}</p>
  </div>
);

/** Bouton blanc sobre (bordure grise, texte bleu). */
const raisedButton = 'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white font-semibold text-blue-600 transition-colors hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50';

/**
 * En-tête de profil sobre (KONAN sérieux, 2026-12-12) : croix et réglages, photo ronde (ou initiales),
 * nom, ID et classe, puis Classe · Amis · XP. Sur son propre profil : « Changer ma photo » (galerie).
 */
const ProfileHero: React.FC<{
  name: string;
  photo?: string;
  equippedFrame?: ProfileFrameId | null;
  /** Événement Fêtes : titre sous le nom et fond derrière la photo (gardés à vie). */
  title?: ProfileTitleId | null;
  background?: ProfileBackgroundId | null;
  konanId: string;
  classLabel?: string;
  online?: boolean;
  stats?: Array<{ value: string; label: string }>;
  onClose: () => void;
  closeIcon?: 'x' | 'back';
  onSettings?: () => void;
  onChangePhoto?: (dataUrl: string) => void;
  /** Ordinateur et téléphone couché : carte à gauche de la page, sans croix (le menu de gauche reste là). */
  asCard?: boolean;
}> = ({ name, photo, equippedFrame = null, title = null, background = null, konanId, classLabel, online, stats, onClose, closeIcon = 'x', onSettings, onChangePhoto, asCard = false }) => {
  const [copied, setCopied] = useState(false);
  const [photoMsg, setPhotoMsg] = useState('');
  const photoSize = useScreenShape() === 'flat' && asCard ? 72 : 104;
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const pickPhoto = async (file?: File | null) => {
    if (!file || !onChangePhoto) return;
    setBusy(true);
    setPhotoMsg('');
    try {
      const dataUrl = await resizeImageToAvatar(file, 192);
      // Fondateur, 2026-12-15 : la photo est vue par tous → vérifiée avant (jamais de contenu inapproprié)
      setPhotoMsg('Vérification de la photo…');
      const [{ leagueAvatarOf }, { checkProfilePhoto }] = await Promise.all([
        import('../../lib/gamification/leagueAvatar'),
        import('../../services/friendsApi'),
      ]);
      const small = await leagueAvatarOf(dataUrl);
      const verdict = small ? await checkProfilePhoto(small) : 'pending';
      if (verdict === 'refused') {
        setPhotoMsg('Cette photo ne peut pas être utilisée sur KONAN. Choisis-en une autre : ton visage, un paysage, un dessin…');
        return;
      }
      if (verdict === 'limit') {
        setPhotoMsg('Tu as changé de photo trop de fois aujourd’hui. Réessaie demain.');
        return;
      }
      onChangePhoto(dataUrl);
      setPhotoMsg(verdict === 'ok' ? 'Photo enregistrée. Tout le monde la verra.' : 'Photo enregistrée. Les autres la verront dès qu’elle aura été vérifiée.');
    } catch (err) {
      setPhotoMsg(err instanceof Error ? err.message : 'Impossible de lire cette photo.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };
  return (
    <>
      <div className={`relative border-b border-slate-200 bg-white px-4 pb-5 pt-[max(0.75rem,env(safe-area-inset-top))] dark:border-white/[0.08] dark:bg-[#0B1120] ${asCard ? 'duo:overflow-hidden duo:rounded-[22px] duo:border flat:pb-3' : ''}`}>
        {/* Fond de profil (Événement Fêtes) : derrière la barre du haut et la photo, fondu vers la page en bas */}
        {background && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(200px+env(safe-area-inset-top))] overflow-hidden">
            <ProfileBackdrop id={background} />
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-white dark:to-[#0B1120]" />
          </div>
        )}
        <div className={`relative flex items-center justify-between ${asCard ? 'duo:absolute duo:right-3 duo:top-3 duo:z-10 duo:[&>:not(:last-child)]:hidden' : ''}`}>
          <button type="button" onClick={onClose} aria-label={closeIcon === 'x' ? 'Fermer' : 'Retour'} className={`flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer ${background ? 'bg-white/85 text-slate-700 shadow-sm hover:bg-white dark:bg-slate-900/75 dark:text-slate-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
            {closeIcon === 'x' ? <X className="h-6 w-6" strokeWidth={2.2} /> : <ArrowLeft className="h-6 w-6" strokeWidth={2.2} />}
          </button>
          <span className={`text-[15px] font-semibold ${background ? 'rounded-lg bg-white/85 px-2.5 py-0.5 text-slate-900 shadow-sm dark:bg-slate-900/75 dark:text-white' : 'text-slate-900 dark:text-white'}`}>Profil</span>
          {onSettings ? (
            <button type="button" onClick={onSettings} aria-label="Paramètres" className={`flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer ${background ? 'bg-white/85 text-slate-700 shadow-sm hover:bg-white dark:bg-slate-900/75 dark:text-slate-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
              <Settings className="h-6 w-6" strokeWidth={2} />
            </button>
          ) : <span className="w-10" />}
        </div>
        <div className={`relative mt-3 flex flex-col items-center text-center ${asCard ? 'flat:mt-0' : ''}`}>
          <span className="relative">
            <AvatarFrameWrapper frameId={equippedFrame} size={photoSize}>
              <ProfilePhoto name={name} src={photo} size={photoSize} />
            </AvatarFrameWrapper>
            {online && <span aria-label="En ligne" title="En ligne" className="absolute bottom-1.5 right-1.5 z-20 h-5 w-5 rounded-full border-[3px] border-white bg-emerald-500 dark:border-[#0B1120]" />}
          </span>
          {onChangePhoto && (
            <>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => { void pickPhoto(e.target.files?.[0]); }}
              />
              <button
                type="button"
                disabled={busy}
                onClick={() => fileRef.current?.click()}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[13px] font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-500/10 cursor-pointer disabled:opacity-50"
              >
                <Camera className="h-4 w-4" /> {busy ? 'Je prépare la photo…' : photo ? 'Changer ma photo' : 'Ajouter une photo'}
              </button>
              {photoMsg && <p className="m-0 mt-1 text-[12px] text-slate-500 dark:text-slate-400">{photoMsg}</p>}
            </>
          )}
          <p className="m-0 mt-2 max-w-full truncate text-[20px] font-semibold text-slate-900 dark:text-white">{name}</p>
          {title && <ProfileTitleBadge titleId={title} className="mt-1.5" />}
          <button
            type="button"
            onClick={() => { navigator.clipboard?.writeText(konanId).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }}
            aria-label={`Copier l'ID ${konanId}`}
            className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
          >
            <span className="font-mono">{konanId}</span>{classLabel ? <span>· {classLabel}</span> : null}
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 opacity-60" />}
          </button>
        </div>
      </div>
      {stats && (
        <div className={`flex gap-2.5 px-4 pt-4 ${asCard ? 'duo:px-0 flat:gap-1.5 flat:pt-2.5' : ''}`}>
          {stats.map((s) => <DuoStat key={s.label} value={s.value} label={s.label} />)}
        </div>
      )}
    </>
  );
};

/** Les 3 chiffres du profil choisis par le fondateur : Classe · Amis · XP. */
const profileStats = (classLabel: string | undefined, friendsCount: number | undefined, totalXp: number | undefined) => [
  { value: shortClass(classLabel), label: 'Classe' },
  { value: fr(friendsCount), label: friendsCount === 1 ? 'Ami' : 'Amis' },
  { value: fr(totalXp), label: 'XP' },
];

/** « Première C » → « 1re C », « Terminale D » → « Tle D », « Seconde A » → « 2de A » (le chiffre doit tenir). */
function shortClass(label?: string): string {
  const s = String(label || '').trim();
  if (!s) return '—';
  return s.replace(/^Première\b/i, '1re').replace(/^Terminale\b/i, 'Tle').replace(/^Seconde\b/i, '2de').replace(/\s*—\s*Licence\s*(\d)\s*\(L\d\)/i, ' L$1');
}

/** Bouton d'action d'une fiche (ajouter, accepter, refuser, retirer…) avec mise à jour immédiate au clic. */
const RelationActions: React.FC<{ card: FriendCard; onChanged: () => void; compact?: boolean }> = ({ card, onChanged, compact = false }) => {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [relation, setRelation] = useState<FriendCard['relation']>(card.relation);

  useEffect(() => {
    setRelation(card.relation);
  }, [card.relation, card.konanId]);

  const run = async (
    fn: () => Promise<{ ok: boolean; data?: any; error?: string }>,
    done: string,
    optimistic?: FriendCard['relation'],
  ) => {
    const prev = relation;
    if (optimistic) setRelation(optimistic);
    setBusy(true);
    setMsg('');
    const r = await fn();
    setBusy(false);
    if (r.ok) {
      if (r.data?.status === 'friends') setRelation('friend');
      setMsg(done);
      onChanged();
    } else {
      setRelation(prev);
      setMsg(friendErrorMessage(r.error));
    }
  };
  const btn = `inline-flex items-center justify-center gap-1.5 ${compact ? 'h-9 px-3 text-[13px]' : 'h-11 px-4 text-sm w-full'} rounded-xl font-extrabold cursor-pointer disabled:opacity-50 transition-colors`;
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-2">
        {relation === 'none' && card.canRequest !== false && (
          <button type="button" disabled={busy} onClick={() => run(() => sendFriendRequest(card.konanId), 'Demande d’ami envoyée ! Il/elle la verra dans sa cloche.', 'outgoing')} className={compact ? `${btn} bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-500` : `${raisedButton} h-12 w-full text-[15px]`}>
            <UserPlus className={compact ? 'w-4 h-4' : 'w-5 h-5'} /> {compact ? 'Demander en ami' : 'Ajouter en ami'}
          </button>
        )}
        {relation === 'none' && card.canRequest === false && (
          <span className="text-xs text-slate-500 dark:text-slate-400">Cet élève ne reçoit pas de demandes d’ami.</span>
        )}
        {relation === 'outgoing' && (
          <>
            <span className={`${btn} flex-1 bg-blue-50 text-blue-800 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/30 cursor-default`}>
              <Check className="w-4 h-4" /> Demande envoyée
            </span>
            <button type="button" disabled={busy} onClick={() => run(() => removeFriend(card.konanId), 'Demande annulée.', 'none')} className={`${btn} bg-slate-100 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200 ${compact ? '' : 'flex-1'}`}>
              Annuler
            </button>
          </>
        )}
        {relation === 'incoming' && (
          <>
            <button type="button" disabled={busy} onClick={() => run(() => respondFriendRequest(card.konanId, true), 'Vous êtes maintenant amis !', 'friend')} className={`${btn} flex-1 bg-emerald-600 hover:bg-emerald-500 text-white`}>
              <Check className="w-4 h-4" /> Accepter
            </button>
            <button type="button" disabled={busy} onClick={() => run(() => respondFriendRequest(card.konanId, false), 'Demande refusée.', 'none')} className={`${btn} flex-1 bg-slate-100 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200`}>
              <X className="w-4 h-4" /> Refuser
            </button>
          </>
        )}
        {relation === 'friend' && (
          <>
            <span className={`${btn} flex-1 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300 cursor-default`}><UserCheck className="w-4 h-4" /> Ami</span>
            <button type="button" disabled={busy} onClick={() => { if (window.confirm(`Retirer ${card.name} de tes amis ?`)) run(() => removeFriend(card.konanId), 'Retiré de tes amis.', 'none'); }} className={`${btn} flex-1 bg-slate-100 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200`}>
              Retirer
            </button>
          </>
        )}
      </div>
      {msg && <p className="m-0 text-center text-xs font-semibold text-blue-600 dark:text-blue-300">{msg}</p>}
    </div>
  );
};

/** Fiche publique d'un élève (ligue ou liste d'amis) : photo, nom, ID, XP au total, nombre d'amis, abonnement (Pro / Plus / Gratuit). */
export const PublicProfileSheet: React.FC<{ konanId: string; onClose: () => void; onChanged?: () => void }> = ({ konanId, onClose, onChanged }) => {
  const [card, setCard] = useState<FriendCard | null>(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    const r = await fetchPublicProfile(konanId);
    if (r.ok) setCard(r.data.profile); else setError(friendErrorMessage(r.error));
  }, [konanId]);
  useEffect(() => {
    let alive = true;
    fetchPublicProfile(konanId).then((r) => {
      if (!alive) return;
      if (r.ok) setCard(r.data.profile); else setError(friendErrorMessage(r.error));
    });
    return () => { alive = false; };
  }, [konanId]);
  return (
    <div role="dialog" aria-modal="true" aria-label="Profil de l’élève" className="fixed inset-0 z-[105] overflow-y-auto bg-white dark:bg-[#0B1120]">
      <div className="mx-auto max-w-xl pb-16">
        {!card ? (
          <>
            <div className="flex px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
                <X className="h-6 w-6" strokeWidth={2.5} />
              </button>
            </div>
            <p className="py-16 text-center text-sm text-slate-600 dark:text-slate-300">{error || 'Je charge le profil…'}</p>
          </>
        ) : (
          <>
            <ProfileHero
              name={card.name}
              photo={card.avatar}
              equippedFrame={isFrameId(card.frame) ? card.frame : null}
              title={isTitleId(card.title) ? card.title : null}
              background={isBackgroundId(card.background) ? card.background : null}
              konanId={card.konanId}
              classLabel={card.classLabel}
              online={card.online}
              stats={card.limited ? undefined : profileStats(card.classLabel, card.friendsCount, card.totalXp)}
              onClose={onClose}
            />
            <div className="space-y-4 px-5 pt-5">
              {card.limited && <p className="m-0 text-sm text-slate-600 dark:text-slate-300">Ce profil est réservé à ses amis.</p>}
              {!card.limited && card.tier && card.tier !== 'free' && (
                <p className="m-0 text-[13px] font-bold text-slate-500 dark:text-slate-400">Abonnement <span className={tierTone(card.tier)}>{tierLabel(card.tier)}</span></p>
              )}
              {card.relation !== 'self' && <RelationActions card={card} onChanged={() => { load(); onChanged?.(); }} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/** Une ligne de la liste (élève + boutons). Toucher la ligne ouvre sa fiche. */
const PersonRow: React.FC<{ card: FriendCard; onOpen: () => void; onChanged: () => void; hint?: string }> = ({ card, onOpen, onChanged, hint }) => (
  <li className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] space-y-2.5">
    <button type="button" onClick={onOpen} className="w-full flex items-center gap-3 text-left cursor-pointer">
      <Avatar name={card.name} src={card.avatar} size={42} />
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm font-extrabold ${nameTone(card.tier, card.limited)}`}>{card.name}</span>
        <span className="block text-[11px] font-mono text-slate-500 dark:text-slate-400">{card.konanId}{hint ? ` · ${hint}` : ''}</span>
      </span>
      <ChevronRight className="w-4 h-4 text-slate-400" />
    </button>
    <RelationActions card={card} onChanged={onChanged} compact />
  </li>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="m-0 px-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{children}</p>
);

const MenuItem: React.FC<{ icon: React.ReactNode; label: string; detail?: React.ReactNode; onClick: () => void }> = ({ icon, label, detail, onClick }) => (
  <button type="button" onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors">
    <span className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">{icon}</span>
    <span className="flex-1 text-[15px] font-bold text-slate-900 dark:text-white">{label}</span>
    {detail}
    <ChevronRight className="w-4 h-4 text-slate-400" />
  </button>
);

export interface ProfilePageProps {
  onClose: () => void;
  name: string;
  /** Ma photo (choisie dans la galerie, sinon celle du compte Google) */
  photo?: string;
  /** Enregistre la nouvelle photo (image carrée JPEG en data URL) */
  onChangePhoto?: (dataUrl: string) => void;
  classLabel?: string;
  konanId: string;
  planTier: 'free' | 'pro' | 'plus';
  totalXp?: number;
  divisionName?: string | null;
  friends: FriendsState | null;
  friendsError?: string;
  /** Camarades du groupe de ligue actuel pour pouvoir les demander en ami en 1 clic */
  leaguePeers?: Array<{ konanId: string; name: string; avatar?: string; classLabel?: string; xp?: number; tier?: 'free' | 'pro' | 'plus' }>;
  onReloadFriends: () => void;
  onOpenPlans: () => void;
  onOpenSettings: () => void;
  onOpenPrivacyPolicy: () => void;
  /** KONAN sérieux (2026-12-12) : la ligue, les statistiques et les réglages des matières sont rangés ici. */
  onOpenLeague?: () => void;
  onOpenStats?: () => void;
  onOpenSubjectSettings?: () => void;
  /** « Ma galerie » : cadres, titres et fonds de profil (dans les Paramètres jusqu'au 2026-12-28) */
  onOpenGallery?: () => void;
  /** Ouvrir directement un écran (ex. « Ajouter des amis » depuis la cloche) */
  initialScreen?: 'menu' | 'friends' | 'privacy';
  /** Carte « La Positivité — Lien Parents » (étape 3), affichée dans le menu */
  parentCard?: React.ReactNode;
  /** Récompenses de profil acquises (cadres, titres, fonds ; conservées à vie après l'événement Fêtes). */
  ownedCosmetics?: ProfileCosmeticId[];
  equippedFrame?: ProfileFrameId | null;
  equippedTitle?: ProfileTitleId | null;
  equippedBackground?: ProfileBackgroundId | null;
  onEquipCosmetic?: (slot: CosmeticSlot, id: ProfileCosmeticId | null) => void;
}

/** Une rangée « Cadre / Titre / Fond » : Aucun + ce que l'élève possède. */
const CosmeticChips: React.FC<{ label: string; items: Array<{ id: string; label: string }>; current: string | null; onPick: (id: string | null) => void }> = ({ label, items, current, onPick }) => {
  if (!items.length) return null;
  const chip = (active: boolean) => `px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${active
    ? 'bg-blue-600 text-white border-blue-600'
    : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'}`;
  return (
    <div>
      <p className="m-0 mb-1.5 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onPick(null)} className={chip(current === null)}>Aucun</button>
        {items.map((it) => (
          <button key={it.id} type="button" onClick={() => onPick(it.id)} className={chip(current === it.id)}>{it.label}</button>
        ))}
      </div>
    </div>
  );
};

export const ProfilePage: React.FC<ProfilePageProps> = (props) => {
  const {
    onClose, name, photo, onChangePhoto, classLabel, konanId, planTier,
    totalXp, friends, friendsError, leaguePeers = [], onReloadFriends, onOpenPlans, onOpenSettings, onOpenPrivacyPolicy,
    onOpenLeague, onOpenStats, onOpenSubjectSettings, onOpenGallery, divisionName,
    ownedCosmetics = [], equippedFrame = null, equippedTitle = null, equippedBackground = null, onEquipCosmetic,
  } = props;
  const ownedFrames = ownedCosmetics.filter(isFrameId);
  const ownedTitles = ownedCosmetics.filter(isTitleId);
  const ownedBackgrounds = ownedCosmetics.filter(isBackgroundId);
  const { toggleTheme, isLight } = useTheme();
  const [screen, setScreen] = useState<'menu' | 'friends' | 'privacy'>(props.initialScreen || 'menu');
  const [openCard, setOpenCard] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchCard, setSearchCard] = useState<FriendCard | null>(null);
  const [searchMsg, setSearchMsg] = useState('');
  const [searchOkMsg, setSearchOkMsg] = useState('');
  const [searching, setSearching] = useState(false);
  const [sendingDirect, setSendingDirect] = useState(false);

  // État local optimiste pour la confidentialité (réponse visuelle immédiate sans blocage)
  const initialPrivacy = friends?.privacy ?? readLocalFriendPrivacy();
  const [allowRequests, setAllowRequests] = useState<boolean>(initialPrivacy.allowRequests);
  const [profileVisibility, setProfileVisibility] = useState<'all' | 'friends'>(initialPrivacy.profileVisibility);
  const [privacyMsg, setPrivacyMsg] = useState('');
  const lastManualPrivacyAt = useRef(0);

  useEffect(() => {
    if (props.initialScreen) setScreen(props.initialScreen);
  }, [props.initialScreen]);

  useEffect(() => {
    // N'écrase jamais un clic récent de l'utilisateur par une ancienne réponse réseau
    if (Date.now() - lastManualPrivacyAt.current < 4000) return;
    if (friends?.privacy) {
      setAllowRequests(friends.privacy.allowRequests !== false);
      setProfileVisibility(friends.privacy.profileVisibility === 'friends' ? 'friends' : 'all');
    }
  }, [friends?.privacy]);

  useEffect(() => { onReloadFriends(); }, [onReloadFriends]);

  // Aperçu automatique dès que l'élève saisit les 6 chiffres d'un ID KONAN (ex. 123456 ou KN-123456)
  useEffect(() => {
    const m = search.trim().toUpperCase().replace(/\s+/g, '').match(/^(?:KN-?)?(\d{6})$/);
    if (!m) return;
    const normalized = `KN-${m[1]}`;
    if (searchCard?.konanId === normalized) return;
    let alive = true;
    const timer = window.setTimeout(async () => {
      setSearching(true);
      setSearchMsg('');
      const r = await fetchPublicProfile(normalized);
      if (!alive) return;
      setSearching(false);
      if (r.ok) setSearchCard(r.data.profile);
      else setSearchMsg(friendErrorMessage(r.error));
    }, 220);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [search, searchCard?.konanId]);

  const doSearch = async () => {
    setSearching(true);
    setSearchMsg('');
    setSearchOkMsg('');
    setSearchCard(null);
    const r = await fetchPublicProfile(search);
    setSearching(false);
    if (r.ok) setSearchCard(r.data.profile); else setSearchMsg(friendErrorMessage(r.error));
  };

  /** Envoie directement une demande d'ami à l'ID saisi en 1 clic. */
  const doSendDirectRequest = async () => {
    const raw = search.trim();
    if (!raw) return;
    setSendingDirect(true);
    setSearchMsg('');
    setSearchOkMsg('');
    const r = await sendFriendRequest(raw);
    setSendingDirect(false);
    if (r.ok) {
      if (r.data.profile) setSearchCard(r.data.profile);
      else {
        const prof = await fetchPublicProfile(raw);
        if (prof.ok) setSearchCard(prof.data.profile);
      }
      const targetName = r.data.profile?.name || searchCard?.name || raw.toUpperCase();
      setSearchOkMsg(
        r.data.status === 'friends'
          ? `✓ ${targetName} et toi êtes maintenant amis !`
          : `✓ Demande d’ami envoyée à ${targetName} ! Il/elle a reçu une notification dans sa cloche.`,
      );
      onReloadFriends();
    } else {
      setSearchMsg(friendErrorMessage(r.error));
      const prof = await fetchPublicProfile(raw);
      if (prof.ok) setSearchCard(prof.data.profile);
    }
  };

  const changed = () => { onReloadFriends(); if (searchCard) fetchPublicProfile(searchCard.konanId).then((r) => r.ok && setSearchCard(r.data.profile)); };
  const friendsCount = friends?.me?.friendsCount ?? 0;
  const incomingCount = friends?.incoming?.length ?? 0;

  // Camarades de ligue avec leur statut d'amitié actuel
  const friendIds = new Set((friends?.friends || []).map((f) => f.konanId));
  const outgoingIds = new Set((friends?.outgoing || []).map((f) => f.konanId));
  const incomingIds = new Set((friends?.incoming || []).map((f) => f.konanId));
  const suggestedPeers: FriendCard[] = leaguePeers
    .filter((p) => p.konanId && p.konanId !== konanId && !friendIds.has(p.konanId))
    .map((p) => ({
      konanId: p.konanId,
      name: p.name,
      // Photo vérifiée envoyée par le classement (vide = initiales)
      avatar: p.avatar || '',
      tier: p.tier,
      totalXp: p.xp,
      relation: incomingIds.has(p.konanId) ? 'incoming' : outgoingIds.has(p.konanId) ? 'outgoing' : 'none',
      canRequest: true,
    }));

  const updateAllowRequests = async (next: boolean) => {
    lastManualPrivacyAt.current = Date.now();
    setAllowRequests(next);
    setPrivacyMsg(next ? 'Demandes d’ami activées ✓' : 'Demandes d’ami désactivées ✓');
    await saveFriendPrivacy({ allowRequests: next });
    onReloadFriends();
  };

  const updateVisibility = async (next: 'all' | 'friends') => {
    lastManualPrivacyAt.current = Date.now();
    setProfileVisibility(next);
    setPrivacyMsg(next === 'all' ? 'Visible par tout le monde ✓' : 'Visible par tes amis seulement ✓');
    await saveFriendPrivacy({ profileVisibility: next });
    onReloadFriends();
  };

  return (
    <div className={`fixed inset-y-0 right-0 left-[var(--k-side)] z-[80] overflow-y-auto ${screen === 'menu' ? 'bg-white dark:bg-[#0B1120] duo:bg-[#F7F9FC] dark:duo:bg-[#0A0F1C]' : 'bg-slate-50 dark:bg-[#0A0F1C]'}`}>
      {/* Ordinateur et téléphone couché (fondateur 2026-12-28) : ma carte à gauche, le reste à droite */}
      {screen === 'menu' && <h1 className="hidden px-8 pb-3 pt-7 font-display text-[27px] font-black leading-tight text-slate-900 dark:text-white lg:block">Profil</h1>}
      <div className={screen === 'menu' ? 'duo:grid duo:grid-cols-[minmax(250px,34%)_minmax(0,1fr)] duo:items-start flat:gap-3 flat:p-3 lg:max-w-6xl lg:gap-6 lg:px-8 lg:pt-1' : ''}>
      {/* Mon profil, comme Duolingo : bandeau avec mon personnage, ID et classe, Classe · Amis · XP */}
      {screen === 'menu' && (
        <div className="mx-auto w-full max-w-xl duo:max-w-none">
          <ProfileHero
            asCard
            name={name}
            photo={photo}
            equippedFrame={equippedFrame}
            title={equippedTitle}
            background={equippedBackground}
            konanId={konanId}
            classLabel={classLabel}
            stats={profileStats(classLabel, friendsCount, totalXp)}
            onClose={onClose}
            onSettings={onOpenSettings}
            onChangePhoto={onChangePhoto}
          />
          <div className="flex gap-3 px-5 pt-5 duo:px-0 duo:pt-4 flat:gap-2 flat:pt-2.5">
            <button type="button" onClick={() => setScreen('friends')} className={`${raisedButton} h-12 flex-1 text-[15px]`}>
              <UserPlus className="h-5 w-5" /> Ajouter des amis
              {incomingCount > 0 && <span className="rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white">{incomingCount}</span>}
            </button>
            <KonanIdCopySquare id={konanId} />
          </div>
        </div>
      )}
      <div className={`w-full max-w-xl mx-auto px-4 pb-24 space-y-5 ${screen === 'menu' ? 'pt-5 duo:max-w-none flat:space-y-3 duo:px-0 duo:pb-6 duo:pt-0 lg:space-y-4' : 'pt-4 duo:max-w-3xl duo:pb-6'}`}>
        {/* Barre du haut (écrans Amis et Confidentialité) */}
        {screen !== 'menu' && (
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setScreen('menu')} aria-label="Retour" className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 flex items-center justify-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 text-slate-700 dark:text-slate-200" />
            </button>
            <span className="text-[15px] font-extrabold text-slate-900 dark:text-white">{screen === 'friends' ? 'Mes amis' : 'Confidentialité'}</span>
            <span className="w-10" />
          </div>
        )}

        {screen === 'menu' && (
          <>
            {props.parentCard && <div id="parent-positivity-card">{props.parentCard}</div>}
            {ownedCosmetics.length > 0 && onEquipCosmetic && (
              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] space-y-3">
                <p className="m-0 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Mon look de profil
                </p>
                <CosmeticChips label="Cadre" items={ownedFrames.map((id) => ({ id, label: FRAME_LABELS[id] }))} current={equippedFrame} onPick={(id) => onEquipCosmetic('equipped', id as ProfileFrameId | null)} />
                <CosmeticChips label="Titre" items={ownedTitles.map((id) => ({ id, label: TITLE_LABELS[id] }))} current={equippedTitle} onPick={(id) => onEquipCosmetic('title', id as ProfileTitleId | null)} />
                <CosmeticChips label="Fond" items={ownedBackgrounds.map((id) => ({ id, label: BACKGROUND_LABELS[id] }))} current={equippedBackground} onPick={(id) => onEquipCosmetic('background', id as ProfileBackgroundId | null)} />
              </div>
            )}
            {(onOpenLeague || onOpenStats || onOpenSubjectSettings || onOpenGallery) && (
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] divide-y divide-slate-100 dark:divide-white/[0.06] overflow-hidden">
                {onOpenLeague && (
                  <MenuItem
                    icon={<Trophy className="w-[18px] h-[18px]" />}
                    label="Ligue de la semaine"
                    detail={divisionName ? <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{divisionName}</span> : undefined}
                    onClick={onOpenLeague}
                  />
                )}
                {onOpenStats && <MenuItem icon={<BarChart3 className="w-[18px] h-[18px]" />} label="Mes statistiques" onClick={onOpenStats} />}
                {onOpenGallery && <MenuItem icon={<Images className="w-[18px] h-[18px]" />} label="Ma galerie" detail={<span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Cadres, titres, fonds</span>} onClick={onOpenGallery} />}
                {onOpenSubjectSettings && <MenuItem icon={<Settings2 className="w-[18px] h-[18px]" />} label="Réglages des matières" onClick={onOpenSubjectSettings} />}
              </div>
            )}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] divide-y divide-slate-100 dark:divide-white/[0.06] overflow-hidden">
              <MenuItem
                icon={isLight ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
                label="Mode Jour / Mode Nuit"
                detail={<span className="text-xs font-semibold text-blue-600 dark:text-blue-300">{isLight ? 'Mode Jour' : 'Mode Nuit'}</span>}
                onClick={toggleTheme}
              />
              <MenuItem
                icon={<CreditCard className="w-[18px] h-[18px]" />}
                label="Mon abonnement"
                detail={<span className={`text-xs font-extrabold ${tierTone(planTier)}`}>{tierLabel(planTier)}</span>}
                onClick={onOpenPlans}
              />
              {/* KONAN sérieux (fondateur, 2026-12-12) : boutique de skins retirée */}
              <MenuItem
                icon={<Users className="w-[18px] h-[18px]" />}
                label="Mes amis"
                detail={<span className="text-xs font-bold text-slate-500 dark:text-slate-400">{friendsCount} {friendsCount === 1 ? 'ami' : 'amis'}</span>}
                onClick={() => setScreen('friends')}
              />
              <MenuItem
                icon={<Shield className="w-[18px] h-[18px]" />}
                label="Confidentialité"
                detail={<span className="text-xs font-bold text-slate-500 dark:text-slate-400">{friendsCount} {friendsCount === 1 ? 'ami' : 'amis'}</span>}
                onClick={() => setScreen('privacy')}
              />
            </div>
          </>
        )}

        {screen === 'friends' && (
          <div className="space-y-5">
            {/* Ajouter par ID et envoyer une demande d'ami en 1 clic */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="m-0 text-sm font-extrabold text-slate-900 dark:text-white">Faire une demande d’ami avec son ID</p>
                <KonanIdChip id={konanId} />
              </div>
              <p className="m-0 text-xs text-slate-600 dark:text-slate-400">
                Entre l’ID unique KONAN de ton camarade (ex. <span className="font-mono font-bold">KN-123456</span> ou les 6 chiffres) puis clique sur <b>Demander en ami</b>.
              </p>
              <form
                className="flex flex-col sm:flex-row gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (search.trim()) doSendDirectRequest();
                }}
              >
                <label className="sr-only" htmlFor="konan-friend-id">ID KONAN de ton ami</label>
                <div className="flex flex-1 gap-2">
                  <input
                    id="konan-friend-id"
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); if (searchMsg) setSearchMsg(''); if (searchOkMsg) setSearchOkMsg(''); }}
                    placeholder="KN-123456"
                    inputMode="text"
                    autoCapitalize="characters"
                    className="flex-1 min-w-0 h-11 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-300 dark:border-white/15 text-[15px] font-mono font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    disabled={searching || sendingDirect || !search.trim()}
                    onClick={doSearch}
                    title="Voir le profil de cet ID"
                    className="h-11 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] dark:text-slate-200 font-extrabold text-xs cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Search className="w-4 h-4" />
                    <span>{searching ? '…' : 'Aperçu'}</span>
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={sendingDirect || searching || !search.trim()}
                  className="h-11 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-500 font-semibold text-sm cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{sendingDirect ? 'Envoi…' : 'Envoyer une demande d’ami'}</span>
                </button>
              </form>
              {searchMsg && <p className="m-0 text-xs font-bold text-rose-700 dark:text-rose-300">{searchMsg}</p>}
              {searchOkMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-200 text-xs font-bold">
                  {searchOkMsg}
                </div>
              )}
              {searchCard && (
                <ul className="m-0 p-0 list-none">
                  <PersonRow card={searchCard} onOpen={() => setOpenCard(searchCard.konanId)} onChanged={changed} />
                </ul>
              )}
            </div>

            {friendsError && !friends && <p className="text-sm text-slate-600 dark:text-slate-300">{friendsError}</p>}

            {(friends?.incoming?.length ?? 0) > 0 && (
              <div className="space-y-2">
                <SectionTitle>Demandes d’amis reçues ({friends!.incoming.length})</SectionTitle>
                <ul className="m-0 p-0 list-none space-y-2">
                  {friends!.incoming.map((c) => <PersonRow key={c.konanId} card={c} hint="veut devenir ton ami" onOpen={() => setOpenCard(c.konanId)} onChanged={changed} />)}
                </ul>
              </div>
            )}

            {(friends?.outgoing?.length ?? 0) > 0 && (
              <div className="space-y-2">
                <SectionTitle>Demandes d’amis envoyées ({friends!.outgoing.length})</SectionTitle>
                <ul className="m-0 p-0 list-none space-y-2">
                  {friends!.outgoing.map((c) => <PersonRow key={c.konanId} card={c} hint="en attente de sa réponse" onOpen={() => setOpenCard(c.konanId)} onChanged={changed} />)}
                </ul>
              </div>
            )}

            {suggestedPeers.length > 0 && (
              <div className="space-y-2">
                <SectionTitle>Ajouter un camarade de ta ligue</SectionTitle>
                <ul className="m-0 p-0 list-none space-y-2">
                  {suggestedPeers.slice(0, 8).map((c) => (
                    <PersonRow
                      key={c.konanId}
                      card={c}
                      hint={`${fr(c.totalXp)} XP cette semaine · ${tierLabel(c.tier)}`}
                      onOpen={() => setOpenCard(c.konanId)}
                      onChanged={changed}
                    />
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2">
              <SectionTitle>Mes amis ({friendsCount})</SectionTitle>
              {(!friends || friends.friends.length === 0) && <p className="m-0 px-1 text-sm text-slate-600 dark:text-slate-400">Pas encore d’amis : entre l’ID d’un camarade ci-dessus ou ajoute un élève de ta ligue.</p>}
              <ul className="m-0 p-0 list-none space-y-2">
                {friends?.friends.map((c) => <PersonRow key={c.konanId} card={c} hint={`${fr(c.totalXp)} XP · ${tierLabel(c.tier)}`} onOpen={() => setOpenCard(c.konanId)} onChanged={changed} />)}
              </ul>
            </div>
          </div>
        )}

        {screen === 'privacy' && (
          <div className="space-y-4">
            {/* Carte indiquant le nombre d'amis dans la Confidentialité */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </span>
                <div>
                  <p className="m-0 text-xs font-bold text-slate-500 dark:text-slate-400">Nombre d’amis connectés</p>
                  <p className="m-0 text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                    {fr(friendsCount)} {friendsCount === 1 ? 'ami' : 'amis'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('friends')}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-xs font-extrabold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Voir mes amis
              </button>
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] divide-y divide-slate-100 dark:divide-white/[0.06]">
              <div className="flex items-center justify-between gap-3 px-4 py-4">
                <div className="flex-1 min-w-0">
                  <span className="block text-[15px] font-bold text-slate-900 dark:text-white">Recevoir des demandes d’ami</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">Si c’est désactivé, personne ne peut t’ajouter.</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={allowRequests}
                  aria-label="Recevoir des demandes d’ami"
                  onClick={() => updateAllowRequests(!allowRequests)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    allowRequests ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      allowRequests ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="px-4 py-4 space-y-2.5">
                <span className="block text-[15px] font-bold text-slate-900 dark:text-white">Qui peut voir mon profil (XP, amis, abonnement)</span>
                <div className="grid grid-cols-2 gap-2">
                  {([['all', 'Tout le monde'], ['friends', 'Mes amis seulement']] as const).map(([value, label]) => {
                    const active = profileVisibility === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateVisibility(value)}
                        className={`h-11 rounded-xl text-sm font-extrabold cursor-pointer border transition-colors ${active ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-600 dark:border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 dark:bg-white/[0.04] dark:text-slate-200 dark:border-white/10'}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <span className="block text-xs text-slate-600 dark:text-slate-400">Les autres élèves voient ton nom, ta photo (après une vérification automatique) et ton ID.</span>
                {privacyMsg && <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400">{privacyMsg}</span>}
              </div>
            </div>
            <button type="button" onClick={onOpenPrivacyPolicy} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] cursor-pointer text-left">
              <Shield className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              <span className="flex-1 text-[15px] font-bold text-slate-900 dark:text-white">Politique de confidentialité</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        )}
      </div>
      </div>

      {openCard && <PublicProfileSheet konanId={openCard} onClose={() => setOpenCard(null)} onChanged={changed} />}
    </div>
  );
};
