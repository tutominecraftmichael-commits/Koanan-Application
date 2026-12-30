/**
 * Kit partagé des scènes animées (2026-12-24, fondateur : « ça va être long » → on ne redessine plus à chaque leçon
 * l'horloge, les cartes, les flèches, la fiche « À retenir » ni les curseurs). Une nouvelle scène = ses dessins
 * propres + ces briques. Toutes respectent les règles des scènes : viewBox 400 × 300, décor qui déborde en plein
 * écran (fill), dessin gardé haut (la feuille des questions couvre le bas, sous y ≈ 243), commandes envoyées dans
 * controlsHost.
 */
import React from 'react';
import { createPortal } from 'react-dom';
import { Formula } from '../stages/SpeedStage';
import { COL, fmt, textW, type Part } from './kitBase';

export { Formula, Tag } from '../stages/SpeedStage';

/* ------------------------------------------------------------------ Dessins */

/** Flèche (vecteur) de (x, y) à (x + dx, y + dy). */
export const Arrow: React.FC<{ x: number; y: number; dx: number; dy: number; color: string; w?: number; dash?: boolean }> = ({ x, y, dx, dy, color, w = 3, dash }) => {
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(6 + w * 1.6, len);
  const bx = x + dx - ux * h;
  const by = y + dy - uy * h;
  return (
    <g>
      {len > h && <line x1={x} y1={y} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '5 4' : undefined} />}
      <path d={`M${x + dx} ${y + dy} L${bx - uy * h * 0.55} ${by + ux * h * 0.55} L${bx + uy * h * 0.55} ${by - ux * h * 0.55} Z`} fill={color} />
    </g>
  );
};

