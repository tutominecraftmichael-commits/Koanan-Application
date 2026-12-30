/** Drapeaux simplifiés (30 × 20), pour les scènes et les repères. */
import React from 'react';

type Stripes = ['v' | 'h', string[]];
const PLAIN: Record<string, Stripes> = {
  CIV: ['v', ['#F77F00', '#FFFFFF', '#009E60']], FRA: ['v', ['#1E3A8A', '#FFFFFF', '#DC2626']], ITA: ['v', ['#15803D', '#FFFFFF', '#DC2626']], BEL: ['v', ['#111827', '#FACC15', '#DC2626']],
  MLI: ['v', ['#16A34A', '#FACC15', '#DC2626']], GIN: ['v', ['#DC2626', '#FACC15', '#16A34A']], NGA: ['v', ['#15803D', '#FFFFFF', '#15803D']], TCD: ['v', ['#1E3A8A', '#FACC15', '#DC2626']],
  DEU: ['h', ['#111827', '#DC2626', '#FACC15']], RDA: ['h', ['#111827', '#DC2626', '#FACC15']], RUS: ['h', ['#FFFFFF', '#1D4ED8', '#DC2626']], NLD: ['h', ['#B91C1C', '#FFFFFF', '#1E3A8A']],
  AUT: ['h', ['#DC2626', '#FFFFFF', '#DC2626']], AUH: ['h', ['#DC2626', '#FFFFFF', '#15803D']], KAI: ['h', ['#111827', '#FFFFFF', '#DC2626']], SRB: ['h', ['#B91C1C', '#1E3A8A', '#FFFFFF']],
  POL: ['h', ['#FFFFFF', '#DC2626']], UKR: ['h', ['#2563EB', '#FACC15']], ESP: ['h', ['#B91C1C', '#FACC15', '#FACC15', '#B91C1C']], BFA: ['h', ['#DC2626', '#16A34A']], SEN: ['v', ['#16A34A', '#FACC15', '#DC2626']],
  GHA: ['h', ['#DC2626', '#FACC15', '#16A34A']], IND: ['h', ['#F97316', '#FFFFFF', '#15803D']], EGY: ['h', ['#DC2626', '#FFFFFF', '#111827']], HUN: ['h', ['#DC2626', '#FFFFFF', '#15803D']],
};
const star = (x: number, y: number, r: number, c: string) => {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const q = i % 2 ? r * 0.42 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; });
  return <polygon points={p.join(' ')} fill={c} />;
};

