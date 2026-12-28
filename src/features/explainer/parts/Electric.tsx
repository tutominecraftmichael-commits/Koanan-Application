/**
 * Appareils de labo d'électricité dessinés pour les explications animées (vue de dessus, sur la table) :
 * multimètre numérique, générateur de tension réglable, plaquette avec conducteur ohmique, câbles à fiches.
 * Dessin vectoriel détaillé : dégradés, reliefs, écrans à segments. Réutilisables dans toutes les leçons d'électricité.
 */
import React from 'react';
import { SevenSeg } from './SevenSeg';
import { BANDS_100, BOARD, GENERATOR, sevenSegWidth, type Pt } from './electricGeometry';

/* ------------------------------------------------------------------ Dégradés communs */

export const ElectricDefs: React.FC = () => (
  <defs>
    <linearGradient id="el-bumper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FCD34D" />
      <stop offset="0.55" stopColor="#F5B71A" />
      <stop offset="1" stopColor="#D99A0B" />
    </linearGradient>
    <linearGradient id="el-face" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2F3641" />
      <stop offset="1" stopColor="#1A1F27" />
    </linearGradient>
    <linearGradient id="el-lcd" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#DCE6CB" />
      <stop offset="1" stopColor="#BCCBA6" />
    </linearGradient>
    <linearGradient id="el-case" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#E2E8F0" />
      <stop offset="1" stopColor="#A9B6C6" />
    </linearGradient>
    <linearGradient id="el-panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#273449" />
      <stop offset="1" stopColor="#18212F" />
    </linearGradient>
    <radialGradient id="el-knob" cx="0.38" cy="0.32" r="0.75">
      <stop offset="0" stopColor="#6B7280" />
      <stop offset="0.55" stopColor="#262B33" />
      <stop offset="1" stopColor="#0B0D11" />
    </radialGradient>
    <radialGradient id="el-red" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stopColor="#FCA5A5" />
      <stop offset="0.5" stopColor="#DC2626" />
      <stop offset="1" stopColor="#7F1D1D" />
    </radialGradient>
    <radialGradient id="el-black" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stopColor="#6B7280" />
      <stop offset="0.5" stopColor="#1F2937" />
      <stop offset="1" stopColor="#030712" />
    </radialGradient>
    <radialGradient id="el-metal" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stopColor="#F8FAFC" />
      <stop offset="0.6" stopColor="#B6C0CC" />
      <stop offset="1" stopColor="#6B7685" />
    </radialGradient>
    <linearGradient id="el-res-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#F6E2BC" />
      <stop offset="0.45" stopColor="#E3C38F" />
      <stop offset="1" stopColor="#B8935D" />
    </linearGradient>
    <linearGradient id="el-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FDE68A" />
      <stop offset="0.5" stopColor="#CA9A1E" />
      <stop offset="1" stopColor="#8A6510" />
    </linearGradient>
    <linearGradient id="el-board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#DCE3EC" />
    </linearGradient>
    <filter id="el-shadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#020617" floodOpacity="0.45" />
    </filter>
  </defs>
);

/* ------------------------------------------------------------------ Multimètre */


const DIAL: { label: string; angle: number }[] = [
  { label: 'OFF', angle: -120 },
  { label: 'V⎓', angle: -62 },
  { label: 'V~', angle: -22 },
  { label: 'Ω', angle: 22 },
  { label: 'mA', angle: 62 },
  { label: '10A', angle: 112 },
];

export interface MultimeterProps {
  x: number;
  y: number;
  scale?: number;
  /** Texte de l'écran, ex. « 40.0 » (les appareils affichent un point). */
  reading: string;
  unit: 'mA' | 'V';
  glow?: boolean;
}

