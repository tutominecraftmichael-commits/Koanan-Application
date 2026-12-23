/**
 * Sous-titres des explications animées (fondateur, 2026-12-23) : comme dans une vidéo, la phrase s'écrit au fur et
 * à mesure que la voix parle, par petits morceaux (pas de bloc de texte). Les mots importants (**mot**) sont en
 * gras et en couleur, et de petites particules bleues jaillissent à leur entrée (puis disparaissent) : « ça, c'est nouveau ».
 *
 * Synchronisation : chaque fichier de voix a ses « moments des mots » (scripts/explainerTimings.py) : un mot écrit
 * apparaît quand la voix le dit (un peu avant, pour ne jamais être en retard). Sans ces moments : estimation par le
 * poids des mots (longueur dite, pause après une virgule ou un point).
 */
import React, { useEffect, useMemo, useState } from 'react';
import type { VoiceTimings } from './audio';

interface Word {
  text: string;
  key: boolean;
  /** Collé au mot d'avant, sans espace (« l’**intensité** »). */
  glue: boolean;
  /** Place du mot dans la phrase dite (0 → 1). */
  at: number;
}

interface Cue {
  words: Word[];
  /** Index du premier mot dans la phrase entière. */
  first: number;
}

const PUNCT_ONLY = /^[:;!?»,.…)]+$/;

/** Longueur « dite » d'un mot : un chiffre ou un symbole se dit en plusieurs lettres. */
function spokenWeight(token: string): number {
  let w = 1.5;
  for (const ch of token) {
    if (/[0-9]/.test(ch)) w += 3;
    else if (/[=×÷Ω→+%]/.test(ch)) w += 4;
    else if (/[\p{L}]/u.test(ch)) w += 1;
  }
  if (/[.!?…]»?$/.test(token)) w += 10;
  else if (/[,;:]»?$/.test(token)) w += 6;
  return w;
}

/** **mot** → mots marqués ; la ponctuation seule (« : », « ! ») reste collée au mot d'avant. */
function parseSubtitle(text: string): { words: Word[]; cues: Cue[] } {
  const raw: { text: string; key: boolean; glue: boolean }[] = [];
  let open = '';
  const segs = text.split('**');
  segs.forEach((seg, i) => {
    // Pas d'espace autour de la marque : le premier mot du morceau se colle au mot d'avant.
    let glueNext = i > 0 && !/\s$/.test(segs[i - 1]) && !/^\s/.test(seg);
    for (const tok of seg.split(/\s+/).filter(Boolean)) {
      if (tok === '«') {
        open = '«\u00A0';
        continue;
      }
      if (PUNCT_ONLY.test(tok) && raw.length) {
        raw[raw.length - 1].text += (/^[:;!?»]/.test(tok) && !glueNext ? '\u00A0' : '') + tok;
        glueNext = false;
        continue;
      }
      raw.push({ text: open + tok, key: i % 2 === 1, glue: glueNext && raw.length > 0 });
      glueNext = false;
      open = '';
    }
  });

  const weights = raw.map((r) => spokenWeight(r.text));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  const words: Word[] = raw.map((r, i) => {
    const w = { ...r, at: acc / total };
    acc += weights[i];
    return w;
  });

  // Morceaux de sous-titre : une phrase courte, ou un bout de phrase long coupé à une virgule.
  const cues: Cue[] = [];
  let cur: Word[] = [];
  let len = 0;
  words.forEach((w, i) => {
    cur.push(w);
    len += w.text.length + 1;
    const end = /[.!?…]»?$/.test(w.text);
    const pause = /[,;:]$/.test(w.text);
    if ((end && len >= 18) || (pause && len >= 52) || len >= 80) {
      cues.push({ words: cur, first: i - cur.length + 1 });
      cur = [];
      len = 0;
    }
  });
  if (cur.length) {
    // Un tout petit reste se met avec le morceau d'avant.
    if (len < 12 && cues.length) cues[cues.length - 1].words.push(...cur);
    else cues.push({ words: cur, first: words.length - cur.length });
  }
  return { words, cues };
}

/**
 * Particules bleues : une seule gerbe, à l'entrée du mot, puis plus rien (fondateur, 2026-12-23 : pas
 * d'étincelles qui restent, pas de soulignement ; le mot reste juste en gras).
 */
/*
 * Les particules partent du TOUR du mot (pas de son centre, où le texte les cacherait) : elles sont bien
 * visibles dès la première image, s'écartent, puis s'éteignent (fondateur : « plus visible, mais pas trop »).
 */
const BURST = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const travel = 16 + (i % 3) * 8;
  return {
    left: 50 + Math.cos(a) * 52,
    top: 50 + Math.sin(a) * 62,
    dx: Math.cos(a) * travel,
    dy: Math.sin(a) * travel * 0.8,
    size: 6 + (i % 3) * 1.5,
    delay: (i % 4) * 25,
  };
});

function KeyWord({ text, shown }: { text: string; shown: boolean }) {
  return (
    <span className={`relative inline-block font-extrabold text-sky-300 ${shown ? 'sub-word-in' : 'opacity-0'}`}>
      {text}
      {shown && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          {BURST.map((b, i) => (
            <i
              key={i}
              className="sub-spark absolute block rounded-full bg-sky-300"
              style={{
                left: `${b.left}%`,
                top: `${b.top}%`,
                width: b.size,
                height: b.size,
                marginLeft: -b.size / 2,
                marginTop: -b.size / 2,
                ['--dx' as string]: `${b.dx}px`,
                ['--dy' as string]: `${b.dy}px`,
                animationDelay: `${b.delay}ms`,
              }}
            />
          ))}
        </span>
      )}
    </span>
  );
}

