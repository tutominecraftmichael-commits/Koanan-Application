import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, Camera, Check, ChevronRight, ClipboardList, FileText, ListChecks, Lock, Pencil, Play, Plus, Target, Trash2, Unlock } from 'lucide-react';
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { ChapterNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import {
  buildRevisionPlan,
  dateLabel,
  deleteHomework,
  HOMEWORK_EVENT,
  HOMEWORK_KIND_LABEL,
  listHomework,
  mockDone,
  saveHomework,
  suggestedMock,
  whenLabel,
  type HomeworkItem,
  type HomeworkKind,
  type MockMode,
} from '../../lib/homework';
import { questProgress, savedDailyQuests } from '../../lib/dailyQuests';
import { hasSujetTemplate } from '../../lib/exam/examPrepRules';
import { MathRenderer } from '../../components/common/MathRenderer';
import { IconTile } from '../onboarding/burnout/ui';

/** KONAN sérieux (2026-12-12) : un seul bleu pour toutes les matières, plus de sons de clic. */
const ACCENT = '#2563EB';
const click = () => { /* plus de son */ };

interface Props {
  userId: string;
  grade: CurriculumGradeLevel;
  card: SubjectCardModel;
  /** Devoir à rouvrir (retour d'une leçon lancée depuis son plan). */
  initialId?: string | null;
  onBack: () => void;
  onLaunch: (volet: StemSubCategory, pointId: string, homeworkId: string) => void;
  /** Test de déblocage d'un chapitre ; `onPassed` : chapitre ouvert (à ajouter au devoir). */
  onUnlock: (volet: StemSubCategory, chapter: ChapterNode, onPassed: () => void) => void;
  /** Devoir blanc : série de 30 questions ou sujet complet de 2 h. */
  onMock?: (hw: HomeworkItem, mode: MockMode) => void;
  /** Petit mot sur le bouton du devoir blanc (« Offert ce mois-ci », « Pro »), ou null. */
  mockBadge?: (mode: MockMode) => string | null;
  /** KONAN Plus : corriger la copie du devoir en photo. */
  onPhoto?: () => void;
  onToast?: (message: string) => void;
}

type Screen = { kind: 'list' } | { kind: 'edit'; id?: string } | { kind: 'detail'; id: string };

/** « Mes devoirs » d'une matière : à part de la carte des chapitres (spéc. V2). */
export const HomeworkView: React.FC<Props> = ({ userId, grade: _grade, card, initialId, onBack, onLaunch, onUnlock, onMock, mockBadge, onPhoto, onToast }) => {
  const [items, setItems] = useState<HomeworkItem[]>(() => listHomework(userId, card.key));
  const [screen, setScreen] = useState<Screen>(() => (initialId && items.some((h) => h.id === initialId) ? { kind: 'detail', id: initialId } : { kind: 'list' }));

  useEffect(() => {
    const update = () => setItems(listHomework(userId, card.key));
    update();
    window.addEventListener(HOMEWORK_EVENT, update);
    return () => window.removeEventListener(HOMEWORK_EVENT, update);
  }, [userId, card.key]);

  const current = screen.kind !== 'list' && 'id' in screen && screen.id ? items.find((h) => h.id === screen.id) : undefined;

  if (screen.kind === 'edit') {
    return (
      <HomeworkEditor
        card={card}
        initial={current}
        onCancel={() => { click(); setScreen(current ? { kind: 'detail', id: current.id } : { kind: 'list' }); }}
        onSave={(draft) => {
          const saved = saveHomework(userId, { ...draft, id: current?.id, subjectKey: card.key, subjectTitle: card.title });
          setScreen({ kind: 'detail', id: saved.id });
        }}
        onDelete={current ? () => { deleteHomework(userId, current.id); setScreen({ kind: 'list' }); onToast?.('Devoir supprimé.'); } : undefined}
        onUnlock={onUnlock}
      />
    );
  }

  if (screen.kind === 'detail' && current) {
    return (
      <HomeworkDetail
        userId={userId}
        card={card}
        hw={current}
        onBack={() => { click(); setScreen({ kind: 'list' }); }}
        onEdit={() => { click(); setScreen({ kind: 'edit', id: current.id }); }}
        onLaunch={(volet, pointId) => onLaunch(volet, pointId, current.id)}
        onUnlock={onUnlock}
        onMock={onMock ? (mode) => onMock(current, mode) : undefined}
        mockBadge={mockBadge}
        onPhoto={onPhoto}
      />
    );
  }

  return (
    <div className="k-stagger">
      <BackButton label={card.title} onClick={() => { click(); onBack(); }} />
      <header className="mb-4 flex items-center gap-3 px-1">
        <div className="min-w-0">
          <h1 className="font-display text-[27px] font-black leading-tight text-slate-900 dark:text-white">Mes devoirs</h1>
          <p className="text-[13.5px] text-slate-600 dark:text-slate-400">{card.title} · un plan de révision pour chaque devoir</p>
        </div>
      </header>

      {items.length === 0 ? (
        <section className="k-card p-6 text-center">
          <IconTile tone="amber" icon={ClipboardList} size={52} className="mx-auto" />
          <h2 className="mt-3 font-display text-[19px] font-black text-slate-900 dark:text-white">Aucun devoir prévu</h2>
          <p className="mx-auto mt-1 max-w-xs text-[13px] leading-snug text-slate-600 dark:text-slate-400">
            Ajoute la date de ton prochain devoir et ses chapitres : KONAN te dit quoi réviser chaque jour.
          </p>
        </section>
      ) : (
        <ul className="space-y-2.5">
          {items.map((h) => {
            const plan = buildRevisionPlan(userId, card, h);
            const past = plan.daysLeft < 0;
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => { click(); setScreen({ kind: 'detail', id: h.id }); }}
                  className="k-card flex w-full items-center gap-3.5 p-3.5 text-left cursor-pointer"
                >
                  <DateBadge ymd={h.date} muted={past} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate font-display text-[17px] font-black text-slate-900 dark:text-white">{HOMEWORK_KIND_LABEL[h.kind]}</span>
                      <span className={`shrink-0 text-[12.5px] font-bold ${past ? 'text-slate-400' : plan.daysLeft <= 2 ? 'text-orange-600 dark:text-orange-400' : 'text-slate-600 dark:text-slate-300'}`}>
                        {whenLabel(h.date)}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-[12.5px] text-slate-600 dark:text-slate-400">
                      {h.chapterIds.length} chapitre{h.chapterIds.length > 1 ? 's' : ''} · maîtrise <span className="font-bold text-amber-700 dark:text-amber-400">{plan.readiness} %</span>
                    </span>
                    <Bar percent={plan.readiness} color={READY} className="mt-2" />
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        onClick={() => { click(); setScreen({ kind: 'edit' }); }}
        className="k-btn mt-4"
      >
        <Plus className="h-5 w-5" strokeWidth={3} /> Ajouter un devoir
      </button>
    </div>
  );
};

// ---------- Détail : plan de révision ----------

const HomeworkDetail: React.FC<{
  userId: string;
  card: SubjectCardModel;
  hw: HomeworkItem;
  onBack: () => void;
  onEdit: () => void;
  onLaunch: (volet: StemSubCategory, pointId: string) => void;
  onUnlock: Props['onUnlock'];
  onMock?: (mode: MockMode) => void;
  mockBadge?: Props['mockBadge'];
  onPhoto?: () => void;
}> = ({ userId, card, hw, onBack, onEdit, onLaunch, onUnlock, onMock, mockBadge, onPhoto }) => {
  // La quête du jour de ce devoir (s'il y en a une) fixe le nombre de leçons du jour : même chiffre partout
  const quest = useMemo(() => {
    const day = savedDailyQuests(userId);
    return day ? questProgress(userId, day).find((q) => q.homework?.id === hw.id) || null : null;
  }, [userId, hw]);
  const plan = useMemo(() => buildRevisionPlan(userId, card, hw, localYmd(), quest?.target), [userId, card, hw, quest]);
  const past = plan.daysLeft < 0;
  const voletOf = (chapterId: string) => card.tracks.find((t) => t.chapters.some((c) => c.id === chapterId))?.volet;
  const canSujet = hasSujetTemplate(card.subjectId);
  const suggested = suggestedMock(plan.daysLeft, canSujet);
  const doneMocks = mockDone(userId, hw.id);
  const doneCount = quest ? quest.done : plan.doneToday;
  const targetCount = quest ? quest.target : plan.targetToday;

  return (
    <div className="k-stagger">
      <BackButton label="Mes devoirs" onClick={onBack} />

      <section className="k-card p-4 sm:p-5">
        <div className="flex items-start gap-3.5">
          <DateBadge ymd={hw.date} muted={past} />
          <div className="min-w-0 flex-1">
            <p className="k-label">{card.title}</p>
            <h1 className="font-display text-[22px] font-black leading-tight text-slate-900 dark:text-white">{HOMEWORK_KIND_LABEL[hw.kind]} · {whenLabel(hw.date).toLowerCase()}</h1>
            <p className="mt-0.5 text-[12.5px] font-semibold capitalize text-slate-500 dark:text-slate-400">{dateLabel(hw.date)}</p>
          </div>
          <button type="button" onClick={onEdit} aria-label="Modifier le devoir" className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-white/10 cursor-pointer">
            <Pencil className="h-[18px] w-[18px]" />
          </button>
        </div>
        {/* Ce % vient des leçons déjà faites dans ces chapitres (fondateur : « 45 % alors que je n'ai rien fait ») */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] font-black uppercase tracking-[0.08em] text-slate-600 dark:text-slate-400">Maîtrise des chapitres</p>
            <p className="text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">d’après tes leçons déjà faites</p>
          </div>
          <p className="shrink-0 font-display text-[28px] font-black leading-none tabular-nums text-amber-600 dark:text-amber-400">{plan.readiness}<span className="text-[16px]"> %</span></p>
        </div>
        <Bar percent={plan.readiness} color={READY} height={10} className="mt-2.5" />
        {/* UN gros bouton clair pour commencer à réviser (la 1re leçon du jour) */}
        {!past && plan.daysLeft >= 1 && plan.today.length > 0 && (
          <button
            type="button"
            onClick={() => { click(); onLaunch(plan.today[0].volet, plan.today[0].point.id); }}
            className="k-btn mt-4"
          >
            <Play className="h-5 w-5 fill-current" /> {doneCount > 0 ? 'Continuer la révision' : 'Commencer la révision'}
          </button>
        )}
      </section>

      {plan.lockedChapters.length > 0 && (
        <section className="mt-3 rounded-[22px] border-2 border-amber-300 bg-amber-50 p-3.5 dark:border-amber-500/40 dark:bg-amber-500/10">
          <p className="text-[13.5px] font-bold text-amber-900 dark:text-amber-100">Chapitre encore verrouillé : débloque-le pour le réviser.</p>
          {plan.lockedChapters.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => { click(); const v = voletOf(c.id); if (v) onUnlock(v, c, () => {}); }}
              className="mt-2 flex w-full items-center gap-2 rounded-2xl bg-white/80 px-3 py-2.5 text-left text-[13.5px] font-bold text-slate-800 shadow-[0_2px_0_rgba(180,83,9,0.25)] dark:bg-white/5 dark:text-slate-100 cursor-pointer"
            >
              <Lock className="h-4 w-4 shrink-0 text-amber-600" />
              <span className="min-w-0 flex-1 truncate">{c.number}. <MathRenderer text={c.title} /></span>
              <span className="shrink-0 rounded-full bg-blue-600/10 px-2.5 py-0.5 text-[12px] font-black text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">Test 80 %</span>
            </button>
          ))}
        </section>
      )}

      {/* Aujourd'hui */}
      <section className="k-card mt-3 p-4 sm:p-5">
        <h2 className="flex items-center gap-2.5 font-display text-[18px] font-black text-slate-900 dark:text-white">
          <IconTile tone="blue" icon={Target} size={34} /> Aujourd’hui
        </h2>
        {past ? (
          <p className="mt-2 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">Ce devoir est passé. Bonne chance pour les résultats !</p>
        ) : plan.daysLeft === 0 ? (
          <p className="mt-2 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">C’est aujourd’hui : relis tes notes, respire, tu es prêt. Bonne chance !</p>
        ) : plan.today.length === 0 && doneCount === 0 && !plan.allReady ? (
          <p className="mt-2 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">Aucune leçon ouverte dans ces chapitres pour l’instant : débloque-les ou ajoute un chapitre déjà vu en classe.</p>
        ) : (quest ? quest.completed : plan.today.length === 0 && !plan.allReady) ? (
          <p className="mt-2 flex items-start gap-2 text-[13.5px] leading-snug text-emerald-700 dark:text-emerald-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} />
            Objectif du jour atteint ({doneCount} leçon{doneCount > 1 ? 's' : ''}). Reviens demain pour la suite.
          </p>
        ) : !quest && plan.allReady ? (
          <p className="mt-2 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">Toutes les leçons du devoir sont à 80 % ou plus. Vérifie-toi avec un devoir blanc ci-dessous.</p>
        ) : (
          <>
            <p className="mt-1 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
              {quest ? 'Programme du jour : ' : ''}{targetCount} leçon{targetCount > 1 ? 's' : ''}{doneCount > 0 ? ` · ${doneCount} faite${doneCount > 1 ? 's' : ''}` : ''} — les plus fragiles d’abord
            </p>
            <ul className="mt-3 space-y-2">
              {plan.today.map((x) => (
                <li key={x.point.id}>
                  <button
                    type="button"
                    onClick={() => { click(); onLaunch(x.volet, x.point.id); }}
                    className="k-tile flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left cursor-pointer"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: ACCENT, color: '#FFFFFF', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.2)' }}>
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-bold text-slate-900 dark:text-white"><MathRenderer text={x.point.title} /></span>
                      <span className="block truncate text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                        Chap. {x.chapter.number} · {x.point.score === null ? 'pas encore de score' : `score ${x.point.score} %`}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {!past && plan.laterCount > 0 && (
          <p className="mt-3 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
            Ensuite : {plan.laterCount} leçon{plan.laterCount > 1 ? 's' : ''} à remonter à 80 % d’ici le devoir.
          </p>
        )}
      </section>

      {/* Devoir blanc : comme l'ancienne préparation (30 questions, ou sujet complet de 2 h certains jours) */}
      {!past && plan.daysLeft >= 1 && onMock && (
        <section className="k-card mt-3 p-4 sm:p-5" aria-label="Devoir blanc">
          <h2 className="flex items-center gap-2.5 font-display text-[18px] font-black text-slate-900 dark:text-white">
            <IconTile tone="violet" icon={ClipboardList} size={34} /> Devoir blanc
          </h2>
          <p className="mt-0.5 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">Sur les chapitres du devoir, sans regarder le cours.</p>
          <div className={`mt-3 grid gap-2 ${canSujet ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <MockButton
              icon={<ListChecks className="h-5 w-5" />}
              title="30 questions"
              hint="≈ 45 min"
              color={ACCENT}
              suggested={suggested === 'qcm30'}
              done={doneMocks.includes('qcm30')}
              badge={mockBadge?.('qcm30')}
              onClick={() => { click(); onMock('qcm30'); }}
            />
            {canSujet && (
              <MockButton
                icon={<FileText className="h-5 w-5" />}
                title="Sujet complet"
                // Durée selon le type : interro 1 h, devoir 2 h, examen 4 h (même règle que le serveur)
                hint={`${hw.kind === 'interro' ? '1 h' : hw.kind === 'examen' ? '4 h' : '2 h'} · noté sur 20`}
                color={ACCENT}
                suggested={suggested === 'sujet2h'}
                done={doneMocks.includes('sujet2h')}
                badge={mockBadge?.('sujet2h')}
                onClick={() => { click(); onMock('sujet2h'); }}
              />
            )}
          </div>
        </section>
      )}

      {/* La copie n'existe qu'après le devoir : le bouton n'apparaît qu'à partir du jour J */}
      {onPhoto && plan.daysLeft <= 0 && (
      <div className="mt-3 grid gap-2">
        {onPhoto && (
          <button
            type="button"
            onClick={() => { click(); onPhoto(); }}
            className="k-tile flex w-full min-h-[50px] items-center justify-center gap-2 rounded-2xl py-3 text-[14px] font-bold cursor-pointer"
          >
            <Camera className="h-[18px] w-[18px]" /> Ta copie est rendue ? Corrige-la en photo
          </button>
        )}
      </div>
      )}

      {/* Chapitres du devoir */}
      <section className="mt-4">
        <h2 className="k-label px-1 pb-2">Chapitres du devoir</h2>
        <ul className="space-y-2">
          {plan.chapters.map((c) => (
            <li key={c.id} className="k-card px-4 py-3">
              <p className="text-[14px] font-bold text-slate-900 dark:text-white">{c.number}. <MathRenderer text={c.title} /></p>
              {c.status !== 'locked' && (
                <span className="mt-2 flex items-center gap-2.5">
                  <Bar percent={c.percent} color={card.color} className="flex-1" />
                  <span className="w-9 shrink-0 text-right text-[12px] font-black tabular-nums text-slate-600 dark:text-slate-300">{c.percent} %</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

// ---------- Ajouter / modifier ----------

const KINDS: HomeworkKind[] = ['devoir', 'interro', 'examen'];

/** Ajout ou modification d'un devoir (aussi ouvert depuis l'EDT, sans test de déblocage : `onUnlock` absent). */
export const HomeworkEditor: React.FC<{
  card: SubjectCardModel;
  initial?: HomeworkItem;
  /** Date proposée (jour touché dans l'EDT). */
  initialDate?: string;
  /** Chapitres déjà cochés (accueil : le chapitre où en est le prof). */
  initialChapters?: string[];
  /** Texte du bouton retour. */
  cancelLabel?: string;
  onCancel: () => void;
  onSave: (draft: { kind: HomeworkKind; date: string; chapterIds: string[] }) => void;
  onDelete?: () => void;
  onUnlock?: Props['onUnlock'];
}> = ({ card, initial, initialDate, initialChapters, cancelLabel, onCancel, onSave, onDelete, onUnlock }) => {
  const today = localYmd();
  const [kind, setKind] = useState<HomeworkKind>(initial?.kind || 'devoir');
  const [date, setDate] = useState(initial?.date || (initialDate && initialDate >= today ? initialDate : ''));
  const [selected, setSelected] = useState<string[]>(initial?.chapterIds || initialChapters || []);
  const [lockedAsk, setLockedAsk] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const canSave = /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today && selected.length > 0;

  const toggle = (c: ChapterNode) => {
    click();
    if (c.status === 'locked' && !selected.includes(c.id)) {
      setLockedAsk(lockedAsk === c.id ? null : c.id);
      return;
    }
    setLockedAsk(null);
    setSelected((s) => (s.includes(c.id) ? s.filter((x) => x !== c.id) : [...s, c.id]));
  };

  return (
    <div className="k-stagger">
      <BackButton label={cancelLabel || 'Annuler'} onClick={onCancel} />
      <h1 className="mb-4 px-1 font-display text-[25px] font-black leading-tight text-slate-900 dark:text-white">
        {initial ? 'Modifier le devoir' : 'Nouveau devoir'} <span className="text-slate-400 dark:text-slate-500">· {card.title}</span>
      </h1>

      <section className="k-card p-4 sm:p-5">
        <p className="k-label">Type</p>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-white/[0.06]">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => { click(); setKind(k); }}
              aria-pressed={kind === k}
              className={`min-h-[42px] rounded-xl font-display text-[14px] font-extrabold cursor-pointer ${kind === k ? 'bg-[#F6F8FB] text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)] dark:bg-[#1A2A4D] dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {HOMEWORK_KIND_LABEL[k]}
            </button>
          ))}
        </div>

        <label htmlFor="hw-date" className="k-label mt-4 block">Date</label>
        <div className="mt-2 flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white/70 px-3 focus-within:border-blue-600 dark:border-white/15 dark:bg-white/5 dark:focus-within:border-blue-400">
          <CalendarDays className="h-[18px] w-[18px] shrink-0 text-slate-500" />
          <input
            id="hw-date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-transparent py-3 text-[15px] font-bold text-slate-900 outline-none dark:text-white dark:[color-scheme:dark]"
          />
        </div>
        {date && date < today && <p className="mt-1.5 text-[12px] font-semibold text-red-600 dark:text-red-400">Choisis une date à venir.</p>}
      </section>

      <section className="k-card mt-3 p-4 sm:p-5">
        <p className="k-label">Chapitres du devoir</p>
        {card.tracks.map((t) => (
          <div key={t.volet} className="mt-2">
            {card.tracks.length > 1 && <p className="px-1 pb-1 pt-1 font-display text-[14px] font-extrabold text-slate-700 dark:text-slate-200">{t.name}</p>}
            {!t.positioned ? (
              <p className="rounded-2xl border-2 border-dashed border-slate-300 px-3 py-2.5 text-[12.5px] text-slate-600 dark:border-white/15 dark:text-slate-300">
                Réponds d’abord à « Où en est ton prof ? » pour ce volet (menu ⋮ de la matière).
              </p>
            ) : (
              <ul className="space-y-1.5">
                {t.chapters.map((c) => {
                  const on = selected.includes(c.id);
                  const locked = c.status === 'locked';
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => toggle(c)}
                        aria-pressed={on}
                        className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors cursor-pointer ${on ? 'k-tile-sel' : 'k-tile'}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${on ? 'border-transparent' : locked ? 'border-slate-300 text-slate-400 dark:border-slate-600' : 'border-slate-300 dark:border-slate-600'}`}
                          style={on ? { backgroundColor: ACCENT, color: '#FFFFFF' } : undefined}
                        >
                          {on ? <Check className="h-4 w-4" strokeWidth={3} /> : locked ? <Lock className="h-3 w-3" /> : null}
                        </span>
                        <span className={`min-w-0 flex-1 text-[13.5px] font-bold leading-snug ${locked && !on ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                          {c.number}. <MathRenderer text={c.title} />
                        </span>
                      </button>
                      {lockedAsk === c.id && (
                        <div className="mx-1 mb-1 mt-1.5 rounded-2xl border-2 border-dashed border-slate-300 px-3 py-2.5 dark:border-white/15">
                          <p className="text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
                            {onUnlock
                              ? 'Ce chapitre est encore verrouillé sur KONAN. Réussis son test de déblocage (80 %) pour l’ajouter à ton devoir.'
                              : 'Ce chapitre est encore verrouillé sur KONAN. Débloque-le dans Matières (test à 80 %), puis ajoute-le à ton devoir.'}
                          </p>
                          {onUnlock && <button
                            type="button"
                            onClick={() => {
                              click();
                              setLockedAsk(null);
                              onUnlock(t.volet, c, () => setSelected((s) => (s.includes(c.id) ? s : [...s, c.id])));
                            }}
                            className="k-btn mt-2 !min-h-[46px] !text-[15px]"
                          >
                            <Unlock className="h-4 w-4" /> Passer le test de déblocage
                          </button>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </section>

      <button
        type="button"
        disabled={!canSave}
        onClick={() => onSave({ kind, date, chapterIds: selected })}
        className={canSave
          ? 'k-btn mt-4'
          : 'mt-4 flex w-full min-h-[54px] items-center justify-center rounded-2xl bg-slate-200/80 font-display text-[16px] font-extrabold text-slate-500 dark:bg-white/[0.06] dark:text-slate-500 cursor-default'}
      >
        {initial ? 'Enregistrer' : 'Créer mon plan de révision'}
      </button>
      {!canSave && (
        <p className="mt-2 text-center text-[12px] font-semibold text-slate-500 dark:text-slate-400">Choisis une date et au moins un chapitre.</p>
      )}

      {onDelete && (
        confirmDelete ? (
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => setConfirmDelete(false)} className="k-tile min-h-[48px] flex-1 rounded-2xl text-[14px] font-bold cursor-pointer">Garder</button>
            <button type="button" onClick={onDelete} className="min-h-[48px] flex-1 rounded-2xl bg-red-600 text-[14px] font-bold text-white shadow-[0_3px_0_#B91C1C] hover:bg-red-700 active:translate-y-[2px] active:shadow-[0_1px_0_#B91C1C] cursor-pointer">Supprimer</button>
          </div>
        ) : (
          <button type="button" onClick={() => { click(); setConfirmDelete(true); }} className="mx-auto mt-4 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-bold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 cursor-pointer">
            <Trash2 className="h-4 w-4" /> Supprimer ce devoir
          </button>
        )
      )}
    </div>
  );
};

// ---------- Petits éléments ----------

const MockButton: React.FC<{ icon: React.ReactNode; title: string; hint: string; color: string; suggested: boolean; done: boolean; badge?: string | null; onClick: () => void }> = ({ icon, title, hint, color, suggested, done, badge, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative flex flex-col items-start gap-1 rounded-2xl px-3.5 py-3 text-left cursor-pointer ${suggested && !done ? 'k-tile-sel' : 'k-tile'}`}
  >
    <span className="flex w-full items-center justify-between gap-2" style={{ color }}>
      {icon}
      {done ? (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10.5px] font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"><Check className="h-3 w-3" strokeWidth={3} />Fait</span>
      ) : suggested ? (
        <span className="rounded-full px-2 py-0.5 text-[10.5px] font-black" style={{ backgroundColor: color, color: '#FFFFFF' }}>Conseillé</span>
      ) : null}
    </span>
    <span className="font-display text-[16px] font-black text-slate-900 dark:text-white">{title}</span>
    <span className="text-[12px] font-semibold text-slate-500 dark:text-slate-400">{hint}</span>
    {badge && (
      badge === 'Pro' ? (
        <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2 py-0.5 text-[10.5px] font-black text-slate-600 dark:bg-white/10 dark:text-slate-300"><Lock className="h-3 w-3" />KONAN Pro</span>
      ) : (
        <span className="mt-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10.5px] font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">{badge}</span>
      )
    )}
  </button>
);

const BackButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button type="button" onClick={onClick} className="mb-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-1 text-[14px] font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer">
    <ArrowLeft className="h-4 w-4" /> {label}
  </button>
);

/** Préparation au devoir : la même couleur ambre qu'à l'accueil (« Prochain devoir »). */
const READY = '#F59E0B';

/** Barre arrondie, partie remplie qui arrive en glissant (design « aube »). */
const Bar: React.FC<{ percent: number; color: string; className?: string; height?: number }> = ({ percent, color, className = '', height = 8 }) => (
  <span className={`k-bar block w-full ${className}`} style={{ height }} aria-hidden="true">
    {percent > 0 && <i style={{ width: `${Math.max(4, Math.min(100, percent))}%`, background: color }} />}
  </span>
);

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** Petite page de calendrier (mois en bandeau orange, comme « Prochain devoir » à l'accueil). */
const DateBadge: React.FC<{ ymd: string; muted?: boolean }> = ({ ymd, muted }) => {
  const [, m, d] = ymd.split('-').map(Number);
  return (
    <span className={`flex w-[52px] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm dark:border-white/10 dark:bg-white/5 ${muted ? 'opacity-60' : ''}`} aria-hidden="true">
      <span className={`py-0.5 text-[10px] font-black uppercase tracking-wider ${muted ? 'bg-slate-400' : 'bg-orange-500'}`} style={{ color: '#FFFFFF' }}>{MONTHS[(m || 1) - 1]}</span>
      <span className="font-display text-[22px] font-black leading-none tabular-nums text-slate-900 dark:text-white" style={{ paddingTop: 6, paddingBottom: 7 }}>{d}</span>
    </span>
  );
};