const SPECIAL: Record<string, React.ReactNode> = {
  USA: <>{Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 2.86} width={30} height={2.9} fill={i % 2 ? '#FFFFFF' : '#DC2626'} />)}<rect width={13} height={11.4} fill="#1E3A8A" />{[2.5, 6.5, 10.5].flatMap((x) => [2.6, 5.7, 8.8].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={0.75} fill="#FFFFFF" />))}</>,
  GBR: <><rect width={30} height={20} fill="#1E3A8A" /><path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth={4.4} /><path d="M0 0L30 20M30 0L0 20" stroke="#DC2626" strokeWidth={1.8} /><path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth={6.4} /><path d="M15 0V20M0 10H30" stroke="#DC2626" strokeWidth={3.6} /></>,
  URS: <><rect width={30} height={20} fill="#DC2626" />{star(6.5, 4.6, 2.4, '#FACC15')}<path d="M3.4 10.4a4 4 0 1 0 5.6-1.6M4 13.6l5.6-5.2M8.4 7.4l2.2 2" stroke="#FACC15" strokeWidth={1.3} fill="none" strokeLinecap="round" /></>,
  CHN: <><rect width={30} height={20} fill="#DC2626" />{star(6, 6, 3.4, '#FACC15')}{star(11.5, 2.8, 1.2, '#FACC15')}{star(13.4, 5.2, 1.2, '#FACC15')}{star(13.4, 8.4, 1.2, '#FACC15')}{star(11.5, 10.8, 1.2, '#FACC15')}</>,
  JPN: <><rect width={30} height={20} fill="#FFFFFF" /><circle cx={15} cy={10} r={6} fill="#DC2626" /></>,
  KOR: <><rect width={30} height={20} fill="#FFFFFF" /><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0" fill="#DC2626" /><path d="M20 10a5 5 0 0 1-10 0a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 0 5 0" fill="#1D4ED8" /><path d="M4 4l3-2M23 2l3 2M4 16l3 2M23 18l3-2" stroke="#111827" strokeWidth={1.6} /></>,
  VNM: <><rect width={30} height={20} fill="#DC2626" />{star(15, 10.4, 5.4, '#FACC15')}</>,
  VSU: <><rect width={30} height={20} fill="#FACC15" />{[7.4, 10, 12.6].map((y) => <rect key={y} y={y - 0.6} width={30} height={1.2} fill="#DC2626" />)}</>,
  CUB: <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} y={i * 4} width={30} height={4.1} fill={i % 2 ? '#FFFFFF' : '#1D4ED8'} />)}<path d="M0 0L14 10L0 20Z" fill="#DC2626" />{star(4.8, 10.2, 2.8, '#FFFFFF')}</>,
  DZA: <><rect width={15} height={20} fill="#15803D" /><rect x={15} width={15} height={20} fill="#FFFFFF" /><path d="M18.6 5.6a5 5 0 1 0 0 8.8a4 4 0 1 1 0-8.8" fill="#DC2626" />{star(17.8, 10.2, 2.4, '#DC2626')}</>,
  ONU: <><rect width={30} height={20} fill="#4A90D9" /><circle cx={15} cy={9.6} r={4.6} fill="none" stroke="#FFFFFF" strokeWidth={0.9} /><path d="M10.4 9.6H19.6M15 5V14.2M11.7 6.6Q15 9 18.3 6.6M11.7 12.6Q15 10.2 18.3 12.6" stroke="#FFFFFF" strokeWidth={0.6} fill="none" /><path d="M9 6.6Q7.4 13 14.4 16.6M21 6.6Q22.6 13 15.6 16.6" stroke="#FFFFFF" strokeWidth={1.3} fill="none" /></>,
  EUR: <><rect width={30} height={20} fill="#1E40AF" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={15 + 6 * Math.sin((i * Math.PI) / 6)} cy={10 - 6 * Math.cos((i * Math.PI) / 6)} r={0.95} fill="#FACC15" />)}</>,
  UAF: <><rect width={30} height={20} fill="#15803D" /><circle cx={15} cy={10} r={6.4} fill="#FFFFFF" /><path d="M13 5.4l4.4 0.6l2 3l-2.4 2l-0.8 4l-1.8-0.6l-0.6-3.8l-2.6-0.6l-0.4-2.4z" fill="#15803D" /></>,
  OTT: <><rect width={30} height={20} fill="#DC2626" /><path d="M14.6 5.4a5 5 0 1 0 0 9.2a4 4 0 1 1 0-9.2" fill="#FFFFFF" />{star(17.8, 10.2, 2.4, '#FFFFFF')}</>,
  BRA: <><rect width={30} height={20} fill="#15803D" /><path d="M15 2.4L27 10L15 17.6L3 10Z" fill="#FACC15" /><circle cx={15} cy={10} r={4} fill="#1E3A8A" /></>,
  ZAF: <><rect width={30} height={10} fill="#DC2626" /><rect y={10} width={30} height={10} fill="#1E3A8A" /><path d="M0 0L13 10L0 20M13 10H30" stroke="#FFFFFF" strokeWidth={7} fill="none" /><path d="M0 0L13 10L0 20M13 10H30" stroke="#15803D" strokeWidth={4.2} fill="none" /><path d="M0 3.4L8.4 10L0 16.6Z" fill="#111827" /></>,
  PRT: <><rect width={12} height={20} fill="#15803D" /><rect x={12} width={18} height={20} fill="#DC2626" /><circle cx={12} cy={10} r={3.6} fill="#FACC15" /></>,
  BLANC: <rect width={30} height={20} fill="#FFFFFF" />,
};

/** Drapeau posé en (x, y) : coin haut gauche, largeur w. */
export const Flag: React.FC<{ code: string; x: number; y: number; w?: number }> = ({ code, x, y, w = 30 }) => {
  const plain = PLAIN[code];
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 30})`}>
      {plain
        ? plain[1].map((c, i) => { const n = plain[1].length; return plain[0] === 'v' ? <rect key={i} x={(30 / n) * i} width={30 / n + 0.1} height={20} fill={c} /> : <rect key={i} y={(20 / n) * i} width={30} height={20 / n + 0.1} fill={c} />; })
        : SPECIAL[code]}
      {code === 'SEN' && star(15, 10.4, 3, '#16A34A')}
      {code === 'GHA' && star(15, 10.2, 3, '#111827')}
      <rect width={30} height={20} fill="none" stroke="#0F172A" strokeOpacity={0.35} strokeWidth={0.8} />
    </g>
  );
};
