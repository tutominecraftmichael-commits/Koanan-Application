/**
 * Explications animées d'histoire-géo et du supérieur (fondateur, 2026-12-30 : « il faut que l'utilisateur soit dans les faits, il
 * faut qu'il voie ce qui s'est passé »). Un seul moteur dessine tout (cartes, personnages, graphiques, frises) : une
 * leçon n'est qu'un scénario de données, phrase par phrase. Ses questions sont celles du cours (`q(n)`), déjà vérifiées.
 */
import type { CostumeId, HeldId, MoodId, PoseId, PropId, SkinId } from '../../../lib/scenes/sceneTypes';
import type { MapId } from './maps';
import type { PlaceId } from './places';

export type Tone = 'bleu' | 'rouge' | 'vert' | 'orange' | 'violet' | 'gris' | 'jaune' | 'rose' | 'marron' | 'nuit' | 'turquoise';

/** Un lieu connu, ou [longitude, latitude]. */
export type Spot = PlaceId | [number, number];

/** Petits dessins qui voyagent sur une route ou marquent un lieu. */
export type Glyph =
  | 'navire' | 'voilier' | 'soldats' | 'captifs' | 'gens' | 'avion' | 'char' | 'train' | 'camion' | 'chameau' | 'pirogue'
  | 'bombe' | 'missile' | 'cacao' | 'cafe' | 'coton' | 'sucre' | 'or' | 'petrole' | 'caisse' | 'fusil' | 'tissu' | 'sel' | 'colombe' | 'livre'
  | 'argent' | 'usine' | 'etoile' | 'feu' | 'arbre' | 'epee' | 'blason' | 'telephone' | 'bois';
/** Petits dessins des schémas du supérieur (icons.tsx). */
export type LmdIcon =
  | 'page' | 'robot' | 'loupe' | 'serveur' | 'datacenter' | 'ordinateur' | 'tele' | 'nuage' | 'puce' | 'goutte' | 'eclair' | 'froid' | 'gaz' | 'barrage' | 'soleil'
  | 'etat' | 'banque' | 'boutique' | 'sac' | 'toi' | 'femme' | 'salarie' | 'inconnu' | 'juge' | 'piece' | 'valise' | 'facture' | 'papier' | 'societe' | 'villa' | 'marteau' | 'verrou'
  | 'vitesse' | 'coche' | 'croix' | 'question' | 'cerveau' | 'musee' | 'ville' | 'horloge' | 'batterie' | 'corbeille' | 'sonnette' | 'drapeau';
export type IconId = Glyph | LmdIcon;

export type Pin = [at: Spot, label: string, tone?: Tone, glyph?: Glyph];
export interface Route {
  /** Par où l'on passe (2 points au moins). */
  via: Spot[];
  tone?: Tone;
  /** Ce qui voyage dessus, et combien (2 par défaut). */
  by?: Glyph;
  n?: number;
  label?: string;
  /** Marchandises montrées au milieu de la route. */
  cargo?: Glyph[];
  dash?: boolean;
  /** Courbure (0 = droite) ; par défaut une route de 2 points est un peu courbée. */
  bend?: number;
}
export type MapLine = [via: Spot[], tone: Tone, label?: string];
export type MapArea = [points: Spot[], tone: Tone, label?: string];

export interface MapPatch {
  id?: MapId;
  /** Où regarde la caméra, et de combien elle s'approche (1 = toute la carte) ; « auto » : cadre tout ce qui est marqué ; see : cadre ces lieux. */
  view?: 'auto' | { see: Spot[] } | [at: Spot | null, zoom: number];
  /** Pays coloriés : { rouge: 'DEU AUT', bleu: 'FRA' } (codes ISO à 3 lettres). « rien » retire la couleur. */
  fill?: Partial<Record<Tone | 'rien', string>>;
  legend?: [Tone, string][];
  /** Petite précision sous la carte (« Frontières d’aujourd’hui »). */
  note?: string;
  pins?: Pin[];
  /** Nom écrit sur la carte, sans point. */
  names?: [Spot, string, Tone?][];
  routes?: Route[];
  lines?: MapLine[];
  areas?: MapArea[];
  /** Éclairs de bataille. */
  boom?: Spot[];
  /** Avant d'ajouter : true = enlève repères, routes et lignes ; 'tout' = enlève aussi les couleurs. */
  clear?: true | 'tout';
}

