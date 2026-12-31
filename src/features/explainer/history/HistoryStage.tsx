/**
 * La scène dessinée des explications d'histoire-géo et du supérieur : le fond lourd (pays, décor) dans son propre calque, ce qui bouge
 * par-dessus, la date et le titre en haut. Une seule scène pour toutes les leçons (voir types.ts).
 */
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { LabPanel, StageFx } from '../parts/kit';
import { useSceneClock } from '../parts/kitBase';
import { textW } from '../stages/measure';
import type { StageProps } from '../types';
import { TableView } from './TableView';
import type { HistoryState } from './build';
import { INK, PANEL_BG } from './colors';
import { FlowView } from './FlowView';
import { useFrame, type Frame } from './frame';
import { MapBase, MapOverlay } from './MapView';
import { PanelView } from './PanelViews';
import { SceneActors, SceneBack } from './SceneView';

/** Date (pastille bleue) et quelques mots, en haut de l'image. */
const Band: React.FC<{ date: string | null; top: string | null; frame: Frame }> = ({ date, top, frame }) => {
  if (!date && !top) return null;
  const y = -frame.vh / 2 + 15;
  let fs = 14;
  const dw = date ? textW(date, 14) + 20 : 0;
  while (top && fs > 10.5 && textW(top, fs) + 20 + dw > frame.vw - 4) fs -= 0.5;
  const tw = top ? textW(top, fs) + 20 : 0;
  const x = -(dw + tw) / 2;
  return (
    <g>
      <rect x={x} y={y - 14} width={dw + tw} height={28} rx={14} fill="#FFFFFF" stroke="#BFD3EE" strokeWidth={1} />
      {date && <g key={date} className="sp2-pop"><rect x={x} y={y - 14} width={dw} height={28} rx={14} fill="#2563EB" /><text x={x + dw / 2} y={y + 5} fontSize={14} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{date}</text></g>}
      {top && <text key={top} className="sp2-fade" x={x + dw + tw / 2} y={y + fs * 0.36} fontSize={fs} fontWeight={900} fill={INK} textAnchor="middle">{top}</text>}
    </g>
  );
};

export const HistoryStage: React.FC<StageProps<HistoryState>> = ({ state: s, sceneIndex, onInteractiveDone, still, fill, controlsHost }) => {
  const { e, now, markDone } = useSceneClock(still, sceneIndex);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const frame = useFrame(root, still);
  const [touched, setTouched] = useState<{ scene: number; hits: string[] }>({ scene: -1, hits: [] });
  const hits = touched.scene === sceneIndex ? touched.hits : [];
  const map = s.view === 'map' ? s.map : undefined;
  const scene = s.view === 'scene' ? s.scene : undefined;
  const panel = !map && !scene;
  const onHit = (name: string, ok: boolean) => {
    setTouched({ scene: sceneIndex, hits: [...hits, name] });
    if (ok && markDone()) onInteractiveDone();
  };
  const last = hits[hits.length - 1];
  const flow = s.view === 'flow' ? s.flow : undefined;
  const goal = s.tap?.ok[1] ?? flow?.nodes.find((n) => n.id === flow.pick?.ok)?.label;
  const controls = (s.tap || flow?.pick) && (
    <LabPanel
      fill={fill}
      title={s.tap ? 'Touche le bon endroit sur la carte' : 'Touche la bonne réponse sur le dessin'}
      result={!last ? undefined : last === goal ? `Oui : ${last}.` : `${s.tap ? 'Ici, c’est' : 'Tu as touché :'} ${last}. Cherche encore.`}
      hint={s.tap ? 'Chaque « ? » est un lieu.' : 'Chaque « ? » est une réponse possible.'}
    />
  );
  const svg = `absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`;
  const zone = `translate(${frame.cx} ${frame.cy}) scale(${frame.k})`;
  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div ref={setRoot} className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl'}>
        <svg viewBox="0 0 400 300" className={svg} aria-hidden="true">
          {panel && <rect x={-3000} y={-3000} width={6400} height={6400} fill={PANEL_BG} />}
          {map && <g key={map.id} className="sp2-fade"><MapBase map={map} e={Math.min(e, 2)} frame={frame} still={still} /></g>}
          {scene && <g key={scene.decor} className="sp2-fade"><SceneBack scene={scene} frame={frame} /></g>}
        </svg>
        <svg viewBox="0 0 400 300" className={svg} role="img" aria-label={(!s.masked && s.top) || 'Explication animée'}>
          <g transform={zone}>
            {map && <MapOverlay map={map} e={e} now={now} frame={frame} masked={s.masked} tap={s.tap ? { spec: s.tap, hits, onHit } : undefined} />}
            {scene && <SceneActors scene={scene} e={Math.min(e, 9)} frame={frame} masked={s.masked} />}
            {flow && <FlowView s={flow} frame={frame} e={e} now={now} hide={s.masked} hits={hits} onHit={onHit} />}
            {s.view === 'table' && s.table && <TableView s={s.table} frame={frame} e={Math.min(e, 9)} hide={s.masked} />}
            {panel && !flow && <PanelView s={s} frame={frame} e={Math.min(e, 9)} />}
            {!s.masked && s.view !== 'keep' && <Band date={s.date} top={s.top} frame={frame} />}
          </g>
        </svg>
      </div>
      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}
      {!still && <StageFx />}
      {!still && <style>{'.hist-drift{animation:hist-drift 11s ease-in-out infinite alternate}@keyframes hist-drift{from{transform:translateX(-9px)}to{transform:translateX(13px)}}'}</style>}
    </div>
  );
};
