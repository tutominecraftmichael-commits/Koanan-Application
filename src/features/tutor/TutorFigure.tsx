/**
 * Le dessin de KONE sous son message : courbe, figure de géométrie, forces, barres, étapes, cycle, tableau
 * (fondateur, 2026-12-31). Les nombres ont été vérifiés par le serveur (api/_tutorFigure.js) ; ici on trace.
 * Lisible en jour et en nuit, dès 320 px de large.
 */
import React from 'react';
import { SketchFunctionPlot, SketchSignTable, SketchVariationTable } from '../../components/common/SketchFigure';
import { figureAlt, figureToPlot, figureToSigns, figureToVariations, type TutorFigureData } from './figure';
import { layoutGeometry, textWidth, type Arrow, type PlacedText, type Spot } from './geometryLayout';

const INK = 'stroke-slate-700 dark:stroke-slate-200';
const HALO = 'stroke-white dark:stroke-slate-900';
const halo = (w = 4) => ({ paintOrder: 'stroke fill', strokeWidth: w, strokeLinejoin: 'round' as const });
/** Couleurs des forces : une par flèche, dans cet ordre. */
const ARROWS = [
  { line: 'stroke-orange-600 dark:stroke-orange-400', fill: 'fill-orange-600 dark:fill-orange-400', text: 'fill-orange-800 dark:fill-orange-300', over: 'stroke-orange-800 dark:stroke-orange-300' },
  { line: 'stroke-violet-600 dark:stroke-violet-400', fill: 'fill-violet-600 dark:fill-violet-400', text: 'fill-violet-800 dark:fill-violet-300', over: 'stroke-violet-800 dark:stroke-violet-300' },
  { line: 'stroke-emerald-600 dark:stroke-emerald-400', fill: 'fill-emerald-600 dark:fill-emerald-400', text: 'fill-emerald-800 dark:fill-emerald-300', over: 'stroke-emerald-800 dark:stroke-emerald-300' },
  { line: 'stroke-blue-600 dark:stroke-blue-400', fill: 'fill-blue-600 dark:fill-blue-400', text: 'fill-blue-800 dark:fill-blue-300', over: 'stroke-blue-800 dark:stroke-blue-300' },
];
const BLUE = ARROWS[3];
const delay = (i: number) => ({ animationDelay: `${Math.min(i, 14) * 90}ms` });

const Label: React.FC<{ t: PlacedText; className: string; size?: number; vector?: string; order?: number }> = ({ t, className, size = 13, vector, order = 0 }) => (
  <g className="k-fig-fade" style={delay(order)}>
    <text x={t.x} y={t.y + size * 0.35} textAnchor="middle" fontSize={size} fontWeight={800} className={`${className} ${HALO}`} style={halo()}>{t.text}</text>
    {/* Petite flèche au-dessus du nom d'un vecteur (P, F, v…) */}
    {vector && (() => {
      const w = Math.max(9, textWidth(t.text, size)) / 2;
      const y = t.y - size * 0.74;
      return <path d={`M${t.x - w} ${y} H${t.x + w} m-3 -2.4 l3 2.4 l-3 2.4`} fill="none" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={vector} />;
    })()}
  </g>
);

const Line: React.FC<{ a: Spot; b: Spot; className: string; width?: number; order: number }> = ({ a, b, className, width = 2.2, order }) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} pathLength={1} strokeWidth={width} strokeLinecap="round" className={`k-fig-draw ${className}`} style={delay(order)} />
);

const ArrowLine: React.FC<{ v: Arrow; tone: typeof BLUE; order: number }> = ({ v, tone, order }) => {
  // Le trait s'arrête au creux de la pointe : la flèche reste fine et nette
  const d = Math.hypot(v.to[0] - v.from[0], v.to[1] - v.from[1]) || 1;
  const stop: Spot = [v.to[0] - ((v.to[0] - v.from[0]) / d) * Math.min(7, d / 2), v.to[1] - ((v.to[1] - v.from[1]) / d) * Math.min(7, d / 2)];
  return (
    <>
      <Line a={v.from} b={stop} className={tone.line} width={2.6} order={order} />
      <path d={v.head} className={`k-fig-fade ${tone.fill}`} style={delay(order + 3)} />
    </>
  );
};