/** Nom d'un vecteur avec sa petite flèche au-dessus (F⃗, T⃗, P⃗…). */
export const VecName: React.FC<{ x: number; y: number; name: string; color: string; fs?: number; idx?: string }> = ({ x, y, name, color, fs = 12, idx }) => {
  const w = textW(name, fs) + (idx ? textW(idx, fs * 0.65) : 0);
  return (
    <g>
      <text x={x} y={y} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle">
        {name}
        {idx && (
          <tspan fontSize={fs * 0.65} dy={fs * 0.25}>
            {idx}
          </tspan>
        )}
      </text>
      <path d={`M${x - w / 2} ${y - fs - 1} L${x + w / 2} ${y - fs - 1} M${x + w / 2 - 3} ${y - fs - 3.5} L${x + w / 2} ${y - fs - 1} L${x + w / 2 - 3} ${y - fs + 1.5}`} stroke={color} strokeWidth={1.3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Carte du haut : une phrase, ou une formule (morceaux colorés, fractions). */
export const TopCard: React.FC<{ parts: Part[] | string; y?: number }> = ({ parts, y = 4 }) => {
  const isText = typeof parts === 'string';
  const hasFrac = !isText && parts.some((p) => 'frac' in p);
  const w =
    (isText
      ? textW(parts, 14)
      : parts.reduce((s, p) => s + ('frac' in p ? textW(p.frac[0].length > p.frac[1].length ? p.frac[0] : p.frac[1], 13.2) + 8 : 't' in p ? textW(p.t, 15) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={y} width={w} height={hasFrac ? 50 : 38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={y + 24} fontSize={14} fontWeight={900} fill={COL.ink} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={y + (hasFrac ? 30 : 25)} fs={15} />
      )}
    </g>
  );
};

/** Petite étiquette posée (fond blanc, texte coloré). */
export const Label: React.FC<{ x: number; y: number; text: string; color: string; fs?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, text, color, fs = 9.5, anchor = 'middle' }) => {
  const w = textW(text, fs) + 10;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return (
    <g>
      <rect x={x0} y={y - fs - 1} width={w} height={fs + 6} rx={4} fill="#FFFFFF" opacity={0.92} />
      <text x={x0 + w / 2} y={y + 0.5} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle" style={{ whiteSpace: 'pre' }}>
        {text}
      </text>
    </g>
  );
};

/** Fiche « À retenir » : titre, 3 à 5 lignes (mot clé + explication), et une formule encadrée. */
export const RecapCard: React.FC<{
  title: string;
  rows: [string, string, string][];
  formula?: Part[];
  notes?: [string, string?][];
}> = ({ title, rows, formula, notes }) => {
  const rowH = rows.length > 4 ? 33 : 40;
  const boxY = 48 + rows.length * rowH + 4;
  return (
    <g className="sp2-fade">
      <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
      <text x={200} y={34} fontSize={15} fontWeight={900} fill={COL.ink} textAnchor="middle">
        {title}
      </text>
      {rows.map(([a, b, c], k) => (
        <g key={a}>
          <rect x={28} y={48 + k * rowH} width={344} height={rowH - 8} rx={10} fill={k % 2 ? '#F8FAFC' : '#EFF6FF'} />
          <circle cx={44} cy={48 + k * rowH + (rowH - 8) / 2} r={5} fill={c} />
          <text x={58} y={48 + k * rowH + (rowH - 8) / 2 + 4} fontSize={11} fontWeight={900} fill={COL.ink}>
            {a} :
            <tspan fontWeight={700} fill={COL.muted}>
              {' '}
              {b}
            </tspan>
          </text>
        </g>
      ))}
      {formula && (
        <g>
          <rect x={28} y={boxY} width={344} height={Math.min(66, 282 - boxY)} rx={12} fill="#F0FDF4" stroke={COL.green} strokeWidth={1.2} />
          <Formula parts={formula} x={notes?.length ? 130 : 200} y={boxY + Math.min(66, 282 - boxY) / 2 + 6} fs={17} />
          {notes?.map(([t, c], k) => (
            <text key={t} x={210} y={boxY + 24 + k * 16} fontSize={10.5} fontWeight={k === notes.length - 1 ? 900 : 800} fill={c ?? COL.muted}>
              {t}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cadre de la scène */

/** Enveloppe commune : cadre (ou plein écran), dessin SVG, voile + fiche, commandes, animations CSS. */
export const StageShell: React.FC<{
  label: string;
  fill?: boolean;
  still?: boolean;
  bg: string;
  overlay?: React.ReactNode;
  controls?: React.ReactNode;
  controlsHost?: HTMLElement | null;
  children: React.ReactNode;
}> = ({ label, fill, still, bg, overlay, controls, controlsHost, children }) => (
  <div className={fill ? 'absolute inset-0' : undefined}>
    <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl'} style={fill ? undefined : { background: bg }}>
      <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label={label}>
        <rect x={-3000} y={-3000} width={6400} height={6400} fill={bg} />
        {children}
        {overlay && (
          <g>
            <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="sp2-fade" />
            {overlay}
          </g>
        )}
      </svg>
    </div>
    {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}
    {!still && <StageFx />}
  </div>
);

/** Animations CSS communes des dessins (apparition, rebond, clignotement). */
export const StageFx: React.FC = () => (
      <style>{`
        .sp2-fade{animation:sp2-fade .6s ease-out both}
        @keyframes sp2-fade{from{opacity:0}to{opacity:1}}
        .sp2-pop{animation:sp2-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
        @keyframes sp2-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
        .sp2-pulse{animation:sp2-pulse 1.4s ease-in-out infinite}
        @keyframes sp2-pulse{0%,100%{opacity:1}50%{opacity:.45}}
      `}</style>
);

/* ------------------------------------------------------------------ Commandes */

export interface LabSlider {
  key: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  tone: 'blue' | 'orange' | 'green' | 'purple';
  aria: string;
  /** Remplace « nom = valeur unité » (quand la valeur du curseur ne parle pas à l'élève). */
  label?: string;
}

const TONE: Record<LabSlider['tone'], { fill: string; light: string; accent: string }> = {
  blue: { fill: 'text-blue-300', light: 'text-blue-600 dark:text-blue-300', accent: 'accent-blue-600' },
  orange: { fill: 'text-orange-300', light: 'text-orange-600 dark:text-orange-300', accent: 'accent-orange-600' },
  green: { fill: 'text-green-300', light: 'text-green-600 dark:text-green-300', accent: 'accent-green-600' },
  purple: { fill: 'text-violet-300', light: 'text-violet-600 dark:text-violet-300', accent: 'accent-violet-600' },
};

/** Panneau de manipulation : un titre, des curseurs et/ou des boutons, une ligne de résultat, un conseil. */
export const LabPanel: React.FC<{
  fill?: boolean;
  title: string;
  sliders?: LabSlider[];
  onSlide?: (key: string, v: number) => void;
  buttons?: { key: string; label: string; active: boolean }[];
  onButton?: (key: string) => void;
  result?: string;
  hint: string;
}> = ({ fill, title, sliders, onSlide, buttons, onButton, result, hint }) => (
  <div
    className={
      fill
        ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
        : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
    }
  >
    <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>{title}</p>
    {sliders?.map((s) => (
      <label key={s.key} className="mt-1.5 flex items-center gap-3">
        <span className={`min-w-24 shrink-0 whitespace-nowrap text-sm font-black ${fill ? TONE[s.tone].fill : TONE[s.tone].light}`}>
          {s.label ?? `${s.name} = ${fmt(s.value, s.step < 1 ? 1 : 0)} ${s.unit}`}
        </span>
        <input
          type="range"
          min={s.min}
          max={s.max}
          step={s.step}
          value={s.value}
          onChange={(ev) => onSlide?.(s.key, Number(ev.target.value))}
          className={`h-2 flex-1 cursor-pointer ${TONE[s.tone].accent}`}
          aria-label={s.aria}
        />
      </label>
    ))}
    {buttons && (
      <div className="mt-1.5 flex flex-wrap gap-2">
        {buttons.map((b) => (
          <button
            key={b.key}
            type="button"
            onClick={() => onButton?.(b.key)}
            className={`rounded-xl px-3 py-2 text-sm font-black transition ${
              b.active
                ? 'bg-blue-600 text-white'
                : fill
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
    )}
    {result && <p className={`mt-2 text-sm font-black ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>{result}</p>}
    <p className={`mt-1 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>{hint}</p>
  </div>
);
