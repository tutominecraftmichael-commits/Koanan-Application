/**
 * Phrase écrite → phrase à DIRE (la voix Chatterbox lit mal les chiffres, les siècles en chiffres romains, les sigles et
 * certains noms étrangers). Le sous-titre, lui, garde l'écriture normale.
 * Attention : le nom d'un fichier de voix contient l'empreinte de ce texte. Changer une règle ici refait donc toutes les
 * phrases qu'elle touche (scripts/checkHistoire.ts compte les voix qui manquent).
 */
import { plainSpoken } from '../audio';

const SMALL = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];

function below100(n: number): string {
  if (n < 20) return SMALL[n];
  const t = Math.floor(n / 10);
  const rest = t === 7 || t === 9 ? n - (t - 1) * 10 : n % 10;
  if (!rest) return t === 8 ? 'quatre-vingts' : TENS[t];
  return `${TENS[t]}${(rest === 1 || rest === 11) && t < 8 ? ' et ' : '-'}${SMALL[rest]}`;
}

function below1000(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (!h) return below100(r);
  const cent = h === 1 ? 'cent' : `${SMALL[h]} cent${r ? '' : 's'}`;
  return r ? `${cent} ${below100(r)}` : cent;
}

/** 1898 → « mille huit cent quatre-vingt-dix-huit ». */
export function numberWords(n: number): string {
  if (n < 1000) return below1000(n);
  if (n >= 1_000_000) return String(n);
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  // « quatre-vingts » et « cents » perdent leur s devant mille
  const mille = k === 1 ? 'mille' : `${below1000(k).replace(/(vingt|cent)s$/, '$1')} mille`;
  return r ? `${mille} ${below1000(r)}` : mille;
}

/** 19 → « dix-neuvième ». */
export function ordinalWords(n: number): string {
  if (n === 1) return 'premier';
  const w = numberWords(n);
  if (w.endsWith('neuf')) return `${w.slice(0, -1)}vième`;
  if (w.endsWith('cinq')) return `${w}uième`;
  return `${w.replace(/e$/, '').replace(/(vingt|cent)s$/, '$1')}ième`;
}

const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10 };
const roman = (s: string) => [...s].reduce((sum, c, i) => sum + (ROMAN[c] < (ROMAN[s[i + 1]] ?? 0) ? -ROMAN[c] : ROMAN[c]), 0);

/** Plusieurs mots à dire ensemble. */
const PHRASES: [string, string][] = [
  ['Léopold II', 'Léopold deux'],
  ['U Thant', 'Ou Tannte'],
  ['Dien Bien Phu', 'Diène Biène Fou'],
  ['Hô Chi Minh', 'Ho Chi Mine'],
  ['Ngô Dinh Diem', 'Ngo Dine Dième'],
  ['New York', 'Niou Yorque'],
  ['San Francisco', 'Sane Francisco'],
  ['CO₂', 'cé-o-deux'],
  ['T0IE', 'té zéro i eux'], ['T0IF', 'té zéro i èfe'], ['Timer0', 'taïmeur zéro'], ['RB0', 'ère-bé zéro'], ['RB4', 'ère-bé quatre'], ['RB7', 'ère-bé sept'],
  ['von Neumann', 'vone Noïmane'], ['S1', 'esse un'], ['S2', 'esse deux'],
];