/** Mot ramené à l'essentiel pour comparer l'écrit et l'entendu (« Intensité. » = « intensité »). */
function normWord(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^\p{L}\p{N}']/gu, '');
}

/**
 * Moment (s) où chaque mot écrit est dit. Les mots écrits et les mots entendus (reconnaissance vocale) sont
 * appariés quand ils sont identiques (plus longue suite commune) ; un mot sans partenaire (« douze » écrit 12, mot
 * coupé autrement) prend un moment entre ses voisins appariés, selon sa place dans la phrase.
 */
function wordTimes(words: Word[], timings: VoiceTimings): number[] {
  // La reconnaissance coupe « d'eau » en « d » + « 'eau » : on recolle (le moment est celui du début).
  const heard: [number, number, string][] = [];
  for (const h of timings.w) {
    const prev = heard[heard.length - 1];
    if (prev && /^['’]/.test(h[2])) {
      prev[1] = h[1];
      prev[2] += h[2];
    } else heard.push([h[0], h[1], h[2]]);
  }
  const a = words.map((w) => normWord(w.text));
  const b = heard.map((h) => normWord(h[2]));
  const n = a.length;
  const m = b.length;
  // Plus longue suite commune
  const L: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] && a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const T: (number | null)[] = new Array(n).fill(null);
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (a[i] && a[i] === b[j]) {
      T[i] = heard[j][0];
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  // Les autres : entre les voisins appariés (bouts : début et fin de la voix)
  const startT = heard[0][0];
  const endT = heard[m - 1][1];
  const out: number[] = new Array(n);
  let prevI = -1;
  let prevT = startT;
  let prevAt = 0;
  for (let i = 0; i < n; i++) {
    if (T[i] !== null) {
      out[i] = T[i]!;
      prevI = i;
      prevT = T[i]!;
      prevAt = words[i].at;
      continue;
    }
    let k = i + 1;
    while (k < n && T[k] === null) k++;
    const nextT = k < n ? T[k]! : endT;
    const nextAt = k < n ? words[k].at : 1;
    const span = Math.max(1e-6, nextAt - (prevI < 0 ? 0 : prevAt));
    const f = (words[i].at - (prevI < 0 ? 0 : prevAt)) / span;
    out[i] = prevT + (nextT - prevT) * Math.max(0, Math.min(1, f));
  }
  for (let i = 1; i < n; i++) out[i] = Math.max(out[i], out[i - 1]);
  return out;
}

/** Le mot s'affiche un tout petit peu AVANT d'être dit (son apparition dure 0,28 s) : jamais en retard. */
const SHOW_EARLY_S = 0.15;

interface Props {
  text: string;
  /** Où en est la voix (0 → 1) : sert quand on n'a pas les moments des mots. */
  getProgress: () => number;
  /** Seconde où en est la voix (null : pas de voix qui joue). */
  getTime: () => number | null;
  /** Moments des mots de cette phrase (null : pas encore chargés, ou absents). */
  timings: VoiceTimings | null;
  /** Change à chaque lecture (scène suivante, ou la même rejouée). */
  playKey: string;
}

export function Subtitles({ text, getProgress, getTime, timings, playKey }: Props) {
  const { words, cues } = useMemo(() => parseSubtitle(text), [text]);
  const times = useMemo(() => (timings ? wordTimes(words, timings) : null), [words, timings]);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let last = -1;
    const tick = () => {
      const p = getProgress();
      const t = getTime();
      let n = 0;
      if (times && t !== null) while (n < words.length && times[n] <= t + SHOW_EARLY_S) n++;
      else while (n < words.length && words[n].at <= p + 0.02) n++;
      if (p >= 1) n = words.length;
      n = Math.max(n, last);
      if (n !== last) {
        last = n;
        setShown(n);
      }
      if (n >= words.length) clearInterval(timer);
    };
    const timer = window.setInterval(tick, 40);
    return () => clearInterval(timer);
  }, [words, times, getProgress, getTime, playKey]);

  // Le morceau affiché : celui du dernier mot dit (le premier tant que rien n'est dit).
  let ci = 0;
  for (let i = 0; i < cues.length; i++) if (cues[i].first < Math.max(1, shown)) ci = i;
  const cue = cues[ci];
  if (!cue) return null;

  return (
    <p key={`${playKey}-${ci}`} className="sub-cue text-center text-[18px] font-semibold leading-[1.5] text-white [text-shadow:0_2px_8px_rgba(2,6,23,0.75)]">
      {cue.words.map((w, j) => {
        const isShown = cue.first + j < shown;
        return (
          <React.Fragment key={j}>
            {w.key ? <KeyWord text={w.text} shown={isShown} /> : <span className={isShown ? 'sub-word-in' : 'opacity-0'}>{w.text}</span>}
            {j < cue.words.length - 1 && !cue.words[j + 1].glue ? ' ' : ''}
          </React.Fragment>
        );
      })}
      <style>{`
        .sub-cue{animation:sub-cue .25s ease-out both}
        @keyframes sub-cue{from{opacity:0}to{opacity:1}}
        .sub-word-in{animation:sub-word .28s ease-out both}
        @keyframes sub-word{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
        span.sub-word-in{display:inline-block}
        .sub-spark{animation:sub-spark 1.1s cubic-bezier(.2,.7,.3,1) both;box-shadow:0 0 8px 2px rgba(56,189,248,.75)}
        @keyframes sub-spark{0%{opacity:1;transform:translate(0,0) scale(1.15)}55%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.35)}}
      `}</style>
    </p>
  );
}
