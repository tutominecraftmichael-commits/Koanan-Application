/**
 * LANDING « FILM » (fondateur, 2026-12-14 : « une landing page doit être comme un film, vivante,
 * en 4K, ultra performante »).
 *
 * Le défilement fait avancer le film, scène par scène :
 *   1. La nuit : une chambre dans le noir, le téléphone vibre, 22 h, le devoir est demain.
 *   2. Le chaos : matières et distractions tourbillonnent… une petite flamme s'allume, KONAN range la semaine.
 *   3. Chaque jour : une mini-leçon, une quête, la bougie de la série s'allume jour après jour.
 *   4. Le jour J : l'aube, la copie, la bonne note.
 *   5. Générique de fin : « Révise comme les meilleurs. » et le bouton Commencer.
 *
 * Tout est dessiné par le code (SVG et CSS) : net sur un écran 4K comme sur un petit téléphone, quelques
 * dizaines de Ko seulement, aucune vidéo à télécharger. Performance : un seul écouteur de défilement
 * (requestAnimationFrame) qui écrit la progression de chaque scène dans une variable CSS (--p) ; tout le reste
 * est calculé par le navigateur (transform et opacity seulement, pas de flou sur de grandes surfaces).
 */
import React, { useEffect, useRef } from 'react';
import { Bell, Gamepad2, MessageCircle, Moon, PlayCircle, Check, ChevronRight, ArrowRight } from 'lucide-react';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { TONES, type Tone } from '../../onboarding/burnout/ui';
import { FilmFeatures } from './FilmFeatures';

export interface LandingFilmProps {
  /** « Commencer » : le parcours d'accueil (classe, puis une vraie leçon avant l'inscription) */
  onStart: () => void;
  /** « J'ai déjà un compte » */
  onLogin: () => void;
}

const NIGHT = '#050A18';
const INK = '#0B1530';

// ---------------------------------------------------------------------------
// Petites formules CSS pilotées par la progression --p (0 → 1) de la scène
// ---------------------------------------------------------------------------
/** Visible entre a et b (fondu d'entrée et de sortie). */
const win = (a: number, b: number, k = 10) =>
  `min(clamp(0, (var(--p) - ${a}) * ${k}, 1), clamp(0, (${b} - var(--p)) * ${k}, 1))`;
/** Apparaît à partir de a et reste. */
const from = (a: number, k = 10) => `clamp(0, (var(--p) - ${a}) * ${k}, 1)`;
/** Avancement de 0 à 1 entre a et b. */
const seg = (a: number, b: number) => `clamp(0, (var(--p) - ${a}) / ${b - a}, 1)`;

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

// ---------------------------------------------------------------------------
// Styles (préfixe kf-, coupés si l'élève préfère moins de mouvement)
// ---------------------------------------------------------------------------
const STYLES = `
.kf-root { position: fixed; inset: 0; z-index: 40; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch; background: ${NIGHT}; color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased; }
.kf-scene { position: relative; }
.kf-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; contain: paint; }
.kf-layer { position: absolute; inset: 0; }
.kf-sub { position: absolute; z-index: 6; left: 0; right: 0; bottom: 7%; padding: 0 6vw; margin: 0; text-align: center;
  font-weight: 800; letter-spacing: -0.02em; line-height: 1.12; font-size: clamp(1.55rem, 5.6vw, 3.6rem);
  text-shadow: 0 2px 24px rgba(0,0,0,.55); will-change: opacity, transform; }
.kf-sub-ink { color: ${INK}; text-shadow: 0 1px 18px rgba(255,255,255,.6); }
.kf-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.kf-card { will-change: transform; }
.kf-wob { display: block; animation: kf-wob 3.2s ease-in-out infinite alternate; transition: transform .5s ease; }
.kf-late .kf-wob { animation: none; transform: none; }
.kf-float { animation: kf-float 5s ease-in-out infinite alternate; }
.kf-flicker { transform-box: fill-box; transform-origin: 50% 100%; animation: kf-flick 1.5s ease-in-out infinite alternate; }
.kf-buzz { animation: kf-buzz 2.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.kf-glowpulse { animation: kf-glowpulse 2.6s ease-in-out infinite; }
.kf-tw1 { animation: kf-tw 3.1s ease-in-out infinite alternate; }
.kf-tw2 { animation: kf-tw 4.3s ease-in-out infinite alternate; animation-delay: -1.7s; }
.kf-tw3 { animation: kf-tw 2.4s ease-in-out infinite alternate; animation-delay: -0.9s; }
.kf-hint { animation: kf-hint 1.6s ease-in-out infinite; }
.kf-btn { transition: transform .15s ease, box-shadow .15s ease, background-color .15s ease; }
.kf-btn:active { transform: translateY(3px); }
@keyframes kf-wob { from { transform: rotate(-4deg) translateY(-4px); } to { transform: rotate(4deg) translateY(4px); } }
@keyframes kf-float { from { transform: translateY(-8px); } to { transform: translateY(8px); } }
@keyframes kf-flick { 0% { transform: scale(1,1) skewX(0deg); } 35% { transform: scale(.95,1.07) skewX(2deg); } 70% { transform: scale(1.03,.96) skewX(-1.5deg); } 100% { transform: scale(.97,1.04) skewX(1deg); } }
@keyframes kf-buzz { 0%, 70%, 100% { transform: translateX(0) rotate(0); } 74% { transform: translateX(-3px) rotate(-2deg); } 78% { transform: translateX(3px) rotate(2deg); } 82% { transform: translateX(-3px) rotate(-1deg); } 86% { transform: translateX(2px) rotate(1deg); } }
@keyframes kf-glowpulse { 0%, 100% { opacity: .55; } 75% { opacity: 1; } }
@keyframes kf-tw { from { opacity: .25; } to { opacity: 1; } }
@keyframes kf-hint { 0%, 100% { transform: translateY(0); opacity: .55; } 50% { transform: translateY(7px); opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .kf-wob, .kf-float, .kf-flicker, .kf-buzz, .kf-glowpulse, .kf-tw1, .kf-tw2, .kf-tw3, .kf-hint { animation: none !important; }
}
`;