export const Multimeter = React.memo(function Multimeter({ x, y, scale = 1, reading, unit, glow }: MultimeterProps) {
  const mode = unit === 'mA' ? 'mA' : 'V⎓';
  const pointer = DIAL.find((d) => d.label === mode)!.angle;
  const dx = 45;
  const dy = 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {glow && <rect x={-5} y={-5} width={100} height={160} rx={16} fill="none" stroke="#60A5FA" strokeWidth={3} className="el-pulse" />}
      <g filter="url(#el-shadow)">
        <rect width={90} height={150} rx={13} fill="url(#el-bumper)" stroke="#A86F05" strokeWidth={1} />
      </g>
      {/* reliefs du caoutchouc */}
      <rect x={2.5} y={2.5} width={85} height={145} rx={11} fill="none" stroke="#FFF3C4" strokeOpacity={0.55} strokeWidth={0.8} />
      <rect x={7} y={7} width={76} height={136} rx={8} fill="url(#el-face)" />
      <rect x={7} y={7} width={76} height={136} rx={8} fill="none" stroke="#0B0E13" strokeWidth={0.8} />
      {/* écran */}
      <rect x={12} y={13} width={66} height={31} rx={4} fill="#0D1117" />
      <rect x={14.5} y={15.5} width={61} height={26} rx={2.5} fill="url(#el-lcd)" />
      <rect x={14.5} y={15.5} width={61} height={4} rx={2} fill="#FFFFFF" opacity={0.18} />
      <text x={17} y={21.4} fontSize={5.4} fontWeight={700} fill="#3B4A2C" opacity={0.75}>DC</text>
      <SevenSeg text={reading} digits={4} x={18} y={22} size={15.5} on="#1E2618" off="rgba(30,38,24,0.07)" />
      <text x={73} y={39} fontSize={unit === 'mA' ? 5.6 : 6.6} fontWeight={800} fill="#1E2618" textAnchor="end">{unit}</text>
      {/* sélecteur rotatif */}
      <circle cx={dx} cy={dy} r={26} fill="#262C35" stroke="#11151B" strokeWidth={0.8} />
      {DIAL.map((d) => {
        const a = ((d.angle - 90) * Math.PI) / 180;
        const active = d.label === mode;
        return (
          <g key={d.label}>
            <line x1={dx + Math.cos(a) * 19.5} y1={dy + Math.sin(a) * 19.5} x2={dx + Math.cos(a) * 22} y2={dy + Math.sin(a) * 22} stroke={active ? '#FCD34D' : '#6B7280'} strokeWidth={1} />
            <text x={dx + Math.cos(a) * 30.5} y={dy + Math.sin(a) * 30.5 + 1.6} fontSize={d.label.length > 2 ? 4 : 4.8} fontWeight={700} fill={active ? '#FCD34D' : '#9CA3AF'} textAnchor="middle">
              {d.label}
            </text>
          </g>
        );
      })}
      <circle cx={dx} cy={dy} r={16.5} fill="url(#el-knob)" stroke="#050608" strokeWidth={0.8} />
      <g transform={`rotate(${pointer} ${dx} ${dy})`}>
        <rect x={dx - 3.2} y={dy - 16} width={6.4} height={32} rx={3.2} fill="#14181E" stroke="#3A414C" strokeWidth={0.6} />
        <rect x={dx - 1} y={dy - 15} width={2} height={9} rx={1} fill="#F8FAFC" />
      </g>
      {/* douilles */}
      {[
        { cx: 20, label: '10A', ring: 'url(#el-red)' },
        { cx: 45, label: 'COM', ring: 'url(#el-black)' },
        { cx: 70, label: 'VΩmA', ring: 'url(#el-red)' },
      ].map((s) => (
        <g key={s.label}>
          <circle cx={s.cx} cy={124} r={6.2} fill={s.ring} stroke="#0B0E13" strokeWidth={0.6} />
          <circle cx={s.cx} cy={124} r={2.7} fill="#05070A" />
          <text x={s.cx} y={137.5} fontSize={4.2} fontWeight={700} fill="#CBD5E1" textAnchor="middle">{s.label}</text>
        </g>
      ))}
    </g>
  );
});

/* ------------------------------------------------------------------ Générateur réglable */


export interface GeneratorProps {
  x: number;
  y: number;
  /** Tension réglée (0 à 12 V). */
  volts: number;
  glow?: boolean;
  /** Le bouton se tourne au doigt (scène interactive). */
  knobRef?: React.Ref<SVGGElement>;
  knobActive?: boolean;
}

