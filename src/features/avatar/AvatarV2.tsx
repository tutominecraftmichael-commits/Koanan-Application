import React, { memo, useId } from 'react';
import { defaultAvatarForSeed, type AvatarConfig } from '../../lib/avatar/avatarCatalog';
import {
  ARM_L, ARM_R, BUST_BODY_T, HAND_Y, HEAD_F, HEAD_M, HEAD_T, INK, LONG_SLEEVE_L, LONG_SLEEVE_R, RAINBOW,
  SHORT_SLEEVE_L, SHORT_SLEEVE_R, TORSO, ink, lighten, mix, sparkle, star5, type LegendaryFx, type Paint,
} from './v2/paint';
import { drawHair } from './v2/hair';
import { HATS, drawEarAccessory, drawFaceAccessory, drawGlasses, drawHeadAccessory, drawNeckAccessory, resolveGlassesAndAccessory } from './v2/headwear';
import { drawOutfit } from './v2/outfits';

export type { LegendaryFx } from './v2/paint';

/**
 * Avatar KONAN — style 2 (validé par le fondateur le 2026-12-01 : « c'est magnifique »).
 *
 * Mêmes réglages que l'ancien avatar (AvatarConfig), dessin plus « vivant » :
 * - contours épais et foncés (de la couleur de chaque partie, jamais noir pur) → net même tout petit ;
 * - deux tons par couleur (ombre franche + reflet) → du volume sans réalisme ;
 * - grands yeux avec pupille, reflets et vrais sourcils → de l'expression (PAS de clignement : choix du fondateur) ;
 * - respiration douce (la poitrine se soulève, la tête suit) → le personnage est vivant ;
 * - deux cadrages : AvatarV2 = buste dans un rond (classement, menus), AvatarV2Full = en pied jusqu'aux
 *   genoux, sans les chaussures (page Profil). Chaque tenue est dessinée UNE fois (corps en pied) ; le buste
 *   en reprend le haut, agrandi autour du cou.
 * Tout est dessiné en SVG par le code (aucune image) : pas de chargement, pas de bug d'affichage.
 */

export interface AvatarV2Props {
  config?: AvatarConfig | null;
  seed?: string;
  size?: number;
  className?: string;
  alt?: string;
  fx?: LegendaryFx;
}