// ---------------------------------------------------------------------------
// Moteur de défilement : une seule mesure par image, rien quand rien ne bouge
// ---------------------------------------------------------------------------
/**
 * Le film a son propre défileur (position fixe, plein écran) : la page et l'appli ont `overflow-x: hidden`,
 * ce qui casse `position: sticky` ; ainsi les scènes restent collées à l'écran partout.
 */
function useFilmScroll(rootRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'));
    const last = new Map<HTMLElement, string>();
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = root.clientHeight || window.innerHeight;
      const vw = root.clientWidth || window.innerWidth;
      // Échelles des maquettes (téléphone, semaine, copie) : elles tiennent dans l'écran, sans jamais déborder
      root.style.setProperty('--ps', Math.min((vh * 0.5) / 500, (vw * 0.62) / 250, 1.25).toFixed(4));
      root.style.setProperty('--gs', Math.min((vw * 0.92) / 520, (vh * 0.5) / 330, 1.3).toFixed(4));
      root.style.setProperty('--cs', Math.min((vw * 0.78) / 300, (vh * 0.5) / 380, 1.3).toFixed(4));
      for (const s of scenes) {
        const r = s.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // scène loin de l'écran : on ne touche à rien
        const total = r.height - vh;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        const val = p.toFixed(4);
        if (last.get(s) !== val) {
          last.set(s, val);
          s.style.setProperty('--p', val);
          s.classList.toggle('kf-late', p > 0.6);
        }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [rootRef]);
}

// ---------------------------------------------------------------------------
// Éléments réutilisés
// ---------------------------------------------------------------------------
const Scene: React.FC<{ h: number; bg?: string; children: React.ReactNode; label: string }> = ({ h, bg, children, label }) => (
  <section data-scene className="kf-scene" aria-label={label} style={{ height: `${h}vh`, '--p': 0 } as CSSVars}>
    <div className="kf-stage" style={{ background: bg }}>{children}</div>
  </section>
);

const Sub: React.FC<{ a: number; b: number; ink?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ a, b, ink, children, style }) => (
  <p
    className={`kf-sub ${ink ? 'kf-sub-ink' : ''}`}
    style={{ opacity: win(a, b, 9), transform: `translate3d(0, calc((1 - ${from(a, 8)}) * 26px), 0)`, ...style }}
  >
    {children}
  </p>
);

