import React from 'react';
import { ArrowDown, ArrowUp, Clock, Info, Lock, Trophy, X } from 'lucide-react';
import type { LeagueBoard } from '../../services/leagueApi';
import { DIVISION_STYLES } from '../../services/leagueApi';
import { AnimatedAvatar } from '../avatar/AnimatedAvatar';

/**
 * Ligue : carte du tableau de bord + écran du classement de la semaine (format Duolingo).
 * Les données viennent du serveur (/api/league) : XP vérifiés, groupes de 30, divisions.
 */

const DIVISION_ORDER = [1, 2, 3, 4, 5] as const;
const DIVISION_META: Record<number, {
  slug: 'bronze' | 'argent' | 'gold' | 'diamant' | 'perle';
  src: string;
  tint: string;
  sparkColor: string;
  auraLevel: 'none' | 'soft' | 'strong' | 'intense' | 'iridescent';
}> = {
  1: { slug: 'bronze', src: '/league-badges/bronze.webp?v=3', tint: '#B45309', sparkColor: '#F59E0B', auraLevel: 'none' },
  2: { slug: 'argent', src: '/league-badges/argent.webp?v=3', tint: '#94A3B8', sparkColor: '#E2E8F0', auraLevel: 'soft' },
  3: { slug: 'gold', src: '/league-badges/gold.webp?v=3', tint: '#F5C451', sparkColor: '#FDE047', auraLevel: 'strong' },
  4: { slug: 'diamant', src: '/league-badges/diamant.webp?v=3', tint: '#38BDF8', sparkColor: '#7DD3FC', auraLevel: 'intense' },
  5: { slug: 'perle', src: '/league-badges/perle.webp?v=3', tint: '#F472B6', sparkColor: '#FBCFE8', auraLevel: 'iridescent' },
};
const PROMOTE_COUNT = 15;
const ordinal = (n: number) => (n === 1 ? '1er' : `${n}e`);

export function timeLeftLabel(endsAt: number, now = Date.now()): string {
  const ms = Math.max(0, endsAt - now);
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  if (d > 0) return `${d} j ${h} h`;
  if (h > 0) return `${h} h ${String(m).padStart(2, '0')}`;
  return `${m} min`;
}

/** Trophée illustré de division 100 % statique : reflet lumineux uniquement sur la surface du trophée (aucun saut, aucune aura externe). */
/** Petites étoiles qui scintillent de temps en temps (Or, Diamant, Perle) : positions en % du trophée. */
const TROPHY_STARS: { left: string; top: string; size: number; delay: string }[] = [
  { left: '10%', top: '16%', size: 0.16, delay: '0s' },
  { left: '80%', top: '8%', size: 0.12, delay: '1.7s' },
  { left: '86%', top: '58%', size: 0.14, delay: '3.1s' },
  { left: '4%', top: '64%', size: 0.11, delay: '4.4s' },
];
const STAR_DIVISIONS = new Set(['gold', 'diamant', 'perle']);

const TrophyStar: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
    <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#FFFFFF" />
    <path d="M12 5 C12.6 9.6 14.4 11.4 19 12 C14.4 12.6 12.6 14.4 12 19 C11.4 14.4 9.6 12.6 5 12 C9.6 11.4 11.4 9.6 12 5 Z" fill={color} />
  </svg>
);