const isVectorName = (name: string) => /^[A-Za-z][₀-₉0-9'′a-z]?$/.test(name);

const Geometry: React.FC<{ fig: TutorFigureData }> = ({ fig }) => {
  const g = layoutGeometry(fig);
  if (!g) return null;
  const n = g.segments.length + g.lines.length;
  return (
    <svg viewBox={`0 0 ${g.width} ${g.height}`} className="mx-auto block h-auto w-full max-w-[440px] select-none" aria-hidden="true">
      {g.axes && (
        <g className="k-fig-fade">
          <g className="stroke-slate-200 dark:stroke-slate-800" strokeWidth={1}>
            {g.axes.ticksX.map((t) => <line key={`x${t.text}`} x1={t.at} y1={4} x2={t.at} y2={g.height - 4} />)}
            {g.axes.ticksY.map((t) => <line key={`y${t.text}`} x1={4} y1={t.at} x2={g.width - 4} y2={t.at} />)}
          </g>
          <g className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d={`M4 ${g.axes.y} H${g.width - 5} m-5 -4 l5 4 l-5 4`} />
            <path d={`M${g.axes.x} ${g.height - 4} V5 m-4 5 l4 -5 l4 5`} />
          </g>
          <g fontSize={10.5} fontWeight={600} className={`fill-slate-600 dark:fill-slate-400 ${HALO}`} style={halo(3)}>
            {g.axes.ticksX.map((t) => <text key={t.text} x={t.at} y={g.axes!.y + 13} textAnchor="middle">{t.text}</text>)}
            {g.axes.ticksY.map((t) => <text key={t.text} x={g.axes!.x - 5} y={t.at + 3.6} textAnchor="end">{t.text}</text>)}
          </g>
        </g>
      )}
      {g.circles.map(({ c, r }, i) => <circle key={i} cx={c[0]} cy={c[1]} r={r} pathLength={1} fill="none" strokeWidth={2.2} className={`k-fig-draw ${INK}`} style={delay(i)} />)}
      {g.angles.map((a, i) => <path key={i} d={a.path} fill="none" strokeWidth={2} strokeLinejoin="round" className="k-fig-fade stroke-emerald-600 dark:stroke-emerald-400" style={delay(n + i)} />)}
      {g.lines.map(([a, b], i) => <Line key={i} a={a} b={b} className="stroke-slate-500 dark:stroke-slate-400" width={1.8} order={i} />)}
      {g.segments.map(([a, b], i) => <Line key={i} a={a} b={b} className={INK} order={g.lines.length + i} />)}
      {g.vectors.map((v, i) => <ArrowLine key={i} v={v} tone={BLUE} order={n + i} />)}
      {g.arrows.map((v, i) => <ArrowLine key={i} v={v} tone={ARROWS[i % ARROWS.length]} order={n + i} />)}
      {g.points.map(({ at }, i) => <circle key={i} cx={at[0]} cy={at[1]} r={3.4} strokeWidth={1.5} className={`fill-slate-900 dark:fill-white ${HALO}`} />)}
      {g.angleNames.map((t, i) => <Label key={i} t={t} size={12} order={n + i} className="fill-emerald-800 dark:fill-emerald-300" />)}
      {g.lengths.map((t, i) => <Label key={i} t={t} size={12} order={n + i} className="fill-slate-700 dark:fill-slate-300" />)}
      {g.names.map((t, i) => <Label key={i} t={t} className="fill-slate-900 dark:fill-white" />)}
      {g.arrowNames.map((t) => <Label key={t.index} t={t} order={n + t.index} vector={isVectorName(t.text) ? ARROWS[t.index % ARROWS.length].over : undefined} className={ARROWS[t.index % ARROWS.length].text} />)}
    </svg>
  );
};

const nf = (v: number) => v.toLocaleString('fr-FR', { maximumFractionDigits: 3 });

/** Barres couchées : le nom et le nombre restent lisibles sur un petit téléphone. */
const Bars: React.FC<{ fig: TutorFigureData }> = ({ fig }) => {
  const bars = fig.barres || [];
  const max = Math.max(...bars.map((b) => b.valeur), 1e-9);
  return (
    <ul className="space-y-2.5">
      {bars.map((b, i) => (
        <li key={i}>
          <div className="flex items-baseline justify-between gap-3 text-[13px] leading-tight">
            <span className="min-w-0 font-semibold text-slate-700 dark:text-slate-300">{b.nom}</span>
            <span className="shrink-0 font-black tabular-nums text-slate-900 dark:text-white">{nf(b.valeur)}{fig.unite ? ` ${fig.unite}` : ''}</span>
          </div>
          <div className="mt-1 h-3.5 border-l-2 border-slate-400 dark:border-slate-500">
            <div className="k-fig-grow h-full rounded-r-[4px] bg-blue-600 dark:bg-blue-500" style={{ width: `${(b.valeur / max) * 100}%`, ...delay(i) }} />
          </div>
        </li>
      ))}
    </ul>
  );
};

const Steps: React.FC<{ steps: string[]; linked?: boolean }> = ({ steps, linked = true }) => (
  <ol>
    {steps.map((s, i) => (
      <li key={i} className="k-fig-fade relative flex gap-3 pb-3 last:pb-0" style={delay(i * 2)}>
        {linked && i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[12px] top-6 w-0.5 bg-blue-300 dark:bg-blue-500/60" />}
        <span className="relative flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-blue-600 text-[13px] font-black text-white dark:bg-blue-500">{i + 1}</span>
        <span className="min-w-0 pt-[3px] text-[14px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{s}</span>
      </li>
    ))}
  </ol>
);

/** Cycle : la ronde des numéros, puis les étapes écrites en dessous. */
const Cycle: React.FC<{ fig: TutorFigureData }> = ({ fig }) => {
  const steps = fig.etapes || [];
  const R = 66;
  const [cx, cy] = [170, 88];
  const turn = (2 * Math.PI) / steps.length;
  const at = (a: number, r = R): Spot => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const gap = 17 / R;
  const words = (fig.centre || '').split(' ').reduce<string[]>((l, w) => { const last = l[l.length - 1]; if (last && `${last} ${w}`.length <= 13) l[l.length - 1] = `${last} ${w}`; else l.push(w); return l; }, []).filter(Boolean).slice(0, 4);
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 176" className="mx-auto block h-auto w-full max-w-[380px] select-none" aria-hidden="true">
        {steps.map((_, i) => {
          const [from, end] = [at(i * turn + gap), at((i + 1) * turn - gap - 0.06)];
          const a = (i + 1) * turn - gap - 0.06;
          return (
            <g key={i} className="k-fig-fade" style={delay(i * 2)}>
              <path d={`M${from[0].toFixed(1)} ${from[1].toFixed(1)} A${R} ${R} 0 0 1 ${end[0].toFixed(1)} ${end[1].toFixed(1)}`} fill="none" strokeWidth={2.6} strokeLinecap="round" className={BLUE.line} />
              <path d="M7 0 L-5 -5.5 L-5 5.5 Z" transform={`translate(${end[0].toFixed(1)} ${end[1].toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(1)})`} className={BLUE.fill} />
            </g>
          );
        })}
        {steps.map((_, i) => {
          const [x, y] = at(i * turn);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={13} className="fill-blue-600 dark:fill-blue-500" />
              <text x={x} y={y + 4.8} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#fff">{i + 1}</text>
            </g>
          );
        })}
        {words.map((w, i) => (
          <text key={i} x={cx} y={cy + 4.5 + (i - (words.length - 1) / 2) * 14} textAnchor="middle" fontSize={12.5} fontWeight={800} className="fill-slate-900 dark:fill-white">{w}</text>
        ))}
      </svg>
      <Steps steps={steps} linked={false} />
    </div>
  );
};