/** Générateur pseudo-aléatoire fixe : le ciel est le même à chaque visite. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STARS = (() => {
  const rnd = seeded(42);
  return Array.from({ length: 90 }, (_, i) => ({ x: rnd() * 1000, y: rnd() * 1000, r: 0.8 + rnd() * 1.9, g: (i % 3) + 1 }));
})();

/** Ciel étoilé (trois groupes qui scintillent à des rythmes différents). */
const Starfield: React.FC<{ clip?: string; opacity?: string | number }> = ({ clip, opacity = 1 }) => (
  <g clipPath={clip} style={{ opacity }}>
    {[1, 2, 3].map((g) => (
      <g key={g} className={`kf-tw${g}`}>
        {STARS.filter((s) => s.g === g).map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E0F2FE" />)}
      </g>
    ))}
  </g>
);

/** La bougie de KONAN : cire bleue, flamme bleue qui vacille. `flame` = opacité CSS de la flamme. */
const FilmCandle: React.FC<{ w: number; flame?: string; still?: boolean }> = ({ w, flame = '1', still = false }) => (
  <svg width={w} height={w * 1.6} viewBox="0 0 100 160" aria-hidden="true" overflow="visible">
    <defs>
      <linearGradient id="kf-wax" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#38BDF8" /><stop offset="0.3" stopColor="#BAE6FD" /><stop offset="0.45" stopColor="#F0F9FF" />
        <stop offset="0.75" stopColor="#7DD3FC" /><stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="kf-flame" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#1E40AF" /><stop offset="0.4" stopColor="#2563EB" /><stop offset="0.8" stopColor="#38BDF8" /><stop offset="1" stopColor="#BAE6FD" />
      </linearGradient>
      <radialGradient id="kf-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#7DD3FC" stopOpacity="0.75" /><stop offset="0.45" stopColor="#38BDF8" stopOpacity="0.25" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <g style={{ opacity: flame }}>
      <circle cx="50" cy="36" r="46" fill="url(#kf-halo)" />
      <g className={still ? '' : 'kf-flicker'}>
        <path d="M51 4 C46 14 60 22 64 32 C68 42 62 54 50 54 C38 54 33 45 35 36 C36.5 29 41 25 43 20 C44 25 46 28 49 29 C46 21 46 12 51 4 Z" fill="url(#kf-flame)" />
        <path d="M50 22 C48 30 57 34 57 42 C57 48 54 51 50 51 C45 51 42 47 43 42 C44 38 47 36 48 33 C49 35 50 36 51 36 C49 31 49 26 50 22 Z" fill="#BAE6FD" />
        <path d="M50 36 C53 40 54 43 53.5 46 C53 48.5 51.6 49.5 50 49.5 C48.4 49.5 47 48.5 46.5 46 C46 43 47 40 50 36 Z" fill="#FFFFFF" />
      </g>
    </g>
    <path d="M50 63 Q48.5 58 51 53" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
    <rect x="28" y="62" width="44" height="88" rx="8" fill="url(#kf-wax)" />
    <ellipse cx="50" cy="63" rx="22" ry="5" fill="#E0F2FE" />
    <path d="M34 64 Q34 80 37 82 Q40 80 40 66" fill="#E0F2FE" />
    <ellipse cx="50" cy="152" rx="34" ry="6" fill="#0F172A" opacity="0.35" />
  </svg>
);

// ---------------------------------------------------------------------------
// Scène 1 : la nuit
// ---------------------------------------------------------------------------
/** Écran plus large que haut (ordinateur, téléphone couché) : la chambre entière reste visible. */
function useLandscape(): boolean {
  const query = '(min-aspect-ratio: 1/1)';
  const [wide, setWide] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

const SceneNight: React.FC = () => {
  const wide = useLandscape();
  return (
  <Scene h={250} label="La nuit avant le devoir" bg={`linear-gradient(180deg, ${NIGHT} 0%, #0A1430 60%, #070D1F 100%)`}>
    {/* Caméra : lent zoom vers le téléphone */}
    <div className="kf-layer" style={{ transform: 'scale(calc(1 + var(--p) * 0.32))', transformOrigin: '50% 74%' }}>
      {/* Téléphone debout : la scène remplit l'écran ; écran large : la chambre entière, le bureau continue sur les côtés */}
      <svg className="kf-svg" viewBox={wide ? '0 -40 1000 1151' : '0 0 1000 1000'} preserveAspectRatio={wide ? 'xMidYMid meet' : 'xMidYMid slice'} style={{ overflow: 'visible' }} aria-hidden="true">
        <defs>
          <clipPath id="kf-win"><rect x="388" y="118" width="224" height="284" rx="4" /></clipPath>
          <radialGradient id="kf-phoneglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#60A5FA" stopOpacity="0.55" /><stop offset="1" stopColor="#60A5FA" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="kf-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#CBD5E1" stopOpacity="0.10" /><stop offset="1" stopColor="#CBD5E1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Fenêtre : ciel étoilé et lune */}
        <rect x="388" y="118" width="224" height="284" fill="#081436" />
        <Starfield clip="url(#kf-win)" />
        <g clipPath="url(#kf-win)">
          <circle cx="560" cy="182" r="30" fill="#E2E8F0" />
          <circle cx="573" cy="172" r="28" fill="#081436" />
        </g>
        <rect x="380" y="110" width="240" height="300" rx="8" fill="none" stroke="#1B2850" strokeWidth="14" />
        <line x1="500" y1="112" x2="500" y2="408" stroke="#1B2850" strokeWidth="9" />
        <line x1="382" y1="262" x2="618" y2="262" stroke="#1B2850" strokeWidth="9" />
        {/* Clair de lune sur le mur */}
        <polygon points="388,402 612,402 760,780 240,780" fill="url(#kf-beam)" />
        {/* Bureau (déborde largement : il continue sur les côtés des écrans larges) */}
        <rect x="-3000" y="772" width="7000" height="1228" fill="#081022" />
        <rect x="-3000" y="766" width="7000" height="10" fill="#14203F" />
        {/* Pile de cahiers */}
        <rect x="262" y="738" width="150" height="16" rx="3" fill="#1E293B" />
        <rect x="270" y="722" width="138" height="16" rx="3" fill="#273449" />
        <rect x="258" y="706" width="146" height="16" rx="3" fill="#1E293B" />
        <rect x="276" y="690" width="126" height="16" rx="3" fill="#334155" />
        <rect x="262" y="754" width="152" height="14" rx="3" fill="#273449" />
        {/* Lampe éteinte */}
        <path d="M700 766 L700 640 L736 600" stroke="#1E293B" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M712 584 L772 600 L752 636 L700 616 Z" fill="#1E293B" />
        <ellipse cx="700" cy="768" rx="34" ry="7" fill="#1E293B" />
        {/* Réveil : 22:00 */}
        <rect x="560" y="712" width="92" height="56" rx="10" fill="#0F172A" stroke="#1E293B" strokeWidth="4" />
        <text x="606" y="750" textAnchor="middle" fontSize="27" fontWeight="700" fill="#F87171" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" className="kf-glowpulse">22:00</text>
        {/* Téléphone qui vibre */}
        <circle cx="500" cy="702" r="150" fill="url(#kf-phoneglow)" className="kf-glowpulse" />
        <g className="kf-buzz">
          <rect x="476" y="650" width="48" height="96" rx="9" fill="#0F172A" stroke="#334155" strokeWidth="3" />
          <rect x="481" y="657" width="38" height="80" rx="5" fill="#2563EB" />
          <rect x="485" y="664" width="30" height="9" rx="3" fill="#BFDBFE" />
          <rect x="485" y="677" width="22" height="6" rx="3" fill="#93C5FD" />
          <rect x="485" y="690" width="30" height="9" rx="3" fill="#BFDBFE" />
          <rect x="485" y="703" width="18" height="6" rx="3" fill="#93C5FD" />
        </g>
      </svg>
    </div>

    {/* Bandes de cinéma qui s'ouvrent */}
    <div className="kf-layer" aria-hidden="true" style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '11vh', background: '#000', transform: 'translateY(calc(var(--p) * -11vh))' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '11vh', background: '#000', transform: 'translateY(calc(var(--p) * 11vh))' }} />
    </div>

    {/* Générique d'ouverture */}
    <div className="kf-layer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: win(-1, 0.1, 10), pointerEvents: 'none' }}>
      <p style={{ margin: 0, fontSize: 'clamp(.8rem, 2.6vw, 1.05rem)', letterSpacing: '.45em', textTransform: 'uppercase', color: '#93C5FD', fontWeight: 700 }}>KONAN présente</p>
      <p style={{ margin: '14px 0 0', maxWidth: '88vw', textAlign: 'center', lineHeight: 1.05, fontSize: 'clamp(2.4rem, 11vw, 6rem)', fontWeight: 900, letterSpacing: '-0.03em', textShadow: '0 4px 40px rgba(37,99,235,.55)' }}>La veille du devoir</p>
      <div className="kf-hint" style={{ position: 'absolute', bottom: '2vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#CBD5E1', fontSize: 14, fontWeight: 600 }}>
        <span>Fais défiler pour lancer le film</span>
        <ChevronRight style={{ transform: 'rotate(90deg)' }} size={22} />
      </div>
    </div>

    <Sub a={0.14} b={0.4}>22 h.</Sub>
    <Sub a={0.42} b={0.68}>Ton devoir, c’est demain.</Sub>
    <Sub a={0.7} b={1.2}>Et tu n’as encore rien révisé.</Sub>
  </Scene>
  );
};