const LeagueTrophyArt: React.FC<{
  division: number;
  /** px, ou une taille CSS (ex. clamp(...)) pour s'adapter aux petits écrans. */
  size: number | string;
  active?: boolean;
  stars?: boolean;
}> = ({ division, size, active = false, stars = false }) => {
  const meta = DIVISION_META[division] || DIVISION_META[1];
  const st = DIVISION_STYLES[division] || DIVISION_STYLES[1];
  const hasSheen = active && meta.slug !== 'bronze';
  const hasStars = stars && STAR_DIVISIONS.has(meta.slug);

  return (
    <span
      className="relative inline-flex items-center justify-center select-none shrink-0"
      style={{ width: size, height: size }}
      aria-label={`Trophée Division ${st.name}`}
    >
      {hasStars && TROPHY_STARS.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="konan-trophy-star pointer-events-none absolute z-30"
          style={{ left: s.left, top: s.top, width: `${s.size * 100}%`, height: `${s.size * 100}%`, animationDelay: s.delay }}
        >
          <TrophyStar color={meta.sparkColor} />
        </span>
      ))}
      <img
        src={meta.src}
        alt={`Division ${st.name}`}
        width={typeof size === 'number' ? size : 104}
        height={typeof size === 'number' ? size : 104}
        draggable={false}
        className={`relative z-10 w-full h-full object-contain ${active ? '' : 'opacity-85'}`}
      />

      {/* Reflet de lumière doux qui glisse uniquement SUR le trophée (masqué à sa silhouette) */}
      {hasSheen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden konan-trophy-sheen-mask"
          style={{
            WebkitMaskImage: `url(${meta.src})`,
            maskImage: `url(${meta.src})`,
          }}
        >
          <span className={`konan-trophy-sheen-bar konan-trophy-sheen-${meta.slug}`} />
        </span>
      )}
    </span>
  );
};

