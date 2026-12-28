/**
 * En-tête de l'accueil, design « aube » (fondateur, 2026-12-14 : l'intérieur aussi beau que le film).
 * Un ciel qui suit l'heure réelle (nuit étoilée, aube, journée, crépuscule), le bonjour, la bougie du jour,
 * et la peluche KONAN qui suit le doigt (ou le curseur) des yeux.
 * Tout est dessiné par le code (dégradés et cercles) : net sur tous les écrans, rien à télécharger.
 */
import React, { useEffect, useState } from 'react';
import { CANDLE_EVENT, getCandleSnapshot, type CandleSnapshot } from '../../lib/candle';
import { CandleIcon } from './CandleIcon';
import { LookingPlush } from '../landing/film/LookingPlush';
import { SantaKone } from './SantaKone';
import { dayPhaseAt, greetingAt, type DayPhase } from '../../lib/dayPhase';
import { isSnowSeason, SnowCap, SnowFall } from '../../components/konan-holiday-event/HolidaySnow';
import { useMascotCheer } from '../../lib/useMascotCheer';
import type { ScreenShape } from '../../lib/useScreenShape';
type SkyKind = DayPhase;

const SKY: Record<SkyKind, { bg: string; glow: string }> = {
  night: { bg: 'linear-gradient(165deg, #070F26 0%, #11245A 58%, #1E3A8A 100%)', glow: 'rgba(147, 197, 253, 0.35)' },
  dawn: { bg: 'linear-gradient(172deg, #1E3A8A 0%, #4F7BD8 46%, #F6B98A 100%)', glow: 'rgba(255, 214, 165, 0.75)' },
  day: { bg: 'linear-gradient(172deg, #1D4ED8 0%, #3B82F6 48%, #93C5FD 100%)', glow: 'rgba(255, 244, 214, 0.8)' },
  dusk: { bg: 'linear-gradient(172deg, #172554 0%, #4338CA 50%, #F08A6C 100%)', glow: 'rgba(255, 186, 140, 0.6)' },
};

/** Étoiles fixes (positions en %), la nuit et au crépuscule. */
const STARS = [
  [8, 18, 2], [17, 42, 1.5], [26, 12, 1.5], [34, 30, 2], [45, 9, 1.5], [52, 36, 1.5], [61, 16, 2],
  [70, 8, 1.5], [12, 64, 1.5], [40, 58, 1.5], [57, 66, 1.5], [24, 80, 1.5],
] as const;

/** Étoiles filantes : départ (x %, y %), retard (s), longueur de la traînée (px). */
const SHOOTING = [
  [78, 6, 1.5, 84], [52, 2, 6.2, 64], [92, 30, 10.4, 72],
] as const;

