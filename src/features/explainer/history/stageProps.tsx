/** Objets posés dans les scènes (pieds en 0, 0) : ceux des illustrations du cours, plus ceux de l'histoire. */
import React from 'react';
import { propSvg } from '../../../lib/scenes/sceneRenderer';
import type { PropId } from '../../../lib/scenes/sceneTypes';
import { Flag } from './flags';
import type { PropSpec, StageProp } from './types';

const HISTORY: Record<StageProp, React.ReactNode> = {
  table: <><path d="M-62 -34H62V-26H-62Z" fill="#7C4A1E" /><path d="M-54 -26V0M54 -26V0" stroke="#5B3216" strokeWidth={7} /><path d="M-66 -38H66V-32H-66Z" fill="#15803D" /><rect x={-22} y={-43} width={26} height={5} fill="#FFFFFF" stroke="#CBD5E1" /><path d="M12 -40L26 -50" stroke="#1E293B" strokeWidth={2} /></>,
  tribune: <><path d="M-24 0L-28 -54H28L24 0Z" fill="#8B5A2B" /><path d="M-34 -60H34V-52H-34Z" fill="#6B3F1D" /><path d="M-14 -44H14V-14H-14Z" fill="#A9713D" /><path d="M-8 -60Q-10 -74 -4 -78M8 -60Q10 -72 4 -76" stroke="#1E293B" strokeWidth={2} fill="none" /><circle cx={-3} cy={-80} r={4} fill="#0F172A" /><circle cx={3} cy={-78} r={4} fill="#0F172A" /></>,
  canon: <><path d="M-10 -26L52 -52L57 -41L-4 -14Z" fill="#475569" /><path d="M-40 -2L-6 -18" stroke="#5B4A2E" strokeWidth={8} strokeLinecap="round" /><circle cy={-16} r={17} fill="#6B4A25" stroke="#3B2A15" strokeWidth={4} />{[0, 45, 90, 135].map((a) => <path key={a} d="M-15 0H15" transform={`translate(0 -16) rotate(${a})`} stroke="#3B2A15" strokeWidth={2.6} />)}</>,
  char: <><path d="M-62 -24H60L48 0H-48Z" fill="#3E4A2C" />{[-40, -20, 0, 20, 40].map((x) => <circle key={x} cx={x} cy={-9} r={8} fill="#7A8660" stroke="#2C361F" strokeWidth={3} />)}<path d="M-46 -38H42L52 -24H-54Z" fill="#5D6B3E" /><path d="M-22 -58H18L26 -38H-30Z" fill="#6C7B48" /><path d="M20 -50H84" stroke="#4B5733" strokeWidth={7} strokeLinecap="round" /></>,
  barbeles: <g stroke="#475569" fill="none"><path d="M-60 0L-46 -34M-46 0L-60 -34M46 0L60 -34M60 0L46 -34" strokeWidth={5} strokeLinecap="round" /><path d="M-53 -26Q0 -12 53 -26M-53 -16Q0 -30 53 -16M-53 -6Q0 -18 53 -6" strokeWidth={2} />{[-34, -14, 6, 26].map((x) => <path key={x} d={`M${x} -24l6 6m0 -6l-6 6M${x + 6} -14l6 6m0 -6l-6 6`} strokeWidth={1.8} />)}</g>,
  caisses: <>{[[-24, 0], [6, 0], [-9, -26]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><rect x={-14} y={-26} width={29} height={26} fill="#C68642" stroke="#7C4A1E" strokeWidth={2} /><path d="M-14 -26L15 0M15 -26L-14 0" stroke="#7C4A1E" strokeWidth={1.8} /></g>)}</>,
  mur: <><rect x={-46} y={-74} width={92} height={74} fill="#C3C7CB" /><path d="M-15 -74V0M15 -74V0" stroke="#9AA1A8" strokeWidth={2} /><rect x={-50} y={-82} width={100} height={11} rx={5.5} fill="#A7ACB2" /></>,
  grandnavire: <><path d="M-96 -20H112L92 12H-80Z" fill="#7C2D12" /><path d="M-24 -20V-134M44 -20V-122" stroke="#6B3F1D" strokeWidth={6} /><path d="M-60 -124Q-34 -94 -60 -56H8Q30 -94 8 -124Z" fill="#F8FAFC" stroke="#CBD5E1" /><path d="M20 -110Q42 -86 20 -52H70Q88 -82 70 -110Z" fill="#EEF2F7" stroke="#CBD5E1" /></>,
  journal: <><path d="M-30 -84H30V-8H-30Z" fill="#FAFAF5" stroke="#A8A29E" strokeWidth={1.6} /><path d="M-24 -76H24" stroke="#1E293B" strokeWidth={6} /><rect x={-24} y={-66} width={24} height={20} fill="#94A3B8" /><path d="M5 -64H24M5 -57H24M5 -50H24M-24 -39H24M-24 -32H24M-24 -25H24M-24 -18H10" stroke="#A8A29E" strokeWidth={2} /></>,
  radio: <><rect x={-32} y={-44} width={64} height={44} rx={7} fill="#8B5A2B" /><circle cx={-12} cy={-22} r={14} fill="#D9B27C" />{[-18, -12, -6].map((x) => <path key={x} d={`M${x} -32V-12`} stroke="#8B5A2B" strokeWidth={2} />)}<rect x={8} y={-34} width={18} height={9} fill="#FDE68A" /><circle cx={12} cy={-13} r={3.6} fill="#FDE68A" /><circle cx={23} cy={-13} r={3.6} fill="#FDE68A" /><path d="M20 -44L32 -74" stroke="#64748B" strokeWidth={2.4} /></>,
  presse: <><path d="M-38 0V-70M38 0V-70M-44 -70H44" stroke="#6B3F1D" strokeWidth={9} strokeLinecap="round" /><path d="M0 -66V-38" stroke="#475569" strokeWidth={8} /><rect x={-26} y={-38} width={52} height={9} fill="#475569" /><rect x={-34} y={-22} width={68} height={9} fill="#8B5A2B" /><rect x={-20} y={-28} width={40} height={6} fill="#FFFFFF" /></>,
  locomotive: <><path d="M-60 -20H58V-8H-60Z" fill="#1E293B" /><path d="M-56 -74H-18V-20H-56Z" fill="#B91C1C" /><rect x={-48} y={-66} width={22} height={20} fill="#CBE4F5" /><path d="M-18 -52H46Q58 -50 58 -36T46 -20H-18Z" fill="#334155" /><path d="M32 -52V-76H44V-52Z" fill="#1E293B" /><path d="M-62 -78H-12V-72H-62Z" fill="#7F1D1D" />{[-42, -14, 14, 42].map((x) => <circle key={x} cx={x} cy={-8} r={11} fill="#64748B" stroke="#0F172A" strokeWidth={4} />)}<g fill="#CBD5E1" opacity={0.9}><circle cx={36} cy={-88} r={9} /><circle cx={22} cy={-102} r={13} /><circle cx={0} cy={-116} r={16} /></g></>,
  derrick: <><path d="M-26 0L-6 -108H6L26 0" stroke="#475569" strokeWidth={5} fill="none" /><path d="M-22 -22H22M-17 -48H17M-12 -74H12M-22 -22L17 -48M22 -22L-17 -48M-17 -48L12 -74M17 -48L-12 -74" stroke="#64748B" strokeWidth={3} /><path d="M0 -108Q-14 -132 0 -146Q14 -132 0 -108Z" fill="#0F172A" /></>,
  immeuble: <><rect x={-34} y={-128} width={68} height={128} fill="#93A6BC" />{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-25 + (i % 3) * 19} y={-118 + Math.floor(i / 3) * 23} width={12} height={14} fill="#E2EDF8" />)}</>,
  sacs: <>{[[-20, 0], [8, 0], [-6, -17]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M-14 -2Q-18 -18 -6 -22L-8 -27H8L6 -22Q18 -18 14 -2Q0 3 -14 -2Z" fill="#D6B98A" stroke="#8C7455" strokeWidth={1.6} /></g>)}</>,
  mausolee: <><path d="M-46 0V-40Q-46 -62 0 -84Q46 -62 46 -40V0Z" fill="#D2A062" />{[-30, 0, 30].map((x) => <path key={x} d={`M${x} -8V-52`} stroke="#8B5A2B" strokeWidth={4} />)}<path d="M-9 0V-20H9V0Z" fill="#5B3216" /></>,
  micros: <>{[-16, 0, 16].map((x, i) => <g key={x}><path d={`M${x} 0L${x * 0.5} -56`} stroke="#334155" strokeWidth={3} /><circle cx={x * 0.5} cy={-60} r={6} fill={['#DC2626', '#2563EB', '#0F172A'][i]} /></g>)}</>,
};

export const SceneProp: React.FC<{ spec: PropSpec }> = React.memo(({ spec: [kind, x, k = 1, dy = 0] }) => {
  if (kind.startsWith('drapeau:')) {
    return <g transform={`translate(${x} ${232 + dy}) scale(${k})`}><path d="M0 0V-122" stroke="#57534E" strokeWidth={4} strokeLinecap="round" /><Flag code={kind.slice(8)} x={1} y={-120} w={48} /></g>;
  }
  if (kind in HISTORY) return <g transform={`translate(${x} ${232 + dy}) scale(${k})`}>{HISTORY[kind as StageProp]}</g>;
  const p = propSvg(kind as PropId);
  const y = p.sky ? 60 : p.floating ? 96 : 232;
  return <g transform={`translate(${x} ${y + dy}) scale(${k})`} dangerouslySetInnerHTML={{ __html: p.svg }} />;
});
SceneProp.displayName = 'SceneProp';
