/**
 * Actions réparties, poussée d'Archimède, actions réciproques (2nde C, leçon 2 « Actions mécaniques ou forces »,
 * mini-leçon 2). Fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « weight » : la mangue attirée par la Terre en chaque morceau (réparti en volume) → un seul P⃗ en G ;
 *  - « table » : le livre posé, la table agit sur toute la surface de contact → un seul R⃗ ;
 *  - « archi » : le caillou au dynamomètre, dans l'air (1,1 N) puis dans l'alcool (0,7 N) → Pₐ = 0,4 N, volume 50 cm³ ;
 *  - « float » : le bois flotte, le caillou coule ;
 *  - « push » : Awa et Koffi en rollers se poussent : deux forces opposées de même valeur ;
 *  - « rocket » : la fusée pousse les gaz vers le bas, les gaz la poussent vers le haut ;
 *  - « sum » : deux forces perpendiculaires 3 N et 4 N → résultante 5 N ;
 *  - « lab » : l'élève choisit le liquide et le volume du caillou et lit P′.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

export interface BuoyancyState {
  mode: 'weight' | 'table' | 'archi' | 'float' | 'push' | 'rocket' | 'sum' | 'lab';
  /** weight / table : beaucoup de petites flèches, ou une seule. */
  one?: boolean;
  /** archi : où en est l'expérience. */
  step?: 'air' | 'dip' | 'pa' | 'volume';
  /** push : les deux forces dessinées. */
  forces?: boolean;
  card?: 'p' | 'surface' | 'drop' | 'pa' | 'v' | 'float' | 'equal' | 'rocket' | 'sum';
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, sky: SKY } = COL;
const SKIN = '#7C4A2D';

const cardParts = (card: NonNullable<BuoyancyState['card']>): Part[] | string => {
  switch (card) {
    case 'p':
      return [T('P = m × g = 0,30 × 10 = '), T('3,0 N', RED)];
    case 'surface':
      return [T('réparti sur une '), T('surface', BLUE), T(' → une seule force '), T('R', GREEN)];
    case 'drop':
      return [T('dans l’air '), T('1,1 N', RED), T(' → dans l’alcool '), T('0,7 N', GREEN)];
    case 'pa':
      return [T('Pₐ = P − P′ = 1,1 − 0,7 = '), T('0,4 N', SKY)];
    case 'v':
      return [T('V = '), { frac: ['Pₐ', 'ρ × g'], cn: SKY }, T(' = '), { frac: ['0,4', '800 × 10'] }, T(' = '), T('50 cm³', PURPLE)];
    case 'float':
      return [T('Pₐ > P', SKY), T(' : il flotte · '), T('Pₐ < P', RED), T(' : il coule')];
    case 'equal':
      return [T('même valeur', GREEN), T(', '), T('sens opposés', ORANGE)];
    case 'rocket':
      return [T('fusée → gaz', ORANGE), T(' vers le bas, '), T('gaz → fusée', BLUE), T(' vers le haut')];
    case 'sum':
      return [T('F = √(3² + 4²) = √25 = '), T('5 N', PURPLE)];
  }
};

/* ------------------------------------------------------------------ Dessins */

const Garden: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={3232} fill="#E0F2FE" />
    <rect x={-3000} y={232} width={6400} height={3000} fill="#86EFAC" />
  </g>
);

const Lab: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
    <rect x={-3000} y={238} width={6400} height={10} fill="#94A3B8" />
    <rect x={-3000} y={248} width={6400} height={3000} fill="#E2E8F0" />
  </g>
);

/** Caillou irrégulier centré en (x, y). */
const Stone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    d={`M${x - 18 * s} ${y - 4 * s} Q${x - 16 * s} ${y - 15 * s} ${x - 4 * s} ${y - 14 * s} Q${x + 10 * s} ${y - 17 * s} ${x + 17 * s} ${y - 6 * s} Q${x + 21 * s} ${y + 6 * s} ${x + 9 * s} ${y + 12 * s} Q${x - 6 * s} ${y + 16 * s} ${x - 15 * s} ${y + 8 * s} Z`}
    fill="#78716C"
    stroke="#44403C"
    strokeWidth={1.4}
  />
);