function useCandle(uid: string): CandleSnapshot {
  const [snap, setSnap] = useState<CandleSnapshot>(() => getCandleSnapshot(uid));
  useEffect(() => {
    const update = () => setSnap(getCandleSnapshot(uid));
    update();
    window.addEventListener(CANDLE_EVENT, update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener(CANDLE_EVENT, update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [uid]);
  return snap;
}

/** L'heure change pendant que l'appli est ouverte : le ciel suit (vérifié chaque minute). */
function useHour(): number {
  // Aperçu en développement seulement : ?heure=22 (ciel et salutation de cette heure-là)
  const forced = import.meta.env.DEV ? Number(new URLSearchParams(window.location.search).get('heure') ?? NaN) : NaN;
  const [hour, setHour] = useState(() => new Date().getHours());
  useEffect(() => {
    const t = window.setInterval(() => setHour(new Date().getHours()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  return Number.isFinite(forced) ? forced : hour;
}

/** Phrase courte (la pastille partage la ligne avec la peluche). */
function candleLine(c: CandleSnapshot): string {
  if (c.litToday) return c.streak > 1 ? `${c.streak} jours d’affilée` : 'Bougie allumée';
  if (c.streak > 0) return `Garde ta série : ${c.streak} j`;
  return 'Allume ta bougie';
}

/** Offre de l'élève : le prénom est doré (Pro) ou multicolore (Plus), comme dans le reste de l'appli. */
export type HeroPlan = 'free' | 'pro' | 'plus';

export const HomeHero: React.FC<{ userId: string; firstName: string; classLabel?: string; plan?: HeroPlan; shape?: ScreenShape }> = ({ userId, firstName, classLabel, plan = 'free', shape = 'tall' }) => {
  // Ordinateur : peluche plus grande dans un en-tête large ; téléphone couché : en-tête court
  const plush = shape === 'wide' ? 172 : shape === 'flat' ? 112 : 128;
  const hour = useHour();
  const kind = dayPhaseAt(hour);
  const sky = SKY[kind];
  const candle = useCandle(userId);
  const hello = greetingAt(hour);
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const dateLabel = date.charAt(0).toUpperCase() + date.slice(1);
  const starry = kind === 'night' || kind === 'dusk';
  const snow = isSnowSeason();
  const nameClass = plan === 'plus' ? 'plus-multicolor-shimmer-text' : plan === 'pro' ? 'gold-shimmer-text' : '';
  // Fondateur 2026-12-26 (« fais-les bouger ») : la peluche fait la fête au retour d'une leçon validée, saute si on la touche
  const { ref: plushRef, hop: plushHop } = useMascotCheer<HTMLButtonElement>();

  return (
    <div className={`relative ${snow ? 'mt-2.5' : ''}`}>
    {/* Fêtes : un tas de neige posé sur le bord du haut de l'en-tête */}
    {snow && <SnowCap height={26} overhang={9} bumps={9} className="inset-x-2" drips={[12, 34, 57, 79]} />}
    <section
      aria-label="Bienvenue"
      className={`k-hero relative isolate overflow-hidden rounded-[28px] px-5 pb-5 ${snow ? 'pt-6 flat:pt-4' : 'pt-5 flat:pt-3.5'} lg:px-7 flat:rounded-[22px] flat:px-4 flat:pb-3.5 text-white shadow-[0_18px_40px_-22px_rgba(30,64,175,0.75)]`}
      style={{ background: sky.bg, minHeight: shape === 'wide' ? 188 : shape === 'flat' ? 142 : 176 }}
    >
      {/* Ciel : astre et halo, étoiles la nuit */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="k-glow absolute rounded-full"
          style={{ width: 220, height: 220, right: -40, top: -70, background: `radial-gradient(closest-side, ${sky.glow}, rgba(255,255,255,0))` }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 34, height: 34, right: 44, top: 20,
            background: kind === 'night' ? 'radial-gradient(circle at 35% 35%, #FFFFFF, #DCE7FF 70%)' : 'radial-gradient(circle at 40% 40%, #FFFBEA, #FFE3A3 75%)',
            boxShadow: kind === 'night' ? '0 0 22px rgba(220,231,255,0.7)' : '0 0 30px rgba(255,227,163,0.9)',
            opacity: kind === 'dusk' ? 0.85 : 1,
          }}
        />
        {starry && STARS.map(([x, y, r], i) => (
          <span
            key={i}
            className="k-twinkle absolute rounded-full bg-white"
            style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, animationDelay: `${(i % 5) * 0.7}s` }}
          />
        ))}
        {/* La nuit : quelques étoiles filantes, de temps en temps (chacune à son rythme) */}
        {kind === 'night' && SHOOTING.map(([x, y, delay, len], i) => (
          <span key={`shoot-${i}`} className="k-shoot" style={{ left: `${x}%`, top: `${y}%`, width: len, animationDelay: `${delay}s` }} />
        ))}
        {/* Horizon doux en bas du ciel */}
        <div className="absolute inset-x-0 bottom-0 h-16" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.10))' }} />
      </div>

      <div className="relative pr-[118px] lg:pr-[150px] xl:pr-[190px] flat:pr-[96px]">
        <p className="text-[13px] font-semibold text-white/80">{dateLabel}</p>
        <h1 className="mt-1 font-display text-[28px] font-black leading-[1.08] tracking-tight lg:text-[30px] xl:text-[36px] flat:text-[22px]">
          {hello}
          {/* Prénom doré (Pro) ou multicolore (Plus), comme dans le reste de l'appli */}
          {firstName && <> <span className={nameClass}>{firstName}</span></>}
        </h1>
        {classLabel && (
          // Pas de text-white ici : le filet du mode jour (index.css) foncerait le texte ; la couleur vient de la section
        <span className="mt-2 inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[12px] font-bold ring-1 ring-white/25">
            {classLabel}
          </span>
        )}
      </div>

      <div
        className={`relative mt-4 flat:mt-2.5 inline-flex max-w-[calc(100%-110px)] items-center gap-1.5 rounded-full py-1.5 pl-1.5 pr-3.5 text-[13px] font-bold shadow-sm ${
          candle.litToday ? 'bg-white text-sky-700' : 'bg-white/90 text-slate-700'
        }`}
      >
        <CandleIcon level={candle.level} size={24} />
        <span className="truncate">{candleLine(candle)}</span>
      </div>

      {/* Fêtes : flocons qui tombent dans le ciel */}
      {snow && <SnowFall count={18} />}
      {/* La peluche KONÉ, posée sur l'horizon : calme au repos, elle saute quand on la touche et fait la fête
          au retour d'une leçon validée (fondateur 2026-12-26) ; pendant les Fêtes, en Père Noël */}
      <button type="button" ref={plushRef} onClick={plushHop} aria-label="KONÉ" className="absolute -bottom-1 right-0 lg:right-5 cursor-pointer">{snow ? <SantaKone size={plush} /> : <LookingPlush size={plush} still />}</button>
    </section>
    </div>
  );
};