/** Un mot : les sigles lettre par lettre (E s'écrit « eux » : « eu » se lit « u »), et les noms que le français ferait mal lire. */
const WORDS: Record<string, string> = {
  URSS: 'u-ère-esse-esse', OTAN: 'otan', ONU: 'onu', OCDE: 'o cé dé eux', OECE: 'o eux cé eux', CAEM: 'cé a eux aime', RFA: 'ère-èfe-a', RDA: 'ère-dé-a',
  SDN: 'esse-dé-ène', FNL: 'èfe-ène-èle', FLN: 'èfe-èle-ène', ALN: 'a-èle-ène', CEI: 'cé eux i', AOF: 'a-o-èfe',
  Khrouchtchev: 'Kroutchef', Gorbatchev: 'Gorbatchef', Brejnev: 'Bréjnef', Jdanov: 'Jdanof', Truman: 'Troumane', Churchill: 'Tcheurtchil',
  'Oder-Neisse': 'Odère Nèsse', Marshall: 'Marchal', Sarajevo: 'Sarayévo', Princip: 'Printsip', Anschluss: 'Annchlousse', Hitler: 'Hitlère', Mussolini: 'Moussolini',
  weltpolitik: 'veltpolitique', diktat: 'dictate', Wilson: 'Ouilsonne', Roosevelt: 'Rozevelte', Hirohito: 'Hiro-hito', 'Anti-Komintern': 'Anti-Cominnterne', Nuremberg: 'Nurembergue',
  Auschwitz: 'Aouchvitss', crash: 'crache', Munich: 'Munique', Istrie: 'Istri', 'marks-or': 'marques-or', Triplice: 'Triplisse',
  scramble: 'scrammbeul', hinterland: 'innterlande', glasnost: 'glassnoste', putsch: 'poutche', 'Têt': 'Tète',
  'Houphouët-Boigny': 'Oufouète Boigni', Senghor: 'Singor', Defferre: 'Defère', Gbeli: 'Gbéli', Cavally: 'Cavali', Ouidah: 'Ouida', almamy: 'almami', Jacqueville: 'Jackville',
  // Supérieur
  TVA: 'té-vé-a', PUE: 'pé-u-eux', IA: 'i-a', UEMOA: 'uémoa', PageRank: 'Péje Rannk',
  TCP: 'té-cé-pé', UDP: 'u-dé-pé', IP: 'i-pé', SYN: 'sine', 'SYN-ACK': 'sine aque', ACK: 'aque', LISTEN: 'lissène',
  NULL: 'nulle', GIE: 'gé-i-eux', INTCON: 'innte conne', EEPROM: 'double eux prome', PIC: 'pic', STATUS: 'statusse', W: 'double-vé', swapf: 'souape-èfe', movf: 'mouve-èfe', retfie: 'rettefi', goto: 'gotou', call: 'cole',
  UAL: 'u-a-èle', RAM: 'rame', ROM: 'romme', Ko: 'kilo-octets', CPI: 'cé-pé-i', MIPS: 'mipse', RISC: 'risque', CISC: 'sisque', PC: 'pé-cé',
  // « -ent » d'un verbe lu « an »
  oppriment: 'opprime',
};

/** Le texte dit par la voix. */
export function spoken(text: string): string {
  let t = plainSpoken(text).replace(/[\u00a0\u202f]/g, ' ');
  for (const [from, to] of PHRASES) t = t.split(from).join(to);
  return t
    .replace(/\b([XVI]+)e\b/g, (_, r: string) => ordinalWords(roman(r)))
    .replace(/\b1er\b/g, 'premier')
    .replace(/\b(\d+)e\b/g, (_, n: string) => ordinalWords(Number(n)))
    .replace(/(\d+),(\d+)/g, (_, a: string, b: string) => `${numberWords(Number(a))} virgule ${numberWords(Number(b))}`)
    .replace(/\d{1,3}(?: \d{3})+|\d+/g, (n) => numberWords(Number(n.replace(/ /g, ''))))
    .replace(/ ?%/g, ' pour cent')
    .replace(/…\s*(?=\p{Ll})/gu, ', ')
    .replace(/…/g, '.')
    // « 1963 : … » en début de phrase
    .replace(/(^|[.!?] )(\p{Ll})/gu, (_, before: string, c: string) => before + c.toUpperCase())
    .replace(/\p{L}+(?:-\p{L}+)*/gu, (w) => WORDS[w] ?? w);
}

/** Ce qui se lirait encore mal : un chiffre, un sigle, un signe. */
export const unspoken = (t: string): string | null => t.match(/\d|\p{Lu}{2,}|[%…«»*=→/+]/u)?.[0] ?? null;
