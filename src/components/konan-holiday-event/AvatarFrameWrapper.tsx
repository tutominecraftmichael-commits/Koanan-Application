import React, { useId, useMemo } from 'react';
import type { ProfileFrameId } from './eventConfig';
import { useLightMode } from './HolidaySnow';

export interface AvatarFrameWrapperProps {
  frameId: ProfileFrameId | null | undefined;
  size: number;
  children: React.ReactNode;
  className?: string;
  /** Figé (cartes de la boutique : beaucoup d'aperçus animés à la fois ralentissaient les téléphones). */
  still?: boolean;
}

const FRAME_CSS = `
@keyframes khe-f-tw { 0%,100% { opacity: .25; transform: scale(.75); } 50% { opacity: 1; transform: scale(1.15); } }
@keyframes khe-f-glow { 0%,100% { opacity: .45; } 50% { opacity: .9; } }
@keyframes khe-f-snow { 0% { transform: translate3d(0,0,0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translate3d(var(--fx), var(--fy), 0); opacity: 0; } }
@keyframes khe-f-bow { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
@keyframes khe-f-flame { 0% { transform: translateY(8%) scale(.55, .45); opacity: 0; } 18% { opacity: 1; } 55% { transform: translateY(-14%) scale(1, 1); opacity: .95; } 100% { transform: translateY(-58%) scale(.35, .8); opacity: 0; } }
@keyframes khe-f-sway { 0%,100% { transform: skewX(-6deg); } 50% { transform: skewX(6deg); } }
@keyframes khe-f-ember { 0% { transform: translate(0,0) scale(1); opacity: 0; } 12% { opacity: 1; } 100% { transform: translate(var(--ex), var(--ey)) scale(.2); opacity: 0; } }
@keyframes khe-f-burst { 0%, 8% { transform: scale(.15); opacity: 0; } 16% { opacity: 1; } 55% { transform: scale(1); opacity: .95; } 78%, 100% { transform: scale(1.18); opacity: 0; } }
@keyframes khe-f-shine { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
.khe-f-still .khe-f-anim, .khe-f-still .khe-f-motion { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) { .khe-f-anim { animation: none !important; } .khe-f-motion { display: none !important; } }
`;

/** Marge du cadre autour d'une photo de `size` px (même calcul que dans le cadre). */
export const framePad = (size: number) => Math.max(6, Math.round(size * 0.14));

const FLAME_PATH = 'M10 0 C 12 7, 19 11, 18.5 21 C 18 28, 13.5 32, 10 32 C 6.5 32, 2 28, 1.5 21 C 1 13, 7 9.5, 10 0 Z';

/**
 * Une langue de flamme (goutte pointue vers le haut) avec cœur clair. Contour et lueur dessinés DANS le SVG
 * (plus de filtre CSS par flamme : recalculé à chaque image, il faisait ramer les téléphones).
 */
const FlameShape: React.FC<{ w: number; h: number; gid: string; core?: boolean; edge?: string; halo?: string }> = ({ w, h, gid, core = true, edge, halo }) => (
  <svg viewBox="0 0 20 32" width={w} height={h} aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
    {halo && <path d={FLAME_PATH} fill={halo} transform="translate(10 32) scale(1.3) translate(-10 -32)" opacity=".35" />}
    <path d={FLAME_PATH} fill={`url(#${gid})`} stroke={edge} strokeWidth={edge ? 1.1 : 0} />
    {core && <path d="M10 12 C 11.5 16, 15 18, 14.5 23.5 C 14 28, 12 30, 10 30 C 8 30, 6 28, 5.5 23.5 C 5.2 19, 8.5 16.5, 10 12 Z" fill="#F0F9FF" opacity=".85" />}
  </svg>
);

