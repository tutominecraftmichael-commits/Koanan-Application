import React from 'react';
import { ArrowDown, ArrowUp, Clock, Info, Lock, Trophy, X } from 'lucide-react';
import type { LeagueBoard } from '../../services/leagueApi';
import { DIVISION_STYLES } from '../../services/leagueApi';
import { LeagueRowBackdrop } from '../../components/konan-holiday-event/LeagueRowBackdrop';
import { LeagueAvatar } from '../../components/konan-holiday-event/LeagueAvatar';
import { isBackgroundId, isTitleId } from '../../components/konan-holiday-event/eventConfig';
import { ProfileTitleBadge } from '../../components/konan-holiday-event/ProfileCosmetics';
import { FitText } from './FitText';
import { useScreenShape } from '../../lib/useScreenShape';

/**
 * Ligue : carte du tableau de bord + écran du classement de la semaine (format Duolingo).
 * Les données viennent du serveur (/api/league) : XP vérifiés, groupes de 17, divisions.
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
// Mêmes valeurs que le serveur (api/_leagueRules.js) : groupes de 17, 10 montent, 5 descendent
const PROMOTE_COUNT = 10;
const DEMOTE_COUNT = 5;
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

/** Trophée de division, statique (KONAN sérieux, 2026-12-12 : plus d'étoiles ni de reflet animé). */
const LeagueTrophyArt: React.FC<{
  division: number;
  /** px, ou une taille CSS (ex. clamp(...)) pour s'adapter aux petits écrans. */
  size: number | string;
  active?: boolean;
}> = ({ division, size, active = false }) => {
  const meta = DIVISION_META[division] || DIVISION_META[1];
  const st = DIVISION_STYLES[division] || DIVISION_STYLES[1];

  return (
    <span
      className="relative inline-flex items-center justify-center select-none shrink-0"
      style={{ width: size, height: size }}
      aria-label={`Trophée Division ${st.name}`}
    >
      <img
        src={meta.src}
        alt={`Division ${st.name}`}
        width={typeof size === 'number' ? size : 104}
        height={typeof size === 'number' ? size : 104}
        draggable={false}
        className={`relative z-10 w-full h-full object-contain ${active ? '' : 'opacity-70'}`}
      />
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
      className="relative inline-flex items-center justify-center w-[clamp(44px,13vw,58px)] h-[clamp(44px,13vw,58px)] sm:w-[66px] sm:h-[66px] duo:h-10 duo:w-10 duo:rounded-xl rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-slate-100/90 dark:bg-slate-800/85 shadow-inner select-none shrink-0"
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
  <LeagueTrophyArt division={division} size={size} active />
);

/**
 * Zone d'un rang (mêmes règles que le serveur, api/_leagueRules.js computeMovements) :
 * - 10 premiers : zone de montée (maintien en Perle) ;
 * - 5 derniers : zone de relégation, sauf en Bronze où personne ne descend ;
 * - entre les deux (11e, 12e dans un groupe de 17) : ils restent (« stay »).
 */
function promoteLimitOf(board: LeagueBoard): number {
  return Math.max(board.promoteCount || 0, board.keepCount || 0) || PROMOTE_COUNT;
}
/** Première place de la zone de relégation (au-delà de la taille du groupe : personne ne descend). */
function firstDownRankOf(board: LeagueBoard): number {
  const size = board.rows.length;
  // null (ancien serveur, Perle) : tous ceux après la zone de montée descendent
  const demote = board.division <= 1 ? 0 : board.demoteCount === null ? size : (board.demoteCount ?? DEMOTE_COUNT);
  return demote > 0 ? Math.max(promoteLimitOf(board), size - demote) + 1 : size + 1;
}
function zoneOf(board: LeagueBoard, rank: number): 'up' | 'keep' | 'stay' | 'down' {
  if (rank <= promoteLimitOf(board)) return board.division === 5 ? 'keep' : 'up';
  return rank >= firstDownRankOf(board) ? 'down' : 'stay';
}

/** Raison lisible d'un échec de chargement de la ligue. */
function leagueErrorLabel(error: string): string {
  if (!error || /connexion Internet|fetch|network/i.test(error)) return 'Ligue : pas de connexion Internet, je réessaie dès que possible.';
  if (/HTTP 404/.test(error)) return 'Ligue pas encore disponible sur ce serveur (mise en ligne à faire).';
  if (/UNAUTHORIZED|TOKEN/i.test(error)) return 'Ligue : reconnecte-toi à ton compte pour voir ton classement.';
  if (/MISSING_SERVICE_ACCOUNT_KEY/.test(error)) return 'Ligue : serveur mal configuré (clé Firebase manquante).';
  return `Ligue momentanément indisponible (${error}). Je réessaie dans 2 minutes.`;
}

export const LeagueCard: React.FC<{ board: LeagueBoard | null; hasCourses?: boolean; offline: boolean; errorText?: string; onOpen: () => void }> = ({ board, hasCourses = true, offline, errorText = '', onOpen }) => {
  // Classe non admise dans la ligue (collège, ou classe pas encore indiquée). La licence y est.
  if (!hasCourses || board?.reason === 'no_courses') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 flex items-center gap-3">
        <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0"><Lock className="w-5 h-5 text-slate-500" /></span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Ligue pas encore ouverte pour ta classe</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">La ligue est ouverte de la Seconde à la Terminale, et en licence. Si c’est ton cas, choisis ta classe exacte dans Paramètres.</p>
        </div>
      </div>
    );
  }
  if (!board) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 text-sm font-bold text-slate-600 dark:text-slate-300">
        {offline ? leagueErrorLabel(errorText) : 'Je charge ta ligue…'}
      </div>
    );
  }
  const me = board.rows.find((r) => r.me);
  const size = board.rows.length;
  const zone = me ? zoneOf(board, me.rank) : null;
  const st = DIVISION_STYLES[board.division];
  return (
    <button type="button" onClick={onOpen} className="w-full text-left rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-3.5 sm:p-4 flex items-center gap-3 cursor-pointer hover:border-slate-300 dark:hover:border-slate-600">
      <DivisionBadge division={board.division} />
      <div className="min-w-0 flex-1">
        <p className={`text-[11px] font-semibold uppercase tracking-wider ${st.text}`}>Division {st.name}</p>
        <p className="text-base font-semibold text-slate-900 dark:text-white">
          {me ? `${ordinal(me.rank)} sur ${size}` : 'Classement en cours'} · <span className="tabular-nums">{board.weekXp} XP</span>
        </p>
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {zone === 'up' && <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Zone de montée ▲ · </span>}
          {zone === 'keep' && <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">Maintien en Perle ✓ · </span>}
          {zone === 'down' && <span className="text-rose-600 dark:text-rose-400 font-extrabold">Zone de relégation ▼ · </span>}
          Fin dans {timeLeftLabel(board.endsAt)}
        </p>
      </div>
      <span className="text-xs font-semibold text-blue-600 dark:text-blue-300 whitespace-nowrap">Classement ›</span>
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
    <div className={`rounded-xl border p-3 flex items-start gap-2 text-sm font-bold ${r.movement === 'up' ? 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/40 dark:text-emerald-200' : r.movement === 'down' ? 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/40 dark:text-rose-200' : 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-200'}`}>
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
    <div className="space-y-3 pb-24 duo:pb-2">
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
  <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900 p-3.5 space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
    <div className="space-y-1">
      <p className="font-extrabold text-slate-900 dark:text-white">Gagner des XP</p>
      <p>Mini-leçon réussie : de <b>+4</b> à <b>+12</b>, selon tes bonnes réponses du premier coup. Dès la 2e matière de la journée, tes mini-leçons comptent <b>double</b> ; dès la 3e, <b>triple</b>.</p>
      <p>Séance terminée : 25 min <b>+35</b> · 45 min <b>+50</b> · 75 min <b>+90</b> · 2 h <b>+140</b>. Chaque erreur dans les questions de la séance retire <b>1 XP</b>, rattrapage compris.</p>
      <p>Ta filière n’a pas encore de cours dans KONAN ? Tu gagnes tes XP en allant au bout de tes séances.</p>
      <p>Les XP du classement sont ceux de la semaine, vérifiés par KONAN : ils repartent de 0 chaque lundi.</p>
    </div>
    <div className="space-y-1">
      <p className="font-extrabold text-slate-900 dark:text-white">Zones du classement & Fin de semaine</p>
      <p>Groupes de 17 élèves au plus :</p>
      <ul className="space-y-1 pl-1">
        <li><b className="text-emerald-700 dark:text-emerald-400">Zone de montée (10 premiers)</b> : ils montent d’une division (ou restent en Perle). Leur numéro est en vert.</li>
        <li><b className="text-slate-700 dark:text-slate-200">Juste après (11e et 12e)</b> : ils restent dans leur division. Leur numéro est en gris.</li>
        <li><b className="text-rose-600 dark:text-rose-400">Zone de relégation (5 derniers)</b> : ils descendent d’une division à la fin de la semaine (sauf en Bronze). Leur numéro est en rouge.</li>
        <li>Le point vert sur une photo : l’élève est en ligne. Ta photo de profil est vue par tous les élèves après une vérification automatique ; sans photo, on voit tes initiales.</li>
      </ul>
    </div>
  </div>
);

export const LeagueView: React.FC<{ board: LeagueBoard; onOpenPlayer?: (konanId: string) => void; questSection?: React.ReactNode }> = ({ board, onOpenPlayer, questSection }) => {
  const size = board.rows.length;
  const [showRules, setShowRules] = React.useState(false);
  const shape = useScreenShape();
  const promoteLimit = promoteLimitOf(board);
  const firstDown = firstDownRankOf(board);
  const current = DIVISION_STYLES[board.division] || DIVISION_STYLES[1];
  const nextDivisionName = DIVISION_STYLES[board.division + 1]?.name;
  // Ta ligne : combien d'XP pour dépasser l'élève juste devant
  const meIndex = board.rows.findIndex((r) => r.me);
  const ahead = meIndex > 0 ? board.rows[meIndex - 1] : null;
  const gapToNext = ahead && meIndex >= 0 ? Math.max(1, ahead.xp - board.rows[meIndex].xp + 1) : 0;

  return (
    <div>
      {/* Ordinateur et téléphone couché (fondateur 2026-12-28) : le classement à gauche, la division à droite */}
      <div className="max-w-xl mx-auto space-y-4 duo:grid duo:max-w-none duo:grid-cols-[minmax(0,1fr)_minmax(290px,36%)] duo:grid-rows-[auto_1fr] duo:items-start flat:gap-x-3 duo:space-y-0 lg:gap-x-6">
        {/* Bloc principal sobre : titre + temps restant, rangée des trophées de division, puis classement */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900 duo:contents">
          <div className="duo:col-start-2 duo:row-start-1 duo:rounded-[22px] duo:border duo:border-slate-200 duo:bg-white duo:dark:border-white/10 duo:dark:bg-slate-900">
          {/* En-tête épuré façon Duolingo */}
          <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-2">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-[20px] sm:text-[22px] leading-tight font-semibold text-slate-900 dark:text-white">
                Division {current.name}
              </h1>
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 text-xs font-semibold tabular-nums"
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
                  className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors ${showRules ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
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
                      size={shape !== 'tall' ? (isCurrent ? 82 : 42) : isCurrent ? 'clamp(76px, 25vw, 104px)' : 'clamp(44px, 13vw, 64px)'}
                      active={isCurrent}
                    />
                  ) : (
                    <LockedDivisionSquare division={d} />
                  )}
                </div>
              );
            })}
          </div>

          </div>

          {/* Ligne fine de séparation façon Duolingo puis classement */}
          <ol className="border-t border-slate-200 dark:border-white/10 py-1 duo:col-start-1 duo:row-start-1 duo:row-end-3 duo:overflow-hidden duo:rounded-[22px] duo:border duo:bg-white duo:dark:bg-slate-900">
            {board.rows.map((row) => {
              const zone = zoneOf(board, row.rank);
              const lastUp = row.rank === Math.min(promoteLimit, size);
              // Bande « Zone de relégation » juste avant le premier élève qui descend
              const beforeDown = row.rank === firstDown - 1 && firstDown <= size;
              // Fond de profil porté (Événement Fêtes) : dessiné sur toute la ligne, texte en clair par-dessus
              const bg = isBackgroundId(row.background) ? row.background : null;
              return (
                <React.Fragment key={`${row.rank}-${row.name}`}>
                  {/* Pas d'overflow-hidden : les flammes d'un cadre peuvent dépasser un peu de la ligne (le fond se coupe tout seul) */}
                  <li data-contrast-skip={bg ? '' : undefined} className={`relative flex items-center gap-3 px-3.5 sm:px-4 py-2.5 ${bg ? 'keep-dark' : row.me ? 'bg-blue-50 dark:bg-blue-500/10' : ''}`}>
                    {bg && <LeagueRowBackdrop id={bg} />}
                    {bg && row.me && <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-2 border-sky-300" />}
                    {/* Toucher un élève ouvre sa fiche */}
                    {onOpenPlayer && row.konanId && (
                      <button type="button" onClick={() => onOpenPlayer(row.konanId!)} aria-label={`Voir le profil de ${row.name}`} className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500" />
                    )}
                    <span className="relative flex w-8 shrink-0 justify-center">
                      <span className={`text-[15px] font-semibold tabular-nums ${bg
                        ? (zone === 'down' ? 'text-red-300' : zone === 'stay' ? 'text-slate-200' : 'text-emerald-300')
                        : zone === 'down' ? 'text-red-700 dark:text-red-400' : zone === 'stay' ? 'text-slate-500 dark:text-slate-400' : 'text-emerald-700 dark:text-emerald-400'
                      }`} style={bg ? { textShadow: '0 1px 2px rgba(0,0,0,.8)' } : undefined}>{row.rank}</span>
                    </span>
                    <span className="relative shrink-0">
                      {/* Photo de profil vérifiée, vue par tous (fondateur 2026-12-15) ; sinon les initiales */}
                      {/* Avec le cadre porté (Événement Fêtes), vu par tous */}
                      <LeagueAvatar name={row.name} src={row.avatar} frame={row.frame} size={40} />
                      {row.online && (
                        <span aria-label="En ligne" title="En ligne" className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
                      )}
                    </span>
                    <span className="relative min-w-0 flex-1" style={bg ? { textShadow: '0 1px 3px rgba(0,0,0,.85)' } : undefined}>
                      {/* Le nom ENTIER, jamais « … » (fondateur 2026-12-22) : plus petit s'il le faut ; le titre porté à côté */}
                      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                        <FitText text={`${row.name}${row.me ? ' (moi)' : ''}`} max={15} className={`font-medium ${bg ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`} />
                        {isTitleId(row.title) && <ProfileTitleBadge titleId={row.title} small />}
                      </span>
                      <span className={`mt-0.5 block text-[12px] leading-snug ${bg ? 'text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {row.classLabel}{row.me && gapToNext ? `${row.classLabel ? ' · ' : ''}encore ${gapToNext} XP pour la ${ordinal(row.rank - 1)} place` : ''}
                      </span>
                    </span>
                    <span className={`relative shrink-0 text-[14px] font-semibold tabular-nums ${bg ? (row.me ? 'text-sky-200' : 'text-white') : row.me ? 'text-blue-600 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'}`} style={bg ? { textShadow: '0 1px 3px rgba(0,0,0,.85)' } : undefined}>
                      {row.xp} XP
                    </span>
                  </li>
                  {lastUp && (
                    <li aria-hidden="true" className="flex items-center justify-center gap-2 border-y border-slate-100 bg-slate-50 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-emerald-400">
                      <ArrowUp className="h-3.5 w-3.5" />{board.division === 5 ? 'Zone de maintien' : 'Zone de montée'}
                    </li>
                  )}
                  {beforeDown && (
                    <li aria-hidden="true" className={`flex items-center justify-center gap-2 ${lastUp ? 'border-b' : 'border-y'} border-slate-100 bg-slate-50 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-red-700 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-red-400`}>
                      <ArrowDown className="h-3.5 w-3.5" />Zone de relégation
                    </li>
                  )}
                </React.Fragment>
              );
            })}
            {!size && <li className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">Ton groupe se remplit : gagne des XP pour lancer le classement !</li>}
          </ol>
        </div>

        {/* Quête d'XP hebdomadaire en duo entre amis (placée sous le classement pour garder l'en-tête Duolingo épuré) */}
        <div className="space-y-4 duo:col-start-2 duo:row-start-2 duo:pt-4">
        {questSection}

        <p className="text-xs text-center text-slate-500 dark:text-slate-400 pb-4">
          Groupe de {size} élève{size > 1 ? 's' : ''} (17 au maximum). Les XP sont vérifiés par KONAN. Les XP du classement repartent de 0 chaque semaine (et donc dans ta nouvelle division) ; ton total est dans ton profil.
        </p>
        </div>
      </div>
    </div>
  );
};
