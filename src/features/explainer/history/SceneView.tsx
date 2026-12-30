/** Une scène avec des personnages : ils arrivent, marchent, parlent (bulles). */
import React from 'react';
import { drawCharacter } from '../../../lib/scenes/sceneRenderer';
import { ramp } from '../parts/kitBase';
import { textW } from '../stages/measure';
import { INK, ease, mix } from './colors';
import type { SceneState } from './build';
import { Decor } from './decors';
import { linesOf, type Frame } from './frame';
import { SceneProp } from './stageProps';
import type { Actor } from './types';

const FLOOR = 232;
const SIZE = 0.76;
/** Place de la scène dans l'image : agrandie tant que tout le monde tient en largeur ; les pieds restent au même endroit. */
function placeOf({ span: [a, b] }: SceneState, f: Frame) {
  const z = Math.max(1, Math.min(1.5, f.vw / (b - a + 56), f.vh / 232));
  const cx = z > 1 ? (a + b) / 2 : 200;
  return { z, cx, at: `translate(0 86) scale(${z.toFixed(3)}) translate(${-cx} ${-FLOOR})` };
}

/** Un personnage dans une pose (dessin en texte, gardé tel quel tant qu'il ne change pas de geste). */
const Person: React.FC<{ a: Actor; pose: NonNullable<Actor['pose']>; face: 1 | -1; k: number }> = React.memo(({ a, pose, face, k }) => (
  <g dangerouslySetInnerHTML={{ __html: drawCharacter({ costume: a.who, pose, mood: a.mood ?? 'neutre', skin: a.skin, holding: a.hold, bound: a.bound, child: a.child }, 0, 0, face, k).svg }} />
));
Person.displayName = 'Person';

const PACE = 78;

export const SceneBack: React.FC<{ scene: SceneState; frame: Frame }> = ({ scene, frame }) => (
  <g transform={`translate(${frame.cx} ${frame.cy}) scale(${frame.k}) ${placeOf(scene, frame).at}`}>
    <Decor id={scene.decor} time={scene.time} />
  </g>
);

export const SceneActors: React.FC<{ scene: SceneState; e: number; frame: Frame; masked?: boolean }> = ({ scene, e, frame, masked }) => {
  const list = scene.actors.map((a) => {
    const dist = Math.abs(a.x - a.start);
    const time = Math.max(0.8, Math.min(3.4, dist / PACE));
    const t0 = scene.cut ? 0.35 : 0.1;
    const t = dist < 1 ? 1 : ramp(e, t0, t0 + time);
    const x = mix(a.start, a.x, dist > 1 ? (t < 1 ? t : 1) : 1);
    const walking = t < 1 && t > 0;
    return { a, x, walking, face: (walking ? (a.x > a.start ? 1 : -1) : a.face ?? (a.x > 200 ? -1 : 1)) as 1 | -1, k: SIZE * (a.k ?? 1), y: FLOOR + (a.y ?? 0), arrived: dist < 1 ? (scene.cut ? 0.5 : 0.2) : t0 + time };
  }).sort((p, q) => p.y - q.y);

  // Un objet est devant ceux qui se tiennent plus loin que lui (la tribune devant l'orateur, la pirogue devant le pêcheur)
  const objects = scene.props.map((spec, i) => ({ spec, key: `${spec[0]}${i}`, y: FLOOR + (spec[3] ?? 0) })).sort((p, q) => p.y - q.y);
  const { z, cx, at } = placeOf(scene, frame);
  return (
    <g transform={at}>
      {objects.filter((o) => !list.length || o.y <= list[0].y).map((o) => <SceneProp key={o.key} spec={o.spec} />)}
      {list.map(({ a, x, walking, face, k, y }, rank) => {
        const step = walking && Math.floor(e * 5) % 2 === 0;
        const bob = walking ? Math.abs(Math.sin(e * 5 * Math.PI)) * 2.2 : 0;
        const pose = walking ? (step ? 'marche' : 'debout') : a.pose ?? 'debout';
        const n = a.n ?? 1, gap = a.gap ?? 30;
        const size = k * (a.child ? 0.72 : 1);
        const until = list[rank + 1]?.y ?? Infinity;
        return (
          <React.Fragment key={a.id}>
          <g opacity={a.fresh && Math.abs(a.x - a.start) < 1 ? ramp(e, scene.cut ? 0.2 : 0, scene.cut ? 0.7 : 0.5) : 1}>
            {Array.from({ length: n }, (_, i) => {
              const px = x + (i - (n - 1) / 2) * gap, py = y - (i % 2) * 5;
              return (
                <g key={i} transform={`translate(${px.toFixed(1)} ${(py - (i % 2 === 0 ? bob : 2.2 - bob)).toFixed(1)})`}>
                  <ellipse cy={3} rx={21 * k} ry={4.4 * k} fill="#0F172A" opacity={0.16} />
                  <Person a={a} pose={pose} face={face} k={k} />
                </g>
              );
            })}
            {a.bound && n > 1 && <path d={Array.from({ length: n }, (_, i) => { const px = x + (i - (n - 1) / 2) * gap + 9 * size * face, py = y - (i % 2) * 5 - 62 * size; return i ? `Q${px - gap / 2} ${py + 14} ${px} ${py}` : `M${px} ${py}`; }).join('')} stroke="#334155" strokeWidth={2.6} fill="none" strokeLinecap="round" />}
          </g>
          {objects.filter((o) => o.y > y && o.y <= until).map((o) => <SceneProp key={o.key} spec={o.spec} />)}
          </React.Fragment>
        );
      })}
      {!masked && list.map(({ a, x, k, y, arrived }) => (a.say ? <Bubble key={`b${a.id}`} text={a.say} x={x} y={y - 142 * k * (a.child ? 0.72 : 1)} o={ease(ramp(e, arrived, arrived + 0.35))} z={z} cx={cx} frame={frame} /> : null))}
    </g>
  );
};

/** Bulle de parole, toujours entière dans l'image. */
const Bubble: React.FC<{ text: string; x: number; y: number; o: number; z: number; cx: number; frame: Frame }> = ({ text, x, y, o, z, cx, frame }) => {
  if (o <= 0) return null;
  const fs = 12.5;
  const lines = linesOf(text, 150, fs);
  const w = Math.max(...lines.map((l) => textW(l, fs))) + 22;
  const h = lines.length * 15.5 + 13;
  const L = cx - frame.vw / 2 / z + 4, R = cx + frame.vw / 2 / z - 4;
  const bx = Math.max(L, Math.min(R - w, x - w / 2));
  const by = Math.max(FLOOR - (86 + frame.vh / 2 - 34) / z, y - h - 13);
  const tail = Math.max(bx + 14, Math.min(bx + w - 14, x));
  return (
    <g opacity={o} transform={`translate(0 ${(1 - o) * 7})`}>
      <rect x={bx} y={by} width={w} height={h} rx={11} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.2} />
      <path d={`M${tail - 7} ${by + h - 1.2}L${x} ${Math.max(by + h + 8, y - 1)}L${tail + 7} ${by + h - 1.2}Z`} fill="#FFFFFF" />
      {lines.map((l, i) => <text key={l} x={bx + w / 2} y={by + 18 + i * 15.5} fontSize={fs} fontWeight={800} fill={INK} textAnchor="middle">{l}</text>)}
    </g>
  );
};
