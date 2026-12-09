import React, { useEffect, useRef, useState } from 'react';
import { Check, Lock, Play } from 'lucide-react';
import type { PointNode } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { consumeLessonJustCompleted, justCompletedIds } from '../../lib/curriculum/lessonCelebration';

interface Props {
  points: PointNode[];
  color: string;
  onOpen: (point: PointNode) => void;
  onLocked?: (point: PointNode) => void;
}

/** Durée totale de l'animation de fin de mini-leçon (saut + retournement + reflet + trait + battement). */
const CELEBRATION_MS = 4200;

/** Marges réservées aux barres fixes (en-tête en haut, menu en bas). */
const TOP_BAR = 64;
const BOTTOM_BAR = 96;

/** Grande couche fixe (≥ 60 % de l'écran) posée sur ce point et qui ne contient pas `el` : écran de séance, chargement… */
function bigLayerAt(x: number, y: number, el: HTMLElement): boolean {
  const top = document.elementFromPoint(x, y);
  if (!top || el.contains(top)) return false;
  for (let n: HTMLElement | null = top as HTMLElement; n && n !== document.body; n = n.parentElement) {
    if (n.contains(el)) return false; // la page qui porte le chemin
    const pos = getComputedStyle(n).position;
    if (pos === 'fixed' || pos === 'sticky') {
      const b = n.getBoundingClientRect();
      return b.width * b.height >= 0.6 * window.innerWidth * window.innerHeight;
    }
  }
  return false;
}

/**
 * Où en est le rond pour l'élève ?
 * - hidden : appli en arrière-plan, ou page posée par-dessus le chemin (la séance n'est pas fermée) ;
 * - off    : le chemin est affiché mais le rond est hors de l'écran (ou sous l'en-tête / le menu) ;
 * - ok     : le rond est sous ses yeux.
 */
function nodeState(el: HTMLElement): 'hidden' | 'off' | 'ok' {
  if (document.visibilityState !== 'visible' || !el.isConnected) return 'hidden';
  if (bigLayerAt(window.innerWidth / 2, window.innerHeight / 2, el)) return 'hidden';
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return 'hidden'; // chemin replié ou page masquée
  const x = r.left + 24;
  const y = r.top + 24;
  if (y - 30 < TOP_BAR || y + 30 > window.innerHeight - BOTTOM_BAR || x <= 0 || x >= window.innerWidth) return 'off';
  const top = document.elementFromPoint(x, y);
  return top && el.contains(top) ? 'ok' : 'off';
}

/** Défilement doux jusqu'à `el` (dans la page ou dans la zone qui défile autour du chemin). */
function bringIntoView(el: HTMLElement): void {
  try {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch {
    el.scrollIntoView();
  }
}

/** Petit reflet en haut à gauche : la pastille faite a l'air propre, sans briller. */
const Gloss: React.FC = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 34% 26%, rgba(255,255,255,0.38), rgba(255,255,255,0) 52%)' }} />
);

/**
 * Chemin vertical des mini-leçons d'un chapitre : 1 → 2 → 3…
 * Faite = pastille pleine avec son score réel · Prochaine = anneau + « Commencer » ·
 * Ouverte = à faire quand tu veux · Verrouillée = cadenas.
 *
 * Mini-leçon qui vient d'être finie (2026-12-07, comme Duolingo) : son rond saute, se retourne et retombe
 * à la couleur de la matière avec la coche, un reflet discret passe ; puis le trait descend vers la
 * suivante, qui apparaît et se met à battre. Une seule fois.
 */
