/**
 * COURSE AUX QUESTIONS (mini-jeu, 2026-12-03) — reprise fidèle de la maquette validée par le fondateur.
 *
 * Course de 15 cases contre un autre élève : bonne réponse = le pion avance d'une case, erreur = il recule.
 * Le premier à l'arrivée gagne (+5 XP, +5 pièces ; 5 victoires récompensées par jour). Une partie = 5 charges ⚡
 * (Pro et Plus : illimité). Questions : celles des leçons que l'élève a déjà faites (comme XP à gogo).
 * Étape 1 : l'adversaire est le « fantôme » d'une vraie partie gagnée par un autre élève, rejouée telle quelle,
 * ou l'entraînement KONAN (annoncé comme tel). Le serveur arbitre : il rejoue la course et verse les récompenses.
 */
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Flame, Globe, Lock, Users, Volume2, VolumeX, X, Zap } from 'lucide-react';
import type { GamificationState } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { AvatarConfig } from '../../lib/avatar/avatarCatalog';
import { defaultAvatarForSeed } from '../../lib/avatar/avatarCatalog';
import { AvatarV2 } from '../avatar/AvatarV2';
import { KonanMascot } from '../../components/common/KonanMascot';
import { MathRenderer } from '../../components/common/MathRenderer';
import { getCurriculumChapters, isCurriculumLoadedFor, loadCurriculumFor, normalizeGradeForLookup } from '../../lib/curriculum/curriculumRegistry';
import { getChapterSubCategory, getStudentProgressMap } from '../../lib/curriculum/studentProgressService';
import { shuffleExerciseOptions } from '../../lib/curriculum/optionShuffle';
import { buildExerciseSeries, studiedChapters, unlockedSubjects, type SeriesQuestion } from '../../lib/gamification/exerciseSeriesPool';
import { ENERGY_COST, ENERGY_MAX, ENERGY_UNIT_MS, energyNow, hasUnlimitedEnergy } from '../../lib/gamification/gamification';
import {
  duelFinishApi, duelInviteApi, duelInviteCancelApi, duelInviteRespondApi, duelInviteStatusApi, duelLiveStateApi, duelPlayApi, duelReactApi,
  duelSearchApi, duelSearchCancelApi, duelStartApi, duelStatsApi, fetchFriends,
  type DuelFinishResult, type DuelInvite, type DuelLiveView, type DuelStartResult, type FriendCard,
} from '../../services/friendsApi';
import {
  intensifyRaceMusic, isRaceMuted, raceSfx, setRaceMuted, startRaceMusic, stopRaceMusic, unlockRaceAudio,
} from '../../lib/sound/raceSounds';

const CELLS = 15;
const THUMB = '/mini-games/course-aux-questions.jpg';

export interface CourseAuxQuestionsViewProps {
  userId: string;
  gradeLevel: CurriculumGradeLevel | null;
  gamification?: GamificationState;
  planTier?: string;
  playerName: string;
  playerClass: string;
  avatarConfig: AvatarConfig | null;
  avatarSeed: string;
  /** Dépense les 5 charges dans l'appli (le serveur les a déjà retirées de son côté). */
  onSpend: () => boolean;
  /** Fin de partie vérifiée par le serveur : récompenses réellement versées. */
  onFinished: (r: { won: boolean; xp: number; coins: number; gold: number | null }) => void;
  onBack: () => void;
  onUpgrade: () => void;
}

type Screen = 'home' | 'search' | 'friends' | 'invite' | 'vs' | 'race' | 'results';
/** Adversaire affiché : élève en direct, fantôme d'une vraie partie, ou entraînement KONAN. */
interface Opp { kind: 'live' | 'ghost' | 'training'; name: string; classLabel: string; avatarConfig: AvatarConfig | null; playedAt: number | null }
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Question de course : QCM, ou « Vrai ou faux » (une réponse proposée, juste ou fausse). */
type RaceQ = SeriesQuestion & { tf?: { proposed: string; truth: boolean } };
/** Longueur « lue » d'un texte (sans le balisage des formules). */
const plainLen = (s?: string) => String(s || '').replace(/\$+/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}^_\\]/g, '').replace(/\s+/g, ' ').trim().length;
const questionSize = (q: SeriesQuestion) => plainLen(q.exercise.prompt) + Math.max(0, ...(q.exercise.options || []).map(plainLen)) * 2;
/** Assez courte pour une course : énoncé ≤ 110 caractères, chaque réponse ≤ 42, pas de schéma ni de code. */
const isShortQuestion = (q: SeriesQuestion) => !q.exercise.visualSchema && !q.exercise.codeSnippet
  && plainLen(q.exercise.prompt) <= 110 && (q.exercise.options || []).length >= 2 && (q.exercise.options || []).every((o) => plainLen(o) <= 42);
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const vibrate = (p: number | number[]) => { try { navigator.vibrate?.(p); } catch { /* facultatif */ } };
const fmtWait = (ms: number) => { const m = Math.max(1, Math.ceil(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
function playedAgo(ms: number | null): string {
  if (!ms) return '';
  const min = Math.max(1, Math.round((Date.now() - ms) / 60000));
  if (min < 60) return `il y a ${min} min`;
  const h = Math.round(min / 60);
  return h < 24 ? `il y a ${h} h` : `il y a ${Math.round(h / 24)} j`;
}

/* ------------------------------------------------------------------ Visuels */
const CSS = `
@keyframes cqEnter { from { opacity: 0; transform: translateY(14px) scale(.98); } }
@keyframes cqPing { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(1.9); opacity: 0; } }
@keyframes cqInL { from { transform: translateX(-160%); } } @keyframes cqInR { from { transform: translateX(160%); } }
@keyframes cqSlam { from { transform: translate(-50%, -50%) scale(3.2); opacity: 0; } }
@keyframes cqShake { 20% { transform: translate(-6px, 3px); } 40% { transform: translate(5px, -4px); } 60% { transform: translate(-4px, 2px); } 80% { transform: translate(3px, -2px); } }
@keyframes cqPop { 0% { transform: scale(2.4); opacity: 0; } 30% { transform: scale(1); opacity: 1; } 80% { opacity: 1; } 100% { transform: scale(.7); opacity: 0; } }
@keyframes cqBlink { 50% { opacity: 0; } }
@keyframes cqJump { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-24px) scale(1.05); } }
@keyframes cqSad { 25% { transform: rotate(-7deg) translateY(4px); } 75% { transform: rotate(7deg) translateY(4px); } }
@keyframes cqSpin { to { transform: rotate(360deg); } }
@keyframes cqDrop { from { transform: translate(-50%, -60px); } }
@keyframes cqQin { from { opacity: 0; transform: translateX(40px); } }
@keyframes cqOshake { 20%, 60% { transform: translateX(-7px); } 40%, 80% { transform: translateX(7px); } }
@keyframes cqRise { to { transform: translate(-50%, -150%); opacity: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .cq-screen { animation: cqEnter .35s cubic-bezier(.2,.9,.3,1.2); }
  .cq-ring { animation: cqPing 2.2s ease-out infinite; } .cq-ring.d1 { animation-delay: .73s; } .cq-ring.d2 { animation-delay: 1.46s; }
  .cq-vsl > * { animation: cqInL .5s cubic-bezier(.2,1.3,.4,1) both; } .cq-vsr > * { animation: cqInR .5s cubic-bezier(.2,1.3,.4,1) both; }
  .cq-vsmid { animation: cqSlam .45s .45s cubic-bezier(.3,1.6,.5,1) both; } .cq-shake { animation: cqShake .35s .55s both; }
  .cq-count { animation: cqPop .8s cubic-bezier(.2,1.5,.4,1) both; }
  .cq-ribbon { animation: cqBlink .5s steps(1, end) 3; }
  .cq-jump { animation: cqJump .6s ease-in-out 5; } .cq-sad { animation: cqSad .7s ease-in-out 2; }
  .cq-rays { animation: cqSpin 12s linear infinite; } .cq-banner { animation: cqDrop .5s cubic-bezier(.2,1.5,.4,1) both; }
  .cq-qin { animation: cqQin .3s cubic-bezier(.2,1.2,.4,1); } .cq-oshake { animation: cqOshake .4s; }
  .cq-float { animation: cqRise .9s ease-out forwards; }
}
/* Aucun texte ne dépasse : les formules longues passent à la ligne au lieu de faire défiler sur le côté */
.cq-wrap .katex { white-space: normal; }
.cq-wrap .katex-display { margin: .2em 0; overflow: hidden; }
.cq-btn { border-bottom-width: 6px; transition: transform .06s ease, border-bottom-width .06s ease; }
.cq-btn:active:not(:disabled) { transform: translateY(4px); border-bottom-width: 2px; }
`;

const OppFace: React.FC<{ opp: Opp; size: number }> = ({ opp, size }) => (opp.kind === 'training'
  ? <span className="inline-flex items-center justify-center rounded-full bg-sky-100 dark:bg-sky-900/60 overflow-hidden shrink-0" style={{ width: size, height: size }}><KonanMascot pose="idle" size={Math.round(size * 0.86)} /></span>
  : <AvatarV2 config={opp.avatarConfig} seed={`ghost-${opp.name}`} size={size} />);

/* Plateau : chemin en zigzag de 15 cases dans un parc (le décor déborde pour remplir les écrans larges) */
const POS: [number, number][] = Array.from({ length: CELLS + 1 }, (_, i) => {
  const row = Math.floor(i / 4); const col = i % 4;
  return [row % 2 === 0 ? 62 + col * 79 : 299 - col * 79, 350 - row * 76];
});
const ROAD = POS.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
const Tree: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="16" rx="16" ry="5" fill="rgba(0,0,0,.15)" /><rect x="-3" y="2" width="6" height="14" rx="2" fill="#8A5A2B" /><circle cy="-6" r="15" fill="#2C7A38" /><circle cx="-5" cy="-9" r="11" fill="#3FA34D" /><circle cx="6" cy="-4" r="9" fill="#3FA34D" /></g>
);
const Bush: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><circle r="8" fill="#2C7A38" /><circle cx="8" cy="1" r="6" fill="#3FA34D" /><circle cx="-7" cy="2" r="5" fill="#3FA34D" /></g>
);
const Flower: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3} cy={Math.sin((a * Math.PI) / 180) * 3} r="2.4" fill={c} />)}<circle r="1.8" fill="#FFD166" /></g>
);