/**
 * Cadres de profil de l'Événement Fêtes (gardés à vie) :
 * - frame_christmas « Noël animé » : couronne de sapin, baies, guirlande dont les ampoules s'allument à tour de rôle,
 *   flocons qui tombent sur la couronne, nœud doré qui se balance, halo doré qui respire ;
 * - frame_occult « Énergie occulte » : une aura de flammes bleues et violettes qui MONTENT autour de la photo
 *   (les plus hautes au-dessus de la tête), quelques petites qui passent devant le bord de la photo, des braises
 *   qui s'envolent. Rien ne tourne en rond ;
 * - frame_newyear « Feux du Nouvel An » (2026-12-21) : anneau doré, étoiles qui scintillent dessus et feux
 *   d'artifice qui éclatent l'un après l'autre autour de la photo.
 * Immobiles avec « réduire les animations ».
 */
export const AvatarFrameWrapper: React.FC<AvatarFrameWrapperProps> = ({ frameId, size, children, className = '', still = false }) => {
  const uid = useId().replace(/:/g, '');
  // Mode jour : couleurs plus profondes et contours, sinon flammes, halo et flocons disparaissent sur le fond clair
  const light = useLightMode();
  const pad = framePad(size);
  // Petites photos (ligue : jusqu'à 30 lignes) : moins de flammes, pour rester fluide sur les téléphones modestes
  const small = size < 60;
  const outer = size + pad * 2;
  const c = outer / 2;
  const ringR = size / 2 + pad * 0.48;

  // Flammes : réparties autour de la photo, plus hautes sur le dessus, décalées dans le temps
  const flames = useMemo(() => {
    const out: { key: string; x: number; y: number; w: number; h: number; dur: number; delay: number; layer: 'outer' | 'inner' }[] = [];
    const n = small ? 12 : 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2 + (i % 2 ? 0.09 : 0);
      const up = Math.max(0, -Math.sin(a)); // 1 en haut, 0 sur les côtés et en bas
      const side = Math.abs(Math.cos(a));
      const low = Math.max(0, Math.sin(a)); // bas : petites flammes qui lèchent le bord
      const r = size / 2 + pad * 0.3;
      const scale = 0.6 + up * 1.05 + side * 0.4 - low * 0.15;
      for (const layer of ['outer', 'inner'] as const) {
        const w = pad * (layer === 'outer' ? 2.1 : 1.35) * (0.75 + scale * 0.3);
        const h = pad * (layer === 'outer' ? 2.7 : 1.95) * scale;
        out.push({
          key: `${layer}${i}`,
          x: c + Math.cos(a) * r,
          y: c + Math.sin(a) * r + h * 0.42,
          w,
          h,
          dur: (layer === 'outer' ? 1.5 : 1.1) + ((i * 7) % 5) * 0.12,
          delay: -(((i * 5) % 9) * 0.17 + (layer === 'inner' ? 0.3 : 0)),
          layer,
        });
      }
    }
    return out;
  }, [size, pad, c, small]);

  // Flammes DEVANT la photo (fondateur 2026-12-21 : « ça doit brûler un peu devant aussi… je dis bien un peu ») :
  // quelques petites langues bleues qui partent du bord de la photo, sur les côtés et en bas, jamais sur le visage
  const frontFlames = useMemo(() => (small ? [-0.2, 0.24, 0.5, 0.76, 1.2] : [-0.2, 0.02, 0.24, 0.5, 0.76, 0.98, 1.2]).map((t, i) => {
    const a = t * Math.PI;
    const low = Math.max(0, Math.sin(a)); // en bas : plus petites
    const w = pad * (1.05 - low * 0.25);
    const h = pad * (1.75 - low * 0.55);
    return {
      key: i,
      x: c + Math.cos(a) * (size / 2 - pad * 0.05),
      y: c + Math.sin(a) * (size / 2 - pad * 0.05) + h * 0.3,
      w,
      h,
      dur: 1.05 + (i % 3) * 0.16,
      delay: -i * 0.29,
    };
  }), [size, pad, c, small]);

  const embers = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    return {
      key: i,
      x: c + Math.cos(a) * ringR,
      y: c + Math.sin(a) * ringR,
      ex: `${(i - 3) * pad * 0.35}px`,
      ey: `${-pad * (2.6 + (i % 3) * 0.7)}px`,
      dur: 1.6 + (i % 3) * 0.45,
      delay: -i * 0.37,
      s: Math.max(2, pad * (0.16 + (i % 2) * 0.08)),
    };
  }), [c, ringR, pad]);

  const snow = useMemo(() => Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI * 0.85 + i * 0.34;
    return { key: i, x: c + Math.cos(a) * (ringR + pad * 0.2), y: c + Math.sin(a) * (ringR + pad * 0.2) - pad * 0.6, fx: `${(i % 2 ? 1 : -1) * pad * 0.4}px`, fy: `${pad * 2.2}px`, dur: 2.4 + (i % 3) * 0.6, delay: -i * 0.55, s: Math.max(2, pad * 0.22) };
  }), [c, ringR, pad]);

  // Feux du Nouvel An : bouquets d'étincelles qui éclatent l'un après l'autre autour de la photo
  const bursts = useMemo(() => {
    // Angles (× π) : seulement au-dessus et sur les côtés, jamais sous la photo (là où est écrit le nom)
    const spots = [-0.5, -0.18, -0.82, 0.06, -1.06, -0.34, -0.66];
    const cols = light ? ['#B45309', '#BE185D', '#0369A1', '#7C3AED', '#C2410C', '#047857', '#B45309'] : ['#FDE047', '#F9A8D4', '#67E8F9', '#C4B5FD', '#FDBA74', '#86EFAC', '#FFFFFF'];
    return spots.map((t, i) => {
      const a = t * Math.PI; // surtout au-dessus et sur les côtés
      const r = ringR + pad * (0.6 + (i % 3) * 0.14);
      return { key: i, x: c + Math.cos(a) * r, y: c + Math.sin(a) * r, len: pad * (0.72 + (i % 2) * 0.22), col: cols[i], dur: 2.1 + (i % 3) * 0.35, delay: -i * 0.62 };
    });
  }, [c, ringR, pad, light]);

  if (!frameId) return <span className={`relative inline-flex shrink-0 ${className}`}>{children}</span>;

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${still ? 'khe-f-still' : ''} ${className}`} style={{ width: outer, height: outer }}>
      <style>{FRAME_CSS}</style>

      {frameId === 'frame_christmas' && (
        <>
          {/* Halo doré qui respire */}
          <span aria-hidden="true" className="khe-f-anim pointer-events-none absolute rounded-full" style={{ inset: -pad * 0.35, background: light ? 'radial-gradient(circle, transparent 57%, rgba(217,119,6,.55) 65%, transparent 77%)' : 'radial-gradient(circle, transparent 58%, rgba(250,204,21,.45) 66%, transparent 76%)', animation: 'khe-f-glow 2.6s ease-in-out infinite' }} />
          <svg className="pointer-events-none absolute inset-0 overflow-visible" width={outer} height={outer} viewBox={`0 0 ${outer} ${outer}`} aria-hidden="true">
            {/* Couronne : trois épaisseurs d'aiguilles */}
            {light && <circle cx={c} cy={c} r={ringR} fill="none" stroke="#052E16" strokeWidth={pad * 1.1 + 2.5} />}
            <circle cx={c} cy={c} r={ringR} fill="none" stroke="#14532D" strokeWidth={pad * 1.1} />
            <circle cx={c} cy={c} r={ringR} fill="none" stroke="#22C55E" strokeWidth={pad * 0.62} strokeDasharray={`${pad * 0.5} ${pad * 0.42}`} strokeLinecap="round" />
            <circle cx={c} cy={c} r={ringR + pad * 0.22} fill="none" stroke="#15803D" strokeWidth={pad * 0.36} strokeDasharray={`${pad * 0.32} ${pad * 0.7}`} strokeLinecap="round" />
            <circle cx={c} cy={c} r={ringR - pad * 0.26} fill="none" stroke="#4ADE80" strokeWidth={pad * 0.18} strokeDasharray={`${pad * 0.22} ${pad * 0.6}`} strokeLinecap="round" opacity=".8" />
            {/* Baies rouges */}
            {Array.from({ length: 9 }, (_, i) => {
              const a = (i / 9) * Math.PI * 2 + 0.35;
              return (
                <g key={`b${i}`}>
                  <circle cx={c + Math.cos(a) * ringR} cy={c + Math.sin(a) * ringR} r={pad * 0.22} fill="#DC2626" stroke="#7F1D1D" strokeWidth={0.8} />
                  <circle cx={c + Math.cos(a) * ringR - pad * 0.07} cy={c + Math.sin(a) * ringR - pad * 0.07} r={pad * 0.07} fill="#FECACA" />
                </g>
              );
            })}
            {/* Guirlande : les ampoules s'allument l'une après l'autre (chenillard) */}
            {Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const x = c + Math.cos(a) * (ringR - pad * 0.15);
              const y = c + Math.sin(a) * (ringR - pad * 0.15);
              const col = (light ? ['#FACC15', '#FEF9C3', '#EF4444', '#3B82F6'] : ['#FDE047', '#FFFFFF', '#F87171', '#60A5FA'])[i % 4];
              return (
                <g key={`l${i}`}>
                  <circle cx={x} cy={y} r={pad * 0.34} fill={col} opacity=".25" className="khe-f-anim" style={{ transformOrigin: `${x}px ${y}px`, animation: `khe-f-tw 1.68s ease-in-out ${i * 0.12}s infinite` }} />
                  <circle cx={x} cy={y} r={pad * 0.15} fill={col} className="khe-f-anim" style={{ transformOrigin: `${x}px ${y}px`, animation: `khe-f-tw 1.68s ease-in-out ${i * 0.12}s infinite` }} />
                </g>
              );
            })}
            {/* Nœud doré en bas, qui se balance */}
            <g transform={`translate(${c} ${c + ringR})`}>
              <g className="khe-f-anim" style={{ transformOrigin: '0px 0px', animation: 'khe-f-bow 2.4s ease-in-out infinite' }}>
                <path d={`M0 0 C ${-pad} ${-pad * 0.9}, ${-pad * 1.5} ${pad * 0.2}, ${-pad * 0.2} ${pad * 0.25} Z`} fill="#F59E0B" stroke="#B45309" strokeWidth={1} />
                <path d={`M0 0 C ${pad} ${-pad * 0.9}, ${pad * 1.5} ${pad * 0.2}, ${pad * 0.2} ${pad * 0.25} Z`} fill="#F59E0B" stroke="#B45309" strokeWidth={1} />
                <path d={`M-2 2 l ${-pad * 0.45} ${pad * 0.9} M2 2 l ${pad * 0.45} ${pad * 0.9}`} stroke="#D97706" strokeWidth={pad * 0.22} strokeLinecap="round" />
                <circle r={pad * 0.24} fill="#FBBF24" stroke="#B45309" strokeWidth={1} />
              </g>
            </g>
          </svg>
          {/* Flocons qui tombent sur la couronne */}
          {snow.map((s) => (
            <span key={s.key} aria-hidden="true" className={`khe-f-motion pointer-events-none absolute rounded-full ${light ? 'bg-sky-100 ring-1 ring-sky-500/70' : 'bg-white shadow-[0_0_4px_rgba(255,255,255,0.9)]'}`} style={{ left: s.x, top: s.y, width: s.s, height: s.s, animation: `khe-f-snow ${s.dur}s linear ${s.delay}s infinite`, ['--fx' as string]: s.fx, ['--fy' as string]: s.fy }} />
          ))}
        </>
      )}

      {frameId === 'frame_occult' && (
        <>
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <linearGradient id={`fo-${uid}`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor={light ? '#4C1D95' : '#6D28D9'} stopOpacity={light ? 1 : 0.95} />
                <stop offset=".45" stopColor={light ? '#6D28D9' : '#7C3AED'} stopOpacity={light ? 0.95 : 0.85} />
                <stop offset="1" stopColor={light ? '#8B5CF6' : '#C084FC'} stopOpacity={light ? 0.25 : 0} />
              </linearGradient>
              <linearGradient id={`fi-${uid}`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor={light ? '#1E40AF' : '#2563EB'} />
                <stop offset=".5" stopColor={light ? '#0284C7' : '#38BDF8'} />
                <stop offset="1" stopColor={light ? '#22D3EE' : '#A5F3FC'} stopOpacity={light ? 0.35 : 0.1} />
              </linearGradient>
            </defs>
          </svg>
          {/* Lueur d'énergie derrière tout */}
          <span aria-hidden="true" className="khe-f-anim pointer-events-none absolute rounded-full blur-[7px]" style={{ inset: -pad * 0.2, background: light ? 'radial-gradient(circle, rgba(37,99,235,.55) 50%, rgba(91,33,182,.6) 64%, transparent 75%)' : 'radial-gradient(circle, rgba(56,189,248,.6) 50%, rgba(124,58,237,.5) 64%, transparent 74%)', animation: 'khe-f-glow 1.8s ease-in-out infinite' }} />
          {/* Flammes qui montent (couche violette derrière, couche bleue devant) */}
          {flames.map((f) => (
            <span
              key={f.key}
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{ left: f.x - f.w / 2, top: f.y - f.h, width: f.w, height: f.h, zIndex: f.layer === 'outer' ? 1 : 2 }}
            >
              <span className="khe-f-anim block h-full w-full" style={{ transformOrigin: '50% 100%', animation: `khe-f-flame ${f.dur}s ease-out ${f.delay}s infinite` }}>
                <span className="khe-f-anim block h-full w-full" style={{ transformOrigin: '50% 100%', animation: `khe-f-sway ${f.dur * 0.7}s ease-in-out ${f.delay}s infinite` }}>
                  <FlameShape
                    w={f.w}
                    h={f.h}
                    gid={f.layer === 'outer' ? `fo-${uid}` : `fi-${uid}`}
                    core={f.layer === 'inner'}
                    edge={light ? (f.layer === 'outer' ? 'rgba(46,16,101,.85)' : 'rgba(30,58,138,.9)') : undefined}
                    halo={f.layer === 'inner' ? (light ? 'rgba(2,132,199,.7)' : 'rgba(56,189,248,.9)') : undefined}
                  />
                </span>
              </span>
            </span>
          ))}
          {/* Anneau sombre net autour de la photo */}
          <span aria-hidden="true" className="pointer-events-none absolute rounded-full" style={{ width: size + pad * 0.7, height: size + pad * 0.7, zIndex: 3, background: '#0B1024', boxShadow: `0 0 0 ${Math.max(1.5, pad * 0.16)}px #38BDF8, 0 0 ${pad}px rgba(56,189,248,.8)` }} />
          {/* Braises qui s'envolent */}
          {embers.map((e) => (
            <span key={e.key} aria-hidden="true" className="khe-f-motion pointer-events-none absolute rounded-full" style={{ left: e.x, top: e.y, width: e.s, height: e.s, zIndex: 4, background: light ? (e.key % 2 ? '#0EA5E9' : '#7C3AED') : (e.key % 2 ? '#A5F3FC' : '#DDD6FE'), boxShadow: `0 0 ${e.s * 2}px ${e.key % 2 ? '#22D3EE' : '#A78BFA'}`, animation: `khe-f-ember ${e.dur}s ease-out ${e.delay}s infinite`, ['--ex' as string]: e.ex, ['--ey' as string]: e.ey }} />
          ))}
        </>
      )}

      {frameId === 'frame_newyear' && (
        <>
          {/* Halo doré */}
          <span aria-hidden="true" className="khe-f-anim pointer-events-none absolute rounded-full" style={{ inset: -pad * 0.3, background: light ? 'radial-gradient(circle, transparent 58%, rgba(180,83,9,.4) 66%, transparent 78%)' : 'radial-gradient(circle, transparent 58%, rgba(253,224,71,.42) 66%, transparent 78%)', animation: 'khe-f-shine 2.2s ease-in-out infinite' }} />
          <svg className="pointer-events-none absolute inset-0 overflow-visible" width={outer} height={outer} viewBox={`0 0 ${outer} ${outer}`} aria-hidden="true">
            <defs>
              <linearGradient id={`ny-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={light ? '#FBBF24' : '#FEF08A'} />
                <stop offset=".45" stopColor={light ? '#B45309' : '#F59E0B'} />
                <stop offset=".7" stopColor={light ? '#F59E0B' : '#FDE68A'} />
                <stop offset="1" stopColor={light ? '#92400E' : '#D97706'} />
              </linearGradient>
            </defs>
            {/* Anneau doré épais, filet sombre pour le mode jour */}
            {light && <circle cx={c} cy={c} r={ringR} fill="none" stroke="#78350F" strokeWidth={pad * 0.78 + 2} />}
            <circle cx={c} cy={c} r={ringR} fill="none" stroke={`url(#ny-${uid})`} strokeWidth={pad * 0.78} />
            <circle cx={c} cy={c} r={ringR + pad * 0.24} fill="none" stroke={light ? '#FDE68A' : '#FFFBEB'} strokeWidth={Math.max(1, pad * 0.08)} opacity=".75" />
            {/* Petites étoiles dorées posées sur l'anneau, qui scintillent */}
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2 + 0.2;
              const x = c + Math.cos(a) * ringR;
              const y = c + Math.sin(a) * ringR;
              const s = pad * 0.3;
              return (
                <path
                  key={`s${i}`}
                  d={`M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z`}
                  fill={light ? '#FFFBEB' : '#FFFFFF'}
                  stroke={light ? '#92400E' : 'none'}
                  strokeWidth={0.6}
                  className="khe-f-anim"
                  style={{ transformOrigin: `${x}px ${y}px`, animation: `khe-f-tw 1.9s ease-in-out ${i * 0.24}s infinite` }}
                />
              );
            })}
            {/* Feux d'artifice : rayons qui éclatent puis s'éteignent */}
            {bursts.map((b) => (
              <g key={`f${b.key}`} className="khe-f-motion" style={{ transformOrigin: `${b.x}px ${b.y}px`, animation: `khe-f-burst ${b.dur}s ease-out ${b.delay}s infinite` }}>
                {Array.from({ length: 10 }, (_, k) => {
                  const a = (k / 10) * Math.PI * 2;
                  return (
                    <line
                      key={k}
                      x1={b.x + Math.cos(a) * b.len * 0.3}
                      y1={b.y + Math.sin(a) * b.len * 0.3}
                      x2={b.x + Math.cos(a) * b.len}
                      y2={b.y + Math.sin(a) * b.len}
                      stroke={b.col}
                      strokeWidth={Math.max(1.2, pad * 0.13)}
                      strokeLinecap="round"
                    />
                  );
                })}
                <circle cx={b.x} cy={b.y} r={Math.max(1, pad * 0.1)} fill={b.col} />
              </g>
            ))}
          </svg>
        </>
      )}

      <span className="relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full" style={{ width: size, height: size }}>
        {children}
      </span>

      {/* Énergie occulte : quelques petites flammes qui passent DEVANT la photo */}
      {frameId === 'frame_occult' && frontFlames.map((f) => (
        <span key={`ff${f.key}`} aria-hidden="true" className="pointer-events-none absolute" style={{ left: f.x - f.w / 2, top: f.y - f.h, width: f.w, height: f.h, zIndex: 11, opacity: 0.92 }}>
          <span className="khe-f-anim block h-full w-full" style={{ transformOrigin: '50% 100%', animation: `khe-f-flame ${f.dur}s ease-out ${f.delay}s infinite` }}>
            <FlameShape w={f.w} h={f.h} gid={`fi-${uid}`} edge={light ? 'rgba(30,58,138,.9)' : undefined} halo={light ? undefined : 'rgba(56,189,248,.9)'} />
          </span>
        </span>
      ))}
    </span>
  );
};
