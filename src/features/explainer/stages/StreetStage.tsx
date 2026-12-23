/**
 * La rue (2nde, leçon 1 « Le mouvement ») : un bus qui roule, Awa assise dedans avec son livre, son voisin,
 * le chauffeur, et Yao debout sur le trottoir. La même scène se regarde de deux points de vue :
 *  - depuis le trottoir (caméra fixe) : le bus traverse l'écran ;
 *  - depuis le bus (caméra qui suit le bus) : le bus reste sur place, ce sont les arbres et Yao qui reculent.
 * Des règles de mesure montrent ce qui change (la distance Awa ↔ Yao) et ce qui ne change pas (Awa ↔ son voisin).
 * L'élève change lui-même de point de vue.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';

export type StreetView = 'ground' | 'bus';

export interface StreetState {
  view: StreetView;
  /** Noms affichés au-dessus des personnages. */
  names?: ('awa' | 'yao' | 'voisin')[];
  /** Mise en valeur (cercle qui pulse). */
  focus?: 'awa' | 'yao' | 'tree' | 'bus';
  /** Règles de mesure : Awa ↔ Yao (change) ; Awa ↔ son voisin (ne change pas). */
  measure?: ('awa-yao' | 'awa-voisin' | 'awa-tree')[];
  /** Étiquette d'état sous le personnage mis en valeur : « en mouvement » ou « au repos ». */
  verdict?: boolean;
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Monde */

const SPEED = 50; // unités par seconde (1 unité = 7,5 cm : le bus de 160 unités fait 12 m)
const CYCLE = 12; // s : le bus revient au début
const M_PER_UNIT = 0.075;
const BUS_Y = 178; // haut du bus
const BUS_LEN = 160;
const AWA_DX = 72; // tête d'Awa dans le bus
const VOISIN_DX = 48;
const YAO_X = 236;
const BUS_VIEW_X = 110; // place du bus à l'écran quand la caméra le suit
const STILL_T = 4;

const busWorldX = (t: number) => -190 + SPEED * (t % CYCLE);
const TREES = Array.from({ length: 12 }, (_, i) => -520 + i * 132);
const BUILDINGS = Array.from({ length: 14 }, (_, i) => ({
  x: -260 + i * 66,
  h: 46 + ((i * 37) % 5) * 13,
  c: ['#FDE68A', '#BFDBFE', '#FECACA', '#C7D2FE', '#BBF7D0'][i % 5],
}));

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';

/* ------------------------------------------------------------------ Dessins */

const Tree: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-3.5} y={160} width={7} height={34} rx={2} fill="#7C4A1E" />
    <circle cx={0} cy={150} r={20} fill="#15803D" />
    <circle cx={-12} cy={160} r={13} fill="#16A34A" />
    <circle cx={12} cy={158} r={14} fill="#22C55E" />
    <circle cx={4} cy={140} r={11} fill="#22C55E" />
  </g>
);

const Person: React.FC<{ x: number; y: number; shirt: string; skin?: string; scale?: number }> = ({ x, y, shirt, skin = '#8D5524', scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* jambes */}
    <rect x={-6} y={-22} width={5} height={22} rx={2} fill="#1E293B" />
    <rect x={1} y={-22} width={5} height={22} rx={2} fill="#1E293B" />
    {/* corps */}
    <rect x={-9} y={-46} width={18} height={27} rx={6} fill={shirt} />
    <rect x={-13} y={-44} width={5} height={20} rx={2.5} fill={shirt} />
    <rect x={8} y={-44} width={5} height={20} rx={2.5} fill={shirt} />
    {/* tête */}
    <circle cx={0} cy={-55} r={8} fill={skin} />
    <path d="M-8 -57 Q0 -67 8 -57 Q4 -61 0 -61 Q-4 -61 -8 -57 Z" fill="#111827" />
    <circle cx={2.8} cy={-55} r={1.1} fill="#111827" />
  </g>
);