interface PawnProps { color: string; dark: string; children: React.ReactNode; gRef: React.RefObject<SVGGElement | null> }
const Pawn: React.FC<PawnProps> = ({ color, dark, children, gRef }) => (
  <g ref={gRef}>
    <ellipse data-part="shadow" cy="16" rx="17" ry="6" fill="rgba(0,0,0,.28)" />
    <g data-part="body">
      <circle r="23" fill={color} stroke={dark} strokeWidth="3" />
      <foreignObject x="-19" y="-19" width="38" height="38"><div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden' }}>{children}</div></foreignObject>
      <g data-part="crown" opacity="0" transform="translate(0 -33)"><path d="M-12 6 L-12 -4 L-6 1 L0 -8 L6 1 L12 -4 L12 6 Z" fill="#FFB020" stroke="#C77700" strokeWidth="2" strokeLinejoin="round" /></g>
    </g>
    <g data-part="say" opacity="0" transform="translate(0 -52)"><rect data-part="saybg" x="-40" y="-14" width="80" height="24" rx="12" fill="#fff" stroke={color} strokeWidth="2.5" /><text data-part="saytext" y="3" textAnchor="middle" fontFamily="Nunito, system-ui" fontWeight="900" fontSize="12" fill="#0E1A2B" /></g>
    <g data-part="think" opacity="0" transform="translate(24 -30)"><rect x="-4" y="-10" width="30" height="18" rx="9" fill="#fff" stroke={color} strokeWidth="2" />{[5, 11, 17].map((x, i) => <circle key={x} cx={x} cy="-1" r="2.3" fill={color}><animate attributeName="opacity" values=".3;1;.3" dur="0.9s" begin={`${i * 0.15}s`} repeatCount="indefinite" /></circle>)}</g>
  </g>
);

const Board = memo(({ me, opp, meRef, oppRef, svgRef }: { me: React.ReactNode; opp: React.ReactNode; meRef: React.RefObject<SVGGElement | null>; oppRef: React.RefObject<SVGGElement | null>; svgRef: React.RefObject<SVGSVGElement | null> }) => (
  <svg ref={svgRef} viewBox="0 0 360 400" className="block w-full" style={{ aspectRatio: '360 / 400', maxHeight: '43vh' }} role="img" aria-label="Plateau de course de 15 cases, du départ à l’arrivée">
    <rect x="-600" width="1560" height="400" fill="#9ED98F" />
    <path d="M-600 0H960V36C900 50 840 26 780 40S660 30 600 46S480 30 420 40S300 50 240 36S120 30 60 46S-60 30 -120 40S-240 50 -300 36S-420 30 -480 46S-560 30 -600 40Z" fill="#CDEBFF" />
    <g opacity=".9"><ellipse cx="292" cy="20" rx="26" ry="9" fill="#F2FAFF" /><ellipse cx="310" cy="14" rx="16" ry="8" fill="#F2FAFF" /><ellipse cx="190" cy="16" rx="18" ry="6" fill="#F2FAFF" /></g>
    {[[22, 150], [340, 228], [20, 300], [338, 76]].map(([x, y]) => <Tree key={`t${x}${y}`} x={x} y={y} s={0.8} />)}
    {[[182, 166], [180, 242], [182, 318]].map(([x, y]) => <Tree key={`m${x}${y}`} x={x} y={y} s={0.62} />)}
    {[[112, 160], [262, 236], [104, 312], [246, 74], [36, 386], [320, 388]].map(([x, y]) => <Bush key={`b${x}${y}`} x={x} y={y} />)}
    {([[140, 236, '#FF7AA8'], [232, 160, '#FFFFFF'], [130, 312, '#FFD166'], [254, 164, '#B39DFF'], [262, 318, '#FF7AA8'], [150, 388, '#FFFFFF']] as [number, number, string][]).map(([x, y, c]) => <Flower key={`f${x}${y}`} x={x} y={y} c={c} />)}
    <path d={ROAD} transform="translate(0 6)" fill="none" stroke="#D7BC86" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
    <path d={ROAD} fill="none" stroke="#F6E7C8" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
    <path d={ROAD} fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="2.5" strokeDasharray="7 9" />
    {POS.map(([x, y], i) => (i === CELLS ? (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x="-30" y="-74" width="6" height="66" rx="3" fill="#7C5A3A" /><rect x="24" y="-74" width="6" height="66" rx="3" fill="#7C5A3A" />
        <rect x="-36" y="-88" width="72" height="22" rx="7" fill="#FFB020" stroke="#C77700" strokeWidth="3" />
        <text y="-72" textAnchor="middle" fontFamily="'Baloo 2', Nunito, system-ui" fontWeight="800" fontSize="13" fill="#3B2400">ARRIVÉE</text>
        <ellipse cy="9" rx="22" ry="8" fill="#C77700" /><circle r="21" fill="#FFB020" stroke="#C77700" strokeWidth="3" />
        <g transform="translate(-6 -12)"><rect width="2.5" height="22" fill="#5B3A1A" />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={2.5 + c * 4} y={r * 4} width="4" height="4" fill={(r + c) % 2 ? '#111' : '#fff'} />))}</g>
      </g>
    ) : (
      <g key={i} transform={`translate(${x} ${y})`}>
        <ellipse cy="7" rx="17" ry="7" fill="#C9D7E6" />
        <circle r="16" fill={i === 0 ? '#22B455' : '#FFFFFF'} stroke={i === 0 ? '#15803D' : '#C9D7E6'} strokeWidth="2.5" />
        <text y="5" textAnchor="middle" fontFamily="'Baloo 2', Nunito, system-ui" fontWeight="800" fontSize={i === 0 ? 12 : 14} fill={i === 0 ? '#fff' : '#56677F'}>{i === 0 ? 'GO' : i}</text>
      </g>
    )))}
    <Pawn gRef={oppRef} color="#E8457E" dark="#A62457">{opp}</Pawn>
    <Pawn gRef={meRef} color="#1C8DF0" dark="#0B5FA8">{me}</Pawn>
  </svg>
));
Board.displayName = 'Board';

/* Petites particules (poussière, étincelles, confettis) sur un canvas par-dessus l'écran */
type Part = { kind: 'dust' | 'conf' | 'star'; x: number; y: number; vx: number; vy: number; g: number; drag: number; rot: number; vr: number; r: number; c: string; life: number; max: number };
function useParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parts = useRef<Part[]>([]);
  const raf = useRef(0);
  const loop = useCallback(() => {
    const cv = canvasRef.current; const g = cv?.getContext('2d');
    if (!cv || !g) { raf.current = 0; return; }
    const d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(window.innerWidth * d)) { cv.width = Math.round(window.innerWidth * d); cv.height = Math.round(window.innerHeight * d); }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, window.innerWidth, window.innerHeight);
    parts.current = parts.current.filter((p) => p.life > 0);
    for (const p of parts.current) {
      p.life -= 1 / 60; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= p.drag; p.rot += p.vr;
      g.globalAlpha = Math.max(0, Math.min(1, (p.life / p.max) * 1.6)); g.fillStyle = p.c;
      if (p.kind === 'dust') { g.beginPath(); g.arc(p.x, p.y, p.r * (1.8 - p.life / p.max), 0, 7); g.fill(); }
      else if (p.kind === 'conf') { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.scale(1, Math.cos(p.rot * 2)); g.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2); g.restore(); }
      else { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? p.r * 0.4 : p.r; g.lineTo(Math.cos((i * Math.PI) / 4) * rr, Math.sin((i * Math.PI) / 4) * rr); } g.fill(); g.restore(); }
    }
    g.globalAlpha = 1;
    raf.current = parts.current.length ? requestAnimationFrame(loop) : 0;
  }, []);
  const emit = useCallback((list: Part[]) => {
    if (reduceMotion()) return;
    parts.current.push(...list);
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  }, [loop]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const dust = useCallback((x: number, y: number) => emit(Array.from({ length: 9 }, () => ({ kind: 'dust' as const, x: x + rnd(-10, 10), y, vx: rnd(-1.6, 1.6), vy: rnd(-1.1, -0.2), g: 0.02, drag: 0.94, rot: 0, vr: 0, r: rnd(3, 6), c: 'rgba(160,140,110,.55)', life: 0.5, max: 0.5 }))), [emit]);
  const sparks = useCallback((x: number, y: number, c: string) => emit(Array.from({ length: 10 }, () => ({ kind: 'star' as const, x, y, vx: rnd(-3, 3), vy: rnd(-4, -1), g: 0.12, drag: 0.97, rot: rnd(0, 6), vr: rnd(-0.2, 0.2), r: rnd(4, 7), c, life: 0.7, max: 0.7 }))), [emit]);
  const confetti = useCallback(() => {
    const cols = ['#FFB020', '#1C8DF0', '#E8457E', '#22B455', '#A855F7', '#FFFFFF'];
    emit(Array.from({ length: 150 }, (_, i) => ({ kind: 'conf' as const, x: rnd(0, window.innerWidth), y: rnd(-window.innerHeight * 0.5, -10), vx: rnd(-1.2, 1.2), vy: rnd(1.5, 4), g: 0.04, drag: 0.995, rot: rnd(0, 6), vr: rnd(-0.15, 0.15), r: rnd(4, 7), c: cols[i % cols.length], life: 4, max: 4 })));
  }, [emit]);
  return { canvasRef, dust, sparks, confetti };
}

