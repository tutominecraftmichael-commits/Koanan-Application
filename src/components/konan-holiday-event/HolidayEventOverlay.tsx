import React, { useEffect, useMemo, useState } from 'react';
import {
  Coins,
  Gift,
  Heart,
  Play,
  Shield,
  ShoppingBag,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import {
  formatKonanCoins,
  MAX_HOLIDAY_HEARTS,
  type HolidayShopItemId,
  type ProfileFrameId,
} from './eventConfig';
import {
  getEffectiveHolidayYmd,
  getHolidayPreviewOverride,
  getHolidayThemeConfig,
  setHolidayPreviewOverride,
} from './eventDateTheme';
import {
  applyHolidayAnswer,
  canClaimTodayLoginReward,
  claimHolidayQuest,
  claimTodayLoginReward,
  equipHolidayFrame,
  getActiveHolidayQuests,
  isXpBoostActive,
  msRemainingXpBoost,
  msUntilNextHeart,
  purchaseHolidayItem,
  readHolidayState,
  syncHolidayHearts,
  writeHolidayState,
  type HolidayEventState,
} from './eventState';
import { HolidayLoginRewards } from './HolidayLoginRewards';
import { HolidayQuestsPanel } from './HolidayQuestsPanel';
import { HolidayQuizSession } from './HolidayQuizSession';
import { HolidayShopPanel } from './HolidayShopPanel';

export interface HolidayEventOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  grade: CurriculumGradeLevel | null;
  studentName: string;
  photoSrc?: string;
  coins: number;
  onCoinsChanged: (nextCoins: number) => void;
  /** Affiche le sélecteur discret de date de test (dev / admin). */
  allowDatePreview?: boolean;
  onToast?: (msg: string) => void;
}

type EventTab = 'play' | 'login' | 'quests' | 'shop';

