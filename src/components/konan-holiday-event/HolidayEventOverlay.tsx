import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { HolidayIntro } from './HolidayIntro';
import { HolidayProfSheet } from './HolidayProfSheet';
import { readProfAnswers } from './eventClassPosition';
import { Play, X } from 'lucide-react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { loadCurriculumFor } from '../../lib/curriculum/curriculumRegistry';
import { buildAllSubjectCards } from '../../lib/curriculum/mastery';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { claimHolidayMusic, raceSfx, releaseHolidayMusic, setHolidayMusicLevel, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { AvatarFrameWrapper } from './AvatarFrameWrapper';
import { categoryOfSubject, formatKonanCoins, HOLIDAY_END_YMD, type HolidayView } from './eventConfig';
import { holidayTheme } from './eventDateTheme';
import { formatClock, holidayErrorText, remainingMs, writePreviewDay, type HolidayApi } from './eventState';
import { BigHeart, CoinBurst, CoinIcon, FestiveKonan, Garland, GarlandSide, HOLIDAY_CSS, HolidayParticles, Lantern } from './HolidayDecor';
import { HolidayLoginRewards } from './HolidayLoginRewards';
import { HolidayQuestsPanel } from './HolidayQuestsPanel';
import { HolidayQuizSession, type HolidayPoolItem } from './HolidayQuizSession';
import { HolidayShopPanel } from './HolidayShopPanel';
import type { NoticeTone } from '../../lib/notice';

export interface HolidayEventOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  api: HolidayApi;
  userId: string;
  grade: CurriculumGradeLevel | null;
  studentName: string;
  photoSrc?: string;
  /** Sélecteur de date simulée (admin seulement ; le serveur le refuse aux autres comptes). */
  allowDatePreview?: boolean;
  onToast?: (msg: string, tone?: NoticeTone) => void;
  /** Aperçu local seulement (voir HolidayQuizSession). */
  previewQuestions?: () => Promise<HolidayPoolItem[]>;
}

function daysLeft(day: string): number {
  const a = Date.UTC(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10));
  const b = Date.UTC(+HOLIDAY_END_YMD.slice(0, 4), +HOLIDAY_END_YMD.slice(5, 7) - 1, +HOLIDAY_END_YMD.slice(8, 10));
  return Math.max(0, Math.round((b - a) / 86400000) + 1);
}

/** Chemin des lanternes : chaque « Défi du jour » réussi allume une lanterne ; au bout, le cadre Noël animé et le titre « Lumière des Fêtes ». */
const LanternPath: React.FC<{ view: HolidayView; api: HolidayApi; studentName: string; photoSrc?: string; onToast?: (m: string, tone?: NoticeTone) => void }> = ({
  view, api, studentName, photoSrc, onToast,
}) => {
  const [burst, setBurst] = useState(false);
  const lit = view.lanterns.length;
  const goal = view.lanternsForFrame;
  const todayLit = view.lanterns.includes(view.day);
  const canClaim = lit >= goal && !view.pathClaimed;

  const claim = async () => {
    unlockRaceAudio();
    const r = await api.claimPath();
    if (r.ok) { raceSfx.win(); setBurst(true); setTimeout(() => setBurst(false), 1600); onToast?.('Cadre « Noël animé » et titre « Lumière des Fêtes » gagnés et portés sur ton profil !', 'done'); }
    else onToast?.(holidayErrorText(r.error || ''), 'info');
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">Chemin des lanternes</h3>
        <span className="text-sm font-black tabular-nums text-amber-600 dark:text-amber-300">{Math.min(lit, goal)}/{goal}</span>
      </div>
      <p className="m-0 mt-0.5 text-[13px] text-slate-600 dark:text-slate-300">
        {view.pathClaimed
          ? 'Chemin terminé : le cadre Noël animé et le titre « Lumière des Fêtes » sont à toi pour toujours.'
          : todayLit
            ? 'Lanterne du jour allumée. Reviens demain pour la suivante !'
            : 'Réussis le Défi du jour (20 bonnes réponses) pour allumer la lanterne d’aujourd’hui. Au bout : un cadre et un titre de profil exclusifs.'}
      </p>

      <div className="relative mt-4 flex items-end justify-between">
        <div className="absolute left-3 right-12 top-1/2 border-t-[3px] border-dotted border-slate-300 dark:border-white/15" />
        {Array.from({ length: goal }, (_, i) => (
          <span key={i} className="relative z-10 flex flex-col items-center">
            <Lantern lit={i < lit} today={i === lit && !todayLit} size={26} />
          </span>
        ))}
        <span className="relative z-10 ml-1 flex flex-col items-center">
          <span className={view.pathClaimed ? '' : canClaim ? 'khe-glow inline-block' : 'opacity-80 grayscale-[.6]'}>
            <AvatarFrameWrapper frameId="frame_christmas" size={34}>
              <ProfilePhoto name={studentName} src={photoSrc} size={34} />
            </AvatarFrameWrapper>
          </span>
        </span>
      </div>

      {canClaim && (
        <button type="button" onClick={claim} className="khe-pop mt-4 w-full rounded-2xl bg-rose-500 py-3 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#9F1239] active:translate-y-1 active:shadow-none cursor-pointer">
          Récupérer mes récompenses
        </button>
      )}
      {burst && <CoinBurst amount={0} label="Récompenses gagnées !" />}
    </section>
  );
};

