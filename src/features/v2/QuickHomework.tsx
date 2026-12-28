import React, { Suspense, lazy, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { addDays, answerWeekHomework, daysUntil, HOMEWORK_QUEST_DAYS, homeworkPhrase, saveHomework, type HomeworkItem } from '../../lib/homework';
import { classDaysByCard } from '../../lib/dailyQuests';
import { holidayOn } from '../../lib/schoolCalendar';
import { BottomSheet, Layer } from './BottomSheet';

/** L'éditeur de devoir n'est chargé qu'au moment où l'élève note un devoir (accueil léger sur petit téléphone). */
const HomeworkEditor = lazy(() => import('./HomeworkView').then((m) => ({ default: m.HomeworkEditor })));

/**
 * « Le devoir en un geste » depuis l'accueil (fondateur, 2026-12-25) : la matière, puis la fiche du devoir déjà
 * remplie — date = prochain cours de cette matière, chapitre = celui où en est le prof. L'élève n'a plus qu'à
 * vérifier et toucher « Créer mon plan de révision ».
 */
export const QuickHomeworkFlow: React.FC<{
  userId: string;
  grade: CurriculumGradeLevel | null;
  cards: SubjectCardModel[];
  subjects: Subject[];
  classSlots: ClassSlot[];
  onClose: () => void;
  onSaved: (hw: HomeworkItem, message: string) => void;
}> = ({ userId, grade, cards, subjects, classSlots, onClose, onSaved }) => {
  const [card, setCard] = useState<SubjectCardModel | null>(null);
  const classDays = useMemo(() => classDaysByCard(cards, subjects, classSlots, grade), [cards, subjects, classSlots, grade]);
  // Seulement les matières de l'emploi du temps (règle du 2026-12-10) ; sans emploi du temps : toutes
  const pick = useMemo(() => {
    const inEdt = cards.filter((c) => classDays[c.key]?.length);
    return inEdt.length ? inEdt : cards;
  }, [cards, classDays]);

  if (card) {
    return (
      <Layer>
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-50 dark:bg-slate-950" role="dialog" aria-modal="true" aria-label="Nouveau devoir">
          <div className="mx-auto w-full max-w-xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
            <Suspense fallback={<div className="mt-16 h-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" aria-hidden="true" />}>
              <HomeworkEditor
                card={card}
                initialDate={nextClassDate(classDays[card.key])}
                initialChapters={profChapters(card)}
                cancelLabel="Accueil"
                onCancel={onClose}
                onSave={(draft) => {
                  const saved = saveHomework(userId, { ...draft, subjectKey: card.key, subjectTitle: card.title });
                  answerWeekHomework(userId);
                  onSaved(saved, savedMessage(saved, card.title));
                }}
              />
            </Suspense>
          </div>
        </div>
      </Layer>
    );
  }

  return (
    <BottomSheet title="Le devoir de quelle matière ?" onClose={onClose}>
      <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-700">
        {pick.map((c) => (
          <li key={c.key}>
            <button
              type="button"
              onClick={() => setCard(c)}
              className="flex w-full min-h-[48px] items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <span className="min-w-0 truncate text-[14.5px] font-medium text-slate-900 dark:text-white">{c.title}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </BottomSheet>
  );
};

/** Prochain jour de cours de la matière (demain au plus tôt, dans les 4 semaines, hors vacances) ; sans emploi du temps : rien. */
function nextClassDate(days: number[] | undefined, today = localYmd()): string | undefined {
  if (!days?.length) return undefined;
  for (let n = 1; n <= 28; n++) {
    const ymd = addDays(today, n);
    if (holidayOn(ymd)) continue;
    const [y, m, d] = ymd.split('-').map(Number);
    if (days.includes((new Date(y, m - 1, d).getDay() + 6) % 7)) return ymd;
  }
  return undefined;
}

/** Chapitre où en est le prof, dans chaque volet déjà positionné (pas les chapitres verrouillés). */
function profChapters(card: SubjectCardModel): string[] {
  return card.tracks
    .filter((t) => t.positioned)
    .map((t) => t.chapters.find((c) => c.status === 'current'))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => c.id);
}

/** Message après l'ajout : « Noté. Ton interro de Maths passe en premier dans ta préparation du soir. » */
function savedMessage(hw: HomeworkItem, title: string): string {
  const phrase = homeworkPhrase(hw, title);
  const cap = phrase.charAt(0).toUpperCase() + phrase.slice(1);
  const n = daysUntil(hw.date);
  return n >= 1 && n <= HOMEWORK_QUEST_DAYS
    ? `Noté. ${cap} passe en premier dans ta préparation du soir.`
    : `Noté. KONAN commence à préparer ${phrase} ${HOMEWORK_QUEST_DAYS} jours avant.`;
}
