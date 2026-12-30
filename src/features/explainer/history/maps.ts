/** Fonds de carte (chargés à la demande) et projection : la même que dans scripts/buildHistoryMaps.mjs. */
export interface MapData {
  /** Projection, longitude et latitude du centre, échelle. */
  proj: ['merc' | 'ee', number, number, number];
  /** Tracé de chaque pays (code ISO à 3 lettres), en dixièmes d'unité du dessin. */
  countries: Record<string, string>;
}

const LOADERS = {
  monde: () => import('./maps/monde'),
  atlantique: () => import('./maps/atlantique'),
  europe: () => import('./maps/europe'),
  afrique: () => import('./maps/afrique'),
  ouest: () => import('./maps/ouest'),
  ci: () => import('./maps/ci'),
  asie: () => import('./maps/asie'),
  indochine: () => import('./maps/indochine'),
  coree: () => import('./maps/coree'),
  antilles: () => import('./maps/antilles'),
  mediterranee: () => import('./maps/mediterranee'),
  egypte: () => import('./maps/egypte'),
} satisfies Record<string, () => Promise<{ default: MapData }>>;

export type MapId = keyof typeof LOADERS;

const loaded = new Map<MapId, MapData>();

export async function loadMap(id: MapId): Promise<void> {
  if (!loaded.has(id)) loaded.set(id, (await LOADERS[id]()).default);
}
export const mapOf = (id: MapId): MapData | undefined => loaded.get(id);

const RAD = Math.PI / 180;
function raw(kind: MapData['proj'][0], lon: number, lat: number): [number, number] {
  if (kind === 'merc') return [lon * RAD, Math.log(Math.tan(Math.PI / 4 + (Math.max(-84, Math.min(84, lat)) * RAD) / 2))];
  const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(lat * RAD));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  return [
    (2 * Math.sqrt(3) * lon * RAD * Math.cos(t)) / (3 * (9 * 0.003796 * t6 * t2 + 7 * 0.000893 * t6 + 3 * -0.081106 * t2 + 1.340264)),
    t * (0.003796 * t6 * t2 + 0.000893 * t6 - 0.081106 * t2 + 1.340264),
  ];
}

/** Longitude, latitude → place sur le dessin (avant la caméra). */
export function project([kind, lon0, lat0, k]: MapData['proj'], lon: number, lat: number): [number, number] {
  const [x0, y0] = raw(kind, kind === 'ee' ? 0 : lon0, lat0);
  const [x, y] = raw(kind, kind === 'ee' ? lon - lon0 : lon, lat);
  return [200 + (x - x0) * k, 140 - (y - y0) * k];
}