/** Carré flouté pour les divisions non encore atteintes : cache totalement la forme du trophée jusqu'au déblocage. */
const LockedDivisionSquare: React.FC<{ division: number }> = ({ division }) => {
  const meta = DIVISION_META[division] || DIVISION_META[1];
  const st = DIVISION_STYLES[division] || DIVISION_STYLES[1];
  return (
    <span
      title={`Division ${st.name} — à débloquer`}
      aria-label={`Division ${st.name} verrouillée`}
      className="relative inline-flex items-center justify-center w-[clamp(44px,13vw,58px)] h-[clamp(44px,13vw,58px)] sm:w-[66px] sm:h-[66px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-slate-100/90 dark:bg-slate-800/85 shadow-inner select-none shrink-0"
    >
      {/* Lueur de couleur abstraite fortement floutée (impossible de deviner la forme du trophée) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-xl blur-[12px] opacity-45"
        style={{ background: `radial-gradient(circle, ${meta.tint} 0%, transparent 72%)` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-md bg-white/45 dark:bg-slate-900/50"
      />
      <Lock className="relative z-10 w-4 h-4 text-slate-400 dark:text-slate-500" />
    </span>
  );
};

export const DivisionBadge: React.FC<{ division: number; size?: number }> = ({ division, size = 52 }) => (
  <LeagueTrophyArt division={division} size={size} active stars={size >= 48} />
);

/**
 * Zone d'un rang (mêmes règles que le serveur, api/_leagueRules.js computeMovements) :
 * - 15 premiers : zone de montée (maintien en Perle) ;
 * - les autres : zone de relégation, sauf en Bronze où personne ne descend (« stay »).
 */
function zoneOf(board: LeagueBoard, rank: number): 'up' | 'keep' | 'stay' | 'down' {
  const promoteLimit = Math.max(board.promoteCount || 0, board.keepCount || 0, PROMOTE_COUNT);
  if (rank <= promoteLimit) return board.division === 5 ? 'keep' : 'up';
  return board.division > 1 ? 'down' : 'stay';
}

/** Médaille des 3 premiers (or, argent, bronze), avec le rang dessus, comme Duolingo. */
const MEDALS: Record<number, { fill: string; edge: string; ribbon: string; ink: string; label: string }> = {
  1: { fill: '#FFC83D', edge: '#E0A100', ribbon: '#F59E0B', ink: '#7A4B00', label: 'Premier' },
  2: { fill: '#D9DEE5', edge: '#A8B1BD', ribbon: '#94A3B8', ink: '#475569', label: 'Deuxième' },
  3: { fill: '#F0A66B', edge: '#C2733A', ribbon: '#D97706', ink: '#6B3410', label: 'Troisième' },
};
const RankMedal: React.FC<{ rank: number }> = ({ rank }) => {
  const m = MEDALS[rank];
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" role="img" aria-label={m.label}>
      <path d="M8 22 L5 33 L10 30.5 L13 33 L15 24 Z M22 22 L25 33 L20 30.5 L17 33 L15 24 Z" fill={m.ribbon} />
      <circle cx="15" cy="13" r="12" fill={m.fill} stroke={m.edge} strokeWidth="2.5" />
      <circle cx="11" cy="8.5" r="3" fill="#FFFFFF" opacity="0.45" />
      <text x="15" y="17.5" textAnchor="middle" fontSize="13" fontWeight="900" fill={m.ink} fontFamily="'Plus Jakarta Sans', Arial, sans-serif">{rank}</text>
    </svg>
  );
};

/** Raison lisible d'un échec de chargement de la ligue. */
function leagueErrorLabel(error: string): string {
  if (!error || /connexion Internet|fetch|network/i.test(error)) return 'Ligue : pas de connexion Internet, je réessaie dès que possible.';
  if (/HTTP 404/.test(error)) return 'Ligue pas encore disponible sur ce serveur (mise en ligne à faire).';
  if (/UNAUTHORIZED|TOKEN/i.test(error)) return 'Ligue : reconnecte-toi à ton compte pour voir ton classement.';
  if (/MISSING_SERVICE_ACCOUNT_KEY/.test(error)) return 'Ligue : serveur mal configuré (clé Firebase manquante).';
  return `Ligue momentanément indisponible (${error}). Je réessaie dans 2 minutes.`;
}

export const LeagueCard: React.FC<{ board: LeagueBoard | null; hasCourses?: boolean; offline: boolean; errorText?: string; onOpen: () => void }> = ({ board, hasCourses = true, offline, errorText = '', onOpen }) => {
  // Classe non admise dans la ligue (collège, ou classe pas encore indiquée). LMD et BTS y sont, au chronomètre.
  if (!hasCourses || board?.reason === 'no_courses') {
    return (
      <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700/70 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 flex items-center gap-3">
        <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0"><Lock className="w-5 h-5 text-slate-500" /></span>
        <div className="min-w-0">
          <p className="text-sm font-black text-slate-900 dark:text-white">Ligue pas encore ouverte pour ta classe</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">La ligue est ouverte de la Seconde à la Terminale, et aux étudiants LMD et BTS. Si tu es dans l’une de ces classes, indique ta classe exacte en réimportant ton emploi du temps.</p>
        </div>
      </div>
    );
  }
  if (!board) {
    return (
      <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700/70 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 text-sm font-bold text-slate-600 dark:text-slate-300">
        {offline ? leagueErrorLabel(errorText) : 'Je charge ta ligue…'}
      </div>
    );
  }
  const me = board.rows.find((r) => r.me);
  const size = board.rows.length;
  const zone = me ? zoneOf(board, me.rank) : null;
  const st = DIVISION_STYLES[board.division];
  return (
    <button type="button" onClick={onOpen} className="w-full text-left rounded-2xl border-2 border-slate-200 dark:border-slate-700/70 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 flex items-center gap-3 cursor-pointer hover:border-slate-300 dark:hover:border-slate-600">
      <DivisionBadge division={board.division} />
      <div className="min-w-0 flex-1">
        <p className={`text-[11px] font-black uppercase tracking-wider ${st.text}`}>Division {st.name}</p>
        <p className="text-base font-black text-slate-900 dark:text-white">
          {me ? `${ordinal(me.rank)} sur ${size}` : 'Classement en cours'} · <span className="tabular-nums">{board.weekXp} XP</span>
        </p>
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {zone === 'up' && <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Zone de montée ▲ · </span>}
          {zone === 'keep' && <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Maintien en Perle ✓ · </span>}
          {zone === 'down' && <span className="text-rose-600 dark:text-rose-400 font-extrabold">Zone de relégation ▼ · </span>}
          Fin dans {timeLeftLabel(board.endsAt)}
        </p>
      </div>
      <span className="text-xs font-black text-sky-600 dark:text-sky-400 whitespace-nowrap">Classement ›</span>
    </button>
  );
};

/** Résultat de la semaine passée (une fois). */
export const LeagueResultBanner: React.FC<{ board: LeagueBoard; onClose: () => void }> = ({ board, onClose }) => {
  const r = board.lastResult;
  if (!r) return null;
  const to = DIVISION_STYLES[r.toDivision]?.name;
  const text = r.movement === 'up'
    ? `Semaine terminée : ${ordinal(r.rank)} sur ${r.size}. Tu montes en division ${to} !`
    : r.movement === 'down'
      ? `Semaine terminée : ${ordinal(r.rank)} sur ${r.size}. Tu redescends en division ${to}. Reprends ta place cette semaine !`
      : `Semaine terminée : ${ordinal(r.rank)} sur ${r.size}. Tu restes en division ${to}.`;
  return (
    <div className={`rounded-2xl border-2 p-3 flex items-start gap-2 text-sm font-bold ${r.movement === 'up' ? 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/40 dark:text-emerald-200' : r.movement === 'down' ? 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/40 dark:text-rose-200' : 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-200'}`}>
      {r.movement === 'up' ? <ArrowUp className="w-5 h-5 shrink-0" /> : r.movement === 'down' ? <ArrowDown className="w-5 h-5 shrink-0" /> : <Trophy className="w-5 h-5 shrink-0" />}
      <span className="flex-1">{text}</span>
      <button type="button" onClick={onClose} aria-label="Fermer" className="p-0.5 rounded cursor-pointer opacity-70 hover:opacity-100"><X className="w-4 h-4" /></button>
    </div>
  );
};

/**
 * Page Ligue (onglet trophée de la barre du bas) : résultat de la semaine passée, puis classement.
 * Actualisée à chaque ouverture.
 */
export const LeaguePage: React.FC<{
  board: LeagueBoard | null;
  hasCourses?: boolean;
  offline: boolean;
  errorText?: string;
  resultSeen: string;
  onDismissResult: (weekId: string) => void;
  onRefresh: () => void;
  /** Toucher un élève du classement : sa fiche (ID KONAN) */
  onOpenPlayer?: (konanId: string) => void;
  /** Quête d'XP hebdomadaire en duo entre amis */
  questSection?: React.ReactNode;
}> = ({ board, hasCourses = true, offline, errorText, resultSeen, onDismissResult, onRefresh, onOpenPlayer, questSection }) => {
  React.useEffect(() => { onRefresh(); }, [onRefresh]);
  return (
    <div className="space-y-3 pb-24">
      {board?.lastResult && board.lastResult.weekId !== resultSeen && (
        <LeagueResultBanner board={board} onClose={() => onDismissResult(board.lastResult?.weekId || '')} />
      )}
      {board?.eligible && hasCourses ? (
        <LeagueView board={board} onOpenPlayer={onOpenPlayer} questSection={questSection} />
      ) : (
        <div className="max-w-xl mx-auto space-y-4">
          {questSection}
          <LeagueCard board={board} hasCourses={hasCourses} offline={offline} errorText={errorText} onOpen={onRefresh} />
        </div>
      )}
    </div>
  );
};

/** Règles de la ligue (bouton ⓘ du titre) : XP, montées et descentes. */
const LeagueRules: React.FC = () => (
  <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
    <div className="space-y-1">
      <p className="font-extrabold text-slate-900 dark:text-white">Gagner des XP</p>
      <p>Séance terminée : 25 min <b>+35</b> · 45 min <b>+50</b> · 75 min <b>+90</b> · 2 h <b>+140</b>. Chaque erreur dans les questions de la séance retire <b>1 XP</b>, rattrapage compris.</p>
      <p>Séries d’exercices (icône ronde, classes avec cours) : 15, 30, 60 puis 120 XP si tu les enchaînes ; chaque faute en retire.</p>
      <p>LMD et BTS : pas encore de cours ni d’exercices ; tu gagnes tes XP en menant le chronomètre de tes séances jusqu’au bout, puis en validant.</p>
      <p>Les XP du classement sont ceux de la semaine, vérifiés par KONAN : ils repartent de 0 chaque lundi.</p>
    </div>
    <div className="space-y-1">
      <p className="font-extrabold text-slate-900 dark:text-white">Zones du classement & Fin de semaine</p>
      <p>Groupes de 30 élèves au plus :</p>
      <ul className="space-y-1 pl-1">
        <li><b className="text-emerald-600 dark:text-emerald-400">Zone de montée (15 premiers)</b> : ils montent d’une division (ou restent en Perle). Leur numéro est en vert.</li>
        <li><b className="text-rose-600 dark:text-rose-400">Zone de relégation (les suivants)</b> : ils descendent d’une division à la fin de la semaine (sauf en Bronze). Leur numéro est en rouge.</li>
        <li>Les 3 premiers ont une médaille. Le point vert sur un personnage : l’élève est en ligne.</li>
      </ul>
    </div>
  </div>
);

export const LeagueView: React.FC<{ board: LeagueBoard; onOpenPlayer?: (konanId: string) => void; questSection?: React.ReactNode }> = ({ board, onOpenPlayer, questSection }) => {
  const size = board.rows.length;
  const [showRules, setShowRules] = React.useState(false);
  const promoteLimit = Math.max(board.promoteCount || 0, board.keepCount || 0, PROMOTE_COUNT);
  const current = DIVISION_STYLES[board.division] || DIVISION_STYLES[1];
  const nextDivisionName = DIVISION_STYLES[board.division + 1]?.name;
  // Ta ligne : combien d'XP pour dépasser l'élève juste devant
  const meIndex = board.rows.findIndex((r) => r.me);
  const ahead = meIndex > 0 ? board.rows[meIndex - 1] : null;
  const gapToNext = ahead && meIndex >= 0 ? Math.max(1, ahead.xp - board.rows[meIndex].xp + 1) : 0;

  return (
    <div>
      <div className="max-w-xl mx-auto space-y-4">
        {/* Bloc principal au format Duolingo : titre + temps restant, rangée des trophées de division, puis classement */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-slate-900">
          {/* En-tête épuré façon Duolingo */}
          <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-2">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-[22px] sm:text-[25px] leading-tight font-black tracking-tight text-slate-900 dark:text-white">
                Division {current.name}
              </h1>
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-400/25 text-amber-600 dark:text-amber-300 text-xs font-extrabold uppercase tracking-wide tabular-nums"
                  title="Temps restant avant la fin de la semaine"
                >
                  <Clock className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{timeLeftLabel(board.endsAt)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowRules((v) => !v)}
                  aria-expanded={showRules}
                  aria-label="Comment ça marche ?"
                  title="Comment ça marche ?"
                  className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors ${showRules ? 'bg-sky-400 text-slate-950' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
              {board.division < 5 && nextDivisionName
                ? `Les ${promoteLimit} premiers montent en division ${nextDivisionName}`
                : `Les ${promoteLimit} premiers se maintiennent en division Perle`}
            </p>
          </div>

          {showRules && (
            <div className="px-4 sm:px-5 pt-2">
              <LeagueRules />
            </div>
          )}

          {/* Galerie horizontale des 5 trophées (façon Duolingo) :
              - Divisions atteintes : trophée réel visible
              - Division actuelle : plus grande, animée, avec aura progressive (aucune pour Bronze)
              - Divisions supérieures non atteintes : floutées en carré (forme masquée jusqu'au déblocage) */}
          {/* Tailles adaptées à la largeur : sur un téléphone de 360 px, les 5 tiennent sans être coupés. */}
          <div className="px-2 sm:px-5 pt-4 pb-5 flex items-center justify-around gap-1 sm:gap-3">
            {DIVISION_ORDER.map((d) => {
              const isCurrent = d === board.division;
              const isUnlocked = d <= board.division;
              return (
                <div
                  key={d}
                  className="flex min-w-0 flex-col items-center justify-center"
                >
                  {isUnlocked ? (
                    <LeagueTrophyArt
                      division={d}
                      size={isCurrent ? 'clamp(76px, 25vw, 104px)' : 'clamp(44px, 13vw, 64px)'}
                      active={isCurrent}
                      stars={isCurrent}
                    />
                  ) : (
                    <LockedDivisionSquare division={d} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Ligne fine de séparation façon Duolingo puis classement */}
          <ol className="border-t border-slate-200 dark:border-white/10 py-1">
            {board.rows.map((row) => {
              const zone = zoneOf(board, row.rank);
              const lastUp = row.rank === Math.min(promoteLimit, size);
              const hasDownZone = board.division > 1 && size > promoteLimit;
              return (
                <React.Fragment key={`${row.rank}-${row.name}`}>
                  <li className={`relative flex items-center gap-3 px-3.5 sm:px-4 py-2.5 ${row.me ? 'bg-emerald-50 dark:bg-emerald-500/10' : ''}`}>
                    {/* Toucher un élève ouvre sa fiche */}
                    {onOpenPlayer && row.konanId && (
                      <button type="button" onClick={() => onOpenPlayer(row.konanId!)} aria-label={`Voir le profil de ${row.name}`} className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400" />
                    )}
                    <span className="flex w-8 shrink-0 justify-center">
                      {row.rank <= 3 ? (
                        <RankMedal rank={row.rank} />
                      ) : (
                        <span className={`text-[16px] font-black tabular-nums ${
                          zone === 'down' ? 'text-rose-600 dark:text-rose-400' : zone === 'stay' ? 'text-slate-500 dark:text-slate-400' : 'text-emerald-600 dark:text-emerald-400'
                        }`}>{row.rank}</span>
                      )}
                    </span>
                    <span className="relative shrink-0">
                      <AnimatedAvatar config={row.avatarConfig} seed={row.konanId || row.name} size={46} alt={`Personnage de ${row.name}`} />
                      {row.online && (
                        <span aria-label="En ligne" title="En ligne" className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      {/* Nom jaune pour les abonnés Pro, multicolore pour Plus (sans mention de la formule) */}
                      <span className={`block truncate text-[15px] ${row.tier === 'plus' ? 'plus-multicolor-shimmer-text font-black'
                        : row.tier === 'pro' ? 'gold-shimmer-text font-black'
                          : 'font-bold text-slate-800 dark:text-slate-100'
                        }`}>{row.name}</span>
                      <span className="block truncate text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                        {row.classLabel}{row.me && gapToNext ? `${row.classLabel ? ' · ' : ''}encore ${gapToNext} XP pour la ${ordinal(row.rank - 1)} place` : ''}
                      </span>
                    </span>
                    <span className={`shrink-0 text-[15px] font-extrabold tabular-nums ${row.me ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      {row.xp} XP
                    </span>
                  </li>
                  {lastUp && (
                    <li aria-hidden="true" className="flex items-center justify-center gap-2 py-2.5 text-[13px] font-black uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
                      <ArrowUp className="h-4 w-4 stroke-[3]" />{board.division === 5 ? 'Zone de maintien' : 'Zone de montée'}<ArrowUp className="h-4 w-4 stroke-[3]" />
                    </li>
                  )}
                  {lastUp && hasDownZone && (
                    <li aria-hidden="true" className="flex items-center justify-center gap-2 py-2.5 text-[13px] font-black uppercase tracking-[0.12em] text-rose-600 dark:text-rose-400">
                      <ArrowDown className="h-4 w-4 stroke-[3]" />Zone de relégation<ArrowDown className="h-4 w-4 stroke-[3]" />
                    </li>
                  )}
                </React.Fragment>
              );
            })}
            {!size && <li className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">Ton groupe se remplit : gagne des XP pour lancer le classement !</li>}
          </ol>
        </div>

        {/* Quête d'XP hebdomadaire en duo entre amis (placée sous le classement pour garder l'en-tête Duolingo épuré) */}
        {questSection}

        <p className="text-xs text-center text-slate-500 dark:text-slate-400 pb-4">
          Groupe de {size} élève{size > 1 ? 's' : ''} (30 au maximum). Les XP sont vérifiés par KONAN. Les XP du classement repartent de 0 chaque semaine (et donc dans ta nouvelle division) ; ton total est dans ton profil.
        </p>
      </div>
    </div>
  );
};
