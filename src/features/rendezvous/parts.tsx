import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronRight, X } from 'lucide-react';
import { KonanMascot, type KonanMascotPose } from '../../components/common/KonanMascot';
import type { MascotReaction } from '../../lib/mascotMotion';
import { MathRenderer } from '../../components/common/MathRenderer';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { dayPhaseAt } from '../../lib/dayPhase';
import { useScreenShape } from '../../lib/useScreenShape';
import { IconTile, type Tone } from '../onboarding/burnout/ui';
import { SKY, STARS } from '../v2/sky';
import { fitMath } from './fitMath';
import { chapterName, guessPlace, type KnownPlace, type Place } from './place';
import { keepSigns } from './typography';
import { SubjectTile } from '../v2/SubjectGlyph';

/**
 * Le décor des rendez-vous : KONAN reçoit l'élève sous le ciel de l'heure et lui parle dans une bulle ; les réponses
 * sont des gros boutons (jamais de texte à écrire). Téléphone debout : la scène en haut ; couché et ordinateur :
 * la scène à gauche, les réponses à droite.
 * Pendant le travail (`compact`) : la scène est plus basse et les parties de la séance (Questions, Cours, Exemple…) se
 * voient en haut de la page, pour que l'élève sache toujours où il en est.
 */
export const RdvScene: React.FC<{
  /** Change à chaque étape : la bulle et les réponses arrivent de nouveau, en haut de page. */
  id: string;
  say: React.ReactNode;
  detail?: React.ReactNode;
  pose?: KonanMascotPose;
  onClose: () => void;
  /** Matières de la séance, pour savoir où on en est. */
  steps?: { label: string; state: 'done' | 'now' | 'next' }[];
  /** Les parties du travail dans la matière en cours. */
  phases?: Phase[];
  compact?: boolean;
  /** Réaction de KONAN (saut, mine penchée), rejouée quand `reactKey` change. */
  react?: MascotReaction | null;
  reactKey?: number | string;
  /** La page garde sa place quand la bulle change (bonne réponse, étape suivante d'un exemple). */
  pageId?: string;
  footer?: React.ReactNode;
  /** Hors de la page (calculatrice). */
  extra?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ id, say, detail, pose = 'idle', onClose, steps, phases, compact = false, react = null, reactKey, pageId, footer, extra, children }) => {
  const shape = useScreenShape();
  const side = shape !== 'tall';
  const kind = dayPhaseAt(new Date().getHours());
  const sky = SKY[kind];
  const mascot = shape === 'wide' ? 210 : shape === 'flat' ? 104 : compact ? 88 : 118;
  const page = useRef<HTMLDivElement>(null);
  // Les formules tiennent dans la page : à chaque écran, quand le téléphone tourne et quand les polices arrivent
  useLayoutEffect(() => { fitMath(page.current); });
  useEffect(() => {
    const again = () => fitMath(page.current);
    window.addEventListener('resize', again);
    void document.fonts?.ready.then(again);
    return () => window.removeEventListener('resize', again);
  }, []);

  const bubble = (
    <div key={id} className={`k-stagger min-w-0 ${side ? 'shrink-0' : 'flex-1'}`}>
      <div className="relative rounded-[22px] px-4 py-3.5 shadow-[0_14px_30px_-18px_rgba(2,6,23,0.7)]" style={{ background: '#FFFFFF', color: '#0F172A' }}>
        <p className={`font-display font-black leading-[1.22] lg:text-[22px] flat:text-[16.5px] ${compact ? 'text-[17px]' : 'text-[18.5px]'}`}>{keepSigns(say)}</p>
        {detail && <p className="mt-1.5 text-[14px] font-medium leading-snug flat:text-[13px]" style={{ color: '#334155' }}>{keepSigns(detail)}</p>}
        {/* Pointe de la bulle, vers KONAN */}
        <span
          aria-hidden="true"
          className="absolute h-4 w-4 rotate-45 rounded-[3px]"
          style={side ? { background: '#FFFFFF', bottom: -6, right: 46 } : { background: '#FFFFFF', bottom: 'min(26px, calc(50% - 8px))', right: -6 }}
        />
      </div>
    </div>
  );

  return (
    <div className={`fixed inset-0 z-[70] flex bg-slate-50 dark:bg-[#0B1120] ${side ? 'flex-row' : 'flex-col'}`} role="dialog" aria-modal="true" aria-label="Rendez-vous avec KONAN">
      <section
        className={`relative isolate shrink-0 overflow-hidden ${side ? 'flex w-[42%] max-w-[520px] flex-col' : ''}`}
        style={{ background: sky.bg, color: '#FFFFFF' }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute rounded-full" style={{ width: 240, height: 240, right: -60, top: -70, background: `radial-gradient(closest-side, ${sky.glow}, rgba(255,255,255,0))` }} />
          {(kind === 'night' || kind === 'dusk') && STARS.map(([x, y, r], i) => (
            <span key={i} className="k-twinkle absolute rounded-full" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, background: '#FFFFFF', animationDelay: `${(i % 5) * 0.7}s` }} />
          ))}
          <span className="absolute inset-x-0 bottom-0 h-16" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.14))' }} />
        </div>
        <div className="flex items-center gap-2 px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
          <button type="button" onClick={onClose} aria-label="Quitter le rendez-vous" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer" style={{ background: 'rgba(255,255,255,0.16)' }}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {steps?.length ? (
            <ol className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden" aria-label="Où on en est">
              {steps.map((s, i) => (
                <li
                  key={i}
                  aria-current={s.state === 'now' ? 'step' : undefined}
                  className={`inline-flex min-w-0 items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-bold ${s.state === 'now' ? '' : 'opacity-80'}`}
                  style={s.state === 'now' ? { background: '#FFFFFF', color: '#1E3A8A' } : { background: 'rgba(255,255,255,0.16)' }}
                >
                  {s.state === 'done' && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} aria-hidden="true" />}
                  <span className="truncate">{s.label}</span>
                </li>
              ))}
            </ol>
          ) : (
            <span className="text-[13px] font-bold opacity-90">Rendez-vous avec KONAN</span>
          )}
        </div>
        {side ? (
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-4 px-5 pb-0 pt-3 lg:gap-6 lg:px-8 lg:pb-[7vh] flat:gap-2.5">
            {bubble}
            <span className="flex shrink-0 justify-end pr-3"><KonanMascot pose={pose} size={mascot} still react={react} reactKey={reactKey} /></span>
          </div>
        ) : (
          <div className={`flex items-end gap-3 px-4 pb-0 ${compact ? 'min-h-[132px] pt-2' : 'pt-3'}`}>
            <div className="flex min-w-0 flex-1 items-center self-stretch pb-9">{bubble}</div>
            <span className="shrink-0 pb-3"><KonanMascot pose={pose} size={mascot} still react={react} reactKey={reactKey} /></span>
          </div>
        )}
      </section>

      <div className={`relative flex min-h-0 min-w-0 flex-1 flex-col bg-slate-50 dark:bg-[#0B1120] ${side ? '' : '-mt-5 rounded-t-[26px]'}`}>
        {phases && phases.length > 0 && (
          <div className="px-4 pt-3.5 lg:px-10 lg:pt-6 flat:pt-3">
            <ol className="mx-auto flex w-full max-w-xl gap-1.5" aria-label="Les parties de la séance">
              {phases.map((p) => (
                <li key={p.label} aria-current={p.state === 'now' ? 'step' : undefined} className="min-w-0 flex-1">
                  <span className={`block h-[7px] rounded-full ${p.state === 'done' ? 'bg-emerald-500' : p.state === 'now' ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                  <span className={`mt-1 block truncate text-center text-[11.5px] font-bold ${p.state === 'now' ? 'text-blue-700 dark:text-blue-300' : p.state === 'done' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>{p.label}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div key={pageId || id} ref={page} className={`min-h-0 flex-1 overflow-y-auto px-4 pb-5 lg:px-10 ${phases?.length ? 'pt-3' : 'pt-5 flat:pt-4'}`}>
          <div className={`k-stagger mx-auto w-full max-w-xl space-y-3 ${side ? 'lg:flex lg:min-h-full lg:flex-col lg:justify-center' : ''}`}>{children}</div>
        </div>
        {footer && (
          <div className="border-t border-slate-200 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 dark:border-slate-800 lg:px-10 flat:pb-3 flat:pt-2.5">
            <div className="mx-auto w-full max-w-xl space-y-1.5">{footer}</div>
          </div>
        )}
      </div>
      {extra}
    </div>
  );
};

export interface Phase { label: string; state: 'done' | 'now' | 'next' }

/** Une réponse à toucher. */
export const Choice: React.FC<{ icon?: React.ElementType; tone?: Tone; tile?: React.ReactNode; label: React.ReactNode; hint?: React.ReactNode; selected?: boolean; onClick: () => void }> = ({ icon, tone = 'blue', tile, label, hint, selected, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`flex w-full min-h-[62px] items-center gap-3.5 rounded-2xl px-3.5 py-2.5 text-left cursor-pointer flat:min-h-[54px] ${selected ? 'k-tile-sel' : 'k-tile'}`}
  >
    {tile || (icon && <IconTile tone={tone} icon={icon} size={42} />)}
    <span className="min-w-0 flex-1">
      <span className="block text-[16px] font-bold leading-snug">{label}</span>
      {hint && <span className="mt-0.5 block text-[13px] leading-snug text-slate-600 dark:text-slate-400">{hint}</span>}
    </span>
    {selected === undefined ? <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" /> : selected ? <Check className="h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" /> : null}
  </button>
);

/** Petit lien sous le gros bouton. */
export const TextButton: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
  <button type="button" onClick={onClick} className="w-full py-2 text-[14.5px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">{children}</button>
);

/** Les matières, une tuile chacune. */
export const SubjectGrid: React.FC<{ cards: SubjectCardModel[]; onPick: (card: SubjectCardModel) => void }> = ({ cards, onPick }) => (
  <div className="grid grid-cols-2 gap-3">
    {cards.map((c) => (
      <button key={c.key} type="button" onClick={() => onPick(c)} className="k-tile flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-2xl px-2 py-2.5 text-center cursor-pointer lg:min-h-[64px] lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-left flat:min-h-[56px] flat:flex-row flat:justify-start flat:gap-2.5 flat:px-2.5 flat:text-left">
        <SubjectTile glyph={c.glyph} color={c.color} size={42} />
        <span className="min-w-0 max-w-full text-[15px] font-bold leading-tight flat:text-[14px]">{c.title}</span>
      </button>
    ))}
  </div>
);

/**
 * « Où en est ta classe ? » : le chapitre et la leçon exacte. KONAN montre d'abord ce qu'il croit ; l'élève n'a
 * qu'à confirmer, ou toucher une autre leçon.
 */
export const PlacePicker: React.FC<{ card: SubjectCardModel; value: Place | null; unsure?: boolean; onChange: (p: Place) => void; known: KnownPlace }> = ({ card, value, unsure = false, onChange, known }) => {
  const [listing, setListing] = useState(unsure);
  const track = card.tracks.find((t) => t.volet === value?.volet) || card.tracks[0];
  const chapter = track?.chapters.find((c) => c.id === value?.chapterId);
  if (!track) return null;
  return (
    <>
      {card.tracks.length > 1 && (
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-white/[0.06]">
          {card.tracks.map((t) => (
            <button
              key={t.volet}
              type="button"
              aria-pressed={t.volet === track.volet}
              onClick={() => { const p = guessPlace(card, known, t.volet); if (p) onChange(p); }}
              className={`min-h-[42px] rounded-xl font-display text-[14px] font-extrabold cursor-pointer ${t.volet === track.volet ? 'bg-[#F6F8FB] text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)] dark:bg-[#1A2A4D] dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}
      {listing || !chapter ? (
        <ul className="space-y-2" aria-label="Chapitres">
          {track.chapters.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={c.id === chapter?.id}
                onClick={() => { onChange({ volet: track.volet, chapterId: c.id, pointId: c.points[0].id }); setListing(false); }}
                className={`flex w-full min-h-[52px] items-center gap-3 rounded-2xl px-3 py-2 text-left cursor-pointer ${c.id === chapter?.id ? 'k-tile-sel' : 'k-tile'}`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[14px] font-black tabular-nums dark:brightness-150" style={{ background: `${card.color}1F`, color: card.color }}>{c.number}</span>
                <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug"><MathRenderer text={chapterName(c)} /></span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div className="flex items-start justify-between gap-3 px-1">
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-slate-500 dark:text-slate-400">Chapitre {chapter.number}</p>
              <p className="font-display text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white"><MathRenderer text={chapterName(chapter)} /></p>
            </div>
            <button type="button" onClick={() => setListing(true)} className="shrink-0 rounded-full border border-slate-300 px-3 py-1.5 text-[13px] font-bold text-blue-700 dark:border-white/20 dark:text-blue-300 cursor-pointer">Autre chapitre</button>
          </div>
          <ul className="space-y-2" aria-label="Leçons du chapitre">
            {chapter.points.map((p) => {
              const on = p.id === value?.pointId;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => onChange({ volet: track.volet, chapterId: chapter.id, pointId: p.id })}
                    className={`flex w-full min-h-[52px] items-center gap-3 rounded-2xl px-3 py-2 text-left cursor-pointer ${on ? 'k-tile-sel' : 'k-tile'}`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[13px] font-black tabular-nums ${on ? 'border-transparent' : 'border-slate-300 text-slate-500 dark:border-white/20 dark:text-slate-400'}`} style={on ? { background: '#2563EB', color: '#FFFFFF' } : undefined}>
                      {on ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : p.index + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug"><MathRenderer text={p.title} /></span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </>
  );
};
