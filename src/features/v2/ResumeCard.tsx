import React from 'react';
import { Clock3, Play, Zap } from 'lucide-react';
import { MathRenderer } from '../../components/common/MathRenderer';
import { KonanMascot } from '../../components/common/KonanMascot';
import { MINI_LESSON_XP_MAX } from '../../lib/gamification/gamification';
import { cleanChapterTitle } from '../tutor/lessonCrumbs';
import { useMascotCheer } from '../../lib/useMascotCheer';
import { hasExplainer } from '../explainer/registry';
import { PlayBadge, PlayButton } from '../explainer/PlayButton';
import type { ResumeTarget } from './resumeTarget';
import { SubjectTile } from './SubjectGlyph';

const QUIET = 'k-tile mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-4 font-display text-[16px] font-extrabold !text-blue-700 dark:!text-blue-200 flat:mt-3.5 flat:min-h-[46px] cursor-pointer';

/**
 * « À reprendre » (fondateur 2026-12-26) : en haut de l'accueil et de « Mes matières », un seul gros bouton qui
 * lance tout de suite la prochaine mini-leçon (« où est-ce que je clique en 1 seconde ? »).
 */

export const ResumeCard: React.FC<{
  target: ResumeTarget;
  /** Lance la mini-leçon choisie. */
  onLaunch: (pointId: string) => void;
  /** Le prof n'est pas encore indiqué : « Ton prof en est à quel chapitre ? ». */
  onAskProf: () => void;
  /** Petit titre en capitales (« À reprendre », « À travailler maintenant »). */
  label?: string;
  /** Texte du gros bouton ; par défaut « C'est parti ! ». */
  ctaLabel?: string;
  /** Décor posé sur le bouton (neige de l'événement). */
  buttonDecor?: React.ReactNode;
  /** Lien sous le bouton (« Voir toutes les leçons du chapitre »). */
  footer?: React.ReactNode;
  /** Une seule ligne (« Mes matières » sur ordinateur, au-dessus de la grille des matières) */
  compact?: boolean;
  /** Sous un rendez-vous avec KONAN : pas une deuxième mascotte. */
  noMascot?: boolean;
  /** Le jour d'un rendez-vous, cette leçon est en plus : bouton clair, le bleu reste au rendez-vous. */
  quiet?: boolean;
}> = ({ target, onLaunch, onAskProf, label = 'À reprendre', ctaLabel, buttonDecor, footer, compact = false, noMascot = false, quiet = false }) => {
  const { card, track, chapter, point } = target;
  const { ref: mascotRef, hop: mascotHop } = useMascotCheer<HTMLButtonElement>();
  // Volet (« Numérique ») sur la ligne du chapitre : « Mathématiques · Numérique » se coupait en deux lignes
  const voletPrefix = card.tracks.length > 1 && track.positioned ? `${track.name} · ` : '';
  // Cours animé pas encore fait : bouton rouge ▶ « Jouer », comme une vidéo (une leçon déjà faite se revoit en questions)
  const isVideo = Boolean(point && point.status !== 'done' && hasExplainer(point.id));
  if (compact) {
    const ready = track.positioned && chapter && point;
    return (
      <section className="k-card relative flex h-full items-center gap-4 overflow-hidden px-5 py-4" aria-label={label}>
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: card.color }} />
        <SubjectTile glyph={card.glyph} color={card.color} size={58} />
        <div className="min-w-0 flex-1">
          <p className="k-label">{label}</p>
          <p className="mt-0.5 line-clamp-1 font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">
            {ready ? <MathRenderer text={point.title} /> : card.title}
          </p>
          <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-600 dark:text-slate-400">
            {ready ? <>{isVideo && 'Vidéo animée · '}{card.title} · Leçon {point.index + 1} sur {chapter.points.length}</> : 'Ton prof en est à quel chapitre ?'}
          </p>
        </div>
        {ready && isVideo ? (
          <PlayButton onClick={() => onLaunch(point.id)} className="!w-auto shrink-0 !px-7" />
        ) : (
          <button type="button" onClick={() => (ready ? onLaunch(point.id) : onAskProf())} className="k-btn !w-auto shrink-0 !px-6">
            {ready && <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />}
            {ready ? ctaLabel || 'C’est parti !' : 'Répondre'}
          </button>
        )}
      </section>
    );
  }
  return (
    <section className="k-card relative overflow-hidden p-5 lg:p-6 flat:px-4 flat:pb-3.5 flat:pt-4" aria-label={label}>
      {/* Bande de couleur de la matière, en haut de la carte */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: card.color }} />
      <div className="flex items-center gap-3.5">
        <SubjectTile glyph={card.glyph} color={card.color} size={54} />
        <div className="min-w-0 flex-1">
          <p className="k-label">{label}</p>
          <p className="mt-0.5 line-clamp-2 break-words font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">{card.title}</p>
        </div>
        {/* KONAN sourit ; il saute si on le touche */}
        {!noMascot && <button type="button" ref={mascotRef} onClick={mascotHop} aria-label="KONAN" className="-my-2 -mr-1 shrink-0 cursor-pointer">
          <KonanMascot pose="wave" size={58} still />
        </button>}
      </div>
      {track.positioned && chapter ? (
        <>
          <p className="mt-4 flat:mt-2 text-[12.5px] font-bold text-slate-500 dark:text-slate-400">{voletPrefix}Chapitre {chapter.number}</p>
          <h2 className="mt-0.5 font-display text-[20px] font-extrabold leading-snug text-slate-900 dark:text-white lg:text-[23px] flat:line-clamp-2 flat:text-[17.5px]">
            <MathRenderer text={cleanChapterTitle(chapter.title, chapter.number)} />
          </h2>
          {point && (
            <p className="mt-1.5 flat:mt-0.5 flat:line-clamp-1 text-[14px] flat:text-[13px] leading-snug text-slate-600 dark:text-slate-300">
              Leçon {point.index + 1} sur {chapter.points.length} · <MathRenderer text={point.title} />
            </p>
          )}
          {point && (
            <div className="mt-3 flat:hidden flex flex-wrap gap-2">
              {/* Une vidéo dure plus longtemps qu’une fiche : pas de « ≈ 3 min » */}
              {isVideo ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[12.5px] font-bold text-red-800 dark:bg-red-400/15 dark:text-red-200">
                  <PlayBadge width={20} /> Vidéo animée
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-[12.5px] font-bold text-sky-800 dark:bg-sky-400/15 dark:text-sky-200">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> ≈ 3 min
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[12.5px] font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Jusqu’à +{MINI_LESSON_XP_MAX} XP
              </span>
            </div>
          )}
          <div className="mt-4 flat:mt-2 flex items-center gap-3">
            <div className="k-bar flex-1" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={chapter.percent} aria-label="Maîtrise du chapitre">
              {chapter.percent > 0 && <i style={{ width: `${chapter.percent}%`, background: card.color }} />}
            </div>
            <span className="shrink-0 font-display text-[15px] font-black tabular-nums dark:brightness-150" style={{ color: card.color }}>{chapter.percent} %</span>
          </div>
          {point && isVideo ? (
            <PlayButton onClick={() => onLaunch(point.id)} className="relative mt-5 flat:mt-3.5 flat:!min-h-[46px]">{buttonDecor}</PlayButton>
          ) : point ? (
            <button type="button" onClick={() => onLaunch(point.id)} className={quiet ? QUIET : 'k-btn relative mt-5 flat:mt-3.5 flat:!min-h-[46px]'}>
              {!quiet && buttonDecor}
              <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              {ctaLabel || 'C’est parti !'}
            </button>
          ) : null}
          {footer}
        </>
      ) : (
        <>
          <p className="mt-4 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300">
            Ton prof en est à quel chapitre ? Réponds une fois : KONAN ouvre les chapitres déjà vus en classe.
          </p>
          <button type="button" onClick={onAskProf} className={quiet ? QUIET : 'k-btn mt-5'}>
            Répondre
          </button>
        </>
      )}
    </section>
  );
};