export type DecorId =
  | 'savane' | 'village' | 'desert' | 'foret' | 'cote' | 'mer' | 'plantation' | 'champ' | 'ville' | 'usine' | 'salle' | 'assemblee'
  | 'mur' | 'front' | 'camp' | 'ecole' | 'marche' | 'nil' | 'agora' | 'bureau' | 'rue' | 'port' | 'grotte' | 'chantier' | 'fleuve' | 'quai' | 'ruines' | 'large'
  | 'boutique' | 'banque' | 'datacenter';

export interface Actor {
  id: string;
  who: CostumeId;
  /** Place au sol : 0 (gauche) à 400 (droite). */
  x: number;
  /** D'où il arrive (sinon il apparaît, ou part de sa place d'avant). */
  from?: number;
  /** Décalage vers le bas (devant) ou le haut (au fond). */
  y?: number;
  /** Taille (1 = normale). */
  k?: number;
  pose?: PoseId;
  mood?: MoodId;
  skin?: SkinId;
  face?: 1 | -1;
  hold?: HeldId;
  bound?: boolean;
  child?: boolean;
  /** Bulle. */
  say?: string;
  /** Un groupe : combien, et l'écart entre deux. */
  n?: number;
  gap?: number;
}
export type StageProp = 'table' | 'tribune' | 'canon' | 'char' | 'barbeles' | 'caisses' | 'mur' | 'grandnavire' | 'journal' | 'radio' | 'presse' | 'locomotive' | 'derrick' | 'immeuble' | 'sacs' | 'mausolee' | 'micros'
  | 'cuirasse' | 'avion' | 'tombes' | 'marmite' | 'chaise' | 'monument';
/** [objet, place 0-400, taille, décalage vertical : plus bas = devant] ; « drapeau:FRA » plante un drapeau. */
export type PropSpec = [kind: PropId | StageProp | `drapeau:${string}`, x: number, k?: number, y?: number];

export interface ScenePatch {
  decor?: DecorId;
  time?: 'jour' | 'soir' | 'nuit';
  /** Même identifiant qu'avant : le personnage bouge ou change de geste ; nouveau : il entre. */
  actors?: Actor[];
  props?: PropSpec[];
  /** Personnages qui s'en vont. */
  out?: string[];
}

export type ChartPatch =
  | { kind: 'barres'; title: string; unit?: string; data: [label: string, value: number, tone?: Tone][]; max?: number; decimals?: number; note?: string }
  | { kind: 'courbe'; title: string; unit?: string; data: [label: string, value: number][]; max?: number; tone?: Tone; decimals?: number; note?: string }
  | { kind: 'parts'; title: string; data: [label: string, value: number, tone?: Tone][]; decimals?: number; note?: string }
  /** hi : tranches mises en valeur, de la première à la dernière (numérotées depuis le bas). */
  | { kind: 'pyramide'; title: string; data: [label: string, hommes: number, femmes: number][]; hi?: [from: number, to: number]; note?: string };

export interface BoxesPatch {
  title?: string;
  /** Lignes de cases, de haut en bas : [texte, précision, couleur]. */
  rows?: [text: string, sub?: string, tone?: Tone][][];
  /** Flèches entre deux cases (numérotées dans l'ordre de lecture, à partir de 0). */
  links?: [from: number, to: number, label?: string][];
  /** Nombre de cases visibles (toutes si absent) et case mise en valeur. */
  on?: number;
  hi?: number;
}

export interface VersusPatch {
  a?: { title: string; tone: Tone; rows: string[] };
  b?: { title: string; tone: Tone; rows: string[] };
  /** Lignes visibles de chaque côté. */
  on?: number;
}

export interface QuotePatch { kind?: 'texte' | 'journal' | 'discours'; text: string; who?: string }

export interface YearsPatch {
  title?: string;
  marks?: [year: string | number, label: string, tone?: Tone][];
  /** Nombre de repères visibles. */
  on?: number;
}

