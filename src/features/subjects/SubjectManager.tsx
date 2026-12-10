import React, { useState } from 'react';
import type { Subject, EvaluationType } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/FormControls';
import { generateId, getDaysRemaining } from '../../lib/utils';
import { Lock, 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  Target, 
  Zap, 
  Flame,
  GraduationCap
} from 'lucide-react';
import { ProFeatureModal } from '../../components/common/ProFeatureModal';
import { ExamPrepPausedNotice } from '../../components/common/ExamPrepPausedNotice';
import { isExamPrepOpenFor, LEGACY_EXAM_DATES_RETIRED } from '../../lib/featureFlags';
import { isTerminaleExamGrade } from '../../lib/exam/examPrepRules';
import { ExamChapterPicker } from '../exam/ExamChapterPicker';
import { matchSubjectToStemCurriculum, tryResolveGradeLevel } from '../../lib/curriculum/curriculumMatcher';

export interface SubjectManagerProps {
  subjects: Subject[];
  onUpdateSubjects: (subjects: Subject[]) => void;
  onNavigate?: (view: any) => void;
  onOpenPresetModal?: () => void;
  isDemoMode?: boolean;
  planTier?: 'free' | 'pro' | 'plus';
  onViewPricing?: () => void;
  onUpgradeToPro?: () => void;
  onTriggerPlanner?: () => void;
  /** Classe de l'élève : la préparation aux devoirs n'est ouverte que pour certaines classes. */
  gradeLevel?: string;
  /** Pays de l'élève : devoirs seulement pour le programme ivoirien */
  country?: string;
}

const PRESET_COLORS = [
  '#6366F1', // Indigo
  '#06B6D4', // Cyan
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#8B5CF6', // Purple
  '#3B82F6', // Blue
  '#14B8A6', // Teal
  '#EF4444', // Red
];