export const HolidayEventOverlay: React.FC<HolidayEventOverlayProps> = ({
  isOpen, onClose, api, userId, grade, studentName, photoSrc, allowDatePreview = false, onToast, previewQuestions,
}) => {
  const [inGame, setInGame] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [cats, setCats] = useState<{ maths: boolean; pc: boolean }>({ maths: true, pc: true });
  const [coursesReady, setCoursesReady] = useState(false);

  // La chanson des Fêtes « Les lumières de KONAN » tant que l'événement est ouvert (elle passe devant le
  // remix de l'accueil, qui reprend à la fermeture) ; plus douce pendant une partie. L'arrière-plan et le
  // son coupé sont gérés par raceSounds.
  useEffect(() => {
    if (!isOpen) return;
    // Fondateur 2026-12-22 : « c'est trop élevé, ça doit être un peu plus bas » → environ moitié moins fort
    claimHolidayMusic('event', 'song', { priority: 2, level: 0.8 });
    return () => releaseHolidayMusic('event');
  }, [isOpen]);
  useEffect(() => { setHolidayMusicLevel('event', inGame ? 0.4 : 0.8); }, [inGame]);

  // Première entrée sur ce téléphone : « KONAN présente… Les Fêtes KONAN », puis le rideau de guirlandes
  const introKey = `konan_holiday_intro_v1:${userId}`;
  const [intro, setIntro] = useState(false);
  useLayoutEffect(() => {
    if (!isOpen) { setIntro(false); return; }
    try { setIntro(!localStorage.getItem(introKey)); } catch { setIntro(false); }
  }, [isOpen, introKey]);
  const endIntro = useCallback(() => {
    try { localStorage.setItem(introKey, '1'); } catch { /* stockage indisponible : l'intro reviendra */ }
    setIntro(false);
  }, [introKey]);

  useEffect(() => {
    if (!isOpen) { setInGame(false); return; }
    void api.refresh();
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Sans Internet : l'Événement est tenu par le serveur (pièces, vies) → message clair au lieu d'un
  // chargement sans fin, et rechargement tout seul quand la connexion revient.
  const [online, setOnline] = useState(() => typeof navigator === 'undefined' || navigator.onLine !== false);
  useEffect(() => {
    if (!isOpen) return;
    const up = () => { setOnline(true); void api.refresh(); };
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);
  // Forfait épuisé, réseau coupé sans que le téléphone le sache : rien après 8 s = même message
  const hasView = Boolean(api.view);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!isOpen || hasView) { setSlow(false); return; }
    const t = window.setTimeout(() => setSlow(true), 8000);
    return () => window.clearTimeout(t);
  }, [isOpen, hasView, online]);

  // Quêtes Maths / Physique-Chimie montrées seulement si l'élève a ces matières
  useEffect(() => {
    if (!isOpen || !grade) return;
    let alive = true;
    loadCurriculumFor(grade).then(() => {
      if (!alive) return;
      const ids = buildAllSubjectCards(userId, grade).map((c) => categoryOfSubject(c.subjectId));
      setCats({ maths: ids.includes('maths'), pc: ids.includes('pc') });
      setCoursesReady(true);
    }).catch(() => {});
    return () => { alive = false; };
  }, [isOpen, grade, userId]);

  // « Jusqu'où ton prof est arrivé ? » : une fois avant la 1re partie ('play'), puis à la demande ('update')
  const [profSheet, setProfSheet] = useState<null | 'play' | 'update'>(null);
  const startGame = () => {
    unlockRaceAudio();
    if (grade && coursesReady && !readProfAnswers(userId).asked) { setProfSheet('play'); return; }
    raceSfx.go();
    setInGame(true);
  };

  // Fermer avec le bouton retour du téléphone
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const view = api.view;
  const introNode = intro ? <HolidayIntro onDone={endIntro} /> : null;
  const theme = holidayTheme(view?.phase || 'winter_holiday');
  const nextHeart = view ? remainingMs(view.nextHeartMs, api.receivedAt, now) : 0;

  const goShop = () => {
    setInGame(false);
    setTimeout(() => document.getElementById('holiday-shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  return (
    <div className="fixed inset-0 z-[92] overflow-y-auto overscroll-contain" role="dialog" aria-modal="true" aria-label="Événement Fêtes KONAN">
      <style>{HOLIDAY_CSS}</style>
      {introNode}
      {profSheet && grade && (
        <HolidayProfSheet
          userId={userId}
          grade={grade}
          onDone={() => {
            const play = profSheet === 'play';
            setProfSheet(null);
            if (play) { raceSfx.go(); setInGame(true); } else onToast?.('C’est noté : tes questions suivent ton prof.');
          }}
          onClose={() => setProfSheet(null)}
        />
      )}
      <div className="pointer-events-none fixed inset-0" style={{ background: theme.bgLight }} />
      <div className="pointer-events-none fixed inset-0 hidden dark:block" style={{ background: theme.bgDark }} />
      <div className="pointer-events-none fixed inset-0"><HolidayParticles kind={theme.particles} /></div>
      {theme.particles === 'confetti' && <div className="pointer-events-none fixed inset-0 opacity-60"><HolidayParticles kind="snow" /></div>}
      {/* Guirlandes lumineuses autour de l'écran */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[1] pt-[env(safe-area-inset-top)]"><Garland /></div>
      <GarlandSide side="left" />
      <GarlandSide side="right" />

      <div className="relative z-[2] mx-auto max-w-xl px-4 pb-16 pt-[max(2.1rem,calc(env(safe-area-inset-top)+1.6rem))]">
        {!view ? (
          <div className="flex min-h-[80vh] flex-col items-center justify-center gap-3">
            <FestiveKonan pose="wave" size={120} />
            {online && !slow ? (
              <p className="m-0 text-sm font-bold text-slate-600 dark:text-slate-300">Chargement de l’événement…</p>
            ) : (
              <div className="max-w-xs text-center">
                <p className="m-0 text-base font-black text-slate-900 dark:text-white">L’Événement a besoin d’Internet</p>
                <p className="m-0 mt-1 text-sm text-slate-600 dark:text-slate-300">Tes pièces et tes vies sont gardées en ligne. Tes cours déjà ouverts, eux, marchent sans connexion. L’Événement s’ouvrira tout seul dès que tu seras connecté.</p>
                <button type="button" onClick={() => { setSlow(false); void api.refresh(); }} className="mt-3 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-black text-white shadow-[0_3px_0_#1E40AF] cursor-pointer">Réessayer</button>
              </div>
            )}
            <button type="button" onClick={onClose} className="mt-2 text-sm font-bold text-blue-600 underline dark:text-blue-300 cursor-pointer">Fermer</button>
          </div>
        ) : inGame && view.active ? (
          <HolidayQuizSession userId={userId} grade={grade} api={api} onExit={() => setInGame(false)} onOpenShop={goShop} loadQuestions={previewQuestions} />
        ) : (
          <>
            {/* Barre du haut : fermer, pièces, vies */}
            <div className="sticky top-0 z-20 -mx-4 flex items-center gap-2 px-4 py-2">
              <button type="button" onClick={onClose} aria-label="Fermer l’événement" className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-200 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
              <div className="flex-1" />
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-black tabular-nums text-amber-700 shadow-sm dark:bg-slate-800 dark:text-amber-200">
                <CoinIcon size={18} /> {view.gold}
              </span>
              {view.active && <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-black tabular-nums text-rose-600 shadow-sm dark:bg-slate-800 dark:text-rose-300">
                <BigHeart full={view.hearts > 0} size={20} /> {view.hearts}
                {view.hearts < view.maxHearts && <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">+1 dans {formatClock(nextHeart)}</span>}
              </span>}
            </div>

            {/* En-tête : KONAN en tenue de fête */}
            <div className="mt-1 flex items-end gap-2">
              <FestiveKonan pose={theme.phase === 'new_year' ? 'jump' : 'wave'} size={112} />
              <div className="mb-6 min-w-0 flex-1">
                <span className="keep-dark inline-block rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-white" style={{ background: theme.accent }}>
                  {theme.badge}
                </span>
                <h1 className="m-0 mt-1.5 text-[26px] font-black leading-tight text-slate-900 dark:text-white">{theme.title}</h1>
                <div className="relative mt-2 rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[13.5px] font-semibold leading-snug text-slate-700 shadow-sm dark:bg-white/10 dark:text-slate-100">
                  {theme.greeting}
                </div>
              </div>
            </div>

            {!view.active ? (
              <section className="mt-4 rounded-3xl border border-slate-200 bg-white/90 p-5 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
                <p className="m-0 text-base font-black text-slate-900 dark:text-white">L’événement Fêtes s’est terminé le 5 janvier 2027.</p>
                <p className="m-0 mt-1 text-sm text-slate-600 dark:text-slate-300">Tes Pièces KONAN ({formatKonanCoins(view.gold)}) et tes cadres, titres et fonds restent à toi.</p>
                {view.frames.owned.length > 0 && (
                  <div className="mt-4 text-left"><HolidayShopPanel view={view} api={api} now={now} studentName={studentName} photoSrc={photoSrc} onToast={onToast} framesOnly /></div>
                )}
              </section>
            ) : (
              <div className="mt-3 space-y-4">
                {/* Bouton principal : une partie de 10 questions */}
                <section className="keep-dark rounded-3xl p-4 text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${theme.accent} 0%, #1E3A8A 100%)` }}>
                  <p className="m-0 text-xs font-black uppercase tracking-wider text-white/80">Fin dans {daysLeft(view.day)} jour{daysLeft(view.day) > 1 ? 's' : ''}</p>
                  <h2 className="m-0 mt-1 text-xl font-black">Partie de 10 questions</h2>
                  <p className="m-0 mt-1 text-[13.5px] leading-snug text-white/85">Des questions au hasard sur tes leçons déjà vues. Aucune nouvelle leçon.</p>
                  {view.hearts > 0 ? (
                    <button
                      type="button"
                      onClick={startGame}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-[16px] font-black uppercase tracking-wide text-blue-700 shadow-[0_4px_0_rgba(0,0,0,0.25)] active:translate-y-1 active:shadow-none cursor-pointer"
                    >
                      <Play className="h-5 w-5 fill-current" /> Jouer
                    </button>
                  ) : (
                    <div className="mt-4 rounded-2xl bg-black/20 p-3 text-center">
                      <p className="m-0 text-sm font-bold">Plus de vies. Prochaine vie dans <span className="tabular-nums">{formatClock(nextHeart)}</span>.</p>
                      <p className="m-0 mt-0.5 text-xs text-white/80">Tes cours et la calculatrice restent ouverts. 5/5 demain.</p>
                      <button type="button" onClick={goShop} className="mt-2.5 w-full rounded-xl bg-amber-400 py-2.5 text-sm font-black uppercase text-slate-950 shadow-[0_3px_0_#B45309] cursor-pointer">Recharger</button>
                    </div>
                  )}
                  {grade && coursesReady && (
                    <button type="button" onClick={() => setProfSheet('update')} className="mt-3 w-full text-center text-[13px] font-bold text-white/90 underline underline-offset-2 cursor-pointer">
                      Ton prof a avancé ? Dis-nous où il en est
                    </button>
                  )}
                </section>

                <LanternPath view={view} api={api} studentName={studentName} photoSrc={photoSrc} onToast={onToast} />
                <HolidayLoginRewards view={view} api={api} onToast={onToast} />
                <HolidayQuestsPanel view={view} api={api} hasCategory={(c) => cats[c]} onToast={onToast} />
                <HolidayShopPanel view={view} api={api} now={now} studentName={studentName} photoSrc={photoSrc} onToast={onToast} />
              </div>
            )}

            {allowDatePreview && (
              <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 p-2.5 dark:border-white/15">
                <span className="mr-1 text-[10px] font-black uppercase tracking-wider text-slate-500">Admin · date simulée</span>
                {([[null, 'Réelle'], ['2026-12-22', '22/12'], ['2026-12-25', '25/12'], ['2026-12-31', '31/12'], ['2027-01-01', '01/01'], ['2027-01-06', '06/01']] as const).map(([d, label]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => writePreviewDay(d)}
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-bold cursor-pointer ${
                      (api.previewDay || null) === d ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900' : 'border-slate-300 text-slate-600 dark:border-white/20 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