/* ------------------------------------------------------------------ Composant */
export const CourseAuxQuestionsView: React.FC<CourseAuxQuestionsViewProps> = ({
  userId, gradeLevel, gamification, planTier, playerName, playerClass, avatarConfig, avatarSeed, onSpend, onFinished, onBack, onUpgrade,
}) => {
  const [screen, setScreen] = useState<Screen>('home');
  const [muted, setMuted] = useState(isRaceMuted());
  const [now, setNow] = useState(() => Date.now());
  const [stats, setStats] = useState({ rewardedToday: 0, dailyCap: 5, totalWins: 0, bestRun: 0 });
  const [message, setMessage] = useState('');
  // Partie en cours : adversaire affiché + données du mode (fantôme rejoué, ou direct arbitré par le serveur)
  const [opp, setOpp] = useState<Opp | null>(null);
  const [mode, setMode] = useState<'ghost' | 'live'>('ghost');
  const ghost = useRef<DuelStartResult | null>(null);
  const live = useRef<{ matchId: string; me: number; startLocal: number; kind: 'random' | 'friend'; friend?: FriendCard } | null>(null);
  const [invites, setInvites] = useState<DuelInvite[]>([]);
  const [friendList, setFriendList] = useState<FriendCard[] | null>(null);
  const [inviting, setInviting] = useState<{ friend: FriendCard; inviteId: string; left: number } | null>(null);
  const [slotFace, setSlotFace] = useState<React.ReactNode>(null);
  const [count, setCount] = useState<string | null>(null);
  const [result, setResult] = useState<{ server: DuelFinishResult | null; localWin: boolean; forfeit: boolean; ok: number; ko: number; best: number; avg: number; myCell: number; note: string } | null>(null);
  const [ending, setEnding] = useState<string | null>(null);
  const fx = useParticles();
  const unlimited = hasUnlimitedEnergy(planTier);
  const energy = energyNow(gamification, new Date(now));
  const canPay = unlimited || energy.energy >= ENERGY_COST;
  const waitMs = !canPay && energy.nextUnitAt ? energy.nextUnitAt + (ENERGY_COST - energy.energy - 1) * ENERGY_UNIT_MS - now : 0;
  const meFace = useMemo(() => <AvatarV2 config={avatarConfig} seed={avatarSeed} size={38} />, [avatarConfig, avatarSeed]);

  useEffect(() => { if (screen !== 'home') return; const t = setInterval(() => setNow(Date.now()), 30_000); return () => clearInterval(t); }, [screen]);
  // Accueil : statistiques + défis reçus d'amis (revérifiés toutes les 4 s tant que l'accueil est ouvert)
  useEffect(() => {
    if (screen !== 'home') return;
    const load = () => void duelStatsApi().then((r) => {
      if (!r.ok || !r.data) return;
      setStats({ rewardedToday: r.data.rewardedToday, dailyCap: r.data.dailyCap, totalWins: r.data.totalWins, bestRun: r.data.bestRun });
      setInvites(r.data.invites || []);
    });
    load();
    const t = setInterval(load, 4000);
    return () => clearInterval(t);
  }, [screen]);
  useEffect(() => () => stopRaceMusic(), []);

  // Questions : leçons déjà faites (même verrou qu'XP à gogo)
  const wantedSubjects = useMemo(() => (gradeLevel ? unlockedSubjects(getStudentProgressMap(userId), normalizeGradeForLookup(gradeLevel)) : []), [userId, gradeLevel]);
  const [coursesReady, setCoursesReady] = useState(() => !wantedSubjects.length || isCurriculumLoadedFor(gradeLevel, wantedSubjects));
  useEffect(() => { if (!coursesReady) void loadCurriculumFor(gradeLevel, wantedSubjects).then(() => setCoursesReady(true)).catch(() => setCoursesReady(true)); }, [coursesReady, gradeLevel, wantedSubjects]);
  const scope = useMemo(() => {
    if (!gradeLevel || !coursesReady) return new Map();
    try { return studiedChapters(getStudentProgressMap(userId), normalizeGradeForLookup(gradeLevel), (s) => getCurriculumChapters(s, gradeLevel), (c) => getChapterSubCategory(c)); }
    catch { return new Map(); }
  }, [userId, gradeLevel, coursesReady]);
  const locked = !gradeLevel || scope.size === 0;
  const buildQuestions = useCallback((): RaceQ[] => {
    if (!gradeLevel) return [];
    let pool: SeriesQuestion[] = [];
    try { pool = buildExerciseSeries(scope, gradeLevel, getCurriculumChapters, { count: 120, levelIndex: 0 }).map((q) => ({ ...q, exercise: shuffleExerciseOptions(q.exercise) })); }
    catch { return []; }
    // C'est une course : seulement des questions courtes (énoncé bref, réponses brèves, sans schéma ni code)
    const short = pool.filter(isShortQuestion);
    const chosen = (short.length >= 12 ? short : [...pool].sort((a, b) => questionSize(a) - questionSize(b))).slice(0, 45);
    // Environ une question sur trois devient un « Vrai ou faux » : une réponse proposée, juste ou fausse
    return chosen.map((q, i) => {
      const opts = q.exercise.options || [];
      const right = q.exercise.correctAnswerIndex ?? 0;
      if (i % 3 !== 2 || opts.length < 2) return q;
      const truth = Math.random() < 0.5;
      const wrongs = opts.map((_, k) => k).filter((k) => k !== right);
      const proposed = truth ? opts[right] : opts[wrongs[Math.floor(Math.random() * wrongs.length)]];
      return { ...q, tf: { proposed, truth } };
    });
  }, [scope, gradeLevel]);

  const toggleMute = () => { unlockRaceAudio(); const m = !muted; setMuted(m); setRaceMuted(m); };

  /* ---------- Recherche → VS → compte à rebours ---------- */
  const cancelled = useRef(false);
  const noEnergyMsg = () => `Plus assez de charges (${ENERGY_COST} ⚡ requises). Prochaine partie dans ${fmtWait(waitMs)}.`;
  const preflight = (): boolean => {
    unlockRaceAudio(); raceSfx.tap(); setMessage('');
    if (!canPay) { raceSfx.wrong(); setMessage(noEnergyMsg()); return false; }
    if (buildQuestions().length < 10) { setMessage('Pas encore assez de questions : termine quelques mini-leçons de plus.'); return false; }
    return true;
  };
  const backHome = (msg = '') => { cancelled.current = true; setScreen('home'); setMessage(msg); setNow(Date.now()); };

  /** Machine à sous de visages qui ralentit puis s'arrête sur l'adversaire. */
  const spinTo = (target: Opp, quick: boolean) => new Promise<void>((resolve) => {
    const faces = Array.from({ length: quick ? 6 : 9 }, (_, i) => <AvatarV2 key={i} config={defaultAvatarForSeed(`slot-${Date.now()}-${i}`)} seed={`slot${i}`} size={96} />);
    let i = 0; let delay = quick ? 60 : 70;
    const spin = () => {
      if (cancelled.current) return resolve();
      if (i < faces.length) { setSlotFace(faces[i]); raceSfx.tick(); i++; delay *= 1.18; setTimeout(spin, delay); return; }
      setSlotFace(<OppFace opp={target} size={96} />); raceSfx.found(); vibrate(40);
      resolve();
    };
    spin();
  });

  /** Écran VS puis 3-2-1-GO ; en direct, le « GO » tombe à l'heure de départ fixée par le serveur. */
  const goVs = (goAtLocal?: number) => {
    setScreen('vs'); raceSfx.whoosh(); setTimeout(() => { raceSfx.slam(); vibrate(60); }, 470);
    const goAt = goAtLocal ?? Date.now() + 1700 + 3 * 800;
    const steps = ['3', '2', '1', 'GO !'];
    steps.forEach((s, k) => setTimeout(() => { setCount(s); if (k < 3) raceSfx.beep(false); else { raceSfx.beep(true); raceSfx.go(); } }, Math.max(0, goAt - (3 - k) * 800 - Date.now())));
    setTimeout(() => { setCount(null); setScreen('race'); }, Math.max(150, goAt + 150 - Date.now()));
  };

  /** Rejoint une partie en direct (trouvée en partie rapide ou acceptée entre amis). */
  const joinLive = async (matchId: string, friend?: FriendCard) => {
    const r = await duelLiveStateApi(matchId);
    if (!r.ok || !r.data) { backHome('Connexion impossible pour le moment. Vérifie ta connexion et réessaie.'); return; }
    const v = r.data;
    const offset = v.serverNow - Date.now();
    const other = v.profiles[1 - v.me] || { name: 'Élève KONAN', classLabel: '', avatarConfig: null };
    const target: Opp = { kind: 'live', name: other.name, classLabel: other.classLabel, avatarConfig: other.avatarConfig, playedAt: null };
    onSpend();
    live.current = { matchId, me: v.me, startLocal: v.startAt - offset, kind: v.kind, friend };
    ghost.current = null; setMode('live'); setOpp(target);
    setScreen('search');
    await spinTo(target, true);
    if (!cancelled.current) setTimeout(() => goVs(live.current?.startLocal), 500);
  };

  /** Personne en ligne : course contre le fantôme d'une vraie partie (ou l'entraînement KONAN). */
  const startGhost = async () => {
    const r = await duelStartApi();
    if (cancelled.current) return;
    if (!r.ok || !r.data) { backHome(r.error === 'NO_ENERGY' ? noEnergyMsg() : 'Connexion impossible pour le moment. Vérifie ta connexion et réessaie.'); return; }
    onSpend();
    const m = r.data;
    ghost.current = m; live.current = null; setMode('ghost');
    const target: Opp = { ...m.opponent };
    setOpp(target);
    await spinTo(target, false);
    if (!cancelled.current) setTimeout(() => { if (!cancelled.current) goVs(); }, 900);
  };

  /** Partie rapide : un vrai élève en ligne pendant 20 s, sinon un fantôme. */
  const startSearch = async () => {
    if (!preflight()) return;
    cancelled.current = false; setScreen('search'); setSlotFace(null); setOpp(null);
    const t0 = Date.now();
    while (!cancelled.current && Date.now() - t0 < 20_000) {
      const r = await duelSearchApi();
      if (cancelled.current) break;
      if (r.ok && r.data?.matched && r.data.matchId) { await joinLive(r.data.matchId); return; }
      if (!r.ok) {
        if (r.error === 'NO_ENERGY') { backHome(noEnergyMsg()); return; }
        break; // serveur du direct injoignable : on passe au fantôme
      }
      await sleep(1500);
    }
    if (cancelled.current) { void duelSearchCancelApi(); return; }
    const c = await duelSearchCancelApi();
    if (c.ok && c.data?.matched && c.data.matchId) { await joinLive(c.data.matchId); return; }
    await startGhost();
  };
  const cancelSearch = () => { cancelled.current = true; raceSfx.tap(); void duelSearchCancelApi(); setScreen('home'); };

  /* ---------- Défier un ami ---------- */
  const openFriends = async () => {
    if (!preflight()) return;
    setScreen('friends'); setFriendList(null);
    const r = await fetchFriends();
    setFriendList(r.ok && r.data ? r.data.friends : []);
  };
  const inviteFriend = async (f: FriendCard) => {
    if (!preflight()) return;
    const r = await duelInviteApi(f.konanId);
    if (!r.ok || !r.data) { setMessage(r.error === 'NO_ENERGY' ? noEnergyMsg() : r.error === 'NOT_FRIENDS' ? 'Vous n’êtes plus amis.' : 'Impossible d’envoyer le défi pour le moment.'); setScreen('home'); return; }
    const inviteId = r.data.inviteId;
    cancelled.current = false; setInviting({ friend: f, inviteId, left: 60 }); setScreen('invite');
    const t0 = Date.now();
    while (!cancelled.current && Date.now() - t0 < 61_000) {
      await sleep(1500);
      if (cancelled.current) return;
      setInviting((x) => (x ? { ...x, left: Math.max(0, 60 - Math.round((Date.now() - t0) / 1000)) } : x));
      const s = await duelInviteStatusApi(inviteId);
      if (!s.ok || !s.data) continue;
      if (s.data.status === 'accepted' && s.data.matchId) { await joinLive(s.data.matchId, f); return; }
      if (s.data.status === 'declined') { backHome(`${f.name} a refusé le défi.`); return; }
      if (s.data.status === 'expired' || s.data.status === 'cancelled') break;
    }
    if (!cancelled.current) backHome(`${f.name} n’a pas répondu à temps. Réessaie plus tard !`);
  };
  const cancelInvite = async () => {
    cancelled.current = true; raceSfx.tap();
    const id = inviting?.inviteId; setInviting(null); setScreen('home');
    if (id) { const r = await duelInviteCancelApi(id); if (r.ok && r.data?.matchId) { cancelled.current = false; await joinLive(r.data.matchId); } }
  };
  const answerInvite = async (inv: DuelInvite, accept: boolean) => {
    unlockRaceAudio(); raceSfx.tap(); setInvites((l) => l.filter((x) => x.inviteId !== inv.inviteId));
    if (accept && !canPay) { setMessage(noEnergyMsg()); return; }
    if (accept && buildQuestions().length < 10) { setMessage('Pas encore assez de questions : termine quelques mini-leçons de plus.'); return; }
    const r = await duelInviteRespondApi(inv.inviteId, accept);
    if (!accept) return;
    if (!r.ok || !r.data?.matchId) { setMessage(r.error === 'INVITE_EXPIRED' ? 'Ce défi a expiré.' : r.error === 'NO_ENERGY' ? noEnergyMsg() : 'Impossible de rejoindre la partie.'); return; }
    cancelled.current = false; setScreen('search'); setSlotFace(null);
    await joinLive(r.data.matchId);
  };

  /* ---------- Course ---------- */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const meRef = useRef<SVGGElement | null>(null);
  const oppRef = useRef<SVGGElement | null>(null);
  const race = useRef({ me: 0, opp: 0, over: false, combo: 0, best: 0, ok: 0, ko: 0, times: [] as number[], qStart: 0, start: 0, moves: [] as [number, number][], lead: 0, stretch: false, timers: [] as ReturnType<typeof setTimeout>[], reactCd: 0,
    // En direct : position réelle de l'adversaire (le pion la rattrape case par case), coups envoyés pas encore confirmés
    oppTarget: 0, oppBusy: false, pending: 0,
    applyView: null as null | ((v: Pick<DuelLiveView, 'pos' | 'status' | 'winner' | 'reason' | 'reaction' | 'rewards'>) => void) });
  const [questions, setQuestions] = useState<RaceQ[]>([]);
  const [qi, setQi] = useState(0);
  const [answer, setAnswer] = useState<{ chosen: number; good: boolean } | null>(null);
  const [hud, setHud] = useState({ me: 0, opp: 0, combo: 0 });
  const [status, setStatus] = useState<{ text: string; tone: 'me' | 'opp' | 'ko' } | null>(null);
  const [banner, setBanner] = useState(false);
  const [quitAsk, setQuitAsk] = useState(false);

  const at = (k: 'me' | 'opp', cell: number): [number, number] => { const [x, y] = POS[cell]; return [x + (k === 'me' ? -13 : 13), y - 14]; };
  const part = (k: 'me' | 'opp', name: string) => (k === 'me' ? meRef : oppRef).current?.querySelector(`[data-part="${name}"]`) as SVGGraphicsElement | null;
  const setPos = (k: 'me' | 'opp', x: number, y: number) => (k === 'me' ? meRef : oppRef).current?.setAttribute('transform', `translate(${x} ${y})`);
  const toScreen = (x: number, y: number) => {
    const svg = svgRef.current; const m = svg?.getScreenCTM(); if (!svg || !m) return { x: 0, y: 0 };
    const p = svg.createSVGPoint(); p.x = x; p.y = y; const r = p.matrixTransform(m); return { x: r.x, y: r.y };
  };
  const hop = (k: 'me' | 'opp', from: number, to: number, done?: () => void) => {
    const [x0, y0] = at(k, from); const [x1, y1] = at(k, to);
    const body = part(k, 'body'); const sh = part(k, 'shadow');
    if (reduceMotion() || !body) { setPos(k, x1, y1); done?.(); return; }
    const t0 = performance.now();
    const frame = (n: number) => {
      const t = Math.min(1, (n - t0) / 340); const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; const h = Math.sin(Math.PI * t) * 32;
      setPos(k, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e); body.setAttribute('transform', `translate(0 ${-h})`); sh?.setAttribute('rx', String(17 - h * 0.25));
      if (t < 1) { requestAnimationFrame(frame); return; }
      const p = toScreen(x1, y1 + 16); fx.dust(p.x, p.y);
      const t1 = performance.now();
      const squash = (n2: number) => {
        const u = Math.min(1, (n2 - t1) / 170); const s = Math.sin(Math.PI * u) * 0.16;
        body.setAttribute('transform', `translate(0 20) scale(${1 + s} ${1 - s}) translate(0 -20)`);
        if (u < 1) requestAnimationFrame(squash); else { body.setAttribute('transform', ''); done?.(); }
      };
      requestAnimationFrame(squash);
    };
    requestAnimationFrame(frame);
  };
  const say = (k: 'me' | 'opp', text: string) => {
    const g = part(k, 'say'); const tx = part(k, 'saytext'); const bg = part(k, 'saybg'); if (!g || !tx || !bg) return;
    tx.textContent = text; const w = Math.max(56, text.length * 7.4 + 22); bg.setAttribute('width', String(w)); bg.setAttribute('x', String(-w / 2));
    g.setAttribute('opacity', '1'); const t = setTimeout(() => g.setAttribute('opacity', '0'), 1700); race.current.timers.push(t);
  };
  const refreshLead = () => {
    const R = race.current; const lead = Math.sign(R.me - R.opp);
    part('me', 'crown')?.setAttribute('opacity', lead > 0 ? '1' : '0'); part('opp', 'crown')?.setAttribute('opacity', lead < 0 ? '1' : '0');
    if (lead !== 0 && lead !== R.lead) { raceSfx.lead(lead > 0); setStatus(lead > 0 ? { text: 'Tu passes en tête !', tone: 'me' } : { text: `${opp?.name || 'L’adversaire'} passe devant !`, tone: 'opp' }); }
    if (lead !== 0) R.lead = lead;
    if (!R.stretch && Math.max(R.me, R.opp) >= 12) { R.stretch = true; intensifyRaceMusic(); raceSfx.stretch(); setBanner(true); const t = setTimeout(() => setBanner(false), 2200); R.timers.push(t); }
    setHud({ me: R.me, opp: R.opp, combo: R.combo });
  };

  // Démarrage de la course : questions, pions au départ ; puis fantôme rejoué, ou partie en direct suivie
  useEffect(() => {
    if (screen !== 'race' || !opp) return;
    const R = race.current;
    Object.assign(R, { me: 0, opp: 0, over: false, combo: 0, best: 0, ok: 0, ko: 0, times: [], start: performance.now(), moves: [], lead: 0, stretch: false, timers: [], reactCd: 0, oppTarget: 0, oppBusy: false, pending: 0, applyView: null });
    setQuestions(buildQuestions()); setQi(0); setAnswer(null); setHud({ me: 0, opp: 0, combo: 0 }); setStatus(null); setBanner(false);
    setPos('me', ...at('me', 0)); setPos('opp', ...at('opp', 0));
    R.qStart = performance.now();
    startRaceMusic();
    part('opp', 'think')?.setAttribute('opacity', '1');

    if (mode === 'ghost' && ghost.current) {
      let pos = 0;
      for (const [t, d] of ghost.current.opponentMoves) {
        const timer = setTimeout(() => {
          if (R.over) return;
          const from = pos; pos = Math.max(0, pos + d); R.opp = pos;
          if (d < 0 && Math.random() < 0.35) say('opp', 'Aïe !');
          if (pos !== from) { (d > 0 ? raceSfx.stepOpp : raceSfx.backOpp)(); hop('opp', from, pos, () => { refreshLead(); if (pos >= CELLS) finish(false); }); }
        }, t);
        R.timers.push(timer);
      }
      return () => { R.timers.forEach(clearTimeout); };
    }

    // ----- En direct : la partie est suivie en temps réel (ou demandée au serveur chaque seconde) -----
    const L = live.current;
    if (!L) return undefined;
    const me = L.me; const o = 1 - me;
    let stopped = false; let unsub: () => void = () => {}; let poll: ReturnType<typeof setInterval> | null = null;
    let lastReactAt = Date.now(); let lastOppChange = Date.now();
    // Le pion adverse avance case par case jusqu'à sa position réelle
    const stepOppToward = () => {
      if (R.oppBusy || R.opp === R.oppTarget || R.over) return;
      R.oppBusy = true;
      const from = R.opp; const d = R.oppTarget > from ? 1 : -1; R.opp = from + d;
      (d > 0 ? raceSfx.stepOpp : raceSfx.backOpp)();
      if (d < 0 && Math.random() < 0.35) say('opp', 'Aïe !');
      hop('opp', from, R.opp, () => { R.oppBusy = false; refreshLead(); stepOppToward(); });
    };
    const applyView = (v: Pick<DuelLiveView, 'pos' | 'status' | 'winner' | 'reason' | 'reaction' | 'rewards'>) => {
      if (stopped) return;
      const target = Math.max(0, Math.min(CELLS, Number(v.pos?.[o]) || 0));
      if (target !== R.oppTarget) { R.oppTarget = target; lastOppChange = Date.now(); stepOppToward(); }
      const mine = Math.max(0, Math.min(CELLS, Number(v.pos?.[me]) || 0));
      if (!R.pending && mine !== R.me && !R.over) { R.me = mine; setPos('me', ...at('me', mine)); refreshLead(); }
      if (v.reaction && v.reaction.i === o && v.reaction.at > lastReactAt) { lastReactAt = v.reaction.at; say('opp', v.reaction.text); }
      if (v.status === 'done') void finishLive(v);
    };
    R.applyView = applyView;
    const startPolling = () => {
      if (poll || stopped) return;
      poll = setInterval(async () => { const r = await duelLiveStateApi(L.matchId); if (r.ok && r.data) applyView(r.data); }, 1000);
    };
    void (async () => {
      try {
        const fs = await import('firebase/firestore');
        const { db } = await import('../../lib/firebase');
        if (!db || stopped) throw new Error('NO_DB');
        unsub = fs.onSnapshot(fs.doc(db, 'duel_live', L.matchId), (s) => {
          const d = s.data() as Record<string, any> | undefined;
          if (d) applyView({ pos: d.pos, status: d.status, winner: d.winner ?? null, reason: d.reason || '', reaction: d.reaction || null, rewards: d.rewards?.[me] || null });
        }, () => startPolling()); // règles pas encore publiées, réseau coupé… : on demande au serveur
      } catch {
        startPolling();
      }
    })();
    // Adversaire parti (plus aucune réponse depuis 46 s) : on réclame la victoire au serveur, qui vérifie
    const idle = setInterval(() => {
      if (R.over || Date.now() - lastOppChange < 46_000) return;
      lastOppChange = Date.now();
      void duelPlayApi(L.matchId, 'claim').then((r) => { if (r.ok && r.data) applyView(r.data); });
    }, 5000);
    return () => { stopped = true; unsub(); if (poll) clearInterval(poll); clearInterval(idle); R.timers.forEach(clearTimeout); R.applyView = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, opp, mode]);

  /** En direct : la réponse part au serveur, qui déplace le pion pour de vrai (et peut déclarer l'arrivée). */
  const sendLiveMove = (delta: 1 | -1) => {
    const L = live.current; const R = race.current;
    if (mode !== 'live' || !L) return;
    R.pending++;
    void duelPlayApi(L.matchId, 'move', delta).then((r) => {
      R.pending = Math.max(0, R.pending - 1);
      if (r.ok && r.data) R.applyView?.(r.data);
    });
  };

  const choose = (optIndex: number, el?: HTMLElement | null) => {
    const R = race.current; const q = questions[qi];
    if (!q || answer || R.over) return;
    // Vrai ou faux : bouton 0 = « Vrai », 1 = « Faux »
    const good = optIndex === (q.tf ? (q.tf.truth ? 0 : 1) : q.exercise.correctAnswerIndex);
    const nowT = performance.now(); R.times.push(nowT - R.qStart);
    setAnswer({ chosen: optIndex, good });
    const rect = el?.getBoundingClientRect();
    if (good) {
      R.ok++; R.combo++; R.best = Math.max(R.best, R.combo); raceSfx.correct(R.combo); vibrate(15);
      if (rect) fx.sparks(rect.left + rect.width / 2, rect.top + rect.height / 2, '#22B455');
      const from = R.me; R.me = Math.min(CELLS, R.me + 1); R.moves.push([Math.round(nowT - R.start), 1]);
      sendLiveMove(1);
      setTimeout(() => raceSfx.step(), 60);
      // En direct, c'est le serveur qui déclare l'arrivée (réponse ou suivi en temps réel)
      hop('me', from, R.me, () => {
        refreshLead();
        if (R.me < CELLS) { setTimeout(nextQ, 260); return; }
        if (mode === 'ghost') { void finish(true); return; }
        // Arrivée pas (encore) confirmée par le serveur (réseau, coup refusé) : la course continue
        setTimeout(() => { if (!race.current.over) nextQ(); }, 2500);
      });
    } else {
      R.ko++; R.combo = 0; raceSfx.wrong(); vibrate([30, 40, 30]);
      const from = R.me; R.me = Math.max(0, R.me - 1); R.moves.push([Math.round(nowT - R.start), -1]);
      sendLiveMove(-1);
      if (R.me !== from) setTimeout(() => { raceSfx.back(); hop('me', from, R.me, refreshLead); }, 250);
      else refreshLead();
      setTimeout(nextQ, 1350);
    }
  };
  const nextQ = () => {
    if (race.current.over) return;
    setAnswer(null); setStatus(null);
    setQi((i) => (i + 1) % Math.max(1, questions.length || 1));
    race.current.qStart = performance.now();
  };
  useEffect(() => {
    if (screen !== 'race') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setQuitAsk(true); return; }
      const n = Number(e.key);
      if (n >= 1 && n <= 4) { const btn = document.querySelector<HTMLButtonElement>(`[data-cq-opt="${n - 1}"]`); btn?.click(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen]);

  /** Écran de résultats (commun aux deux modes), une fois le verdict du serveur connu. */
  const showResults = (server: DuelFinishResult | null, localWin: boolean, forfeit: boolean, note = '') => {
    const R = race.current;
    const avg = R.times.length ? R.times.reduce((a, b) => a + b, 0) / R.times.length / 1000 : 0;
    setResult({ server, localWin, forfeit, ok: R.ok, ko: R.ko, best: R.best, avg, myCell: R.me, note });
    setScreen('results');
    const won = server ? server.won : false;
    if (server) {
      setStats({ rewardedToday: server.rewardedToday, dailyCap: server.dailyCap, totalWins: server.totalWins, bestRun: server.bestRun });
      onFinished({ won, xp: server.rewards.xp, coins: server.rewards.coins, gold: server.gold });
    }
    if (won) { raceSfx.win(); fx.confetti(); vibrate([40, 60, 40, 60, 120]); } else raceSfx.lose();
  };
  const endRace = (label: string) => {
    const R = race.current;
    R.over = true; R.timers.forEach(clearTimeout); stopRaceMusic(); part('opp', 'think')?.setAttribute('opacity', '0');
    setEnding(label); raceSfx.over(); vibrate(80);
  };

  /** Fin d'une course contre un fantôme : le serveur rejoue la course et rend son verdict. */
  const finish = async (localWin: boolean, forfeit = false) => {
    const R = race.current; const g = ghost.current;
    if (R.over || !g) return;
    endRace(forfeit ? 'Abandon' : 'Partie terminée');
    const [r] = await Promise.all([duelFinishApi(g.matchId, R.moves, forfeit), sleep(1650)]);
    setEnding(null);
    showResults(r.ok && r.data ? r.data : null, localWin, forfeit);
  };

  /** Fin d'une course en direct : verdict déjà rendu par le serveur (arrivée, abandon, adversaire parti). */
  const finishLive = async (v: Pick<DuelLiveView, 'winner' | 'reason' | 'rewards'>) => {
    const R = race.current; const L = live.current;
    if (R.over || !L) return;
    const won = v.winner === L.me;
    const forfeit = v.reason === 'FORFEIT' && !won;
    endRace(forfeit ? 'Abandon' : 'Partie terminée');
    await sleep(1650);
    setEnding(null);
    const rw = v.rewards;
    const server: DuelFinishResult = {
      won, reason: v.reason, myFinishMs: null, opponentFinishMs: null,
      rewards: { xp: rw?.xp || 0, coins: rw?.coins || 0 }, gold: rw?.gold ?? null,
      rewardedToday: rw?.rewardedToday ?? stats.rewardedToday, dailyCap: rw?.dailyCap ?? stats.dailyCap,
      totalWins: rw?.totalWins ?? stats.totalWins, bestRun: rw?.bestRun ?? stats.bestRun,
    };
    const note = won && v.reason === 'FORFEIT' ? `${opp?.name || 'Ton adversaire'} a abandonné la course.`
      : won && v.reason === 'OPPONENT_LEFT' ? `${opp?.name || 'Ton adversaire'} a quitté la course.`
        : v.reason === 'EXPIRED' ? 'La partie a duré trop longtemps : elle est annulée.' : '';
    showResults(server, won, forfeit, note);
  };

  /** Abandon : en direct, le serveur donne la victoire à l'autre joueur. */
  const forfeit = async () => {
    setQuitAsk(false);
    const L = live.current;
    if (mode === 'live' && L) {
      const r = await duelPlayApi(L.matchId, 'forfeit');
      void finishLive(r.ok && r.data ? r.data : { winner: 1 - L.me, reason: 'FORFEIT', rewards: null });
      return;
    }
    void finish(false, true);
  };

  /* ------------------------------------------------------------------ Rendu */
  const btn = 'cq-btn w-full min-h-[52px] rounded-[18px] border-2 font-black flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 touch-manipulation';
  const muteBtn = (
    <button type="button" onClick={toggleMute} aria-label={muted ? 'Activer le son' : 'Couper le son'} className="cq-btn w-11 h-11 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer shrink-0">
      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
    </button>
  );
  const oppName = opp?.name || '';
  const oppSub = !opp ? '' : opp.kind === 'training' ? 'Entraînement'
    : opp.kind === 'ghost' ? `Fantôme · partie ${playedAgo(opp.playedAt)}`
      : live.current?.kind === 'friend' ? 'Ami · en direct' : 'En direct';

  return (
    <div className="fixed inset-0 z-[85] bg-[#EAF3FC] dark:bg-[#081122] overflow-y-auto overscroll-contain text-slate-900 dark:text-white" style={{ fontFamily: "Nunito, system-ui, sans-serif" }}>
      <style>{CSS}</style>
      <canvas ref={fx.canvasRef} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[95]" />
      <div className="max-w-[480px] mx-auto px-3.5 pt-3 pb-8 flex flex-col gap-3 min-h-full">

        {screen === 'home' && (
          <div className="cq-screen flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <button type="button" onClick={onBack} aria-label="Retour aux mini-jeux" className="cq-btn w-11 h-11 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 flex items-center justify-center cursor-pointer"><ArrowLeft className="w-5 h-5" /></button>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-white/10 text-amber-600 dark:text-amber-300 font-black text-sm tabular-nums">
                <Zap className="w-4 h-4 fill-current" />{unlimited ? 'Illimité' : `${energy.energy}/${ENERGY_MAX}`}
              </span>
              <span className="flex-1" />{muteBtn}
            </div>
            <div className="relative rounded-[26px] overflow-hidden aspect-video bg-[#070D1F]">
              <img src={THUMB} alt="Deux élèves font la course vers l’arche d’arrivée, encouragés par la peluche KONAN." className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F]/90 via-transparent to-transparent" />
              <div className="absolute left-4 bottom-3">
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-sky-300">Mini-jeu · Course en ligne</span>
                <h1 className="m-0 text-[28px] font-black text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">Course aux Questions</h1>
              </div>
            </div>
            {invites.map((inv) => (
              <div key={inv.inviteId} className="rounded-[20px] border-2 border-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-500/10 p-3 flex items-center gap-3">
                <AvatarV2 config={inv.from.avatarConfig} seed={`inv-${inv.from.name}`} size={46} />
                <div className="flex-1 min-w-0">
                  <b className="block text-sm font-black truncate">{inv.from.name} te défie !</b>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Course aux Questions en direct</span>
                </div>
                <button type="button" onClick={() => void answerInvite(inv, false)} className="cq-btn px-3 min-h-[40px] rounded-xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs font-black cursor-pointer" style={{ borderBottomWidth: 4 }}>Refuser</button>
                <button type="button" onClick={() => void answerInvite(inv, true)} className="cq-btn px-3 min-h-[40px] rounded-xl border-2 border-fuchsia-700 bg-fuchsia-500 text-white text-xs font-black cursor-pointer" style={{ borderBottomWidth: 4 }}>Accepter</button>
              </div>
            ))}
            <div className="grid grid-cols-3 gap-2 text-center">
              {[['+1', 'Bonne réponse', 'text-emerald-600 dark:text-emerald-400'], ['−1', 'Erreur', 'text-rose-600 dark:text-rose-400'], ['15', 'Case d’arrivée', 'text-amber-600 dark:text-amber-300']].map(([v, l, c]) => (
                <div key={l} className="rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 py-2.5"><b className={`block text-2xl font-black leading-none ${c}`}>{v}</b><span className="text-xs font-extrabold text-slate-600 dark:text-slate-300">{l}</span></div>
              ))}
            </div>
            {locked ? (
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-400/40 p-4 text-sm font-bold text-amber-900 dark:text-amber-100 flex gap-3 items-start">
                <Lock className="w-5 h-5 shrink-0" /><span>Termine au moins une mini-leçon dans une matière : la course te pose des questions sur les leçons que tu as déjà faites.</span>
              </div>
            ) : (
              <button type="button" onClick={startSearch} className={`${btn} bg-sky-500 border-sky-700 text-white text-lg uppercase tracking-wide`}>
                <Globe className="w-5 h-5" />Partie rapide
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-white/25 text-sm normal-case">{unlimited ? '∞' : <>−{ENERGY_COST}</>}<Zap className="w-3.5 h-3.5 fill-current" /></span>
              </button>
            )}
            <button type="button" disabled={locked} onClick={() => void openFriends()} className={`${btn} bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100`}>
              <Users className="w-5 h-5" />Défier un ami
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 text-sm">{unlimited ? '∞' : <>−{ENERGY_COST}</>}<Zap className="w-3.5 h-3.5 fill-current" /></span>
            </button>
            {message && (
              <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 dark:bg-rose-500/10 dark:border-rose-400/40 p-3 text-sm font-bold text-rose-900 dark:text-rose-100 space-y-2">
                <p className="m-0">{message}</p>
                {!unlimited && !canPay && <button type="button" onClick={onUpgrade} className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 text-white text-xs font-black cursor-pointer">Charges illimitées (Pro)</button>}
              </div>
            )}
            <div className="flex items-center gap-2 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 px-3 py-2.5 font-extrabold text-sm">
              <span>Victoires récompensées aujourd’hui</span>
              <span className="ml-auto flex gap-1">{Array.from({ length: stats.dailyCap }, (_, i) => <i key={i} className={`w-3.5 h-3.5 rounded-full ${i < stats.rewardedToday ? 'bg-amber-400 shadow-[inset_0_-2px_0_#C77700]' : 'bg-slate-200 dark:bg-slate-700'}`} />)}</span>
            </div>
            <p className="m-0 text-center text-xs font-bold text-slate-500 dark:text-slate-400">{stats.totalWins} victoire{stats.totalWins > 1 ? 's' : ''} au total · meilleure série : {stats.bestRun} · chaque victoire : +5 XP et +5 pièces</p>
          </div>
        )}

        {screen === 'search' && (
          <div className="cq-screen rounded-[22px] border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-4 flex flex-col items-center gap-2 text-center">
            <div className="flex w-full justify-end">{muteBtn}</div>
            <h2 className="m-0 text-2xl font-black">Recherche d’un adversaire</h2>
            <div className="relative h-[230px] w-full grid place-items-center">
              {['', 'd1', 'd2'].map((d) => <span key={d} className={`cq-ring ${d} absolute w-[120px] h-[120px] rounded-full border-4 border-sky-500 opacity-0`} />)}
              <div className="relative flex items-center gap-5">
                <span className="rounded-full ring-[5px] ring-white dark:ring-slate-900 shadow-[0_0_0_9px_#1C8DF0]"><AvatarV2 config={avatarConfig} seed={avatarSeed} size={96} /></span>
                <span className="w-24 h-24 rounded-full ring-[5px] ring-white dark:ring-slate-900 shadow-[0_0_0_9px_#E8457E] bg-slate-100 dark:bg-slate-800 grid place-items-center overflow-hidden text-4xl font-black text-slate-400">{slotFace || '?'}</span>
              </div>
            </div>
            <p className="m-0 text-sm font-bold text-slate-600 dark:text-slate-300">KONAN cherche un adversaire de ton niveau…</p>
            <button type="button" onClick={cancelSearch} className={`${btn} mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10`} disabled={Boolean(opp && slotFace)}>Annuler</button>
          </div>
        )}

        {screen === 'friends' && (
          <div className="cq-screen flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => { raceSfx.tap(); setScreen('home'); }} aria-label="Retour" className="cq-btn w-11 h-11 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 flex items-center justify-center cursor-pointer"><ArrowLeft className="w-5 h-5" /></button>
              <h2 className="m-0 flex-1 text-2xl font-black">Défier un ami</h2>{muteBtn}
            </div>
            <section className="rounded-[22px] border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2">
              {friendList === null && <p className="m-0 p-3 text-sm font-bold text-slate-500">Je charge tes amis…</p>}
              {friendList?.length === 0 && <p className="m-0 p-3 text-sm font-bold text-slate-600 dark:text-slate-300">Tu n’as pas encore d’amis sur KONAN. Ajoute-en avec leur ID KONAN depuis ton profil, puis reviens les défier !</p>}
              {friendList?.map((f) => (
                <div key={f.konanId} className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 dark:border-white/10 p-2">
                  <AvatarV2 config={f.avatarConfig || null} seed={f.konanId} size={46} />
                  <div className="flex-1 min-w-0"><b className="block truncate">{f.name}</b><span className="text-xs font-bold text-slate-500">{f.konanId}</span></div>
                  <button type="button" onClick={() => void inviteFriend(f)} className="cq-btn px-3.5 min-h-[44px] rounded-xl border-2 border-fuchsia-700 bg-fuchsia-500 text-white text-sm font-black cursor-pointer" style={{ borderBottomWidth: 4 }}>Défier</button>
                </div>
              ))}
            </section>
            <p className="m-0 text-center text-xs font-bold text-slate-500 dark:text-slate-400">Ton ami reçoit une notification et a 60 secondes pour accepter.</p>
          </div>
        )}

        {screen === 'invite' && inviting && (
          <div className="cq-screen rounded-[22px] border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-4 flex flex-col items-center gap-2 text-center">
            <h2 className="m-0 text-2xl font-black">Défi envoyé !</h2>
            <div className="relative h-[200px] w-full grid place-items-center">
              {['', 'd1', 'd2'].map((d) => <span key={d} className={`cq-ring ${d} absolute w-[110px] h-[110px] rounded-full border-4 border-fuchsia-500 opacity-0`} />)}
              <div className="relative flex items-center gap-5">
                <span className="rounded-full ring-[5px] ring-white dark:ring-slate-900 shadow-[0_0_0_9px_#1C8DF0]"><AvatarV2 config={avatarConfig} seed={avatarSeed} size={88} /></span>
                <span className="rounded-full ring-[5px] ring-white dark:ring-slate-900 shadow-[0_0_0_9px_#E8457E]"><AvatarV2 config={inviting.friend.avatarConfig || null} seed={inviting.friend.konanId} size={88} /></span>
              </div>
            </div>
            <p className="m-0 text-sm font-bold text-slate-600 dark:text-slate-300">En attente de <b>{inviting.friend.name}</b>… <span className="tabular-nums">{inviting.left} s</span></p>
            <button type="button" onClick={() => void cancelInvite()} className={`${btn} mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10`}>Annuler le défi</button>
          </div>
        )}

        {screen === 'vs' && opp && (
          <div className="cq-screen">
            <div className="cq-shake relative h-[330px] rounded-[26px] overflow-hidden">
              <div className="cq-vsl absolute inset-0 grid content-center justify-items-start gap-2 pl-5 text-white bg-gradient-to-br from-[#1C8DF0] to-[#0B5FA8]" style={{ clipPath: 'polygon(0 0, 62% 0, 38% 100%, 0 100%)' }}>
                <span className="rounded-full ring-[5px] ring-white shadow-xl"><AvatarV2 config={avatarConfig} seed={avatarSeed} size={108} /></span>
                <b className="max-w-[38%] text-[clamp(14px,4vw,21px)] font-black leading-[1.15] line-clamp-3 [overflow-wrap:anywhere]">{playerName || 'Toi'}</b><span className="max-w-[38%] text-xs font-extrabold opacity-90 line-clamp-2 [overflow-wrap:anywhere]">{playerClass}</span>
              </div>
              <div className="cq-vsr absolute inset-0 grid content-center justify-items-end gap-2 pr-5 text-white text-right bg-gradient-to-br from-[#E8457E] to-[#A62457]" style={{ clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 38% 100%)' }}>
                <span className="rounded-full ring-[5px] ring-white shadow-xl"><OppFace opp={opp} size={108} /></span>
                <b className="max-w-[38%] text-[clamp(14px,4vw,21px)] font-black leading-[1.15] line-clamp-3 [overflow-wrap:anywhere]">{oppName}</b><span className="max-w-[38%] text-xs font-extrabold opacity-90 line-clamp-2 [overflow-wrap:anywhere]">{[opp.classLabel, oppSub].filter(Boolean).join(' · ')}</span>
              </div>
              <div className="cq-vsmid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black text-amber-400 [text-shadow:0_4px_0_#7a4a00,0_0_24px_rgba(255,190,60,.8)]">VS</div>
              {count && <div className="absolute inset-0 grid place-items-center bg-[rgba(5,10,25,.45)]"><span key={count} className={`cq-count text-[110px] font-black leading-none ${count === 'GO !' ? 'text-amber-400' : 'text-white'} [text-shadow:0_6px_0_rgba(0,0,0,.3)]`}>{count}</span></div>}
            </div>
          </div>
        )}

        {screen === 'race' && opp && (
          <div className="flex flex-col gap-2.5">
            <div className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto] gap-2 items-center">
              <button type="button" onClick={() => setQuitAsk(true)} aria-label="Abandonner la partie" className="cq-btn w-11 h-11 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 flex items-center justify-center cursor-pointer"><X className="w-5 h-5" /></button>
              <div className="flex items-center gap-2 rounded-2xl border-2 border-sky-500 bg-white dark:bg-slate-900 px-2 py-1.5 min-w-0"><AvatarV2 config={avatarConfig} seed={avatarSeed} size={34} /><div className="min-w-0"><b className="block text-[13px] leading-tight truncate">{playerName || 'Toi'}</b><span className="text-sm font-black text-sky-700 dark:text-sky-300 tabular-nums">{hud.me}/{CELLS}</span></div></div>
              <div className="flex items-center gap-2 rounded-2xl border-2 border-pink-500 bg-white dark:bg-slate-900 px-2 py-1.5 min-w-0"><OppFace opp={opp} size={34} /><div className="min-w-0"><b className="block text-[13px] leading-tight truncate">{oppName}</b><span className="text-sm font-black text-pink-700 dark:text-pink-300 tabular-nums">{hud.opp}/{CELLS}</span></div></div>
              {muteBtn}
            </div>
            <div className="relative rounded-[24px] overflow-hidden border-2 border-slate-200 dark:border-white/10 bg-[#9ED98F]">
              <Board me={meFace} opp={<OppFace opp={opp} size={38} />} meRef={meRef} oppRef={oppRef} svgRef={svgRef} />
              {banner && <div className="cq-banner absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-4 py-1.5 text-lg font-black text-[#3B2400] shadow-[0_4px_0_#C77700]">Dernière ligne droite !</div>}
              {status && <div className={`absolute left-1/2 bottom-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1 text-sm font-black shadow-[0_3px_0_#C3D2E3] ${status.tone === 'me' ? 'text-sky-700' : status.tone === 'opp' ? 'text-pink-700' : 'text-rose-700'}`} aria-live="polite">{status.text}</div>}
            </div>
            {questions[qi] && (() => {
              const cq = questions[qi];
              const tf = cq.tf;
              const options = tf ? ['Vrai', 'Faux'] : (cq.exercise.options || []);
              const rightIndex = tf ? (tf.truth ? 0 : 1) : cq.exercise.correctAnswerIndex;
              const toneOf = (i: number) => (!answer ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10'
                : i === rightIndex ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 border-b-emerald-700'
                  : i === answer.chosen ? 'cq-oshake bg-rose-50 dark:bg-rose-500/15 border-rose-500 border-b-rose-700' : 'opacity-50 bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10');
              return (
                <section key={qi} className="cq-qin cq-wrap rounded-[22px] border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-3.5 flex flex-col gap-2.5 min-w-0 overflow-hidden">
                  <div className="flex items-center gap-2 min-w-0">
                    {tf
                      ? <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-100 dark:bg-fuchsia-500/20 text-[11px] font-black uppercase tracking-wide text-fuchsia-700 dark:text-fuchsia-300 shrink-0">Vrai ou faux ?</span>
                      : <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/15 text-[11px] font-black text-sky-700 dark:text-sky-300 truncate min-w-0">{cq.subjectName} · {cq.pointTitle}</span>}
                    <span className="flex-1" />
                    {hud.combo >= 3 && <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-300 font-black text-sm shrink-0"><Flame className="w-4 h-4 fill-current" />Série ×{hud.combo}</span>}
                  </div>
                  <div className="text-lg font-black leading-snug [overflow-wrap:anywhere]"><MathRenderer text={cq.exercise.prompt} /></div>
                  {tf && (
                    <div className="rounded-2xl border-2 border-dashed border-fuchsia-300 dark:border-fuchsia-400/40 bg-fuchsia-50/60 dark:bg-fuchsia-500/10 px-3 py-2 text-[15px] font-extrabold [overflow-wrap:anywhere]">
                      <span className="text-xs font-black text-fuchsia-700 dark:text-fuchsia-300 block">Réponse proposée</span>
                      <MathRenderer text={tf.proposed} />
                    </div>
                  )}
                  <div className={tf ? 'grid grid-cols-2 gap-2' : 'grid gap-2'}>
                    {options.map((opt, i) => (
                      <button key={i} type="button" data-cq-opt={i} disabled={Boolean(answer)} onClick={(e) => choose(i, e.currentTarget)}
                        className={`cq-btn min-h-[48px] rounded-2xl border-2 px-3 py-2 text-[15px] font-extrabold flex items-center gap-2.5 cursor-pointer disabled:cursor-default min-w-0 ${tf ? 'justify-center text-lg' : 'text-left'} ${toneOf(i)}`}>
                        <kbd className="shrink-0 text-[11px] font-black text-slate-500 border-2 border-slate-200 dark:border-white/15 rounded-lg px-1.5">{i + 1}</kbd>
                        <span className="min-w-0 flex-1 whitespace-normal [overflow-wrap:anywhere]">{tf ? opt : <MathRenderer text={opt} />}</span>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })()}
            <div className="flex gap-2 justify-center flex-wrap">
              {['Bien joué !', 'Aïe !', 'Allez !'].map((r) => (
                <button key={r} type="button" onClick={() => { const t = Date.now(); if (t < race.current.reactCd) return; race.current.reactCd = t + 1500; raceSfx.react(); say('me', r); if (mode === 'live' && live.current) void duelReactApi(live.current.matchId, r); }} className="cq-btn min-h-[40px] px-3.5 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-sm font-black cursor-pointer" style={{ borderBottomWidth: 4 }}>{r}</button>
              ))}
            </div>
          </div>
        )}

        {screen === 'results' && result && (() => {
          const won = result.server ? result.server.won : false;
          const total = result.ok + result.ko;
          const acc = total ? Math.round((100 * result.ok) / total) : 0;
          const tip = result.forfeit ? 'Une partie abandonnée compte comme perdue.'
            : result.ko >= 3 ? `Tu as fait ${result.ko} erreurs : chacune t’a fait reculer. Prends une seconde de plus pour lire.`
              : `Il te manquait ${CELLS - result.myCell} case${CELLS - result.myCell > 1 ? 's' : ''}. Encore un peu plus vite !`;
          return (
            <div className="cq-screen flex flex-col gap-3">
              <section className="rounded-[22px] border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-4 flex flex-col items-center gap-2 text-center overflow-hidden">
                <div className="relative w-[150px] h-[150px] grid place-items-center">
                  {won && <div className="cq-rays absolute -inset-8 rounded-full" style={{ background: 'repeating-conic-gradient(from 0deg, rgba(255,176,32,.35) 0 12deg, transparent 12deg 30deg)', WebkitMaskImage: 'radial-gradient(circle, #000 30%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 30%, transparent 70%)' }} />}
                  <span className={`${won ? 'cq-jump' : 'cq-sad'} relative inline-block rounded-full ${won ? 'shadow-[0_0_0_5px_#fff,0_0_0_10px_#FFB020]' : 'shadow-[0_0_0_5px_#fff,0_0_0_10px_#D5E1EE]'}`}><AvatarV2 config={avatarConfig} seed={avatarSeed} size={104} /></span>
                </div>
                <h2 className={`m-0 text-[44px] font-black leading-none ${won ? 'text-amber-600 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400'}`}>{won ? 'Victoire !' : result.forfeit ? 'Abandon' : 'Défaite'}</h2>
                <p className="m-0 text-sm font-bold text-slate-600 dark:text-slate-300">{result.note || (won ? `Tu as franchi l’arrivée avant ${oppName} !` : tip)}</p>
                {!result.server && <p className="m-0 text-xs font-bold text-rose-700 dark:text-rose-300">Résultat non enregistré : pas de connexion avec le serveur. Aucune récompense cette fois.</p>}
                {result.server && result.localWin && !won && <p className="m-0 text-xs font-bold text-slate-500">L’arbitre de KONAN n’a pas validé cette arrivée.</p>}
                {won && result.server && (
                  <>
                    <div className="grid grid-cols-2 gap-2.5 w-full">
                      <div className="rounded-2xl border-2 border-sky-500 bg-sky-50 dark:bg-sky-500/10 p-3"><span className="text-xs font-black text-sky-700 dark:text-sky-300">XP</span><b className="block text-3xl font-black tabular-nums">+{result.server.rewards.xp}</b></div>
                      <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 dark:bg-amber-500/10 p-3"><span className="text-xs font-black text-amber-700 dark:text-amber-300">Pièces</span><b className="block text-3xl font-black tabular-nums">+{result.server.rewards.coins}</b></div>
                    </div>
                    <p className="m-0 text-xs font-bold text-slate-500 dark:text-slate-400">{result.server.rewards.coins ? `Victoires récompensées aujourd’hui : ${result.server.rewardedToday}/${result.server.dailyCap}` : `Déjà ${result.server.dailyCap} victoires récompensées aujourd’hui : cette partie ne rapporte rien de plus.`}</p>
                  </>
                )}
                <div className="grid grid-cols-2 gap-2 w-full">
                  {[[`${acc} %`, 'Précision'], [`${result.ok}/${total}`, 'Bonnes réponses'], [String(result.best), 'Meilleure série'], [`${result.avg.toFixed(1).replace('.', ',')} s`, 'Temps moyen']].map(([v, l]) => (
                    <div key={l} className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-2.5"><b className="block text-xl font-black tabular-nums">{v}</b><span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">{l}</span></div>
                  ))}
                </div>
              </section>
              {live.current?.friend && (
                <button type="button" onClick={() => { const f = live.current?.friend; setOpp(null); setResult(null); if (f) void inviteFriend(f); }} className={`${btn} bg-fuchsia-500 border-fuchsia-700 text-white text-lg uppercase tracking-wide`}>
                  Revanche contre {live.current.friend.name} <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/10 text-sm normal-case">{unlimited ? '∞' : <>−{ENERGY_COST}</>}<Zap className="w-3.5 h-3.5 fill-current" /></span>
                </button>
              )}
              <button type="button" onClick={() => { setOpp(null); setResult(null); void startSearch(); }} className={`${btn} ${won ? 'bg-amber-400 border-amber-600 text-[#3B2400]' : 'bg-sky-500 border-sky-700 text-white'} text-lg uppercase tracking-wide`}>
                {live.current?.friend ? 'Partie rapide' : 'Rejouer'} <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/10 text-sm normal-case">{unlimited ? '∞' : <>−{ENERGY_COST}</>}<Zap className="w-3.5 h-3.5 fill-current" /></span>
              </button>
              <button type="button" onClick={() => { raceSfx.tap(); setOpp(null); setResult(null); setScreen('home'); setNow(Date.now()); }} className={`${btn} bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10`}>Menu du jeu</button>
            </div>
          );
        })()}
      </div>

      {ending && (
        <div className="fixed inset-0 z-[96] grid place-items-center bg-[rgba(5,10,25,.55)]" role="status">
          <div className="cq-ribbon rounded-2xl bg-amber-400 px-8 py-3.5 text-[clamp(28px,9vw,44px)] font-black uppercase text-[#3B2400] shadow-[0_7px_0_#C77700,0_18px_40px_rgba(0,0,0,.35)]">{ending}</div>
        </div>
      )}
      {quitAsk && (
        <div className="fixed inset-0 z-[97] grid place-items-center p-4 bg-[rgba(5,10,25,.55)]">
          <section role="dialog" aria-label="Abandonner" className="w-full max-w-sm rounded-[22px] bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-white/10 p-4 flex flex-col gap-3">
            <h2 className="m-0 text-2xl font-black">Abandonner la partie ?</h2>
            <p className="m-0 text-sm font-bold text-slate-600 dark:text-slate-300">{oppName} gagnera la course, et tu n’auras aucune récompense.</p>
            <button type="button" onClick={() => { raceSfx.tap(); setQuitAsk(false); }} className={`${btn} bg-sky-500 border-sky-700 text-white`}>Continuer à jouer</button>
            <button type="button" onClick={() => void forfeit()} className={`${btn} bg-rose-500 border-rose-700 text-white`}>Abandonner</button>
          </section>
        </div>
      )}
    </div>
  );
};

export default CourseAuxQuestionsView;