/** Devoirs et examens réservés à KONAN Pro (élève Gratuit). */
const ProExamLock: React.FC<{ compact?: boolean; onUpgrade?: () => void }> = ({ compact, onUpgrade }) => (
  compact ? (
    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 dark:bg-amber-400/[0.06] dark:border-[#F5C451]/30 dark:text-[#F5C451] text-[11px] font-bold">
      <Lock className="w-3.5 h-3.5 shrink-0" />
      <span>Devoirs et examens : KONAN Pro</span>
    </div>
  ) : (
    <div className="konan-hairline p-4 rounded-2xl bg-white border border-amber-300 dark:bg-slate-900 dark:border-[#F5C451]/40 space-y-2.5">
      <p className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
        <Lock className="w-4 h-4 text-amber-700 dark:text-[#F5C451]" /> Devoirs et examens : KONAN Pro
      </p>
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        Avec KONAN Pro, tu indiques la date de ton devoir : KONAN prépare des séries de 30 questions, des sujets au format officiel, et corrige ta copie sur 20.
      </p>
      {onUpgrade && (
        <button type="button" onClick={onUpgrade} className="konan-btn-gold w-full h-11 text-sm cursor-pointer">Découvrir KONAN Pro</button>
      )}
    </div>
  )
);

export const SubjectManager: React.FC<SubjectManagerProps> = ({
  subjects,
  onUpdateSubjects,
  onOpenPresetModal,
  isDemoMode = false,
  planTier = 'free',
  onViewPricing,
  onUpgradeToPro,
  onTriggerPlanner,
  gradeLevel,
  country,
}) => {
  // Préparation aux devoirs : classes qui ont les cours et les QCM
  const examOpenForGrade = isExamPrepOpenFor(gradeLevel, country);
  // En Terminale, la planification des devoirs et les séries de 30 QCM sont accessibles gratuitement (0 coût IA) ;
  // seuls les sujets complets 2 h avec correction IA restent réservés à KONAN Pro/Plus.
  const isFreeTerminaleExam = isTerminaleExamGrade(gradeLevel);
  const examLockedByPlan = examOpenForGrade && !isFreeTerminaleExam && planTier !== 'pro' && planTier !== 'plus';
  // 2026-12-10 : les devoirs se notent dans « Mes devoirs » (EDT ou matière) ; plus de date d'examen ici
  const EXAM_PREP_PAUSED = LEGACY_EXAM_DATES_RETIRED || !examOpenForGrade || examLockedByPlan;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [coefficient, setCoefficient] = useState<number>(5);
  const [difficulty, setDifficulty] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [targetGrade, setTargetGrade] = useState<number>(15);
  const [examDate, setExamDate] = useState<string>('');
  const [examType, setExamType] = useState<EvaluationType>('examen');
  const [examTime, setExamTime] = useState<string>('08:30');
  // Chapitres du devoir (matière avec cours) ; sans cours : chronomètre 75 min
  const [examChapterIds, setExamChapterIds] = useState<string[]>([]);
  const [examSubjectKey, setExamSubjectKey] = useState<string | undefined>(undefined);
  // null = liste des chapitres encore en chargement (on ne sait pas encore si la matière a du cours)
  const [examHasCourse, setExamHasCourse] = useState<boolean | null>(null);
  const [examFormError, setExamFormError] = useState<string | null>(null);

  // Real-time topic / theme list management
  const [topicsList, setTopicsList] = useState<string[]>([]);
  const [newTopicInput, setNewTopicInput] = useState<string>('');

  const handleOpenAdd = () => {
    setEditingSubjectId(null);
    setName('');
    setCode('');
    setColor(PRESET_COLORS[subjects.length % PRESET_COLORS.length]);
    setCoefficient(4);
    setDifficulty(3);
    setTargetGrade(15);
    setExamDate('');
    setExamType('examen');
    setExamTime('08:30');
    setExamChapterIds([]);
    setExamSubjectKey(undefined);
    setExamHasCourse(null);
    setExamFormError(null);
    setTopicsList(['Introduction & concepts clés', 'Exercices d’application']);
    setNewTopicInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub: Subject) => {
    setEditingSubjectId(sub.id);
    setName(sub.name);
    setCode(sub.code || '');
    setColor(sub.color);
    setCoefficient(sub.coefficient);
    setDifficulty(sub.difficulty);
    setTargetGrade(sub.targetGrade);
    setExamDate(sub.examDate || '');
    setExamType(sub.examType || 'examen');
    setExamTime(sub.examTime || '08:30');
    setExamChapterIds(sub.examChapterIds || []);
    setExamSubjectKey(sub.examSubjectKey);
    setExamHasCourse(null);
    setExamFormError(null);
    setTopicsList(sub.topics && sub.topics.length > 0 ? [...sub.topics] : ['Généralités & Notions clés']);
    setNewTopicInput('');
    setIsModalOpen(true);
  };

  const handleAddTopic = () => {
    const trimmed = newTopicInput.trim();
    if (!trimmed) return;
    if (topicsList.includes(trimmed)) {
      setNewTopicInput('');
      return;
    }
    setTopicsList(prev => [...prev, trimmed]);
    setNewTopicInput('');
  };

  const handleDeleteTopic = (indexToDelete: number) => {
    setTopicsList(prev => prev.filter((_, idx) => idx !== indexToDelete));
  };

  const handleEditTopic = (indexToEdit: number, newText: string) => {
    setTopicsList(prev => prev.map((t, idx) => idx === indexToEdit ? newText : t));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Filter valid non-empty topics
    const cleanTopics = topicsList
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const finalTopics = cleanTopics.length > 0
      ? cleanTopics
      : ['Introduction & révisions'];

    // Liste des chapitres pas encore chargée : on attend (avant, enregistrer trop tôt effaçait les chapitres
    // choisis, et le devoir devenait une simple révision chronométrée au lieu du sujet)
    if (!EXAM_PREP_PAUSED && examDate && examHasCourse === null) {
      setExamFormError('Un instant : KONAN charge les chapitres de ta matière. Réessaie dans quelques secondes.');
      return;
    }
    // Devoir d'une matière qui a du cours : au moins un chapitre doit être coché
    if (!EXAM_PREP_PAUSED && examDate && examHasCourse && examChapterIds.length === 0) {
      setExamFormError('Coche au moins un chapitre de ton devoir pour que KONAN prépare tes séances.');
      return;
    }
    setExamFormError(null);
    // Matière du programme : celle du choix des chapitres, sinon reconnue d'après le nom
    const subjectMatch = matchSubjectToStemCurriculum(name.trim(), tryResolveGradeLevel(gradeLevel));
    const keepChapters = Boolean(examDate) && examHasCourse !== false && examChapterIds.length > 0;
    const examFields = {
      examChapterIds: keepChapters ? examChapterIds : undefined,
      examSubjectKey: keepChapters ? (examSubjectKey || (subjectMatch.isStemSubject ? subjectMatch.stemSubjectId : undefined)) : undefined,
    };

    if (editingSubjectId) {
      const updated = subjects.map(s => s.id === editingSubjectId ? {
        ...s,
        name: name.trim(),
        code: code.trim() || undefined,
        color,
        coefficient,
        difficulty,
        targetGrade,
        examDate: examDate || undefined,
        examType: examDate ? examType : undefined,
        examTime: examDate ? examTime : undefined,
        ...examFields,
        topics: finalTopics,
      } : s);
      onUpdateSubjects(updated);
    } else {
      const newSub: Subject = {
        id: generateId(),
        name: name.trim(),
        code: code.trim() || undefined,
        color,
        coefficient,
        difficulty,
        targetGrade,
        examDate: examDate || undefined,
        examType: examDate ? examType : undefined,
        examTime: examDate ? examTime : undefined,
        ...examFields,
        topics: finalTopics,
      };
      onUpdateSubjects([...subjects, newSub]);
    }

    onTriggerPlanner?.();
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (subjects.length <= 1) {
      alert("Vous devez conserver au moins une matière dans votre cursus.");
      return;
    }
    if (confirm("Supprimer cette matière de votre cursus ? Toutes ses informations et thèmes associés seront supprimés.")) {
      onUpdateSubjects(subjects.filter(s => s.id !== id));
      onTriggerPlanner?.();
      if (editingSubjectId === id) {
        setIsModalOpen(false);
      }
    }
  };

  const totalCoeff = subjects.reduce((sum, s) => sum + s.coefficient, 0);
  const avgDifficulty = (subjects.reduce((sum, s) => sum + s.difficulty, 0) / (subjects.length || 1)).toFixed(1);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-sky-700 dark:text-sky-400 shrink-0" />
            <span>Matières & Coefficients</span>
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
          {isDemoMode && onOpenPresetModal && (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<GraduationCap className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />}
              onClick={onOpenPresetModal}
              title="Charger un modèle de cursus prédéfini (disponible en mode démo)"
              className="cursor-pointer text-xs font-semibold py-2 px-3 justify-center"
            >
              Filière (Démo)
            </Button>
          )}

          <Button
            variant="glow"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenAdd}
            className={`cursor-pointer text-xs font-bold py-2 px-3 justify-center ${
              !(isDemoMode && onOpenPresetModal) ? 'col-span-2 sm:col-span-1' : ''
            }`}
          >
            Nouvelle Matière
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <Card className="p-3 sm:p-4 bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 flex items-center gap-2 sm:gap-3 interactive-card shadow-xs">
          <div className="p-2 rounded-xl bg-sky-400/10 text-sky-700 dark:text-sky-400 shrink-0 hidden xs:block">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">Matières</p>
            <p className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white font-mono">
              <AnimatedCounter value={subjects.length} />
            </p>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 flex items-center gap-2 sm:gap-3 interactive-card shadow-xs">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0 hidden xs:block">
            <Flame className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">Difficulté</p>
            <p className="text-sm sm:text-lg font-bold text-amber-600 dark:text-amber-400 font-mono">
              <AnimatedCounter value={parseFloat(avgDifficulty)} suffix="/5" decimals={1} />
            </p>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 flex items-center gap-2 sm:gap-3 interactive-card shadow-xs">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-700 dark:text-sky-400 shrink-0 hidden xs:block">
            <Target className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">Total Coeff</p>
            <p className="text-sm sm:text-lg font-bold text-sky-700 dark:text-sky-400 font-mono">
              <AnimatedCounter value={totalCoeff} />
            </p>
          </div>
        </Card>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {subjects.map(subject => {
          const daysToExam = getDaysRemaining(subject.examDate);

          return (
            <Card
              key={subject.id}
              hoverEffect
              className="p-4 sm:p-5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col justify-between relative overflow-hidden shadow-xs"
              style={{ borderTopColor: subject.color, borderTopWidth: '4px' }}
            >
              <div className="space-y-3 sm:space-y-3.5">
                
                {/* Header info */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    {subject.code && (
                      <span className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-400 uppercase">
                        {subject.code}
                      </span>
                    )}
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug break-words">
                      {subject.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleOpenEdit(subject)}
                      title="Modifier"
                      className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(subject.id)}
                      title="Supprimer"
                      className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Metrics Badges: Combined 1-line Coeff + Difficulty */}
                <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">Coeff</span>
                    <span className="font-mono font-black text-sky-700 dark:text-sky-400 bg-sky-400/10 px-1.5 py-0.5 rounded text-xs">{subject.coefficient}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold mr-0.5">Diff</span>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          i < subject.difficulty ? 'bg-amber-500 shadow-xs shadow-amber-500/50' : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                    <span className="text-[11px] font-bold text-amber-600 dark:text-amber-300 ml-1 font-mono">{subject.difficulty}/5</span>
                  </div>
                </div>

                {/* Target Grade & Exam / DS Block */}
                <div className="space-y-2 pt-0.5 text-xs">
                  <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-100 dark:border-slate-800/60">
                    <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px]">
                      <Target className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                      <span>Note visée :</span>
                    </span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20 text-xs">
                      {subject.targetGrade} / 20
                    </span>
                  </div>

                  {LEGACY_EXAM_DATES_RETIRED ? null : EXAM_PREP_PAUSED ? (
                    examLockedByPlan ? <ProExamLock compact /> : <ExamPrepPausedNotice compact />
                  ) : subject.examDate ? (
                    <div
                      onClick={() => handleOpenEdit(subject)}
                      className="flex items-center justify-between p-2 rounded-xl bg-sky-50/60 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-500/30 hover:border-sky-400 transition-all cursor-pointer group"
                      title="Cliquer pour modifier la date d'examen ou DS"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Calendar className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                        <span className={`text-[11px] font-bold truncate ${subject.examType === 'devoir' ? 'text-rose-600 dark:text-rose-400' : 'text-sky-700 dark:text-sky-300'}`}>
                          {subject.examType === 'devoir' ? 'Devoir (DS)' : subject.examType === 'rattrapage' ? 'Rattrapage' : 'Examen'} :
                        </span>
                        <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">
                          {new Date(subject.examDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {daysToExam !== null && (
                          <Badge
                            variant={daysToExam < 0 ? 'slate' : daysToExam <= 3 ? 'rose' : daysToExam <= 7 ? 'amber' : 'cyan'}
                            size="sm"
                            className="text-[10px] px-1.5 py-0 font-bold font-mono"
                          >
                            {daysToExam < 0 ? 'Épreuve passée' : daysToExam === 0 ? 'Jour J' : `J-${daysToExam}`}
                          </Badge>
                        )}
                        <Edit3 className="w-3 h-3 text-slate-400 group-hover:text-sky-700 transition-colors ml-0.5" />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(subject)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl border border-dashed border-sky-300 dark:border-sky-400/40 text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-400/10 text-[11px] font-semibold transition-colors cursor-pointer"
                      title="Ajouter une date d'examen ou de devoir surveillé"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>+ Définir Date Examen / DS</span>
                    </button>
                  )}
                </div>

                {/* Topics Tags */}
                {subject.topics && subject.topics.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold block">
                        Thèmes & Chapitres ({subject.topics.length}) :
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(subject)}
                        className="text-[10px] font-bold text-sky-700 dark:text-sky-400 hover:underline transition-colors cursor-pointer"
                        title="Modifier ou supprimer les thèmes"
                      >
                        + Gérer
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-0.5">
                      {subject.topics.map((topic, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 break-words max-w-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-sky-700 dark:text-sky-400" />
                  Priorité :
                </span>
                <span className="font-bold text-sky-700 dark:text-sky-300">
                  {subject.difficulty >= 4 ? 'Élevée' : subject.difficulty === 3 ? 'Équilibrée' : 'Entretien'}
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* MODAL: ADD / EDIT SUBJECT */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSubjectId ? "Modifier la matière" : "Ajouter une matière"}
        maxWidth="md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Nom complet de la matière"
            placeholder="ex. Algorithmique & Structures de Données"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input
              label="Code Matière (optionnel)"
              placeholder="ex. INFO-301"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Couleur
              </label>
              <div className="flex items-center gap-2">
                {PRESET_COLORS.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      color === c ? 'scale-125 border-white shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Coefficient : <span className="text-sky-700 font-bold font-mono">{coefficient}</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={coefficient}
                onChange={(e) => setCoefficient(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Difficulté : <span className="text-amber-400 font-bold font-mono">{difficulty} / 5</span>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Input
              label="Note Cible (/20)"
              type="number"
              min="10"
              max="20"
              value={targetGrade}
              onChange={(e) => setTargetGrade(Number(e.target.value))}
            />

            {!EXAM_PREP_PAUSED && (
              <Input
                label="Date du devoir surveillé ou de l'épreuve"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />
            )}
          </div>

          {/* Pendant la pause, la date déjà enregistrée est conservée telle quelle (non modifiable) */}
          {LEGACY_EXAM_DATES_RETIRED ? (
            <p className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5 text-xs font-semibold text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200">
              Un devoir ou une interro ? Note-le dans l’onglet EDT (bouton « + Ajouter ») : KONAN te prépare avec une quête de révision et un devoir blanc.
            </p>
          ) : EXAM_PREP_PAUSED && (examLockedByPlan
            ? <ProExamLock onUpgrade={onUpgradeToPro ? () => { setIsModalOpen(false); onUpgradeToPro(); } : undefined} />
            : <ExamPrepPausedNotice />)}

          {!EXAM_PREP_PAUSED && examDate && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  Adaptation ciblée de l'emploi du temps
                </span>
                <span className="text-[10px] font-semibold text-amber-300/80 uppercase">KONAN PRO</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">
                    Nature de l'épreuve
                  </label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value as EvaluationType)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-400"
                  >
                    <option value="examen">Examen final / Partiel</option>
                    <option value="devoir">Devoir surveillé (DS)</option>
                    <option value="rattrapage">Session de Rattrapage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">
                    Heure de début
                  </label>
                  <input
                    type="time"
                    value={examTime}
                    onChange={(e) => setExamTime(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
              <p className="text-[10px] text-amber-700 dark:text-amber-200/70">
                KONAN prépare ce {examType === 'devoir' ? 'devoir' : 'examen'} chaque jour à partir de J-14 : 2 jours de séries de 30 questions, puis 1 jour de sujet complet de 2 h, et ainsi de suite (par exemple J-7 et J-6 : questions, J-5 : sujet).
              </p>
            </div>
          )}

          {/* Chapitres du devoir (dès que la date est saisie) */}
          {!EXAM_PREP_PAUSED && examDate && (
            <div className="p-3 rounded-xl bg-white border border-slate-200 dark:bg-slate-950/60 dark:border-slate-800 space-y-2">
              <ExamChapterPicker
                subjectName={name}
                gradeRaw={gradeLevel}
                value={examChapterIds}
                onChange={(ids, key) => { setExamChapterIds(ids); setExamSubjectKey(key); setExamFormError(null); }}
                onAvailability={setExamHasCourse}
              />
              {examFormError && <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{examFormError}</p>}
            </div>
          )}

          {/* GESTIONNAIRE INTERACTIF DES THÈMES & CHAPITRES */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Thèmes & Chapitres de révision ({topicsList.length})
              </label>
              <span className="text-[10px] text-slate-400">
                Modifiables et supprimables en 1 clic
              </span>
            </div>

            {/* Saisie d'un nouveau thème */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ajouter un chapitre (ex. Graphes, Suites numériques...)"
                value={newTopicInput}
                onChange={(e) => setNewTopicInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTopic();
                  }
                }}
                className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400 font-medium"
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={handleAddTopic}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                className="text-xs font-bold py-2 px-3 shrink-0 cursor-pointer hover:bg-slate-800 border-slate-700"
              >
                Ajouter
              </Button>
            </div>

            {/* Liste unitaire des thèmes avec modification et suppression en temps réel */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 pt-1">
              {topicsList.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-center">
                  <p className="text-xs text-slate-400 italic">
                    Aucun thème spécifique. Utilisez le champ ci-dessus pour ajouter vos chapitres.
                  </p>
                </div>
              ) : (
                topicsList.map((topic, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="w-5 h-5 rounded-full bg-slate-800 text-[10px] font-mono font-bold text-slate-400 flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={topic}
                        onChange={(e) => handleEditTopic(index, e.target.value)}
                        className="bg-transparent border-none text-slate-200 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-400/50 rounded px-1.5 py-0.5 w-full truncate"
                        title="Modifier directement l'intitulé de ce chapitre"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteTopic(index)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer shrink-0"
                      title="Supprimer ce thème"
                      aria-label="Supprimer ce thème"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Modal Footer Controls */}
          <div className="pt-4 flex items-center justify-between gap-2 sm:gap-3 border-t border-slate-800">
            {editingSubjectId ? (
              <button
                type="button"
                onClick={() => handleDelete(editingSubjectId)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-white hover:bg-rose-500/20 border border-rose-500/30 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Supprimer la matière</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                className="text-xs"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="text-xs font-bold bg-sky-400 hover:bg-sky-300"
              >
                {editingSubjectId ? "Enregistrer" : "Créer"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Pro Upgrade Modal */}
      <ProFeatureModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
        featureTitle="Dates d'examens & Priorisation Partiels (KONAN PRO)"
        featureDescription="L'intégration des dates d'épreuves et l'adaptation intelligente de l'emploi du temps fait partie du modèle KONAN PRO. Vos matières, coefficients et notes cibles restent 100% opérationnels en illimité dans votre modèle Gratuit."
        onViewPricing={onViewPricing}
        onUpgradeToPro={onUpgradeToPro}
      />

    </div>
  );
};