/** Pièces communes aux deux cadrages. */
function useAvatarParts(config: AvatarConfig | null | undefined, seed: string, fx: LegendaryFx) {
  const id = 'kv2' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const c: AvatarConfig = config || defaultAvatarForSeed(seed);
  const female = c.gender === 'female';
  const skin = c.skinColor || '#6F3B24';
  const hair = c.hairColor || '#141414';
  const u = (s: string) => `url(#${id}-${s})`;
  const p: Paint = {
    id, u, c, fx, female, skin,
    skinShade: mix(skin, '#2A0F1F', 0.3),
    skinInk: ink(skin),
    hair,
    hairInk: mix(hair, INK, 0.55),
    hairShine: lighten(hair, hair === '#141414' ? 0.32 : 0.38),
  };
  const { skinShade, skinInk } = p;
  const brow = mix(hair, INK, 0.25);
  const eyeColor = c.eyeColor || '#4E342E';
  const bg = c.bgColor || '#1E3A5F';
  const head = female ? HEAD_F : HEAD_M;
  const { glasses, accessory } = resolveGlassesAndAccessory(c.glasses, c.accessory);
  const hat = HATS.has(accessory);

  // Respiration décalée par élève (dans un classement de 30, personne ne respire en même temps)
  let hsh = 0;
  for (const ch of seed) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
  const breathStyle: React.CSSProperties = { animationDelay: `-${((hsh % 38) / 10).toFixed(1)}s` };

  const hp = drawHair(p);

  // ---------- Yeux (sans clignement) ----------
  const irisFill = fx.eyes === 'rainbow' ? u('rbIris') : eyeColor;
  const lid = c.eyes;
  const eye = (cx: number, cy: number, side: 'L' | 'R') => {
    const inner = side === 'L' ? 1 : -1; // côté du nez
    const ix = cx + 0.7 * inner;
    // Paupière supérieure inclinée (déterminé, intense, concentré) : plus basse côté nez
    const slant = lid === 'eyes_fierce' ? [5.8, 0.6] : lid === 'eyes_focused' ? [1.6, 1.4] : [4.8, 2.2];
    const [outer, nose] = slant;
    return (
      <g key={side}>
        <ellipse cx={cx} cy={cy} rx={6.4} ry={7.3} fill="#FFFFFF" />
        <g clipPath={u(`eye${side}`)}>
          <circle cx={ix} cy={cy + 0.9} r={5.5} fill={irisFill} />
          {fx.eyes !== 'rainbow' && <circle cx={ix} cy={cy + 3} r={3.8} fill={lighten(eyeColor, 0.3)} opacity={0.55} />}
          {fx.eyes === 'stars' ? (
            <path d={star5(ix, cy + 0.9, 3.3, 1.45)} fill="#FFF3B0" stroke="#F5B400" strokeWidth={0.6}>
              <animateTransform attributeName="transform" type="rotate" values={`-8 ${ix} ${cy + 0.9};8 ${ix} ${cy + 0.9};-8 ${ix} ${cy + 0.9}`} dur="3s" repeatCount="indefinite" />
            </path>
          ) : (
            <circle cx={ix} cy={cy + 0.9} r={2.8} fill="#0B0710" />
          )}
          <circle cx={ix - 1.5} cy={cy - 1.4} r={1.9} fill="#FFFFFF" />
          <circle cx={ix + 2.2} cy={cy + 2.9} r={0.9} fill="#FFFFFF" opacity={0.9} />
          {lid === 'eyes_happy' && (
            <path d={`M${cx - 7} ${cy + 3.2} Q${cx} ${cy - 1} ${cx + 7} ${cy + 3.2} L${cx + 7} ${cy + 9} L${cx - 7} ${cy + 9} Z`} fill={p.skin} stroke={skinInk} strokeWidth={1.4} />
          )}
          {(lid === 'eyes_determined' || lid === 'eyes_fierce' || lid === 'eyes_focused') && (
            <path d={side === 'L'
              ? `M${cx - 7} ${cy - 9} L${cx + 7} ${cy - 9} L${cx + 7} ${cy - nose} L${cx - 7} ${cy - outer} Z`
              : `M${cx - 7} ${cy - 9} L${cx + 7} ${cy - 9} L${cx + 7} ${cy - outer} L${cx - 7} ${cy - nose} Z`}
              fill={p.skin} stroke={skinInk} strokeWidth={2.4} />
          )}
        </g>
        <ellipse cx={cx} cy={cy} rx={6.4} ry={7.3} fill="none" stroke={skinInk} strokeWidth={1.1} strokeOpacity={0.8} />
        {(lid === 'eyes_classic' || lid === 'eyes_happy' || !lid) && (
          <path d={`M${cx - 6.4} ${cy - 0.8} C${cx - 5} ${cy - 9} ${cx + 5} ${cy - 9} ${cx + 6.4} ${cy - 0.8}`} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        )}
        {female && (
          <path d={side === 'L' ? `M${cx - 5.6} ${cy - 3.6} L${cx - 8.6} ${cy - 6}` : `M${cx + 5.6} ${cy - 3.6} L${cx + 8.6} ${cy - 6}`}
            stroke={INK} strokeWidth={2} strokeLinecap="round" />
        )}
      </g>
    );
  };
  const brows = lid === 'eyes_fierce'
    ? ['M31.5 36 Q39 36.6 46.5 41.4', 'M53.5 41.4 Q61 36.6 68.5 36']
    : lid === 'eyes_determined'
      ? ['M31.5 37.5 Q39 36.8 46 40.6', 'M54 40.6 Q61 36.8 68.5 37.5']
      : lid === 'eyes_focused'
        ? ['M31.5 39 L46 39.4', 'M54 39.4 L68.5 39']
        : lid === 'eyes_happy'
          ? ['M31.5 38 Q38.5 33 46 36.8', 'M54 36.8 Q61.5 33 68.5 38']
          : ['M31.5 39.2 Q38.5 35 46 38', 'M54 38 Q61.5 35 68.5 39.2'];

  // ---------- Bouche ----------
  const bigSmile = fx.smile === 'sparkle';
  const mouthPath = bigSmile ? 'M40.5 61.2 Q50 74 59.5 61.2 Q50 63.8 40.5 61.2 Z' : 'M42 62 Q50 72 58 62 Q50 64.6 42 62 Z';
  const mouth = () => {
    if (c.mouth === 'mouth_smile' || bigSmile || !c.mouth) {
      return (
        <g>
          <path d={mouthPath} fill="#4A1622" />
          <g clipPath={u('mouth')}>
            <rect x="38" y="58" width="24" height={bigSmile ? 8.6 : 7.4} fill="#FFFFFF" />
            <ellipse cx="50" cy={bigSmile ? 72 : 70.5} rx="5" ry="3.2" fill="#F0607A" />
          </g>
          <path d={mouthPath} fill="none" stroke={skinInk} strokeWidth={1.8} strokeLinejoin="round" />
          {bigSmile && (
            <path d={sparkle(61.5, 59.5, 3.6)} fill="#FFFFFF" stroke="#FDE68A" strokeWidth={0.5}>
              <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.15;0.35;0.5;1" dur="2.6s" repeatCount="indefinite" />
            </path>
          )}
        </g>
      );
    }
    if (c.mouth === 'mouth_playful') {
      // Malin : sourire en coin + bout de langue
      return (
        <g>
          <path d="M43 63.4 Q51 68.6 58.4 61.2" fill="none" stroke={skinInk} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M50.5 66 Q54.5 66.4 55 64.4 Q56 69.8 51.6 69.6 Q49.4 69.2 50.5 66 Z" fill="#F0607A" stroke={skinInk} strokeWidth={1.3} strokeLinejoin="round" />
        </g>
      );
    }
    if (c.mouth === 'mouth_focused') {
      return <path d="M44.5 64 L55.5 64" fill="none" stroke={skinInk} strokeWidth={2.3} strokeLinecap="round" />;
    }
    if (c.mouth === 'mouth_determined') {
      return <path d="M44 65 Q50 62.4 56 65" fill="none" stroke={skinInk} strokeWidth={2.5} strokeLinecap="round" />;
    }
    // Confiant : sourire fermé en coin
    return (
      <g>
        <path d="M42.5 62.6 Q50 68.6 57.8 61.8" fill="none" stroke={skinInk} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M57.4 60.4 Q59 61.4 58.6 63.2" fill="none" stroke={skinInk} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    );
  };

  // ---------- Tête complète ----------
  const underHat = hat ? u('underHat') : undefined;
  // Arrière des cheveux : DERRIÈRE le corps (les cheveux longs tombent dans le dos, pas sur la tenue)
  const backHair = hp.back ? <g transform={HEAD_T}><g clipPath={underHat}>{hp.back}</g></g> : null;
  const headGroup = (
    <g transform={HEAD_T}>
      {[23.5, 76.5].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy="50" rx="5.6" ry="7" fill={p.skin} stroke={skinInk} strokeWidth={2} />
          <path d={i === 0 ? `M${x + 1.2} 46.5 Q${x - 2} 50 ${x + 1.2} 53.6` : `M${x - 1.2} 46.5 Q${x + 2} 50 ${x - 1.2} 53.6`}
            fill="none" stroke={skinShade} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      ))}
      {drawEarAccessory(p, accessory)}
      {/* Visage : ombre franche à droite + lumière à gauche */}
      <path d={head} fill={skinShade} />
      <g clipPath={u('head')}>
        <path d={head} fill={p.skin} transform="translate(-3.4 -2.6)" />
        {hp.cap && <path d={hp.cap} fill={skinShade} transform="translate(0 2.8)" />}
        <ellipse cx="37" cy="31" rx="7.5" ry="3.6" fill="#FFFFFF" opacity={0.2} transform="rotate(-24 37 31)" />
      </g>
      <path d={head} fill="none" stroke={skinInk} strokeWidth={2} />
      <ellipse cx="31.8" cy="58.4" rx="4.6" ry="2.7" fill="#FF5C86" opacity={0.3} />
      <ellipse cx="68.2" cy="58.4" rx="4.6" ry="2.7" fill="#FF5C86" opacity={0.3} />
      <path d="M47.8 57.2 Q50 60 52.2 57.2" fill="none" stroke={skinInk} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx="49" cy="54" r="1" fill="#FFFFFF" opacity={0.35} />
      {drawFaceAccessory(p, accessory)}
      {mouth()}
      {eye(39.5, 49, 'L')}
      {eye(60.5, 49, 'R')}
      {brows.map((d, i) => <path key={i} d={d} fill="none" stroke={brow} strokeWidth={3.3} strokeLinecap="round" />)}
      <g clipPath={underHat}>{hp.front}</g>
      {drawGlasses(p, glasses)}
      {drawHeadAccessory(p, accessory)}
    </g>
  );

  // ---------- Corps (repère du personnage en pied) ----------
  const outfit = drawOutfit(p);
  const tube = (d: string, col: string, w: number, line: string, key: string) => (
    <g key={key}>
      <path d={d} fill="none" stroke={line} strokeWidth={w + 3} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const cuffAt = (x: number, y: number, k: string) => outfit.cuff ? (
    <path key={k} d={`M${x - 4.6} ${y} L${x + 4.6} ${y}`} stroke={outfit.cuff} strokeWidth={2} strokeLinecap="round" filter={outfit.cuffGlow ? u('glow') : undefined} />
  ) : null;
  const arms = (
    <g>
      {[ARM_L, ARM_R].map((d, i) => tube(d, p.skin, 8.4, skinInk, `a${i}`))}
      {outfit.sleeve === 'short'
        ? [SHORT_SLEEVE_L, SHORT_SLEEVE_R].map((d, i) => tube(d, outfit.sleeveFill, 10, outfit.sleeveInk, `s${i}`))
        : [LONG_SLEEVE_L, LONG_SLEEVE_R].map((d, i) => tube(d, outfit.sleeveFill, 9.6, outfit.sleeveInk, `s${i}`))}
      {outfit.sleeve === 'short'
        ? [cuffAt(25.3, 93.4, 'c0'), cuffAt(74.7, 93.4, 'c1')]
        : [cuffAt(24.2, 104.6, 'c0'), cuffAt(75.8, 104.6, 'c1')]}
      {/* Mains */}
      {[[24, HAND_Y], [76, HAND_Y]].map(([x, y], i) => (
        <g key={`h${i}`}>
          <ellipse cx={x} cy={y} rx={5.2} ry={5.8} fill={p.skin} stroke={skinInk} strokeWidth={1.8} />
          <path d={i === 0 ? `M${x + 2.6} ${y - 3} Q${x + 5.4} ${y - 1} ${x + 3.4} ${y + 1.6}` : `M${x - 2.6} ${y - 3} Q${x - 5.4} ${y - 1} ${x - 3.4} ${y + 1.6}`}
            fill={p.skin} stroke={skinInk} strokeWidth={1.5} strokeLinecap="round" />
          <ellipse cx={x + (i === 0 ? -1.4 : 1.4)} cy={y - 1.6} rx={1.6} ry={1.1} fill="#FFFFFF" opacity={0.18} />
        </g>
      ))}
    </g>
  );
  const neck = <path d="M43.5 60 L43.5 77 Q50 81 56.5 77 L56.5 60 Z" fill={skinShade} stroke={skinInk} strokeWidth={2} />;
  const upperBody = (
    <g>
      {neck}
      {arms}
      {outfit.torso}
      {drawNeckAccessory(p, accessory)}
    </g>
  );

  const legs = (() => {
    const col = outfit.bottomColor;
    const line = ink(col);
    if (outfit.bottom === 'skirt' || outfit.bottom === 'shorts') {
      const shorts = outfit.bottom === 'shorts';
      return (
        <g>
          {['M41.5 128 L41.2 192', 'M58.5 128 L58.8 192'].map((d, i) => tube(d, p.skin, 10.5, skinInk, `l${i}`))}
          {[[41.3, 158], [58.7, 158]].map(([x, y], i) => (
            <path key={`k${i}`} d={`M${x - 3} ${y} q3 1.6 6 0`} fill="none" stroke={skinShade} strokeWidth={1.4} strokeLinecap="round" />
          ))}
          {shorts ? (
            <g>
              <path d="M28.4 110 L71.6 110 L73 140 L52 140 L50 128 L48 140 L27 140 Z" fill={col} stroke={line} strokeWidth={2} strokeLinejoin="round" />
              <path d="M28.6 112 L29.6 139 M71.4 112 L70.4 139" stroke="#EA580C" strokeWidth={2.2} />
            </g>
          ) : (
            <g>
              <path d="M29 112 L71 112 L75 142 Q50 146.5 25 142 Z" fill={col} stroke={line} strokeWidth={2} strokeLinejoin="round" />
              <path d="M50 116 L50 143" stroke={lighten(col, 0.12)} strokeWidth={1.2} />
            </g>
          )}
          <path d="M62 113 L67 141" stroke="#000" strokeOpacity={0.18} strokeWidth={5} />
        </g>
      );
    }
    const seam = outfit.bottom === 'jeans' ? lighten(col, 0.28) : lighten(col, 0.1);
    return (
      <g>
        {['M40.4 118 L39.8 192', 'M59.6 118 L60.2 192'].map((d, i) => tube(d, col, 16, line, `l${i}`))}
        <path d="M28.4 110 L71.6 110 L72.4 128 Q50 132 27.6 128 Z" fill={col} stroke={line} strokeWidth={2} strokeLinejoin="round" />
        <path d="M50 120 L50 132" stroke={line} strokeWidth={1.4} />
        {outfit.bottom === 'jeans' && (
          <g fill="none" stroke={seam} strokeWidth={0.9} strokeDasharray="1.6 1.4">
            <path d="M35.6 132 L35.2 192" /><path d="M64.4 132 L64.8 192" />
          </g>
        )}
        {outfit.bottomStripe && (
          <g stroke={outfit.bottomStripe} strokeWidth={1.8}>
            <path d="M32.6 128 L32.2 192" /><path d="M67.4 128 L67.8 192" />
          </g>
        )}
        {[[39.8, 156], [60.2, 156]].map(([x, y], i) => (
          <path key={`g${i}`} d={`M${x - 4.4} ${y} q4.4 2 8.8 0`} fill="none" stroke={line} strokeOpacity={0.45} strokeWidth={1.2} strokeLinecap="round" />
        ))}
        <path d="M63 128 L67.6 192" stroke="#000" strokeOpacity={0.18} strokeWidth={5} />
      </g>
    );
  })();

  // ---------- Aura (Légendaire), centrée sur la tête ----------
  const aura = (cy: number, scale = 1) => {
    if (fx.aura === 'gold') {
      return (
        <g transform={`translate(50 ${cy}) scale(${scale}) translate(-50 -46)`}>
          <circle cx="50" cy="46" r="44" fill={u('goldAura')} opacity={0.75}>
            <animate attributeName="opacity" values="0.55;0.9;0.55" dur="3s" repeatCount="indefinite" />
          </circle>
          <g opacity={0.35}>
            <animateTransform attributeName="transform" type="rotate" from="0 50 46" to="360 50 46" dur="30s" repeatCount="indefinite" />
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d="M50 46 L47.6 0 L52.4 0 Z" fill="#FFF7D1" transform={`rotate(${i * 36} 50 46)`} />
            ))}
          </g>
        </g>
      );
    }
    if (fx.aura === 'rainbow') {
      return (
        <g transform={`translate(50 ${cy}) scale(${scale}) translate(-50 -45)`}>
          {[9, 2].map((w) => (
            <circle key={w} cx="50" cy="45" r="36" fill="none" stroke={u('rbRing')} strokeWidth={w} filter={w > 2 ? u('blur') : undefined} opacity={0.9}>
              <animateTransform attributeName="transform" type="rotate" from="0 50 45" to="360 50 45" dur="6s" repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      );
    }
    return null;
  };

  const defs = (
    <defs>
      <clipPath id={`${id}-clip`}><circle cx="50" cy="50" r="50" /></clipPath>
      <clipPath id={`${id}-head`}><path d={head} /></clipPath>
      <clipPath id={`${id}-torso`}><path d={TORSO} /></clipPath>
      <clipPath id={`${id}-underHat`}><rect x="-20" y="31" width="140" height="200" /></clipPath>
      <clipPath id={`${id}-eyeL`}><ellipse cx="39.5" cy="49" rx="6.4" ry="7.3" /></clipPath>
      <clipPath id={`${id}-eyeR`}><ellipse cx="60.5" cy="49" rx="6.4" ry="7.3" /></clipPath>
      <clipPath id={`${id}-mouth`}><path d={mouthPath} /></clipPath>
      <linearGradient id={`${id}-rbIris`} x1="0" y1="0" x2="1" y2="1">
        {RAINBOW.map((col, i) => <stop key={i} offset={`${(i / (RAINBOW.length - 1)) * 100}%`} stopColor={col} />)}
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="5s" repeatCount="indefinite" />
      </linearGradient>
      <linearGradient id={`${id}-rbRing`} x1="0" y1="0" x2="1" y2="0">
        {RAINBOW.map((col, i) => <stop key={i} offset={`${(i / (RAINBOW.length - 1)) * 100}%`} stopColor={col} />)}
      </linearGradient>
      <radialGradient id={`${id}-goldAura`} cx="50%" cy="50%" r="50%">
        <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.95" />
        <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-galaxy`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#312E81" />
        <stop offset="55%" stopColor="#4C1D95" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <linearGradient id={`${id}-proGold`} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#FFF3B0" />
        <stop offset="30%" stopColor="#FFD700" />
        <stop offset="65%" stopColor="#FDB931" />
        <stop offset="100%" stopColor="#B8860B" />
      </linearGradient>
      <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="50%" stopColor="#FFFBEB" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <pattern id={`${id}-kente`} width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#E9A80F" />
        <rect width="12" height="3" fill="#157A3B" />
        <rect y="6" width="12" height="1.6" fill="#B3261E" />
        <rect x="1" y="8.6" width="3" height="2.6" fill="#1B1426" />
        <rect x="7" y="8.6" width="3" height="2.6" fill="#1B1426" />
        <rect x="4.5" y="3.5" width="3" height="2" fill="#1B1426" />
        <path d="M0 12 L12 12" stroke="#FFE9A8" strokeWidth="0.8" />
      </pattern>
      <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.2" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" /></filter>
    </defs>
  );

  return { u, bg, defs, backHair, headGroup, upperBody, legs, aura, breathStyle };
}

/* =========================================================================================
 * Buste dans un rond (classement, en-tête, amis)
 * ========================================================================================= */
export const AvatarV2: React.FC<AvatarV2Props> = memo(({ config, seed = 'konan', size = 44, className = '', alt = 'Avatar KONAN', fx = {} }) => {
  const p = useAvatarParts(config, seed, fx);
  return (
    <span className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none ${className}`}
      style={{ width: size, height: size }} role="img" aria-label={alt}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="block rounded-full overflow-hidden">
        {p.defs}
        <g clipPath={p.u('clip')}>
          <rect width="100" height="100" fill={p.bg} />
          <circle cx="50" cy="44" r="38" fill={lighten(p.bg, 0.12)} />
          {p.aura(46)}
          <g className="konan-breathe-head" style={p.breathStyle}>{p.backHair}</g>
          {/* Respiration : la poitrine se soulève (ancrée en bas), la tête suit */}
          <g className="konan-breathe-chest" style={p.breathStyle}>
            <g transform={BUST_BODY_T}>{p.upperBody}</g>
          </g>
          <g className="konan-breathe-head" style={p.breathStyle}>{p.headGroup}</g>
        </g>
        <circle cx="50" cy="50" r="49" fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
      </svg>
    </span>
  );
});
AvatarV2.displayName = 'AvatarV2';