// ---------------------------------------------------------------------------
// Scène 2 : le chaos, puis la flamme, puis la semaine rangée
// ---------------------------------------------------------------------------
const WEEK: Array<[string, Array<[string, Tone]>]> = [
  ['Lun', [['Maths', 'blue'], ['Anglais', 'rose']]],
  ['Mar', [['Physique-Chimie', 'violet'], ['Français', 'orange']]],
  ['Mer', [['SVT', 'emerald'], ['Maths', 'blue']]],
  ['Jeu', [['Philosophie', 'indigo'], ['Espagnol', 'amber']]],
  ['Ven', [['Physique-Chimie', 'violet'], ['Économie', 'teal']]],
  ['Sam', [['Français', 'orange'], ['Informatique', 'sky']]],
];
/** Où chaque carte traîne pendant le chaos (vw, vh, degrés). */
const CHAOS: Array<[number, number, number]> = [
  [-30, -30, -24], [26, -34, 18], [-38, -4, 32], [34, -12, -20], [-26, 16, 14], [36, 12, 28],
  [-10, -40, -34], [14, 30, -12], [-40, 30, 22], [24, 36, -30], [-4, 42, 10], [40, -38, 24],
];
const DISTRACTIONS: Array<{ icon: React.ElementType; text: string; left: string; top: string }> = [
  { icon: MessageCircle, text: '47 messages non lus', left: '6%', top: '20%' },
  { icon: PlayCircle, text: 'Encore une vidéo ?', left: '58%', top: '13%' },
  { icon: Gamepad2, text: 'Une dernière partie…', left: '10%', top: '64%' },
  { icon: Bell, text: 'Nouvelle notification', left: '56%', top: '56%' },
  { icon: Moon, text: 'Il est déjà tard', left: '32%', top: '80%' },
];