const Wheel: React.FC<{ cx: number; angle: number }> = ({ cx, angle }) => (
  <g transform={`translate(${cx} 64)`}>
    <circle r={11} fill="#111827" />
    <circle r={6} fill="#94A3B8" />
    <g transform={`rotate(${angle})`}>
      {[0, 60, 120].map((a) => (
        <line key={a} x1={0} y1={-5.5} x2={0} y2={5.5} stroke="#475569" strokeWidth={1.6} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle r={1.8} fill="#334155" />
  </g>
);

/** Le bus, vu de côté (avant à droite), avec Awa et son livre, son voisin et le chauffeur. */
const Bus: React.FC<{ x: number; wheelAngle: number }> = ({ x, wheelAngle }) => (
  <g transform={`translate(${x} ${BUS_Y})`}>
    <ellipse cx={80} cy={76} rx={84} ry={5} fill="#000" opacity={0.18} />
    <path d="M6 4 H140 Q156 4 158 22 L160 56 Q160 64 152 64 H8 Q0 64 0 56 V12 Q0 4 6 4 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    <path d="M0 40 H160 V56 Q160 64 152 64 H8 Q0 64 0 56 Z" fill={BLUE} />
    <rect x={0} y={36} width={160} height={3.5} fill="#F59E0B" />
    {/* fenêtres */}
    {[0, 1, 2, 3, 4].map((k) => (
      <rect key={k} x={12 + k * 23} y={11} width={19} height={22} rx={3} fill="#BAE6FD" stroke="#7DD3FC" strokeWidth={0.8} />
    ))}
    {/* porte */}
    <rect x={128} y={11} width={14} height={45} rx={2} fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={0.8} />
    {/* pare-brise */}
    <path d="M146 10 H151 Q156 12 157 26 L157 33 H146 Z" fill="#BAE6FD" stroke="#7DD3FC" strokeWidth={0.8} />
    {/* voisin (fenêtre 2) */}
    <circle cx={VOISIN_DX} cy={22} r={5.5} fill="#5C3A1E" />
    <path d="M42.5 21 Q48 13.5 53.5 21 Z" fill="#111827" />
    <rect x={42} y={27} width={12} height={6} rx={2} fill="#7C3AED" />
    {/* Awa (fenêtre 3), foulard orange, livre rouge */}
    <circle cx={AWA_DX} cy={22} r={5.5} fill="#8D5524" />
    <path d="M66 21 Q72 12 78 21 Q76 17 72 16.5 Q68 17 66 21 Z" fill={ORANGE} />
    <rect x={66} y={27} width={12} height={6} rx={2} fill="#FB7185" />
    <rect x={75} y={23.5} width={7} height={7} rx={1} fill="#DC2626" transform="rotate(-12 78 27)" />
    {/* chauffeur */}
    <circle cx={150} cy={21} r={4.6} fill="#5C3A1E" />
    <path d="M145.5 20 Q150 14 154.5 20 Z" fill="#1E3A8A" />
    {/* phares */}
    <rect x={155} y={44} width={5} height={6} rx={1.5} fill="#FDE68A" />
    <Wheel cx={32} angle={wheelAngle} />
    <Wheel cx={126} angle={wheelAngle} />
  </g>
);

const Tag: React.FC<{ x: number; y: number; text: string; color: string }> = ({ x, y, text, color }) => {
  const w = text.length * 5.6 + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y - 12} width={w} height={17} rx={8.5} fill={color} />
      <text x={x} y={y + 0.5} fontSize={10} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{text}</text>
    </g>
  );
};

/** Règle de mesure horizontale entre deux x, à la hauteur y, avec la distance au milieu. */
const Ruler: React.FC<{ x1: number; x2: number; y: number; color: string; label: string }> = ({ x1, x2, y, color, label }) => {
  const a = Math.min(x1, x2);
  const b = Math.max(x1, x2);
  const w = label.length * 5.8 + 12;
  return (
    <g>
      <line x1={a} y1={y} x2={b} y2={y} stroke={color} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={a} y1={y - 5} x2={a} y2={y + 5} stroke={color} strokeWidth={2} />
      <line x1={b} y1={y - 5} x2={b} y2={y + 5} stroke={color} strokeWidth={2} />
      <rect x={(a + b) / 2 - w / 2} y={y - 21} width={w} height={16} rx={5} fill="#FFFFFF" stroke={color} strokeWidth={1.4} />
      <text x={(a + b) / 2} y={y - 9.5} fontSize={10.5} fontWeight={900} fill={color} textAnchor="middle" style={{ fontVariantNumeric: 'tabular-nums' }}>{label}</text>
    </g>
  );
};

const meters = (u: number) => `${(Math.abs(u) * M_PER_UNIT).toFixed(1).replace('.', ',')} m`;

/** Œil + « Vu depuis … » : le point de vue en cours. */
const ViewBadge: React.FC<{ view: StreetView }> = ({ view }) => {
  const text = view === 'bus' ? 'Vu depuis le bus' : 'Vu depuis le trottoir';
  const w = text.length * 6.3 + 40;
  return (
    <g key={view} className="st-pop">
      <rect x={200 - w / 2} y={10} width={w} height={24} rx={12} fill="#0F172A" opacity={0.85} />
      <g transform={`translate(${200 - w / 2 + 17} 22)`}>
        <path d="M-9 0 Q0 -8 9 0 Q0 8 -9 0 Z" fill="#FFFFFF" />
        <circle r={3.4} fill={BLUE} />
        <circle r={1.4} fill="#0F172A" />
      </g>
      <text x={200 - w / 2 + 32} y={26.5} fontSize={12} fontWeight={800} fill="#FFFFFF">{text}</text>
    </g>
  );
};

const RecapCard: React.FC = () => (
  <g className="st-fade">
    <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
    <text x={200} y={38} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">À retenir</text>
    {[
      { c: GREEN, a: 'Par rapport au bus', b: 'Awa est au repos', d: 'la distance entre eux ne change pas' },
      { c: ORANGE, a: 'Par rapport à la route', b: 'Awa est en mouvement', d: 'la distance entre eux change' },
    ].map((r, i) => (
      <g key={r.a}>
        <rect x={32} y={54 + i * 64} width={336} height={54} rx={12} fill="#F8FAFC" />
        <rect x={32} y={54 + i * 64} width={6} height={54} rx={3} fill={r.c} />
        <text x={50} y={76 + i * 64} fontSize={12.5} fontWeight={800} fill="#1E293B">
          {r.a} : <tspan fill={r.c} fontWeight={900}>{r.b}</tspan>
        </text>
        <text x={50} y={95 + i * 64} fontSize={11} fontWeight={600} fill="#64748B">{r.d}</text>
      </g>
    ))}
    <rect x={32} y={190} width={336} height={86} rx={14} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.4} />
    <text x={200} y={214} fontSize={12.5} fontWeight={800} fill="#0F172A" textAnchor="middle">Le mouvement est relatif : toujours préciser</text>
    <text x={200} y={238} fontSize={14} fontWeight={900} fill={BLUE} textAnchor="middle">« en mouvement PAR RAPPORT À … »</text>
    <text x={200} y={262} fontSize={11.5} fontWeight={700} fill="#475569" textAnchor="middle">L’objet choisi comme repère : le solide de référence</text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const StreetStage: React.FC<StageProps<StreetState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [t, setT] = useState(STILL_T);
  const [userView, setUserView] = useState<StreetView>('ground');
  /** Points de vue essayés pendant la scène en cours (remis à zéro quand la scène change). */
  const [triedState, setTriedState] = useState<{ scene: number; views: StreetView[] }>({ scene: sceneIndex, views: [] });
  const tried = new Set(triedState.scene === sceneIndex ? triedState.views : []);
  const doneSent = useRef(false);

  // Horloge de l'animation (setInterval : les captures sans écran gèrent mal requestAnimationFrame).
  useEffect(() => {
    if (still) return;
    const t0 = performance.now() - STILL_T * 1000;
    const id = window.setInterval(() => setT((performance.now() - t0) / 1000), 33);
    return () => window.clearInterval(id);
  }, [still]);

  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);

  const view = interactive ? userView : state.view;
  const pick = (v: StreetView) => {
    setUserView(v);
    const next = new Set(tried);
    next.add(v);
    setTriedState({ scene: sceneIndex, views: [...next] });
    if (next.size >= 2 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  const bx = busWorldX(t);
  const camX = view === 'bus' ? bx - BUS_VIEW_X : 0;
  const sx = (wx: number, parallax = 1) => wx - camX * parallax;
  const busX = sx(bx);
  const awaX = busX + AWA_DX;
  const voisinX = busX + VOISIN_DX;
  const yaoX = sx(YAO_X);
  const tree = TREES.map((x) => sx(x)).find((x) => x > awaX + 40 && x < 390) ?? sx(TREES[6]);
  const wheelAngle = ((bx / 11) * 180) / Math.PI;
  // Vu depuis le bus, le décor revient au début à chaque tour : court fondu pour masquer le saut.
  const phase = t % CYCLE;
  const cut = view === 'bus' && !still ? (phase < 0.35 ? 1 - phase / 0.35 : phase > CYCLE - 0.35 ? (phase - (CYCLE - 0.35)) / 0.35 : 0) : 0;

  const names = state.names ?? [];
  const measure = state.measure ?? [];
  const awaMoving = view === 'ground';
  const yaoMoving = view === 'bus';

  const controls = interactive && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>D’où tu regardes ?</p>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['ground', 'Depuis le trottoir'],
            ['bus', 'Depuis le bus'],
          ] as const
        ).map(([v, label]) => (
          <button
            key={v}
            type="button"
            onClick={() => pick(v)}
            className={`rounded-xl px-3 py-2.5 text-sm font-bold transition active:scale-[0.98] ${
              view === v ? 'bg-blue-600 text-white shadow-sm' : fill ? 'bg-white/10 text-white' : 'bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {label}
            {tried.has(v) ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {tried.size >= 2 ? 'Bien ! Tu as essayé les deux.' : 'Essaie les deux points de vue, et regarde Awa.'}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Une rue : un bus avec Awa dedans, Yao sur le trottoir">
          <defs>
            <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="st-front" gradientUnits="userSpaceOnUse" x1="0" y1="278" x2="0" y2="420">
              <stop offset="0" stopColor="#3F6212" />
              <stop offset="1" stopColor="#0B2A12" />
            </linearGradient>
          </defs>
          {/* ciel et sol débordent du cadre (plein écran) */}
          <rect x={-3000} y={-3000} width={6400} height={3194} fill="url(#st-sky)" />
          <rect x={-3000} y={194} width={6400} height={3000} fill="#65A30D" />
          <circle cx={340} cy={52} r={20} fill="#FDE047" opacity={0.95} />

          {/* immeubles au loin (bougent moins vite : ils sont loin) */}
          {BUILDINGS.map((b, i) => {
            const x = sx(b.x, 0.45);
            if (x < -80 || x > 480) return null;
            return (
              <g key={i}>
                <rect x={x} y={192 - b.h} width={54} height={b.h} rx={3} fill={b.c} />
                {Array.from({ length: Math.floor(b.h / 18) }, (_, r) =>
                  [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={x + 8 + c * 15} y={192 - b.h + 8 + r * 18} width={8} height={9} rx={1} fill="#FFFFFF" opacity={0.75} />),
                )}
              </g>
            );
          })}

          {/* trottoir du fond, arbres */}
          <rect x={-3000} y={188} width={6400} height={14} fill="#D6D3D1" />
          {TREES.map((x) => {
            const s = sx(x);
            return s > -40 && s < 440 ? <Tree key={x} x={s} /> : null;
          })}

          {/* route */}
          <rect x={-3000} y={202} width={6400} height={58} fill="#475569" />
          {Array.from({ length: 30 }, (_, i) => {
            const x = sx(-600 + i * 60);
            return x > -40 && x < 440 ? <rect key={i} x={x} y={229} width={30} height={4} rx={2} fill="#F8FAFC" opacity={0.85} /> : null;
          })}

          <Bus x={busX} wheelAngle={wheelAngle} />

          {/* trottoir de devant et Yao */}
          <rect x={-3000} y={260} width={6400} height={18} fill="#E7E5E4" />
          {/* herbe de devant, sombre : les sous-titres blancs se lisent bien dessus (téléphone debout) */}
          <rect x={-3000} y={278} width={6400} height={3000} fill="url(#st-front)" />
          <Person x={yaoX} y={284} shirt={GREEN} skin="#6B4226" scale={0.95} />

          {/* mises en valeur */}
          {state.focus === 'awa' && <circle cx={awaX} cy={BUS_Y + 24} r={15} fill="none" stroke="#F59E0B" strokeWidth={3} className="st-pulse" />}
          {state.focus === 'yao' && <circle cx={yaoX} cy={252} r={34} fill="none" stroke="#F59E0B" strokeWidth={3} className="st-pulse" />}
          {state.focus === 'bus' && <rect x={busX - 6} y={BUS_Y - 4} width={BUS_LEN + 12} height={80} rx={14} fill="none" stroke="#F59E0B" strokeWidth={3} className="st-pulse" />}
          {state.focus === 'tree' && <circle cx={tree} cy={160} r={30} fill="none" stroke="#F59E0B" strokeWidth={3} className="st-pulse" />}

          {/* noms */}
          {names.includes('awa') && <Tag x={awaX} y={BUS_Y - 12} text="Awa" color={ORANGE} />}
          {names.includes('voisin') && <Tag x={voisinX - 6} y={BUS_Y - 30} text="son voisin" color="#7C3AED" />}
          {names.includes('yao') && <Tag x={yaoX} y={208} text="Yao" color={GREEN} />}

          {/* mesures */}
          {measure.includes('awa-voisin') && <Ruler x1={voisinX} x2={awaX} y={BUS_Y + 50} color="#7C3AED" label={meters(AWA_DX - VOISIN_DX)} />}
          {measure.includes('awa-yao') && <Ruler x1={awaX} x2={yaoX} y={150} color={ORANGE} label={meters(awaX - yaoX)} />}
          {measure.includes('awa-tree') && <Ruler x1={awaX} x2={tree} y={118} color={GREEN} label={meters(awaX - tree)} />}

          {/* verdict */}
          {state.verdict && state.focus === 'awa' && (
            <Tag x={Math.max(70, Math.min(330, awaX))} y={124} text={awaMoving ? 'Awa : en mouvement' : 'Awa : au repos'} color={awaMoving ? ORANGE : GREEN} />
          )}
          {state.verdict && state.focus === 'yao' && (
            <Tag x={Math.max(70, Math.min(330, yaoX))} y={110} text={yaoMoving ? 'Yao : en mouvement' : 'Yao : au repos'} color={yaoMoving ? ORANGE : GREEN} />
          )}

          <ViewBadge view={view} />

          {cut > 0 && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#0F172A" opacity={cut} />}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="st-fade" />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      <style>{`
        .st-pulse{animation:st-pulse 1.3s ease-in-out infinite}
        @keyframes st-pulse{0%,100%{opacity:.35}50%{opacity:1}}
        .st-fade{animation:st-fade .6s ease-out both}
        @keyframes st-fade{from{opacity:0}to{opacity:1}}
        .st-pop{animation:st-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
        @keyframes st-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
      `}</style>
    </div>
  );
};