/** Dynamomètre vertical accroché en (x, top) ; reading en N (0 à 1,5 N sur la graduation). */
const DynaV: React.FC<{ x: number; top: number; reading: number; maxN?: number }> = ({ x, top, reading, maxN = 2 }) => {
  const H = 70;
  const k = H / maxN;
  return (
    <g>
      <line x1={x} y1={top - 10} x2={x} y2={top} stroke="#475569" strokeWidth={2} />
      <rect x={x - 11} y={top} width={22} height={H + 14} rx={8} fill="#E0F2FE" stroke={SKY} strokeWidth={1.5} />
      {Array.from({ length: maxN * 2 + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x + 4} y1={top + 7 + i * (k / 2)} x2={x + 11} y2={top + 7 + i * (k / 2)} stroke={INK} strokeWidth={0.8} />
          {i % 2 === 0 && (
            <text x={x + 15} y={top + 10 + i * (k / 2)} fontSize={9.3} fontWeight={800} fill={INK}>
              {i / 2}
            </text>
          )}
        </g>
      ))}
      <path d={`M${x - 8} ${top + 7 + reading * k} l-6 -4 v8 Z`} fill={RED} />
      <line x1={x} y1={top + H + 14} x2={x} y2={top + H + 22} stroke="#475569" strokeWidth={2} />
    </g>
  );
};

/** Un enfant en rollers, de profil (dir = 1 regarde à droite). */
const Skater: React.FC<{ x: number; dir: 1 | -1; shirt: string }> = ({ x, dir, shirt }) => (
  <g>
    <rect x={x - 14} y={196} width={28} height={8} rx={3} fill="#1E293B" />
    {[-9, 9].map((d) => (
      <circle key={d} cx={x + d} cy={207} r={3.5} fill="#F59E0B" />
    ))}
    <line x1={x - 5} y1={160} x2={x - 6} y2={196} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
    <line x1={x + 5} y1={160} x2={x + 6} y2={196} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
    <rect x={x - 13} y={118} width={26} height={44} rx={8} fill={shirt} />
    <line x1={x + 6 * dir} y1={128} x2={x + 26 * dir} y2={134} stroke={SKIN} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={104} r={12} fill={SKIN} />
    <path d={`M${x - 12} 101 Q${x} 86 ${x + 12} 101`} fill="#1C1917" />
  </g>
);

const RecapBuoy: React.FC = () => (
  <RecapCard
    title="À retenir : poids, Archimède, actions réciproques"
    rows={[
      ['Poids P', 'à distance, réparti en volume, P = m × g', RED],
      ['Réparties', 'en volume (poids) ou en surface (table)', BLUE],
      ['Archimède', 'vers le haut, Pₐ = P − P′', SKY],
      ['Réciproques', 'A sur B = − B sur A, même valeur', ORANGE],
    ]}
    formula={[T('Pₐ', SKY), T(' = ρ × V × g')]}
    notes={[['ρ en kg/m³, V en m³'], ['g en N/kg, Pₐ en N', SKY]]}
  />
);

const LIQUIDS = {
  eau: { name: 'eau', rho: 1000, color: '#7DD3FC' },
  alcool: { name: 'alcool', rho: 800, color: '#FDE68A' },
  sale: { name: 'eau salée', rho: 1200, color: '#A5F3FC' },
} as const;
type LiquidKey = keyof typeof LIQUIDS;

/* ------------------------------------------------------------------ Scène */

