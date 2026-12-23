/**
 * Sous-titres des explications animées (fondateur, 2026-12-23) : comme dans une vidéo, la phrase s'écrit au fur et
 * à mesure que la voix parle, par petits morceaux (pas de bloc de texte). Les mots importants (**mot**) sont en
 * couleur, soulignés, et de petites particules bleues jaillissent quand ils arrivent : « ça, c'est nouveau ».
 *
 * Synchronisation : on connaît où en est la voix (0 → 1). Chaque mot reçoit un poids (sa longueur dite, plus une
 * pause après une virgule ou un point) ; un mot apparaît quand la voix atteint sa place.
 */
import React, { useEffect, useMemo, useState } from 'react';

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

/** Particules bleues : une gerbe quand le mot arrive, puis quelques étincelles qui restent autour. */
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + (i % 2 ? 0.3 : 0);
  const r = 26 + (i % 3) * 10;
  return { dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.75, size: 4 + (i % 3), delay: (i % 4) * 35 };
});
const TWINKLES = [
  { left: '-6px', top: '-5px', delay: '0s' },
  { left: '100%', top: '-8px', delay: '.5s' },
  { left: '92%', top: '100%', delay: '1s' },
  { left: '-9px', top: '80%', delay: '1.3s' },
];

function KeyWord({ text, shown }: { text: string; shown: boolean }) {
  return (
    <span className={`relative inline-block font-extrabold text-sky-300 underline decoration-sky-400 decoration-2 underline-offset-[5px] ${shown ? 'sub-word-in' : 'opacity-0'}`}>
      {text}
      {shown && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute left-1/2 top-1/2">
            {BURST.map((b, i) => (
              <i
                key={i}
                className="sub-spark absolute block rounded-full bg-sky-400"
                style={{ width: b.size, height: b.size, marginLeft: -b.size / 2, marginTop: -b.size / 2, ['--dx' as string]: `${b.dx}px`, ['--dy' as string]: `${b.dy}px`, animationDelay: `${b.delay}ms` }}
              />
            ))}
          </span>
          {TWINKLES.map((t, i) => (
            <i key={i} className="sub-twinkle absolute block h-[5px] w-[5px] rounded-full bg-sky-300" style={{ left: t.left, top: t.top, animationDelay: t.delay }} />
          ))}
        </span>
      )}
    </span>
  );
}

interface Props {
  text: string;
  /** Où en est la voix (0 → 1). */
  getProgress: () => number;
  /** Change à chaque lecture (scène suivante, ou la même rejouée). */
  playKey: string;
}

export function Subtitles({ text, getProgress, playKey }: Props) {
  const { words, cues } = useMemo(() => parseSubtitle(text), [text]);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let last = -1;
    const tick = () => {
      const p = getProgress();
      let n = 0;
      while (n < words.length && words[n].at <= p + 0.005) n++;
      if (p >= 1) n = words.length;
      if (n !== last) {
        last = n;
        setShown(n);
      }
      if (n >= words.length) clearInterval(timer);
    };
    const timer = window.setInterval(tick, 40);
    return () => clearInterval(timer);
  }, [words, getProgress, playKey]);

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
        .sub-spark{animation:sub-spark .9s cubic-bezier(.15,.7,.3,1) both}
        @keyframes sub-spark{0%{opacity:0;transform:translate(0,0) scale(.4)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}
        .sub-twinkle{animation:sub-twinkle 1.6s ease-in-out infinite;box-shadow:0 0 6px 1px rgba(56,189,248,.8)}
        @keyframes sub-twinkle{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}
      `}</style>
    </p>
  );
}