export const Generator = React.memo(function Generator({ x, y, volts, glow, knobRef, knobActive }: GeneratorProps) {
  const { knob } = GENERATOR;
  const angle = -135 + (270 * Math.max(0, Math.min(12, volts))) / 12;
  const txt = volts.toFixed(1);
  const segW = sevenSegWidth(3, 19);
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow && <rect x={-5} y={-5} width={140} height={130} rx={12} fill="none" stroke="#60A5FA" strokeWidth={3} className="el-pulse" />}
      <g filter="url(#el-shadow)">
        <rect width={130} height={120} rx={9} fill="url(#el-case)" stroke="#64748B" strokeWidth={1} />
      </g>
      <rect x={1.5} y={1.5} width={127} height={4} rx={2} fill="#FFFFFF" opacity={0.6} />
      <rect x={6} y={8} width={118} height={106} rx={6} fill="url(#el-panel)" />
      <text x={12} y={19} fontSize={6.6} fontWeight={800} fill="#F1F5F9" letterSpacing={0.3}>GÉNÉRATEUR</text>
      <text x={12} y={26.5} fontSize={5.6} fontWeight={600} fill="#94A3B8">0 – 12 V ⎓</text>
      <circle cx={113} cy={16} r={2.6} fill="#4ADE80" />
      <circle cx={113} cy={16} r={5} fill="#4ADE80" opacity={0.25} />
      {/* afficheur à LED rouges */}
      <rect x={12} y={32} width={84} height={30} rx={3.5} fill="#090B0F" stroke="#000" strokeWidth={0.6} />
      <SevenSeg text={txt} digits={3} x={18} y={37.5} size={19} on="#FF3B4E" off="rgba(255,59,78,0.09)" />
      <text x={18 + segW + 5} y={56} fontSize={10} fontWeight={800} fill="#FF3B4E">V</text>
      {/* graduations du bouton */}
      {Array.from({ length: 13 }, (_, i) => {
        const a = ((-135 + (270 * i) / 12 - 90) * Math.PI) / 180;
        const r1 = i % 6 === 0 ? 19.5 : 20.5;
        return <line key={i} x1={knob.x + Math.cos(a) * r1} y1={knob.y + Math.sin(a) * r1} x2={knob.x + Math.cos(a) * 23} y2={knob.y + Math.sin(a) * 23} stroke="#94A3B8" strokeWidth={i % 6 === 0 ? 1.1 : 0.7} />;
      })}
      {[0, 6, 12].map((v) => {
        const a = ((-135 + (270 * v) / 12 - 90) * Math.PI) / 180;
        return (
          <text key={v} x={knob.x + Math.cos(a) * 28.5} y={knob.y + Math.sin(a) * 28.5 + 1.8} fontSize={5} fontWeight={700} fill="#CBD5E1" textAnchor="middle">
            {v}
          </text>
        );
      })}
      {/* bouton moleté */}
      <g ref={knobRef} style={knobActive ? { cursor: 'grab', touchAction: 'none' } : undefined}>
        {knobActive && <circle cx={knob.x} cy={knob.y} r={21} fill="#60A5FA" opacity={0.28} className="el-pulse" />}
        <circle cx={knob.x} cy={knob.y} r={16} fill="url(#el-knob)" stroke="#000" strokeWidth={0.8} />
        <g transform={`rotate(${angle} ${knob.x} ${knob.y})`}>
          {Array.from({ length: 28 }, (_, i) => {
            const a = (i * 2 * Math.PI) / 28;
            return <line key={i} x1={knob.x + Math.cos(a) * 14} y1={knob.y + Math.sin(a) * 14} x2={knob.x + Math.cos(a) * 16} y2={knob.y + Math.sin(a) * 16} stroke="#4B5563" strokeWidth={0.8} />;
          })}
          <circle cx={knob.x} cy={knob.y} r={10.5} fill="#1C2027" stroke="#2F3540" strokeWidth={0.6} />
          <rect x={knob.x - 1.1} y={knob.y - 13.5} width={2.2} height={8} rx={1.1} fill="#F8FAFC" />
        </g>
      </g>
      {/* bornes */}
      {[
        { p: GENERATOR.plus, fill: 'url(#el-red)', sign: '+' },
        { p: GENERATOR.minus, fill: 'url(#el-black)', sign: '−' },
      ].map(({ p, fill, sign }) => (
        <g key={sign}>
          <text x={p.x} y={p.y - 12} fontSize={9.2} fontWeight={800} fill={sign === '+' ? '#F87171' : '#CBD5E1'} textAnchor="middle">{sign}</text>
          <circle cx={p.x} cy={p.y} r={8} fill={fill} stroke="#000" strokeWidth={0.6} />
          <circle cx={p.x} cy={p.y} r={3} fill="#0A0A0A" />
        </g>
      ))}
    </g>
  );
});