export const LessonPath: React.FC<Props> = ({ points, color, onOpen, onLocked }) => {
  // Stockage lu une seule fois par affichage (et pas du tout s'il n'y a aucune mini-leçon venant d'être finie)
  const justIds = justCompletedIds();
  const justDone = justIds.size ? points.find((p) => p.status === 'done' && justIds.has(p.id))?.id ?? null : null;
  const [celebrating, setCelebrating] = useState<string | null>(justDone);
  // L'animation attend que l'élève VOIE le rond : la séance s'affiche par-dessus le chemin et la page se
  // recharge à la fin ; sans cette attente, elle se jouait cachée derrière et l'élève ne voyait rien.
  const [playing, setPlaying] = useState(false);
  const nodeRef = useRef<HTMLLIElement | null>(null);
  const nextRef = useRef<HTMLLIElement | null>(null);
  // Chemin déjà affiché quand la séance se termine : l'animation est prête dès que la mini-leçon passe « faite »
  useEffect(() => { if (!celebrating && justDone) setCelebrating(justDone); }, [celebrating, justDone]);
  useEffect(() => {
    if (!celebrating || playing) return;
    let seen = 0;
    let shown = 0; // chemin affiché (séance fermée) depuis combien de coups
    let scrolledAt = -1;
    const timer = window.setInterval(() => {
      const el = nodeRef.current;
      const state = el ? nodeState(el) : 'hidden';
      if (state === 'hidden') { seen = 0; shown = 0; return; }
      shown += 1;
      if (state === 'ok') {
        seen += 1;
        if (seen >= 3) setPlaying(true); // sous ses yeux depuis ~3/4 de seconde : la page a fini de se charger
        return;
      }
      seen = 0;
      // Le rond est hors de l'écran : on fait défiler la page jusqu'à lui (fondateur : « bouge l'écran »)
      if (el && shown >= 2 && scrolledAt < 0) { bringIntoView(el); scrolledAt = shown; }
      // Défilement impossible (zone bloquée) : on joue quand même, plutôt que jamais
      if (scrolledAt >= 0 && shown - scrolledAt >= 8) setPlaying(true);
    }, 250);
    return () => window.clearInterval(timer);
  }, [celebrating, playing]);
  useEffect(() => {
    if (!celebrating || !playing) return;
    const t = window.setTimeout(() => consumeLessonJustCompleted(celebrating), CELEBRATION_MS);
    // Le trait descend (vers 2,6 s) : l'écran suit jusqu'à la mini-leçon suivante si elle est cachée en bas
    const follow = window.setTimeout(() => {
      const next = nextRef.current;
      if (!next) return;
      const r = next.getBoundingClientRect();
      if (r.top + 60 > window.innerHeight - BOTTOM_BAR || r.top < TOP_BAR) bringIntoView(next);
    }, 2300);
    return () => { window.clearTimeout(t); window.clearTimeout(follow); };
  }, [celebrating, playing]);
  const celebratedIdx = celebrating ? points.findIndex((p) => p.id === celebrating) : -1;

  return (
    <ol className={`relative ${celebrating && !playing ? 'konan-celebration-wait' : ''}`}>
      {points.map((p, i) => {
        const isLast = i === points.length - 1;
        const reachable = p.status !== 'locked';
        const lineDone = p.status === 'done' && points[i + 1] && points[i + 1].status !== 'locked';
        const flips = i === celebratedIdx;
        // La mini-leçon suivante n'apparaît qu'une fois le trait descendu
        const arrives = celebratedIdx >= 0 && i === celebratedIdx + 1;
        return (
          <li key={p.id} ref={flips ? nodeRef : arrives ? nextRef : undefined} className="relative flex gap-3.5">
            {/* Trait vertical vers la mini-leçon suivante (il descend après l'animation) */}
            {!isLast && (
              <span aria-hidden="true" className="absolute left-[23px] top-[46px] bottom-0 w-[2px] overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                {lineDone && <span className={`absolute inset-0 rounded-full ${flips ? 'konan-line-grow' : ''}`} style={{ backgroundColor: color }} />}
              </span>
            )}
            <button
              type="button"
              onClick={() => (reachable ? onOpen(p) : onLocked?.(p))}
              aria-label={`Mini-leçon ${i + 1} : ${p.title}${p.status === 'locked' ? ' (verrouillée)' : ''}`}
              className="group relative z-[1] flex w-full items-start gap-3.5 pb-4 text-left cursor-pointer"
            >
              <span className={`relative shrink-0 ${arrives ? 'konan-node-arrive' : ''}`}>
                {p.status === 'next' && (
                  <span aria-hidden="true" className={`absolute -inset-1.5 ${arrives ? 'konan-late-in' : ''}`}>
                    <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: color }} />
                  </span>
                )}
                {flips ? (
                  // Recto : le rond vide d'avant ; verso : la pastille faite. Le saut le retourne.
                  <span className="konan-node-flip relative block h-12 w-12">
                    <span className="konan-node-face konan-node-front border-[3px] bg-white text-sm font-extrabold tabular-nums dark:bg-slate-900" style={{ borderColor: color, color }}>
                      {i + 1}
                    </span>
                    <span className="konan-node-face konan-node-back text-white" style={{ backgroundColor: color }}>
                      <Gloss />
                      <Check className="relative h-5 w-5" strokeWidth={3} />
                    </span>
                  </span>
                ) : (
                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full text-sm font-extrabold tabular-nums transition-transform group-active:scale-95 ${
                      p.status === 'done'
                        ? 'text-white'
                        : p.status === 'next'
                          ? 'bg-white dark:bg-slate-900 border-[3px]'
                          : p.status === 'open'
                            ? 'bg-white dark:bg-slate-900 border-2 border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200'
                            : 'bg-slate-100 text-slate-400 dark:bg-slate-800/80 dark:text-slate-500'
                    }`}
                    style={
                      p.status === 'done'
                        ? { backgroundColor: color }
                        : p.status === 'next'
                          ? { borderColor: color, color }
                          : undefined
                    }
                  >
                    {p.status === 'done' && <Gloss />}
                    {p.status === 'done' ? <Check className="relative h-5 w-5" strokeWidth={3} /> : p.status === 'locked' ? <Lock className="h-4 w-4" /> : i + 1}
                  </span>
                )}
              </span>

              <span className="flex min-h-12 min-w-0 flex-1 flex-col justify-center">
                <span className={`block text-[14px] leading-snug ${
                  p.status === 'locked' ? 'font-semibold text-slate-400 dark:text-slate-500' : p.status === 'next' ? 'font-extrabold text-slate-900 dark:text-white' : 'font-semibold text-slate-800 dark:text-slate-200'
                }`}>
                  <MathRenderer text={p.title} />
                </span>
                <span className="mt-0.5 block text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                  {p.status === 'done' && (p.score !== null
                    ? <>Score : <span className="tabular-nums">{p.score} %</span> · refaire</>
                    : 'Faite · refais-la pour mesurer ton score')}
                  {p.status === 'next' && 'Prochaine mini-leçon'}
                  {p.status === 'open' && 'Ouverte · à faire quand tu veux'}
                  {p.status === 'locked' && 'Verrouillée'}
                </span>
              </span>

              {p.status === 'next' && (
                <span className={`shrink-0 self-center inline-flex items-center gap-1 rounded-xl px-3 py-2 text-[12px] font-extrabold text-white ${arrives ? 'konan-late-in' : ''}`} style={{ backgroundColor: color }}>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Commencer
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
};