function formatCountdown(ms: number): string {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Particules légères 60 fps (flocons de neige ou confettis dorés/bleus), respecte prefers-reduced-motion. */
const HolidayParticles: React.FC<{ kind: 'snow' | 'confetti' | 'none' }> = ({ kind }) => {
  const items = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 96}%`,
        delay: `${(i * 0.55) % 6}s`,
        duration: `${6 + (i % 5) * 1.4}s`,
        size: kind === 'confetti' ? 6 + (i % 4) : 4 + (i % 4),
        color: i % 2 === 0 ? '#FCD34D' : '#38BDF8',
      })),
    [kind],
  );

  if (kind === 'none') return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes konan-fall {
          0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.75; }
          90% { opacity: 0.65; }
          100% { transform: translate3d(12px, 105vh, 0) rotate(220deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .konan-holiday-particle { display: none !important; }
        }
      `}</style>
      {items.map((p) => (
        <span
          key={p.id}
          className="konan-holiday-particle absolute top-0"
          style={{
            left: p.left,
            width: p.size,
            height: kind === 'confetti' ? p.size * 1.6 : p.size,
            borderRadius: kind === 'confetti' ? 2 : 9999,
            backgroundColor: kind === 'confetti' ? p.color : 'rgba(255,255,255,0.75)',
            animation: `konan-fall ${p.duration} linear ${p.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
};

export const HolidayEventOverlay: React.FC<HolidayEventOverlayProps> = ({
  isOpen,
  onClose,
  userId,
  grade,
  studentName,
  photoSrc,
  coins,
  onCoinsChanged,
  allowDatePreview = false,
  onToast,
}) => {
  const [tab, setTab] = useState<EventTab>('play');
  const [inQuiz, setInQuiz] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [previewYmd, setPreviewYmd] = useState<string | null>(() => getHolidayPreviewOverride());
  const effectiveYmd = previewYmd || getEffectiveHolidayYmd(new Date(nowMs));
  const theme = useMemo(() => getHolidayThemeConfig(effectiveYmd), [effectiveYmd]);

  const [state, setState] = useState<HolidayEventState>(() => readHolidayState(userId, Date.now(), effectiveYmd));

  // Recharge / timers en direct toutes les secondes tant que la fenêtre est ouverte
  useEffect(() => {
    if (!isOpen) return;
    const tick = () => {
      const now = Date.now();
      setNowMs(now);
      setState((prev) => {
        const synced = syncHolidayHearts(prev, now, effectiveYmd);
        if (synced !== prev) writeHolidayState(userId, synced);
        return synced;
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, userId, effectiveYmd]);

  if (!isOpen) return null;

  const persist = (next: HolidayEventState) => {
    setState(next);
    writeHolidayState(userId, next);
  };

  const nextHeartMs = msUntilNextHeart(state, nowMs);
  const nextHeartText = nextHeartMs > 0 ? formatCountdown(nextHeartMs) : '';
  const boostActive = isXpBoostActive(state, nowMs);
  const boostText = boostActive ? formatCountdown(msRemainingXpBoost(state, nowMs)) : '';
  const loginClaimable = canClaimTodayLoginReward(state, effectiveYmd);
  const activeQuests = getActiveHolidayQuests(effectiveYmd);
  const claimableQuestsCount = activeQuests.filter(
    (q) => (state.questProgress[q.id] || 0) >= q.target && !state.questClaimed.includes(q.id),
  ).length;

  const handleAnswer = (subjectId: string, isCorrect: boolean) => {
    const res = applyHolidayAnswer(state, { subjectId, isCorrect, nowMs: Date.now(), todayYmd: effectiveYmd });
    persist(res.nextState);
    return { shieldConsumed: res.shieldConsumed, progressedCount: res.progressedQuestIds.length };
  };

  const handleClaimLogin = () => {
    const res = claimTodayLoginReward(state, effectiveYmd);
    if (!res.ok) return;
    persist(res.nextState);
    onCoinsChanged(coins + res.coinsAwarded);
    onToast?.(`Jour ${res.day} réclamé : +${formatKonanCoins(res.coinsAwarded)} !`);
  };

  const handleClaimQuest = (questId: string) => {
    const res = claimHolidayQuest(state, questId, effectiveYmd);
    if (!res.ok) return;
    persist(res.nextState);
    onCoinsChanged(coins + res.coinsAwarded);
    onToast?.(`Quête validée : +${formatKonanCoins(res.coinsAwarded)} !`);
  };

  const handleBuy = (itemId: HolidayShopItemId) => {
    const res = purchaseHolidayItem(state, itemId, coins, Date.now(), effectiveYmd);
    if (!res.ok) {
      if (res.reason) onToast?.(res.reason);
      return;
    }
    persist(res.nextState);
    onCoinsChanged(res.nextCoins);
    onToast?.('Achat effectué !');
  };

  const handleEquipFrame = (frameId: ProfileFrameId | null) => {
    const next = equipHolidayFrame(state, frameId);
    persist(next);
    onToast?.(frameId ? 'Encadrement équipé sur ton profil !' : 'Encadrement retiré.');
  };

  const switchPreviewDate = (ymd: string | null) => {
    setHolidayPreviewOverride(ymd);
    setPreviewYmd(ymd);
  };

  return (
    <div
      className="fixed inset-0 z-[92] bg-[#091224] text-white overflow-y-auto"
      style={{ minHeight: '100dvh', paddingBottom: 'env(safe-area-inset-bottom)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Événement Fêtes KONAN"
    >
      <HolidayParticles kind={theme.particles} />

      <div className="relative z-10 max-w-xl mx-auto px-4 pb-16 pt-[max(1rem,env(safe-area-inset-top))] space-y-4">
        {/* En-tête festif adaptatif selon la date */}
        <div
          style={{ backgroundColor: theme.headerBg, borderColor: theme.headerBorder }}
          className="rounded-3xl border p-4 space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] ${theme.accentClass}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{theme.badgeLabel}</span>
              </span>
              <h2 className="m-0 text-lg sm:text-xl font-black text-white leading-tight">
                {theme.phase === 'christmas'
                  ? 'Joyeux Noël sur KONAN'
                  : theme.phase === 'new_year'
                    ? 'Bonne année 2027'
                    : theme.phase === 'post_event'
                      ? 'Événement Fêtes terminé'
                      : 'Événement Fêtes KONAN'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’événement"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {theme.greeting && (
            <p className="m-0 text-xs sm:text-[13px] text-slate-200 leading-relaxed">{theme.greeting}</p>
          )}

          {/* Barre Pièces KONAN + 5 vies + boucliers + boost */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-amber-400/35 text-amber-200 text-xs font-black tabular-nums">
              <Coins className="w-3.5 h-3.5 text-amber-300" />
              <span>{formatKonanCoins(coins)}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-rose-400/35 text-rose-200 text-xs font-extrabold tabular-nums">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              <span>{state.hearts}/{MAX_HOLIDAY_HEARTS}</span>
              {nextHeartText && <span className="text-[10.5px] text-slate-300">(+1 dans {nextHeartText})</span>}
            </span>

            {state.questShields > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-200 text-xs font-extrabold">
                <Shield className="w-3.5 h-3.5" /> {state.questShields}
              </span>
            )}

            {boostActive && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-extrabold tabular-nums">
                <Zap className="w-3.5 h-3.5" /> ×2 XP {boostText}
              </span>
            )}
          </div>

          {/* Sélecteur discret de simulation de date (dev / admin uniquement) */}
          {allowDatePreview && (
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Aperçu date :</span>
              {([
                [null, 'Réelle'],
                ['2026-12-21', '21/12'],
                ['2026-12-25', '25/12 Noël'],
                ['2027-01-01', '01/01 An'],
                ['2027-01-05', '05/01 Fin'],
              ] as const).map(([val, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => switchPreviewDate(val)}
                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold cursor-pointer border ${
                    previewYmd === val
                      ? 'bg-white text-slate-950 border-white'
                      : 'bg-black/25 text-slate-300 border-white/15'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cas post_event simulé */}
        {!theme.isActive ? (
          <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-6 text-center space-y-3">
            <p className="m-0 text-base font-extrabold text-white">L’Événement Fêtes s’est terminé le 4 janvier 2027.</p>
            <p className="m-0 text-xs text-slate-300">
              Tes Pièces KONAN et les encadrements de profil que tu as achetés restent définitivement dans ton profil.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs font-black cursor-pointer"
            >
              Retour à KONAN
            </button>
          </div>
        ) : (
          <>
            {/* Navigation par onglets (masquée pendant un quiz en cours) */}
            {!inQuiz && (
              <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-slate-900/80 border border-white/10">
                {([
                  ['play', 'Jouer', Play, 0],
                  ['login', 'J1–J7', Gift, loginClaimable ? 1 : 0],
                  ['quests', 'Quêtes', Target, claimableQuestsCount],
                  ['shop', 'Boutique', ShoppingBag, 0],
                ] as const).map(([id, label, Icon, badge]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`relative py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      tab === id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{label}</span>
                    {badge > 0 && (
                      <span className="w-2 h-2 rounded-full bg-amber-400" aria-label="Récompense disponible" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Onglet Jouer / Session Quiz */}
            {inQuiz ? (
              <HolidayQuizSession
                userId={userId}
                grade={grade}
                state={state}
                nextHeartText={nextHeartText}
                onAnswer={handleAnswer}
                onOpenShop={() => { setInQuiz(false); setTab('shop'); }}
                onExit={() => setInQuiz(false)}
              />
            ) : tab === 'play' ? (
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-900/80 border border-white/12 p-5 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="m-0 text-base font-black text-white">Questions aléatoires sur tes chapitres déjà vus</h3>
                    <p className="m-0 text-xs text-slate-300 leading-relaxed">
                      Aucune nouvelle leçon imposée : révise léger avec des questions tirées au hasard dans tes cours déjà étudiés, avance tes quêtes sans remise à zéro et gagne des Pièces KONAN.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setInQuiz(true)}
                    className="w-full py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-black inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Lancer des questions</span>
                  </button>

                  {loginClaimable && (
                    <button
                      type="button"
                      onClick={() => setTab('login')}
                      className="w-full py-2.5 rounded-full bg-amber-400/15 border border-amber-400/45 text-amber-200 hover:bg-amber-400/25 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Gift className="w-4 h-4" />
                      <span>Récompense de connexion du jour disponible !</span>
                    </button>
                  )}
                </div>

                <HolidayQuestsPanel state={state} todayYmd={effectiveYmd} onClaimQuest={handleClaimQuest} />
              </div>
            ) : tab === 'login' ? (
              <HolidayLoginRewards state={state} todayYmd={effectiveYmd} onClaimToday={handleClaimLogin} />
            ) : tab === 'quests' ? (
              <HolidayQuestsPanel state={state} todayYmd={effectiveYmd} onClaimQuest={handleClaimQuest} />
            ) : (
              <HolidayShopPanel
                state={state}
                coins={coins}
                nowMs={nowMs}
                studentName={studentName}
                photoSrc={photoSrc}
                onBuy={handleBuy}
                onEquipFrame={handleEquipFrame}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