const Table: React.FC<{ fig: TutorFigureData }> = ({ fig }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-left text-[13px] leading-snug">
      <thead>
        <tr>
          {(fig.colonnes || []).map((c, i) => <th key={i} scope="col" className="border-b-2 border-blue-600 px-2 py-1.5 font-black text-slate-900 dark:border-blue-400 dark:text-white">{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {(fig.lignes || []).map((l, r) => (Array.isArray(l) ? (
          <tr key={r}>
            {l.map((c, i) => <td key={i} className={`border-b border-slate-200 px-2 py-1.5 align-top dark:border-slate-700 ${i === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{c}</td>)}
          </tr>
        ) : null))}
      </tbody>
    </table>
  </div>
);

const Drawing: React.FC<{ fig: TutorFigureData }> = ({ fig }) => {
  if (fig.type === 'courbe') {
    const spec = figureToPlot(fig);
    return spec ? <div className="k-fig-plot"><SketchFunctionPlot spec={spec} width={340} /></div> : null;
  }
  if (fig.type === 'geometrie') return <Geometry fig={fig} />;
  if (fig.type === 'barres') return <Bars fig={fig} />;
  if (fig.type === 'etapes') return <Steps steps={fig.etapes || []} />;
  if (fig.type === 'cycle') return <Cycle fig={fig} />;
  if (fig.type === 'tableau') return <Table fig={fig} />;
  if (fig.type === 'signes') return <SketchSignTable spec={figureToSigns(fig)} />;
  if (fig.type === 'variations') {
    const spec = figureToVariations(fig);
    // Beaucoup de valeurs : le tableau garde sa taille et glisse sur le côté
    return <div className="overflow-x-auto"><div style={{ minWidth: spec.xValues.length > 4 ? 420 : undefined }}><SketchVariationTable spec={spec} /></div></div>;
  }
  return null;
};

/** Un dessin qui ne peut pas s'afficher disparaît seul : la discussion continue. */
class Quiet extends React.Component<{ children: React.ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() { return this.state.broken ? null : this.props.children; }
}

export const TutorFigure: React.FC<{ figure: TutorFigureData }> = ({ figure }) => (
  <Quiet>
    <figure className="rounded-2xl border border-slate-200 bg-white px-3 pb-3 pt-2.5 dark:border-slate-700 dark:bg-slate-900" aria-label={figureAlt(figure)}>
      {figure.titre && <figcaption className="mb-2 text-center text-[13.5px] font-black leading-snug text-slate-900 dark:text-white">{figure.titre}</figcaption>}
      <Drawing fig={figure} />
      {figure.echelle === false && <p className="mt-1.5 text-center text-[12px] font-semibold text-slate-600 dark:text-slate-400">Schéma : les longueurs et les angles ne sont pas à l’échelle.</p>}
    </figure>
  </Quiet>
);