/** Un acteur du schéma : un rond avec son dessin, son nom dessous. x et y : de 0 à 100, en pourcentage de l'image. */
export interface FlowNode {
  id: string;
  x: number;
  y: number;
  icon?: IconId;
  /** Lettre ou nombre écrit dans le rond, à la place d'un dessin. */
  txt?: string;
  label?: string;
  sub?: string;
  /** Pastille au-dessus du rond (une valeur). */
  val?: string;
  tone?: Tone;
  /** Taille du rond (1 = normale) : il grandit ou rapetisse sous les yeux. */
  k?: number;
  /** Nom à côté du rond, au lieu de dessous. */
  side?: 'droite' | 'gauche';
  dim?: boolean;
  hot?: boolean;
}
export interface FlowLink {
  from: string;
  to: string;
  tone?: Tone;
  /** Ce qui voyage sur la flèche, combien, et le montant écrit dessus. */
  by?: IconId;
  n?: number;
  pay?: string;
  /** Un seul passage (sinon cela circule sans arrêt). */
  once?: boolean;
  label?: string;
  /** Où se place l'étiquette sur la flèche (0 à 1). */
  at?: number;
  /** Épaisseur (3 = normale). */
  w?: number;
  dash?: boolean;
  /** Chemin fermé : croix rouge. */
  cut?: boolean;
}
export interface FlowPatch {
  /** true : efface le schéma d'avant. */
  clear?: boolean;
  /** Nouveaux acteurs, ou ce qui change chez un acteur déjà là. */
  nodes?: (Partial<FlowNode> & { id: string })[];
  links?: FlowLink[];
  /** Acteurs qui s'en vont (leurs flèches aussi) ; flèches à enlever (« a>b », ou « * » pour toutes). */
  out?: string[];
  unlink?: string[];
  /** Cadres derrière les acteurs : [nom, x1, y1, x2, y2, couleur]. */
  zones?: [string, number, number, number, number, Tone][];
  /** Lignes de calcul (celles déjà écrites restent). */
  calc?: string[];
}

export interface TableSpec {
  id: string;
  title?: string;
  head: string[];
  rows: string[][];
  tone?: Tone;
  /** Couleur d'une ligne (« 2 ») ou d'une case (« 2,1 ») ; ligne « gris » : barrée. */
  mark?: Record<string, Tone>;
  /** Colonnes de même largeur (sauf la première) ; les cases arrivent colonne par colonne. */
  even?: boolean;
  by?: 'col';
}
export interface TablePatch {
  /** Tableaux côte à côte, puis en dessous (reliés par une flèche). */
  tables: TableSpec[][];
  /** Signe entre deux tableaux côte à côte (« × »). */
  op?: string;
  note?: string;
}

/** Ce que montre une phrase du récit. Rien d'indiqué : l'image d'avant reste. */
export interface BeatPatch {
  /** Ce que dit la voix, s'il faut autre chose que la lecture du texte (voir speech.ts). */
  voix?: string;
  date?: string | null;
  /** Quelques mots en haut de l'image. */
  top?: string | null;
  map?: MapPatch;
  scene?: ScenePatch;
  chart?: ChartPatch;
  boxes?: BoxesPatch;
  versus?: VersusPatch;
  quote?: QuotePatch;
  years?: YearsPatch;
  flow?: FlowPatch;
  table?: TablePatch;
}

/** L'élève touche le bon endroit sur la carte. */
export interface TapSpec { ok: [Spot, string]; no: [Spot, string][] }
/** L'élève touche le bon acteur du schéma. */
export interface PickSpec { ok: string; no: string[] }

export type Beat =
  | { kind: 'say'; text: string; patch: BeatPatch }
  /** Question du cours : numéro de l'étape (0 = première). */
  | { kind: 'q'; step: number }
  | { kind: 'tap'; text: string; tap: TapSpec; patch: BeatPatch }
  | { kind: 'pick'; text: string; pick: PickSpec; patch: BeatPatch };

export interface HistoryLesson {
  title: string;
  question: string;
  beats: Beat[];
  /** Fiche « À retenir » : [mot clé, explication courte, couleur]. */
  keep: [string, string, Tone][];
}

export const say = (text: string, patch: BeatPatch = {}): Beat => ({ kind: 'say', text, patch });
export const q = (step: number): Beat => ({ kind: 'q', step });
export const tap = (text: string, ok: [Spot, string], no: [Spot, string][], patch: BeatPatch = {}): Beat => ({ kind: 'tap', text, tap: { ok, no }, patch });
export const pick = (text: string, ok: string, no: string[], patch: BeatPatch = {}): Beat => ({ kind: 'pick', text, pick: { ok, no }, patch });
export const lesson = (l: HistoryLesson): HistoryLesson => l;