/* ------------------------------------------------------------------ Plaquette + conducteur ohmique */


export interface ResistorBoardProps {
  x: number;
  y: number;
  glow?: boolean;
}

export const ResistorBoard = React.memo(function ResistorBoard({ x, y, glow }: ResistorBoardProps) {
  return (
  <g transform={`translate(${x} ${y})`}>
    {glow && <rect x={-5} y={-5} width={120} height={54} rx={9} fill="none" stroke="#60A5FA" strokeWidth={3} className="el-pulse" />}
    <g filter="url(#el-shadow)">
      <rect width={110} height={44} rx={6} fill="url(#el-board)" stroke="#94A3B8" strokeWidth={0.8} />
    </g>
    {/* pattes */}
    <line x1={20} y1={22} x2={37} y2={22} stroke="#A3ADB8" strokeWidth={1.9} strokeLinecap="round" />
    <line x1={73} y1={22} x2={90} y2={22} stroke="#A3ADB8" strokeWidth={1.9} strokeLinecap="round" />
    {/* corps */}
    <ellipse cx={40} cy={22} rx={5.5} ry={7.6} fill="url(#el-res-body)" />
    <ellipse cx={70} cy={22} rx={5.5} ry={7.6} fill="url(#el-res-body)" />
    <rect x={40} y={16.2} width={30} height={11.6} fill="url(#el-res-body)" />
    {BANDS_100.map((b) => {
      const end = b.x < 45 || b.x > 66;
      return <rect key={b.x} x={b.x - 1.7} y={end ? 14.8 : 16.2} width={3.4} height={end ? 14.4 : 11.6} rx={0.6} fill={b.color} />;
    })}
    <path d="M36 18.4 Q55 14.6 74 18.4" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1.2} fill="none" />
    {/* bornes A et B */}
    {[BOARD.a, BOARD.b].map((p, i) => (
      <g key={i}>
        <circle cx={p.x} cy={p.y} r={6.4} fill="url(#el-metal)" stroke="#475569" strokeWidth={0.6} />
        <line x1={p.x - 3.4} y1={p.y} x2={p.x + 3.4} y2={p.y} stroke="#475569" strokeWidth={1.1} />
        <text x={p.x} y={11.5} fontSize={9.2} fontWeight={800} fill="#1E293B" textAnchor="middle">{i === 0 ? 'A' : 'B'}</text>
      </g>
    ))}
  </g>
  );
});

/* ------------------------------------------------------------------ Câble à fiches banane */

export interface CableProps {
  d: string;
  color: string;
  dark: string;
}

/** Câble souple : contour sombre + âme colorée + reflet. */
export const Cable = React.memo(function Cable({ d, color, dark }: CableProps) {
  return (
  <g>
    <path d={d} stroke="#020617" strokeOpacity={0.35} strokeWidth={6.5} fill="none" strokeLinecap="round" transform="translate(0 2.4)" />
    <path d={d} stroke={dark} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d={d} stroke={color} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={0.9} fill="none" strokeLinecap="round" transform="translate(-0.6 -0.8)" />
  </g>
  );
});

/** Fiche banane vue de dessus, posée sur une douille ou une borne. */
export const Plug: React.FC<{ p: Pt; color: string; dark: string }> = ({ p, color, dark }) => (
  <g>
    <circle cx={p.x} cy={p.y + 1.6} r={5.6} fill="#020617" opacity={0.35} />
    <circle cx={p.x} cy={p.y} r={5.2} fill={dark} />
    <circle cx={p.x} cy={p.y} r={4} fill={color} />
    <circle cx={p.x - 1.3} cy={p.y - 1.4} r={1.3} fill="#FFFFFF" opacity={0.45} />
  </g>
);