export const BuoyancyStage: React.FC<StageProps<BuoyancyState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; liq: LiquidKey; v: number; tried: string[] }>({ scene: -1, liq: 'eau', v: 50, tried: [] });
  const labOn = lab.scene === sceneIndex;
  const liq: LiquidKey = labOn ? lab.liq : 'eau';
  const lv = labOn ? lab.v : 50;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabValue = (liqK: LiquidKey, v: number) => {
    const tried = new Set(labOn ? lab.tried : []);
    if (!(liqK === 'eau' && v === 50)) tried.add(`${liqK}|${v}`);
    setLab({ scene: sceneIndex, liq: liqK, v, tried: [...tried] });
    if (tried.size >= 3 && markDone()) onInteractiveDone();
  };

  const mode = state.mode;
  const step = state.step ?? 'air';

  /* -------- archi : le caillou descend dans le liquide entre 0,5 et 2,0 s -------- */
  const dip = mode === 'archi' ? (step === 'air' ? 0 : step === 'dip' ? (still ? 1 : ramp(e, 0.5, 2.2)) : 1) : 0;
  const reading = mode === 'lab' ? 2.0 - (LIQUIDS[liq].rho * lv * 1e-6 * 10) : 1.1 - 0.4 * dip;
  const stoneY = mode === 'lab' ? 214 : 172 + 42 * dip;
  const levelRise = mode === 'lab' ? lv * 0.12 : 6 * dip;

  /* -------- push : poussée à 0,8 s, puis ils s'éloignent -------- */
  const pushT = still ? 1.4 : Math.max(0, e - 0.8);
  const apart = state.forces ? 0 : 70 * (1 - Math.exp(-pushT / 0.9));

  /* -------- rocket : monte doucement -------- */
  const rise = still ? 20 : Math.min(60, e * 12);

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Choisis le liquide et le volume du caillou"
      buttons={(Object.keys(LIQUIDS) as LiquidKey[]).map((k) => ({ key: k, label: `${LIQUIDS[k].name} (${LIQUIDS[k].rho} kg/m³)`, active: liq === k }))}
      onButton={(k) => setLabValue(k as LiquidKey, lv)}
      sliders={[{ key: 'v', name: 'V', value: lv, min: 20, max: 100, step: 10, unit: 'cm³', tone: 'purple', aria: 'Volume du caillou' }]}
      onSlide={(_, v) => setLabValue(liq, v)}
      result={`Pₐ = ${LIQUIDS[liq].rho} × ${fmt(lv / 1e6, 6)} m³ × 10 = ${fmt(2.0 - reading, 2)} N · P′ = 2,0 − ${fmt(2.0 - reading, 2)} = ${fmt(reading, 2)} N`}
      hint={labTried >= 3 ? 'Bien ! Plus le liquide est dense et le caillou gros, plus la poussée est forte.' : `Essaie 3 réglages (${labTried}/3), et regarde le dynamomètre.`}
    />
  );

  const bg = mode === 'rocket' ? '#0F172A' : '#F1F5F9';

  return (
    <StageShell label="Poids, poussée d’Archimède et actions réciproques" fill={fill} still={still} bg={bg} controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapBuoy /> : undefined}>
      {mode === 'weight' && (
        <g>
          <Garden />
          <path d="M60 64 Q160 54 250 70" stroke="#78350F" strokeWidth={9} fill="none" strokeLinecap="round" />
          <ellipse cx={226} cy={70} rx={20} ry={8} fill="#16A34A" transform="rotate(-20 226 70)" />
          <line x1={200} y1={68} x2={200} y2={96} stroke="#65A30D" strokeWidth={2.4} />
          <ellipse cx={200} cy={140} rx={32} ry={44} fill="#FB923C" stroke="#C2410C" strokeWidth={1.6} />
          <ellipse cx={188} cy={122} rx={8} ry={14} fill="#FDBA74" opacity={0.7} />
          {!state.one &&
            [-1, 0, 1].flatMap((i) =>
              [-2, -1, 0, 1, 2].map((j) => {
                const px = 200 + i * 15;
                const py = 140 + j * 15;
                if (((px - 200) / 30) ** 2 + ((py - 140) / 40) ** 2 > 0.8) return null;
                return (
                  <g key={`${i}${j}`} className="sp2-fade">
                    <circle cx={px} cy={py} r={1.8} fill={INK} />
                    <Arrow x={px} y={py} dx={0} dy={12} color={RED} w={1.6} />
                  </g>
                );
              }),
            )}
          {state.one && (
            <g className="sp2-fade">
              <circle cx={200} cy={140} r={3.5} fill={INK} />
              <Label x={186} y={138} text="G" color={INK} fs={9.2} />
              <Arrow x={200} y={140} dx={0} dy={66} color={RED} w={3.6} />
              <VecName x={216} y={200} name="P" color={RED} fs={13} />
            </g>
          )}
          <Label x={316} y={150} text={state.one ? 'une seule force, en G' : 'chaque morceau est attiré'} color={RED} fs={9.2} />
          <Label x={316} y={168} text="par la Terre, sans contact" color={COL.muted} fs={9.2} />
        </g>
      )}

      {mode === 'table' && (
        <g>
          <Lab />
          <rect x={90} y={170} width={220} height={10} fill="#A16207" />
          <rect x={104} y={180} width={10} height={58} fill="#78350F" />
          <rect x={286} y={180} width={10} height={58} fill="#78350F" />
          <rect x={150} y={140} width={100} height={30} rx={3} fill={BLUE} />
          <rect x={150} y={140} width={8} height={30} fill="#1E40AF" />
          <text x={204} y={160} fontSize={10} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
            PHYSIQUE
          </text>
          {!state.one &&
            Array.from({ length: 7 }, (_, k) => (
              <g key={k} className="sp2-fade">
                <Arrow x={158 + k * 14} y={176} dx={0} dy={-16} color={GREEN} w={1.8} />
              </g>
            ))}
          {state.one && (
            <g className="sp2-fade">
              <Arrow x={206} y={170} dx={0} dy={-56} color={GREEN} w={3.4} />
              <VecName x={222} y={122} name="R" color={GREEN} fs={13} />
              <Arrow x={194} y={155} dx={0} dy={56} color={RED} w={3.4} />
              <VecName x={180} y={222} name="P" color={RED} fs={13} />
            </g>
          )}
          <Label x={200} y={100} text={state.one ? 'action de la table : une seule force R' : 'la table agit sur toute la surface de contact'} color={GREEN} fs={9.2} />
        </g>
      )}

      {(mode === 'archi' || mode === 'lab') && (
        <g>
          <Lab />
          <rect x={60} y={40} width={8} height={198} fill="#475569" />
          <rect x={60} y={40} width={90} height={7} fill="#475569" />
          <DynaV x={140} top={57} reading={reading} />
          <line x1={140} y1={149} x2={140} y2={stoneY - 13} stroke="#475569" strokeWidth={1.2} />
          {/* bécher */}
          {(() => {
            const L = mode === 'lab' ? LIQUIDS[liq] : LIQUIDS.alcool;
            const top = 190 - levelRise;
            return (
              <g>
                <rect x={100} y={top} width={80} height={236 - top} fill={L.color} opacity={0.75} />
                <line x1={100} y1={top} x2={180} y2={top} stroke={SKY} strokeWidth={1.4} />
                <Stone x={140} y={stoneY} />
                <path d="M98 160 L98 238 L182 238 L182 160" fill="none" stroke="#64748B" strokeWidth={2} />
                {[0, 1, 2, 3].map((k) => (
                  <line key={k} x1={98} y1={226 - k * 12} x2={106} y2={226 - k * 12} stroke="#64748B" strokeWidth={1} />
                ))}
                <Label x={140} y={252} text={L.name} color={INK} fs={9.2} />
              </g>
            );
          })()}
          {/* lecture et forces */}
          {mode === 'archi' && (
            <g>
              <Label x={300} y={80} text={`dynamomètre : ${fmt(reading, 1)} N`} color={RED} fs={10} />
              {step !== 'air' && <Label x={300} y={102} text="le liquide pousse vers le haut" color={SKY} fs={9.2} />}
              {(step === 'pa' || step === 'volume') && (
                <g className="sp2-fade">
                  <Arrow x={162} y={stoneY + 10} dx={0} dy={-36} color={SKY} w={3.2} />
                  <VecName x={176} y={stoneY - 18} name="P" idx="a" color={SKY} fs={12} />
                </g>
              )}
              {step === 'volume' && (
                <g className="sp2-fade">
                  <path d={`M188 ${190} L194 190 L194 ${190 - levelRise} L188 ${190 - levelRise}`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
                  <Label x={200} y={170} text="le liquide monte : 50 cm³ déplacés" color={PURPLE} fs={9.2} anchor="start" />
                </g>
              )}
            </g>
          )}
          {mode === 'lab' && (
            <g>
              <Label x={300} y={80} text={`P = 2,0 N dans l’air`} color={RED} fs={10} />
              <Label x={300} y={102} text={`P′ = ${fmt(reading, 2)} N dans l’${LIQUIDS[liq].name}`} color={GREEN} fs={10} />
              <Label x={300} y={124} text={`Pₐ = ${fmt(2.0 - reading, 2)} N`} color={SKY} fs={10} />
            </g>
          )}
        </g>
      )}

      {mode === 'float' && (
        <g>
          <Lab />
          <rect x={70} y={120} width={260} height={116} fill="#7DD3FC" opacity={0.8} />
          <path d="M68 90 L68 238 L332 238 L332 90" fill="none" stroke="#64748B" strokeWidth={2.4} />
          {/* bois qui flotte */}
          <rect x={110} y={104} width={64} height={30} rx={3} fill="#D97706" stroke="#92400E" strokeWidth={1.4} />
          <Arrow x={136} y={119} dx={0} dy={30} color={RED} w={2.6} />
          <Arrow x={150} y={134} dx={0} dy={-40} color={SKY} w={2.6} />
          <Label x={142} y={84} text="bois : il flotte" color={ORANGE} fs={9.2} />
          {/* caillou qui coule */}
          <Stone x={260} y={222} s={1.1} />
          <Arrow x={250} y={206} dx={0} dy={-22} color={SKY} w={2.6} />
          <Arrow x={270} y={196} dx={0} dy={40} color={RED} w={2.6} />
          <Label x={260} y={170} text="caillou : il coule" color={INK} fs={9.2} />
          <g>
            <line x1={92} y1={258} x2={108} y2={258} stroke={RED} strokeWidth={3} />
            <text x={112} y={262} fontSize={9.2} fontWeight={800} fill={RED}>
              poids P
            </text>
            <line x1={176} y1={258} x2={192} y2={258} stroke={SKY} strokeWidth={3} />
            <text x={196} y={262} fontSize={9.2} fontWeight={800} fill={SKY}>
              poussée Pₐ
            </text>
          </g>
        </g>
      )}

      {mode === 'push' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E7E5E4" />
          <rect x={-3000} y={210} width={6400} height={3000} fill="#A8A29E" />
          <Skater x={178 - apart} dir={1} shirt={PURPLE} />
          <Skater x={222 + apart} dir={-1} shirt={ORANGE} />
          <Label x={178 - apart} y={74} text="Awa (A)" color={PURPLE} fs={9.5} />
          <Label x={222 + apart} y={74} text="Koffi (B)" color={ORANGE} fs={9.5} />
          {state.forces && (
            <g className="sp2-fade">
              <Arrow x={203} y={132} dx={52} dy={0} color="#FFFFFF" w={6.5} />
              <Arrow x={203} y={132} dx={50} dy={0} color={GREEN} w={3.4} />
              <VecName x={262} y={112} name="F" idx="A/B" color={GREEN} fs={12} />
              <Arrow x={197} y={132} dx={-52} dy={0} color="#FFFFFF" w={6.5} />
              <Arrow x={197} y={132} dx={-50} dy={0} color={BLUE} w={3.4} />
              <VecName x={136} y={112} name="F" idx="B/A" color={BLUE} fs={12} />
              <circle cx={200} cy={132} r={3.2} fill={INK} stroke="#FFFFFF" strokeWidth={1.2} />
              <Label x={200} y={236} text="la force de A sur B agit sur Koffi, celle de B sur A sur Awa" color={INK} fs={9.2} />
            </g>
          )}
          {!state.forces && pushT > 0.2 && (
            <g>
              <Arrow x={160 - apart} y={226} dx={-30} dy={0} color={PURPLE} w={2} dash />
              <Arrow x={240 + apart} y={226} dx={30} dy={0} color={ORANGE} w={2} dash />
            </g>
          )}
        </g>
      )}

      {mode === 'rocket' && (
        <g>
          {Array.from({ length: 26 }, (_, k) => (
            <circle key={k} cx={(k * 97) % 420 - 10} cy={(k * 53) % 240} r={1.2} fill="#FFFFFF" opacity={0.7} />
          ))}
          <g transform={`translate(0 ${-rise})`}>
            <path d="M200 70 Q214 90 214 120 L214 168 L186 168 L186 120 Q186 90 200 70 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.4} />
            <path d="M186 140 L170 172 L186 168 Z M214 140 L230 172 L214 168 Z" fill={RED} />
            <circle cx={200} cy={112} r={7} fill="#38BDF8" stroke="#94A3B8" strokeWidth={1.4} />
            <path d={`M190 170 Q200 ${210 + (still ? 0 : Math.sin(e * 20) * 6)} 210 170 Z`} fill="#FB923C" />
            <path d="M194 170 Q200 194 206 170 Z" fill="#FDE047" />
            <Arrow x={224} y={150} dx={0} dy={-50} color={BLUE} w={3.4} />
            <Label x={262} y={110} text="gaz → fusée" color={BLUE} fs={9.2} />
          </g>
          {[-14, -4, 6, 16].map((d, k) => (
            <circle key={d} cx={200 + d} cy={226 - rise / 3 + ((e * 40 + k * 9) % 30)} r={5 + k} fill="#94A3B8" opacity={0.35} />
          ))}
          <Arrow x={176} y={196 - rise} dx={0} dy={48} color={ORANGE} w={3.4} />
          <Label x={136} y={236 - rise / 2} text="fusée → gaz" color={ORANGE} fs={9.2} />
        </g>
      )}

      {mode === 'sum' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#FFFFFF" />
          {Array.from({ length: 15 }, (_, k) => (
            <line key={`v${k}`} x1={100 + k * 20} y1={60} x2={100 + k * 20} y2={240} stroke="#E2E8F0" />
          ))}
          {Array.from({ length: 10 }, (_, k) => (
            <line key={`h${k}`} x1={100} y1={60 + k * 20} x2={380} y2={60 + k * 20} stroke="#E2E8F0" />
          ))}
          <Label x={330} y={252} text="1 carreau = 0,5 N" color={COL.muted} fs={9.2} />
          <circle cx={140} cy={220} r={3.5} fill={INK} />
          <line x1={140} y1={100} x2={300} y2={100} stroke={INK} strokeWidth={1} strokeDasharray="4 4" />
          <line x1={300} y1={100} x2={300} y2={220} stroke={INK} strokeWidth={1} strokeDasharray="4 4" />
          <Arrow x={140} y={220} dx={0} dy={-120} color={BLUE} w={3} />
          <VecName x={124} y={164} name="F" idx="1" color={BLUE} fs={12} />
          <Label x={112} y={182} text="3 N" color={BLUE} fs={9.2} />
          <Arrow x={140} y={220} dx={160} dy={0} color={GREEN} w={3} />
          <VecName x={220} y={240} name="F" idx="2" color={GREEN} fs={12} />
          <Label x={250} y={238} text="4 N" color={GREEN} fs={9.2} anchor="start" />
          <Arrow x={140} y={220} dx={160} dy={-120} color={PURPLE} w={3.6} />
          <VecName x={208} y={150} name="F" color={PURPLE} fs={13} />
          <path d="M140 208 L152 208 L152 220" fill="none" stroke={INK} strokeWidth={1.2} />
          <Tag x={318} y={162} text="5 N" color={PURPLE} fs={10} />
        </g>
      )}

      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