const SceneChaos: React.FC = () => {
  const order = seg(0.56, 0.84);
  let n = -1;
  return (
    <Scene h={340} label="Trop de matières, puis KONAN range la semaine" bg={NIGHT}>
      <svg className="kf-svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Starfield opacity={0.55} />
      </svg>
      {/* La lumière de la bougie qui envahit l'écran */}
      {/* Halo rond (bords transparents : aucun rectangle visible quand il grandit) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', left: '50%', top: '13%', width: '180vmax', height: '180vmax', borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(56,189,248,0.42) 0%, rgba(37,99,235,0.2) 30%, rgba(37,99,235,0.06) 60%, rgba(5,10,24,0) 100%)',
          opacity: from(0.38, 4),
          transform: `translate(-50%, -50%) scale(calc(0.06 + ${seg(0.38, 0.72)} * 0.94))`,
          willChange: 'transform',
        }}
      />

      {/* Distractions qui s'éteignent quand la flamme s'allume */}
      {DISTRACTIONS.map(({ icon: Icon, text, left, top }, i) => (
        <div
          key={text}
          style={{ position: 'absolute', left, top, opacity: win(-1, 0.44, 8), transform: `scale(calc(1 - ${from(0.34, 6)} * 0.4))` }}
        >
          <div className="kf-float" style={{ animationDelay: `${-i * 1.1}s`, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 16, background: 'rgba(30,41,59,0.78)', border: '1px solid rgba(148,163,184,0.25)', color: '#E2E8F0', fontSize: 'clamp(12px, 3.3vw, 15px)', fontWeight: 600, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.35)' }}>
            <Icon size={18} color="#F87171" />
            {text}
          </div>
        </div>
      ))}

      {/* La bougie */}
      <div style={{ position: 'absolute', left: '50%', top: '6%', transform: `translateX(-50%) scale(calc(0.6 + ${from(0.38, 5)} * 0.4))`, opacity: from(0.36, 8) }}>
        <FilmCandle w={58} flame={from(0.4, 7)} />
      </div>

      {/* La semaine : cartes en vrac, puis rangées */}
      <div style={{ position: 'absolute', left: '50%', top: '27%', width: 520, transform: 'translateX(-50%) scale(var(--gs, 1))', transformOrigin: '50% 0' }}>
        {WEEK.map(([day, cards]) => (
          <div key={day} style={{ display: 'grid', gridTemplateColumns: '56px 1fr 1fr', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <span style={{ opacity: from(0.74, 6), color: '#93C5FD', fontWeight: 800, fontSize: 16 }}>{day}</span>
            {cards.map(([name, tone]) => {
              n += 1;
              const [dx, dy, rot] = CHAOS[n];
              return (
                <div
                  key={`${day}-${name}`}
                  className="kf-card"
                  style={{
                    '--q': order,
                    transform: `translate3d(calc(${dx}vw * (1 - var(--q))), calc(${dy}vh * (1 - var(--q))), 0) rotate(calc(${rot}deg * (1 - var(--q))))`,
                  } as CSSVars}
                >
                  <span className="kf-wob" style={{ animationDelay: `${-n * 0.37}s` }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 14px', borderRadius: 14, background: '#FFFFFF', color: INK, fontWeight: 700, fontSize: 15, boxShadow: '0 8px 24px rgba(2,6,23,.35)', borderLeft: `6px solid ${TONES[tone].fg}` }}>
                      <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: TONES[tone].fg, background: TONES[tone].bg, borderRadius: 8, padding: '3px 7px' }}>25 min</span>
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <Sub a={0.02} b={0.32}>Trop de matières. Trop de distractions.</Sub>
      <Sub a={0.38} b={0.56}>Puis une petite flamme s’allume.</Sub>
      <Sub a={0.62} b={1.2}>KONAN range ta semaine, à ton rythme.</Sub>
    </Scene>
  );
};

// ---------------------------------------------------------------------------
// Scène 3 : chaque jour, une mini-leçon, une quête, la bougie
// ---------------------------------------------------------------------------
const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const SceneDaily: React.FC = () => (
  <Scene h={330} label="Chaque jour, une mini-leçon et une quête" bg={NIGHT}>
    {/* Le ciel commence à s'éclaircir */}
    <div className="kf-layer" aria-hidden="true" style={{ background: 'linear-gradient(180deg, #0B1A44 0%, #1E3A8A 55%, #6D5BA8 85%, #F4A57A 100%)', opacity: seg(0.25, 1) }} />
    <svg className="kf-svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Starfield opacity={`calc(0.6 - ${seg(0.3, 0.9)} * 0.6)`} />
    </svg>

    {/* Le téléphone (maquette de 250 × 500, mise à l'échelle de l'écran) */}
    <div style={{ position: 'absolute', left: '50%', top: '5%', width: 250, height: 500, transform: 'translateX(-50%) scale(var(--ps, 1))', transformOrigin: '50% 0' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 38, background: '#0F172A', padding: 9, boxShadow: '0 30px 80px rgba(37,99,235,.35), 0 0 0 1px rgba(148,163,184,.25)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 30, overflow: 'hidden', background: 'linear-gradient(180deg, #DCEBFF 0%, #FFFFFF 40%)', color: INK }}>
          {/* Écran 1 : la mini-leçon */}
          <div style={{ position: 'absolute', inset: 0, padding: '26px 16px 16px', opacity: `calc(1 - ${from(0.5, 8)})` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, color: '#2563EB' }}>
              <span>Mini-leçon · Maths</span><span>4 min</span>
            </div>
            <div style={{ marginTop: 10, height: 10, borderRadius: 6, background: '#E2E8F0', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '100%', borderRadius: 6, background: '#22C55E', transform: `scaleX(calc(0.12 + ${seg(0.04, 0.4)} * 0.88))`, transformOrigin: '0 50%' }} />
            </div>
            <div style={{ marginTop: 16, borderRadius: 16, background: '#FFFFFF', border: '1px solid #E2E8F0', padding: 14, boxShadow: '0 1px 3px rgba(15,23,42,.06)' }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>Le discriminant</div>
              <div style={{ marginTop: 8, fontSize: 20, fontWeight: 800, color: '#2563EB', textAlign: 'center', fontFamily: 'Georgia, "Times New Roman", serif' }}>Δ = b² − 4ac</div>
              <div style={{ marginTop: 8, fontSize: 12, lineHeight: 1.45, color: '#475569' }}>Il dit combien de solutions a l’équation ax² + bx + c = 0.</div>
            </div>
            <div style={{ marginTop: 14, fontSize: 13, fontWeight: 700 }}>Que vaut Δ pour x² − 6x + 5 ?</div>
            {['4', '16', '36'].map((o) => (
              <div key={o} style={{ position: 'relative', marginTop: 8, height: 38, borderRadius: 12, border: '2px solid #E2E8F0', background: '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 12px', fontWeight: 800, fontSize: 15, overflow: 'hidden' }}>
                {o === '16' && <span style={{ position: 'absolute', inset: 0, background: '#DCFCE7', border: '2px solid #22C55E', borderRadius: 10, opacity: from(0.28, 10) }} />}
                <span style={{ position: 'relative' }}>{o}</span>
                {o === '16' && <Check size={18} color="#16A34A" style={{ position: 'relative', marginLeft: 'auto', opacity: from(0.28, 10) }} />}
              </div>
            ))}
            <div style={{ marginTop: 12, borderRadius: 12, background: '#22C55E', color: '#fff', fontWeight: 800, fontSize: 14, textAlign: 'center', padding: '10px 0', opacity: from(0.31, 10), transform: `translateY(calc((1 - ${from(0.31, 10)}) * 12px))` }}>
              Bonne réponse !
            </div>
          </div>

          {/* Écran 2 : la quête du jour */}
          <div style={{ position: 'absolute', inset: 0, padding: '26px 16px 16px', opacity: from(0.5, 8) }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#2563EB' }}>Quête du jour</div>
            <div style={{ marginTop: 10, fontSize: 18, fontWeight: 900, lineHeight: 1.2 }}>4 mini-leçons de Maths</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ position: 'relative', flex: 1, height: 44, borderRadius: 12, background: '#E2E8F0', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0, background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: from(0.53 + i * 0.03, 25) }}>
                    <Check size={20} color="#fff" strokeWidth={3} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center', opacity: from(0.66, 8) }}>
              <FilmCandle w={70} />
            </div>
            <div style={{ marginTop: 6, textAlign: 'center', fontWeight: 900, fontSize: 16, color: '#1D4ED8', opacity: from(0.68, 8) }}>Quête accomplie</div>
            <div style={{ textAlign: 'center', fontSize: 12, color: '#475569', marginTop: 4, opacity: from(0.7, 8) }}>Ta bougie est allumée pour aujourd’hui.</div>
          </div>
        </div>
      </div>
    </div>

    {/* La série : une bougie par jour */}
    <div style={{ position: 'absolute', left: '50%', top: 'calc(5% + 500px * var(--ps, 1) + 2.5vh)', transform: 'translateX(-50%)', display: 'flex', gap: 'clamp(6px, 2.2vw, 16px)', opacity: from(0.6, 8) }}>
      {DAYS.map((d, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <FilmCandle w={22} flame={from(0.64 + i * 0.045, 22)} still />
          <span style={{ fontSize: 11, fontWeight: 800, color: '#BFDBFE' }}>{d}</span>
        </div>
      ))}
    </div>

    <Sub a={0.02} b={0.36}>Une mini-leçon.</Sub>
    <Sub a={0.46} b={0.62}>Une quête.</Sub>
    <Sub a={0.66} b={1.2}>Chaque jour, ta bougie brille un peu plus.</Sub>
  </Scene>
);

// ---------------------------------------------------------------------------
// Scène 4 : le jour J
// ---------------------------------------------------------------------------
const SceneExam: React.FC = () => (
  <Scene h={250} label="Le jour du devoir" bg="linear-gradient(180deg, #0B1A44 0%, #1E3A8A 55%, #6D5BA8 85%, #F4A57A 100%)">
    {/* Le jour se lève : ciel bleu clair de KONAN */}
    <div className="kf-layer" aria-hidden="true" style={{ background: 'linear-gradient(180deg, #BFDBFE 0%, #DCEBFF 45%, #FFF7ED 100%)', opacity: seg(0.02, 0.45) }} />
    <div aria-hidden="true" style={{ position: 'absolute', left: '50%', bottom: '-62vmin', width: '110vmin', height: '110vmin', marginLeft: '-55vmin', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(253,230,138,.9) 0%, rgba(253,224,71,.45) 35%, rgba(251,191,36,.12) 70%, rgba(251,191,36,0) 100%)', transform: `translateY(calc((1 - ${seg(0, 0.5)}) * 40vh))` }} />

    {/* La copie (maquette 300 × 380) */}
    <div style={{ position: 'absolute', left: '50%', top: '9%', width: 300, height: 380, transform: `translateX(-50%) scale(var(--cs, 1)) translateY(calc((1 - ${seg(0.08, 0.4)}) * 70vh)) rotate(-3deg)`, transformOrigin: '50% 0' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 10, background: '#FFFFFF', boxShadow: '0 30px 70px rgba(15,23,42,.28)', padding: '24px 24px 20px', color: INK, backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 27px, #DBEAFE 27px 28px)', backgroundPosition: '0 70px' }}>
        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color: '#64748B' }}>Devoir surveillé</div>
        <div style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>Mathématiques</div>
        {[0.92, 0.75, 0.86, 0.6, 0.8, 0.7, 0.88].map((w, i) => (
          <div key={i} style={{ marginTop: i === 0 ? 30 : 15, height: 8, width: `${w * 100}%`, borderRadius: 4, background: '#CBD5E1' }} />
        ))}
      </div>
      {/* La note, tamponnée */}
      <div style={{ position: 'absolute', right: -18, top: -22, width: 118, height: 118, borderRadius: '50%', border: '6px solid #DC2626', color: '#DC2626', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,.9)', fontWeight: 900, opacity: from(0.44, 12), transform: `rotate(12deg) scale(calc(2.4 - ${from(0.44, 6)} * 1.4))` }}>
        <span style={{ fontSize: 38, lineHeight: 1, fontFamily: 'Georgia, "Times New Roman", serif' }}>16</span>
        <span style={{ fontSize: 16, borderTop: '3px solid #DC2626', marginTop: 2, paddingTop: 1 }}>20</span>
      </div>
      <div style={{ position: 'absolute', left: 20, bottom: 18, fontSize: 24, fontWeight: 700, fontStyle: 'italic', color: '#DC2626', fontFamily: 'Georgia, "Times New Roman", serif', opacity: from(0.52, 10) }}>Très bien !</div>
    </div>

    <Sub a={0.06} b={0.4} ink>Le jour J…</Sub>
    <Sub a={0.46} b={1.2} ink>…tu es prêt.</Sub>
  </Scene>
);

// ---------------------------------------------------------------------------
// Générique de fin
// ---------------------------------------------------------------------------
const FinalCredits: React.FC<LandingFilmProps> = ({ onStart, onLogin }) => (
  <section id="kf-fin" aria-label="Commencer avec KONAN" style={{ position: 'relative', minHeight: '100svh', background: 'linear-gradient(180deg, #FFF7ED 0%, #DCEBFF 30%, #F1F7FF 70%, #FFFFFF 100%)', color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '12vh 6vw 8vh', textAlign: 'center' }}>
    <KonanMascot pose="jump" size={150} />
    <h1 style={{ margin: '18px 0 0', fontSize: 'clamp(2.3rem, 8.5vw, 5.4rem)', fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1.02, maxWidth: 900 }}>
      Révise comme <span style={{ color: '#2563EB' }}>les meilleurs.</span>
    </h1>
    <p style={{ margin: '18px auto 0', maxWidth: 560, fontSize: 'clamp(1rem, 3.6vw, 1.2rem)', lineHeight: 1.55, color: '#475569', fontWeight: 500 }}>
      Des cours complets, des exercices corrigés pas à pas et une semaine de révision faite pour ton rythme. Tes leçons marchent même sans Internet.
    </p>
    <div style={{ marginTop: 30, width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <button type="button" onClick={onStart} className="kf-btn" style={{ height: 58, borderRadius: 18, border: 0, background: '#2563EB', color: '#fff', fontSize: 17, fontWeight: 800, boxShadow: '0 5px 0 #1E40AF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        Commencer <ArrowRight size={20} />
      </button>
      <button type="button" onClick={onLogin} className="kf-btn" style={{ height: 54, borderRadius: 18, border: '2px solid #CBD5E1', background: '#FFFFFF', color: INK, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>
        J’ai déjà un compte
      </button>
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// Le film
// ---------------------------------------------------------------------------
export const LandingFilm: React.FC<LandingFilmProps> = ({ onStart, onLogin }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useFilmScroll(rootRef);

  // Barre du téléphone couleur nuit pendant le film
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const before = meta?.getAttribute('content');
    if (meta && !document.getElementById('konan-splash')) meta.setAttribute('content', NIGHT);
    rootRef.current?.scrollTo(0, 0);
    return () => { if (meta && before) meta.setAttribute('content', before); };
  }, []);

  // « Passer » : le film s'arrête, on arrive sur « Comment ça marche »
  const skip = () => document.getElementById('kf-features')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div ref={rootRef} className="kf-root" data-film-scroller="">
      <style>{STYLES}</style>
      {/* Barre du haut : lisible sur la nuit comme sur le ciel clair */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'max(12px, env(safe-area-inset-top)) 16px 12px', pointerEvents: 'none' }}>
        <span style={{ pointerEvents: 'auto', padding: '8px 14px', borderRadius: 999, background: 'rgba(5,10,24,.55)', color: '#fff', fontWeight: 900, letterSpacing: '.2em', fontSize: 13 }}>KONAN</span>
        <span style={{ display: 'flex', gap: 8, pointerEvents: 'auto' }}>
          <button type="button" onClick={skip} style={{ padding: '8px 14px', borderRadius: 999, border: 0, background: 'rgba(5,10,24,.55)', color: '#E2E8F0', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Passer ›</button>
          <button type="button" onClick={onLogin} style={{ padding: '8px 14px', borderRadius: 999, border: 0, background: 'rgba(37,99,235,.9)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Se connecter</button>
        </span>
      </header>

      <SceneNight />
      <SceneChaos />
      <SceneDaily />
      <SceneExam />
      <FilmFeatures />
      <FinalCredits onStart={onStart} onLogin={onLogin} />
    </div>
  );
};

export default LandingFilm;