/* =========================================================================================
 * En pied jusqu'aux genoux (page Profil) — repère 100 × 175, sans les chaussures
 * ========================================================================================= */
export interface AvatarV2FullProps extends Omit<AvatarV2Props, 'size'> {
  /** Hauteur en pixels (la largeur suit : 100/175) */
  height?: number;
}

export const AvatarV2Full: React.FC<AvatarV2FullProps> = memo(({ config, seed = 'konan', height = 320, className = '', alt = 'Personnage KONAN', fx = {} }) => {
  const p = useAvatarParts(config, seed, fx);
  const width = Math.round((height * 100) / 175);
  return (
    <span className={`relative inline-block select-none ${className}`} style={{ width, height }} role="img" aria-label={alt}>
      <svg width={width} height={height} viewBox="0 0 100 175" className="block overflow-visible">
        {p.defs}
        {p.aura(40, 1.05)}
        <g className="konan-breathe-head" style={p.breathStyle}>{p.backHair}</g>
        {/* Le bas du corps ne bouge pas : seul le haut respire */}
        {p.legs}
        <g className="konan-breathe-chest" style={p.breathStyle}>{p.upperBody}</g>
        <g className="konan-breathe-head" style={p.breathStyle}>{p.headGroup}</g>
      </svg>
    </span>
  );
});
AvatarV2Full.displayName = 'AvatarV2Full';

export default AvatarV2;
