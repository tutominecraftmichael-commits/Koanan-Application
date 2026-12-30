import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Camera, 
  ImageIcon, 
  UploadCloud, 
  RotateCcw, 
  Check, 
  AlertCircle, 
  Loader2, 
  GraduationCap, 
  School, 
  Cpu, 
  X,
  Copy,
  Download,
  Calendar,
  Key,
  Sliders,
  Sparkles,
  ArrowRight,
  Plus,
  Minus,
  Sun,
  Flame,
  Sunset,
  Moon,
  Clock,
  ChevronDown,
  BookOpen
} from 'lucide-react';
import type { 
  Subject, 
  ClassSlot, 
  StudyPreferences, 
  StudySession,
  Chronotype
} from '../../types';
import { Button } from '../../components/ui/Button';
import { soundFX } from '../../lib/audioEffects';
import { LMD_PROGRAMS, LMD_TRACKS, getLmdProgramByGrade, isLmdTrackGrade } from '../../lib/curriculum/lmdTracks';
import { 
  parseStructuredScheduleTruth, 
  harmonizeAndDeduplicateSlots, 
  parseTimetableDocument,
  formatExtractedScheduleToFormatText,
  loadDemoPdfTemplate,
  type ScheduleFormatType 
} from '../../services/pdfParserService';
import { 
  extraireEmploiDuTempsDetaille, 
  convertFileToBase64,
  hasGeminiApiKey,
  setCustomGeminiApiKey
} from '../../services/geminiExtractionService';
import { buildStateFromExtractedSchedule } from '../../services/aiAcademicAnalyzer';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { GRADE_LEVELS } from '../../lib/curriculum/types';
import type { StructuredTimetableResult } from '../../services/geminiExtractionService';
import { ExtractionReviewBar } from './ExtractionReviewBar';
import { resolveGradeLevel } from '../../lib/curriculum/curriculumMatcher';

export interface PdfUploadViewProps {
  studentName: string;
  planTier?: 'free' | 'pro' | 'plus';
  pdfImportsCount?: number;
  initialAcademicLevel?: string;
  initialGradeLevel?: CurriculumGradeLevel;
  onApplyExtractedSchedule: (payload: {
    subjects: Subject[];
    classSlots: ClassSlot[];
    preferences: StudyPreferences;
    studySessions: StudySession[];
  }) => void;
  onCancel?: () => void;
  /** Ouvre la page des formules (Pro, Plus) */
  onViewPricing?: () => void;
}

const FORMAT_CONFIG: Record<ScheduleFormatType, { label: string; short: string; mobile: string; fileName: string; icon: React.ReactNode; placeholder: string; demoId: string }> = {
  lmd: {
    label: 'LMD (Université / Grandes Écoles)',
    short: 'Université',
    mobile: 'Université',
    fileName: 'Emploi_du_Temps_LMD.txt',
    icon: <GraduationCap className="w-4 h-4" />,
    demoId: 'pdf-lmd-entd2',
    placeholder: `JOUR: LUNDI\n- 07:30 - 10:00 : Algèbres 2 [1MTH3350] | Salle: Amphi A | Prof: Dr ENSEIGNANT A\n- 10:15 - 12:45 : Anglais [1LAN3350] | Salle: Salle 204 | Prof: M. ENSEIGNANT B\n- 14:30 - 17:00 : Dév Applications 1 [1INF3350] | Salle: Lab Info 1 | Prof: M. ENSEIGNANT C\n\nJOUR: MARDI\n- 07:30 - 10:00 : Finance [1MAN3350] | Salle: Amphi B | Prof: Dr ENSEIGNANT D`
  },
  tpcm: {
    label: 'BTS / Technique (CM · TD · TP)',
    short: 'Système BTS',
    mobile: 'BTS',
    fileName: 'Emploi_du_Temps_BTS.txt',
    icon: <Cpu className="w-4 h-4" />,
    demoId: 'pdf-cs-l3',
    placeholder: `JOUR: LUNDI\n- 08:00 - 10:00 : CM Électronique Analogique (Amphi 1)\n- 10:15 - 12:15 : TD Mathématiques Appliquées (Salle 302)\n- 14:00 - 17:00 : TP Informatique Industrielle (Labo Info 3)\n\nJOUR: MARDI\n- 08:00 - 10:00 : CM Physique des Matériaux (Amphi 2)\n- 10:15 - 12:15 : TD Systèmes Logiques (Salle 105)`
  },
  scolaire: {
    label: 'Scolaire (Lycée)',
    short: 'Lycée',
    mobile: 'Lycée',
    fileName: 'Emploi_du_Temps_Lycee.txt',
    icon: <School className="w-4 h-4" />,
    demoId: 'pdf-lycee-john-wesley',
    placeholder: `JOUR: LUNDI\n- 08:00 - 10:00 : Mathématiques\n- 10:15 - 12:00 : Physique-Chimie\n- 14:00 - 16:00 : Français\n\nJOUR: MARDI\n- 08:00 - 10:00 : Histoire-Géographie\n- 10:15 - 12:00 : Anglais\n- 14:00 - 16:00 : SVT`
  }
};

/** Onglets proposés : seulement les systèmes qui ont des cours (pas de BTS ; « tpcm » reste pour lire les anciens fichiers). */
const VISIBLE_FORMATS: ScheduleFormatType[] = ['lmd', 'scolaire'];

interface EditableSubject {
  id: string;
  name: string;
  color: string;
  coefficient: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  targetGrade: number;
  enabled: boolean;
}

export const PdfUploadView: React.FC<PdfUploadViewProps> = ({
  studentName,
  planTier = 'free',
  pdfImportsCount = 0,
  initialAcademicLevel,
  initialGradeLevel,
  onApplyExtractedSchedule,
  onCancel,
  onViewPricing,
}) => {
  // Navigation entre les 2 étapes fluides
  const [currentStep, setCurrentStep] = useState<'upload' | 'customize'>('upload');

  // Résolution initiale du niveau académique et du format
  const resolvedInitialGrade: CurriculumGradeLevel = useMemo(() => {
    if (initialGradeLevel) return initialGradeLevel;
    if (initialAcademicLevel) return resolveGradeLevel(initialAcademicLevel);
    return 'seconde_c';
  }, [initialGradeLevel, initialAcademicLevel]);

  const initialFormat: ScheduleFormatType = useMemo(() => {
    // Plus de BTS (aucun cours) : un ancien compte BTS arrive sur l'onglet Université et choisit une filière proposée.
    if (resolvedInitialGrade === 'superieur_lmd' || resolvedInitialGrade === 'superieur_bts' || isLmdTrackGrade(resolvedInitialGrade)) return 'lmd';
    return 'scolaire';
  }, [resolvedInitialGrade]);

  // Étape 1 : Importation, Catégorie & Classe/Filière
  const [selectedFormat, setSelectedFormat] = useState<ScheduleFormatType>(initialFormat);
  const [selectedGradeLevel, setSelectedGradeLevel] = useState<CurriculumGradeLevel>(resolvedInitialGrade);
  const [customFiliere, setCustomFiliere] = useState<string>(() => {
    const lmdProg = getLmdProgramByGrade(resolvedInitialGrade);
    if (lmdProg) return lmdProg.displayLabel;
    if (initialAcademicLevel && (resolvedInitialGrade === 'superieur_lmd' || resolvedInitialGrade === 'superieur_bts')) {
      return initialAcademicLevel;
    }
    return '';
  });
  const [selectedLmdLevel, setSelectedLmdLevel] = useState<string>(() => {
    const lmdProg = getLmdProgramByGrade(resolvedInitialGrade);
    return lmdProg ? lmdProg.levelFull : 'Licence 1 (L1)';
  });
  const [scheduleText, setScheduleText] = useState<string>('');
  // Résultat de la dernière lecture par l'IA : classes trouvées dans le document et points à vérifier
  const [extraction, setExtraction] = useState<StructuredTimetableResult | null>(null);
  const [activeExtractedClass, setActiveExtractedClass] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [apiKeyConfigured, setApiKeyConfigured] = useState<boolean>(() => hasGeminiApiKey());
  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);
  const [tempApiKey, setTempApiKey] = useState<string>('');
  /** Classe déjà connue du compte : la liste des classes reste fermée tant que l'élève ne touche pas « Changer » */
  const [showClasses, setShowClasses] = useState(!initialGradeLevel && !initialAcademicLevel);
  /** Formule gratuite : les 3 imports sont utilisés → on le dit et on montre les formules */
  const [importsUsed, setImportsUsed] = useState(false);

  // Étape 2 : matières et coefficients
  const [editableSubjects, setEditableSubjects] = useState<EditableSubject[]>([]);
  const [extractedSlots, setExtractedSlots] = useState<any[]>([]);
  const [selectedChronotype, setSelectedChronotype] = useState<Chronotype>('evening');

  // Hidden file inputs
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // Vider tout cache au montage
  useEffect(() => {
    try {
      sessionStorage.removeItem('konan_scan_cache');
      sessionStorage.removeItem('konan_extracted_text');
      localStorage.removeItem('konan_scan_cache');
      localStorage.removeItem('konan_ocr_cache');
      localStorage.removeItem('konan_draft_schedule');
    } catch {
      // Ignorer
    }
  }, []);

  // Détection en direct du nombre de cours valides
  const detectedSlotsCount = useMemo(() => {
    if (!scheduleText.trim()) return 0;
    try {
      const parsed = parseStructuredScheduleTruth(scheduleText, 'preview.txt', selectedFormat);
      return parsed.slots.length;
    } catch {
      return 0;
    }
  }, [scheduleText, selectedFormat]);

  // Changement de catégorie académique (Université LMD, Lycée) : synchronise la classe/filière
  const handleFormatChange = (newFormat: ScheduleFormatType) => {
    setSelectedFormat(newFormat);
    if (newFormat === 'scolaire') {
      if (selectedGradeLevel === 'superieur_bts' || selectedGradeLevel === 'superieur_lmd' || isLmdTrackGrade(selectedGradeLevel)) {
        setSelectedGradeLevel('seconde_c');
      }
    } else if (newFormat === 'lmd') {
      const currentProg = getLmdProgramByGrade(selectedGradeLevel) || LMD_PROGRAMS[0];
      if (currentProg) {
        setSelectedGradeLevel(currentProg.gradeLevel);
        setSelectedLmdLevel(currentProg.levelFull);
        setCustomFiliere(currentProg.displayLabel);
      } else {
        setSelectedGradeLevel('superieur_lmd');
      }
    }

    if (scheduleText.trim().length > 10) {
      try {
        const parsed = parseStructuredScheduleTruth(scheduleText, FORMAT_CONFIG[newFormat].fileName, newFormat);
        if (parsed.slots.length > 0) {
          const reformatted = formatExtractedScheduleToFormatText(parsed, newFormat);
          if (reformatted.trim().length > 10) {
            setScheduleText(reformatted);
          }
        }
      } catch {
        // Garder le texte tel quel si non parsable
      }
    }
  };

  // Enregistrer une clé API Gemini personnalisée
  const handleSaveCustomKey = () => {
    if (tempApiKey.trim()) {
      setCustomGeminiApiKey(tempApiKey.trim());
      setApiKeyConfigured(true);
      setShowKeyModal(false);
      setError(null);
    }
  };

  // Réinitialiser tout à zéro
  const handleReset = () => {
    setSelectedFile(null);
    setScheduleText('');
    setError(null);
    setIsAnalyzing(false);
    setCurrentStep('upload');
    setEditableSubjects([]);
    setExtractedSlots([]);
    if (pdfInputRef.current) pdfInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    if (galleryInputRef.current) galleryInputRef.current.value = '';
  };

  // Texte affiché dans l'éditeur : remis au format de la catégorie choisie (LMD, BTS, Lycée)
  const toEditorText = (raw: string, fileName: string): string => {
    const parsed = parseStructuredScheduleTruth(raw.trim(), fileName, selectedFormat);
    return parsed.slots.length > 0 ? formatExtractedScheduleToFormatText(parsed, selectedFormat) || raw.trim() : raw.trim();
  };

  // Traitement direct du fichier uploadé
  const handleFileSelected = async (file: File) => {
    // 1. Validation de sécurité & intégrité : taille maximale 15 Mo
    const MAX_FILE_SIZE = 15 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      setError("Ce fichier est trop lourd (15 Mo au maximum). Envoie un PDF ou une photo plus légère.");
      return;
    }

    // 2. Validation stricte du type MIME et de l'extension
    const fileNameLower = (file.name || '').toLowerCase();
    const isPdf = file.type === 'application/pdf' || fileNameLower.endsWith('.pdf');
    const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp|heic|heif|bmp)$/i.test(fileNameLower);

    if (!isPdf && !isImage) {
      setError("KONAN ne lit pas ce type de fichier. Envoie un PDF ou une photo (PNG, JPG, WEBP).");
      return;
    }

    // Barrière de niveau : Formule GRATUITE limitée à 3 générations/imports via PDF
    if (planTier === 'free' && (pdfImportsCount || 0) >= 3) {
      setImportsUsed(true);
      return;
    }

    setError(null);
    setSelectedFile(file);
    setExtraction(null);
    setActiveExtractedClass('');
    setIsAnalyzing(true);
    let limitMessage = '';

    try {
      const mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');
      const base64 = await convertFileToBase64(file);

      // Lecture structurée par l'IA (LMD, BTS, Lycée) ; la classe de l'élève aide à choisir la bonne grille
      const classHint = GRADE_LEVELS.find(g => g.id === selectedGradeLevel)?.badge || '';
      const extracted = await extraireEmploiDuTempsDetaille(base64, mimeType, selectedFormat, classHint);
      const aiResult = extracted.text;

      if (aiResult && aiResult.trim().length > 10) {
        setExtraction(extracted);
        setActiveExtractedClass(extracted.chosenClass);
        setScheduleText(toEditorText(aiResult, file.name));
        setIsAnalyzing(false);
        return;
      }
    } catch (aiErr: any) {
      console.warn('[KONAN] Notice extraction IA directe :', aiErr?.message || aiErr);
      if (aiErr?.limitReached) limitMessage = aiErr.message;
    }

    // Moteur d'extraction vectoriel / OCR local (PDF & Image) catégorisé selon selectedFormat
    try {
      const localExtracted = await parseTimetableDocument(file, undefined, selectedFormat);
      const localText = formatExtractedScheduleToFormatText(localExtracted, selectedFormat);
      if (localText && localText.trim().length > 10 && localExtracted.slots.length > 0) {
        setScheduleText(localText.trim());
        setIsAnalyzing(false);
        return;
      }
    } catch (localErr) {
      console.warn('[KONAN] Notice extraction locale :', localErr);
    }

    setIsAnalyzing(false);
    if (!hasGeminiApiKey()) {
      setError("Clé API Gemini non configurée et aucun créneau détecté localement. Cliquez sur 'Configurer la clé' ou collez votre emploi du temps ci-dessous.");
    } else {
      // Limite de lectures atteinte : une photo plus nette n'y changerait rien
      setError(limitMessage || "KONAN n’a trouvé aucun cours dans ce fichier. Essaie avec une photo plus nette, ou écris tes cours dans la case plus bas.");
    }
  };

  // Charger un exemple officiel certifié
  const handleLoadDemo = (templateId: string, format: ScheduleFormatType) => {
    setSelectedFormat(format);
    setSelectedFile(null);
    setError(null);
    try {
      const demo = loadDemoPdfTemplate(templateId);
      const formattedText = formatExtractedScheduleToFormatText(demo, format);
      setScheduleText(formattedText || FORMAT_CONFIG[format].placeholder);
    } catch {
      setScheduleText(FORMAT_CONFIG[format].placeholder);
    }
  };

  // Copier le texte extrait
  const handleCopy = () => {
    if (!scheduleText) return;
    navigator.clipboard.writeText(scheduleText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Télécharger le fichier texte structuré (.txt)
  const handleDownloadTxt = () => {
    if (!scheduleText.trim()) return;
    const blob = new Blob([scheduleText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = FORMAT_CONFIG[selectedFormat].fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Passer à l'étape 2 de personnalisation
  const handleProceedToCustomization = () => {
    if (!scheduleText.trim()) {
      setError("Envoie un fichier ou écris ton emploi du temps.");
      return;
    }

    setError(null);

    try {
      const parsed = parseStructuredScheduleTruth(
        scheduleText,
        selectedFile?.name || FORMAT_CONFIG[selectedFormat].fileName,
        selectedFormat
      );

      if (!parsed.slots || parsed.slots.length === 0) {
        setError("Aucun cours trouvé. Écris chaque cours comme ceci : - 08:00 - 10:00 : Mathématiques");
        return;
      }

      const harmonizedSlots = harmonizeAndDeduplicateSlots(parsed.slots);
      setExtractedSlots(harmonizedSlots);

      // Conserver toutes les matières réelles extraites de l'emploi du temps
      const subjectsMap: EditableSubject[] = parsed.subjects.map(sub => ({
        id: sub.id,
        name: sub.name,
        color: sub.color || '#3b82f6',
        coefficient: sub.coefficient || 2,
        difficulty: sub.difficulty || 3,
        targetGrade: sub.targetGrade || 14,
        enabled: true,
      }));

      setEditableSubjects(subjectsMap);

      setCurrentStep('customize');
    } catch (err: any) {
      console.error("[KONAN] Erreur parsing emploi du temps :", err);
      setError("KONAN n’arrive pas à lire ce texte. Commence chaque jour par « JOUR: LUNDI » et chaque cours par « - 08:00 - 10:00 : Matière ».");
    }
  };

  // Modification du coefficient d'une matière
  const handleUpdateCoeff = (subjectId: string, delta: number) => {
    setEditableSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      const nextCoeff = Math.max(1, Math.min(10, s.coefficient + delta));
      return { ...s, coefficient: nextCoeff };
    }));
  };

  // Modification du nom d'une matière
  const handleUpdateName = (subjectId: string, newName: string) => {
    setEditableSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      return { ...s, name: newName };
    }));
  };

  // Modification de la note visée
  const handleUpdateTargetGrade = (subjectId: string, grade: number) => {
    setEditableSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      return { ...s, targetGrade: grade };
    }));
  };

  // Activer / Désactiver une matière
  const handleToggleSubject = (subjectId: string) => {
    setEditableSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      return { ...s, enabled: !s.enabled };
    }));
  };

  // Calcul du libellé officiel de la classe ou filière
  const getAcademicTrackLabel = (): string => {
    if (selectedFormat === 'scolaire') {
      const match = GRADE_LEVELS.find(g => g.id === selectedGradeLevel);
      return match ? match.label : 'Seconde C (Scientifique)';
    }
    if (selectedFormat === 'lmd') {
      const prefix = selectedLmdLevel ? `${selectedLmdLevel} - ` : '';
      return customFiliere.trim() ? `${prefix}${customFiliere.trim()}` : `${prefix}Licence Universitaire (LMD)`;
    }
    return 'Enseignement Supérieur';
  };

  // Génération finale du planning d'étude
  const handleFinalSubmit = () => {
    const activeSubjects = editableSubjects.filter(s => s.enabled);
    if (activeSubjects.length === 0) {
      setError("Garde au moins une matière.");
      return;
    }

    try {
      const academicTrackLabel = getAcademicTrackLabel();
      // Reconstituer l'objet ExtractedPdfSchedule avec les matières et coefficients modifiés
      const finalSchedule = {
        fileName: selectedFile?.name || FORMAT_CONFIG[selectedFormat].fileName,
        fileSize: selectedFile?.size || 1024,
        academicTrack: academicTrackLabel,
        gradeLevel: selectedGradeLevel,
        detectedConfidence: 95,
        subjects: activeSubjects.map(s => ({
          id: s.id,
          name: s.name.trim() || 'Matière',
          color: s.color,
          coefficient: s.coefficient,
          difficulty: s.difficulty,
          targetGrade: s.targetGrade,
        })),
        slots: extractedSlots
          .map(slot => {
            const matchingSub = activeSubjects.find(sub => 
              sub.id === slot.subjectId || 
              sub.name.toLowerCase().trim() === (slot.subjectName || '').toLowerCase().trim()
            );
            if (!matchingSub) return null;
            return {
              ...slot,
              subjectId: matchingSub.id,
              subjectName: matchingSub.name,
            };
          })
          .filter((s): s is NonNullable<typeof s> => s !== null),
        totalWeeklyClassHours: Math.round(extractedSlots.length * 2),
        recommendedStudyHours: Math.round(activeSubjects.length * 3),
        summaryNote: 'Emploi du temps importé',
      };

      const finalPayload = buildStateFromExtractedSchedule(
        finalSchedule,
        studentName,
        selectedChronotype,
        // Plus de choix de méthode ici : même valeur que l'accueil, l'appli règle le rythme toute seule
        'pomodoro',
        ['pomodoro'],
        planTier
      );

      finalPayload.preferences.gradeLevel = selectedGradeLevel;
      finalPayload.preferences.academicLevel = academicTrackLabel;

      onApplyExtractedSchedule(finalPayload);
    } catch (err: any) {
      console.error("[KONAN] Erreur génération finale :", err);
      setError("Ton emploi du temps n’a pas pu être enregistré. Vérifie tes cours et réessaie.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 px-3 sm:px-4 relative">
      {/* Ambient diffuse background glow */}
      
      {/* Hidden File Inputs */}
      <input 
        type="file" 
        ref={pdfInputRef} 
        accept=".pdf,application/pdf" 
        onChange={(e) => e.target.files?.[0] && handleFileSelected(e.target.files[0])} 
        className="hidden" 
      />
      <input 
        type="file" 
        ref={cameraInputRef} 
        accept="image/*" 
        capture="environment" 
        onChange={(e) => e.target.files?.[0] && handleFileSelected(e.target.files[0])} 
        className="hidden" 
      />
      <input 
        type="file" 
        ref={galleryInputRef} 
        accept="image/*,.png,.jpg,.jpeg,.webp" 
        onChange={(e) => e.target.files?.[0] && handleFileSelected(e.target.files[0])} 
        className="hidden" 
      />

      {/* MODAL / NOTICE CLÉ API GEMINI */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Key className="w-4 h-4 text-amber-400" />
                <span>Activer la Clé Gemini (Gratuit)</span>
              </h3>
              <button onClick={() => setShowKeyModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Collez votre clé API Google Gemini pour activer l'analyse de vos images et PDF.
            </p>
            <input
              type="password"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-blue-400"
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setShowKeyModal(false)}>
                Annuler
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveCustomKey} disabled={!tempApiKey.trim()}>
                Enregistrer & Activer
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <div className="flex items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4 relative z-10">
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          {currentStep === 'customize' ? (
            <button
              onClick={() => setCurrentStep('upload')}
              className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-xs active:scale-95"
              title="Retour à l'étape 1"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : onCancel ? (
            <button
              onClick={onCancel}
              className="w-10 h-10 rounded-full backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-xs active:scale-95"
              title="Retour au tableau de bord"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : null}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                {currentStep === 'upload' 
                  ? "Mon emploi du temps" 
                  : "Mes matières"}
              </h1>
              <span className="bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 border dark:border-blue-400/30 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap">
                {currentStep === 'upload' ? 'Étape 1/2' : 'Étape 2/2'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {currentStep === 'upload'
                ? "Envoie une photo ou un PDF : KONAN lit tes cours."
                : "Vérifie tes matières et leurs coefficients."}
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all cursor-pointer active:scale-95 shrink-0 whitespace-nowrap mt-1 sm:mt-0"
          title="Tout effacer et recommencer"
        >
          <span>Effacer</span>
          <RotateCcw className="w-3.5 h-3.5 text-slate-400 transition-transform hover:-rotate-180" />
        </button>
      </div>

      {importsUsed && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-400/25 dark:bg-blue-500/10" role="alert">
          <p className="m-0 text-[15px] font-bold text-slate-900 dark:text-white">Tes 3 imports gratuits sont utilisés.</p>
          <p className="m-0 mt-1 text-[13.5px] leading-snug text-slate-700 dark:text-slate-300">
            Tu peux encore écrire ou coller ton emploi du temps dans la case plus bas : c’est gratuit. Avec KONAN Pro, tu peux en importer jusqu’à 8 par jour.
          </p>
          {onViewPricing && (
            <button type="button" onClick={onViewPricing} className="k-btn mt-3 !min-h-[46px] !text-[15px]">Voir les formules</button>
          )}
        </div>
      )}

      {/* ERROR ALERT */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-800 dark:text-rose-300 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button 
            onClick={() => setError(null)} 
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* =========================================================================
          ÉTAPE 1 : IMPORTATION DOCUMENT & TEXTE
          ========================================================================= */}
      {currentStep === 'upload' && (
        <div className="space-y-6">
          {/* NOTICE CLÉ API (SI NON DÉTECTÉE) */}
          {!apiKeyConfigured && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 text-xs flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Key className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">
                  <strong>Clé Gemini non configurée :</strong> Pour activer l'analyse sur ce lien Vercel, configurez votre clé.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowKeyModal(true)}
                className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
              >
                Configurer la clé
              </button>
            </div>
          )}

          {!showClasses && (
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 k-keep-white bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
              <GraduationCap className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-300" />
              <p className="m-0 min-w-0 flex-1 text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{getAcademicTrackLabel()}</p>
              <button type="button" onClick={() => setShowClasses(true)} className="min-h-11 shrink-0 cursor-pointer px-1 text-[14.5px] font-bold text-blue-700 dark:text-blue-300">Changer</button>
            </div>
          )}

          {/* SECTION: NIVEAU D'ÉTUDE */}
          {showClasses && <>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300">
              Tu es au lycée ou à l’université ?
            </label>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 p-1 rounded-xl bg-slate-900/80 border border-slate-800">
              {VISIBLE_FORMATS.map((fmt) => {
                const config = FORMAT_CONFIG[fmt];
                const isSelected = selectedFormat === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    title={config.short}
                    aria-label={config.short}
                    onClick={() => handleFormatChange(fmt)}
                    className={`py-2 px-1.5 sm:px-3 min-w-0 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                      isSelected 
                        ? 'bg-blue-600 text-white shadow-sm font-semibold' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="shrink-0">{config.icon}</span>
                    <span className="sm:hidden whitespace-nowrap">{config.mobile}</span>
                    <span className="hidden sm:inline whitespace-nowrap">{config.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          
          {/* SECTION: CONFIGURATION DE LA CLASSE OU FILIÈRE (Isolation stricte des cours) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-700 shrink-0 dark:text-blue-300" />
                  <span>
                    {selectedFormat === 'scolaire'
                      ? 'Ta classe'
                      : 'Ta filière et ton niveau'}
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {selectedFormat === 'scolaire'
                    ? 'Choisis ta classe exacte : tu recevras seulement ses cours.'
                    : 'Choisis ta filière et ton niveau.'}
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-400/20 text-blue-800 dark:text-blue-300 border border-blue-400/30 shrink-0 self-start sm:self-auto">
                {selectedFormat === 'scolaire' 
                  ? (GRADE_LEVELS.find(g => g.id === selectedGradeLevel)?.badge || 'Classe')
                  : (selectedLmdLevel || 'LMD')}
              </span>
            </div>

            {/* SYSTÈME SCOLAIRE : SÉLECTION STRICTE DE LA CLASSE (Lycée Scientifique, Lycée Littéraire ; pas de collège : aucun cours) */}
            {selectedFormat === 'scolaire' && (
              <div className="space-y-4">
                {/* 1. Lycée - Séries Scientifiques */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>Séries scientifiques</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {[
                      { id: 'seconde_c', label: 'Seconde C', badge: '2nde C', desc: 'Sciences pures — Maths (5h/sem), PC, SVT' },
                      { id: 'premiere_d', label: 'Première D', badge: '1ère D', desc: 'Sciences Expérimentales — SVT, PC & Maths' },
                      { id: 'premiere_c', label: 'Première C', badge: '1ère C', desc: 'Sciences Exactes — Maths approfondies & PC' },
                      { id: 'terminale_d', label: 'Terminale D', badge: 'Tle D', desc: 'Bac D — SVT, Maths & Sciences Physiques' },
                      { id: 'terminale_c', label: 'Terminale C', badge: 'Tle C', desc: 'Bac C — Maths pures (8h/sem) & PC' },
                    ].map(lvl => {
                      const isSelected = selectedGradeLevel === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundFX.playCheckmarkPop();
                            setSelectedGradeLevel(lvl.id as CurriculumGradeLevel);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                            isSelected
                              ? 'bg-blue-50 dark:bg-slate-950/60 border-blue-400 text-slate-900 dark:text-white shadow-sm ring-1 ring-blue-400/50'
                              : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:border-blue-400/40 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-blue-400/15 text-blue-800 dark:bg-blue-400/20 dark:text-blue-300">
                                {lvl.badge}
                              </span>
                              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{lvl.label}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{lvl.desc}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-blue-400 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-600'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Lycée - Séries Littéraires */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5 mb-2">
                    <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>Séries littéraires</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {[
                      { id: 'seconde_a', label: 'Seconde A', badge: '2de A', desc: 'Tronc commun littéraire général' },
                      { id: 'premiere_a1', label: 'Première A1', badge: '1re A1', desc: 'Littéraire avec Maths approfondies' },
                      { id: 'premiere_a2', label: 'Première A2', badge: '1re A2', desc: 'Littéraire classique' },
                      { id: 'terminale_a1', label: 'Terminale A1', badge: 'Tle A1', desc: 'Bac A1 — Primitives & Calcul intégral' },
                      { id: 'terminale_a2', label: 'Terminale A2', badge: 'Tle A2', desc: 'Bac A2 — Littéraire pure (sans intégrales)' },
                    ].map(lvl => {
                      const isSelected = selectedGradeLevel === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundFX.playCheckmarkPop();
                            setSelectedGradeLevel(lvl.id as CurriculumGradeLevel);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                            isSelected
                              ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-slate-900 dark:text-white shadow-sm ring-1 ring-purple-500/50'
                              : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:border-purple-500/40 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                                {lvl.badge}
                              </span>
                              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{lvl.label}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{lvl.desc}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-purple-500 bg-purple-500 text-white' : 'border-slate-300 dark:border-slate-600'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* SYSTÈME LMD : NIVEAU & UNIVERSITÉ */}
            {selectedFormat === 'lmd' && (
              <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block dark:text-blue-300">
                  Filières disponibles
                </label>
                <div className="space-y-2.5">
                  {LMD_TRACKS.map((track) => (
                    <div
                      key={track.id}
                      className="p-3 rounded-xl bg-slate-900/70 border border-slate-700/80 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-blue-400/20 text-blue-800 dark:text-blue-300 text-[10px] font-black uppercase">
                          {track.code}
                        </span>
                        <span className="text-xs font-extrabold text-white">
                          {track.name}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {track.levels.map((lvl) => {
                          const isSelected = selectedGradeLevel === lvl.gradeLevel;
                          const label = `${track.code} — ${lvl.fullLabel}`;
                          return (
                            <button
                              key={lvl.gradeLevel}
                              type="button"
                              onClick={() => {
                                soundFX.playCheckmarkPop();
                                setSelectedGradeLevel(lvl.gradeLevel);
                                setSelectedLmdLevel(lvl.fullLabel);
                                setCustomFiliere(label);
                              }}
                              className={`py-1.5 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-sm'
                                  : 'bg-slate-800/70 text-slate-200 hover:bg-slate-800 border border-slate-700/70'
                              }`}
                            >
                              <span>{lvl.fullLabel}</span>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                                isSelected ? 'bg-white/20 text-white' : 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                              }`}>
                                {lvl.subjectIds.length} matières
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          </>}

          {/* SECTION: SOURCE DU DOCUMENT */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-slate-300">
              Envoie ton emploi du temps
            </label>
            
            <div 
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleFileSelected(file);
              }}
              className={`grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl border-2 border-dashed transition-all ${
                isDragOver 
                  ? 'border-blue-400 bg-blue-50 dark:bg-slate-950/20' 
                  : 'border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              {/* PDF */}
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => pdfInputRef.current?.click()}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400/50 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-all cursor-pointer group text-left disabled:opacity-50 shadow-xs"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-400/10 dark:border-blue-400/20 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">Document PDF</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">Choisir ou glisser</span>
                </div>
              </button>

              {/* Prendre Photo */}
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => cameraInputRef.current?.click()}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-all cursor-pointer group text-left disabled:opacity-50 shadow-xs"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">Prendre une photo</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">Appareil photo</span>
                </div>
              </button>

              {/* Galerie */}
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => galleryInputRef.current?.click()}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 hover:bg-slate-50 dark:hover:border-slate-700 dark:hover:bg-slate-800 flex items-center gap-3 transition-all cursor-pointer group text-left disabled:opacity-50 shadow-xs"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">Mes photos</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">PNG, JPG, WEBP</span>
                </div>
              </button>
            </div>

            {/* Fichier en cours d'analyse */}
            {selectedFile && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <UploadCloud className="w-4 h-4 text-blue-700 shrink-0 dark:text-blue-300" />
                  <span className="text-slate-800 dark:text-slate-200 font-medium truncate">{selectedFile.name}</span>
                  <span className="text-slate-500 text-[11px] shrink-0">({Math.round(selectedFile.size / 1024)} Ko)</span>
                </div>
                {isAnalyzing ? (
                  <div className="flex items-center gap-2 text-blue-700 text-xs font-semibold shrink-0 dark:text-blue-300">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>KONAN lit ton document…{selectedFormat === 'lmd' ? ' En général, moins d’une minute.' : ''}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="text-slate-400 hover:text-white cursor-pointer p-1"
                    title="Retirer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* EXEMPLES PRÉDÉFINIS */}
          <div className="flex items-center gap-2 flex-wrap text-xs text-slate-400">
            <span className="text-[11px] font-medium text-slate-500">Voir un exemple :</span>
            <button
              type="button"
              onClick={() => handleLoadDemo('pdf-lmd-entd2', 'lmd')}
              className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer text-[11px]"
            >
              Université (LMD)
            </button>
            <button
              type="button"
              onClick={() => handleLoadDemo('pdf-lycee-john-wesley', 'scolaire')}
              className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer text-[11px]"
            >
              Terminale (Lycée)
            </button>
          </div>

          {/* ÉDITEUR FICHIER TEXTE STRUCTURÉ */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <span>Tes cours (tu peux corriger ici)</span>
                {detectedSlotsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                     {detectedSlotsCount} cours détecté{detectedSlotsCount > 1 ? 's' : ''}
                  </span>
                )}
              </label>

              {scheduleText && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{isCopied ? 'Copié !' : 'Copier'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-blue-400/15 hover:bg-blue-400/25 border border-blue-400/30 text-blue-800 dark:text-blue-300 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors font-semibold"
                  >
                    <Download className="w-3 h-3" />
                    <span>Télécharger .txt</span>
                  </button>
                </div>
              )}
            </div>

            <div className="mb-3">
              <ExtractionReviewBar
                result={extraction}
                activeClass={activeExtractedClass}
                onSelectClass={(name, text) => {
                  soundFX.playCheckmarkPop();
                  setActiveExtractedClass(name);
                  setScheduleText(toEditorText(text, selectedFile?.name || 'edt.txt'));
                }}
              />
            </div>

            <textarea
              value={scheduleText}
              onChange={(e) => setScheduleText(e.target.value)}
              disabled={isAnalyzing}
              rows={10}
              placeholder={FORMAT_CONFIG[selectedFormat].placeholder}
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-blue-400 rounded-xl p-3.5 sm:p-4 text-xs sm:text-sm font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-400/30 leading-relaxed transition-all resize-y disabled:opacity-50"
            />
          </div>

          {/* BOUTON PASSER À L'ÉTAPE 2 */}
          <div className="pt-2">
            <Button
              onClick={handleProceedToCustomization}
              disabled={isAnalyzing || !scheduleText.trim() || detectedSlotsCount === 0}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1.5 group-active:translate-x-2" />}
              className="group w-full py-3.5 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-400/25 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98] hover:shadow-blue-400/40"
            >
              <span>Continuer ({detectedSlotsCount} cours trouvés)</span>
            </Button>
          </div>
        </div>
      )}

      {/* =========================================================================
          ÉTAPE 2 : MATIÈRES ET COEFFICIENTS
          ========================================================================= */}
      {currentStep === 'customize' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
          
          {/* 1. LISTE DES MATIÈRES & COEFFICIENTS */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                <span>Tes matières</span>
              </h2>
              <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 shrink-0">
                {editableSubjects.filter(s => s.enabled).length} / {editableSubjects.length} gardées
              </span>
            </div>
            <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-[1.4]">
              Mets le bon coefficient : une matière à gros coefficient revient plus souvent dans tes révisions.
            </p>

            <div className="space-y-3">
              {editableSubjects.map((subject) => (
                <div
                  key={subject.id}
                  className={`p-4 rounded-xl border space-y-3 transition-all ${
                    subject.enabled
                      ? 'bg-white border-slate-200 hover:border-slate-300 dark:bg-[#131B2E]/50 dark:border-white/5 dark:hover:border-white/10 shadow-xs'
                      : 'bg-slate-50 border-slate-200 dark:bg-[#131B2E]/20 dark:border-white/5 opacity-60'
                  }`}
                >
                  {/* Ligne supérieure : Checkbox + point de couleur + Nom de la matière */}
                  <div className="flex items-center gap-2.5 sm:gap-3 w-full min-w-0">
                    <input
                      type="checkbox"
                      checked={subject.enabled}
                      onChange={() => handleToggleSubject(subject.id)}
                      className="w-4 h-4 rounded text-blue-700 focus:ring-blue-400 bg-white border-slate-300 dark:bg-white/5 dark:border-white/20 shrink-0 cursor-pointer dark:text-blue-300"
                      title={subject.enabled ? "Désactiver cette matière" : "Activer cette matière"}
                    />
                    <div 
                      className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                      style={{ backgroundColor: subject.color }}
                    />
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => handleUpdateName(subject.id, e.target.value)}
                      className="bg-transparent border-b border-transparent hover:border-slate-300 dark:hover:border-white/20 focus:border-blue-400 focus:bg-slate-50 dark:focus:bg-white/5 px-1 py-0.5 rounded text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none flex-1 min-w-0 transition-colors break-words"
                      placeholder="Nom de la matière"
                    />
                  </div>

                  {/* Note visée à gauche, coefficient à droite */}
                  <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2.5">
                    <label className="block">
                      <span className="mb-1 block text-[13px] font-semibold text-slate-600 dark:text-slate-400">Note visée</span>
                      <span className="relative inline-flex items-center">
                        <select
                          value={subject.targetGrade}
                          onChange={(e) => handleUpdateTargetGrade(subject.id, Number(e.target.value))}
                          className="h-10 cursor-pointer appearance-none rounded-xl border border-slate-300 k-keep-white bg-white pl-3 pr-8 text-[15px] font-bold text-slate-900 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-slate-900 dark:text-white"
                        >
                          {[10, 12, 14, 16, 18].map((n) => <option key={n} value={n}>{n}/20</option>)}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-500 dark:text-slate-400" />
                      </span>
                    </label>
                    <div>
                      <span className="mb-1 block text-[13px] font-semibold text-slate-600 dark:text-slate-400">Coefficient</span>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => handleUpdateCoeff(subject.id, -1)} disabled={subject.coefficient <= 1} aria-label={`Diminuer le coefficient : ${subject.name}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300 k-keep-white bg-white text-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-9 text-center text-[17px] font-bold tabular-nums text-slate-900 dark:text-white">{subject.coefficient}</span>
                        <button type="button" onClick={() => handleUpdateCoeff(subject.id, 1)} disabled={subject.coefficient >= 10} aria-label={`Augmenter le coefficient : ${subject.name}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300 k-keep-white bg-white text-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. MOMENT PRÉFÉRÉ (CHRONOTYPE) */}
          <div className="space-y-2.5 pt-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              <span>Quand préfères-tu réviser ?</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {[
                { 
                  id: 'morning' as Chronotype, 
                  label: 'Matin (07h - 12h)',
                  icon: Sun,
                  iconClass: 'text-amber-400'
                },
                { 
                  id: 'afternoon' as Chronotype, 
                  label: 'Après-midi (13h - 17h)',
                  icon: Flame,
                  iconClass: 'text-orange-400'
                },
                { 
                  id: 'evening' as Chronotype, 
                  label: 'Soir (18h - 22h)',
                  icon: Sunset,
                  iconClass: 'text-blue-700 dark:text-blue-300'
                },
                { 
                  id: 'night' as Chronotype, 
                  label: 'Nuit (22h - 02h)',
                  icon: Moon,
                  iconClass: 'text-blue-600 dark:text-blue-400'
                },
              ].map((c) => {
                const Icon = c.icon;
                const isSelected = selectedChronotype === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedChronotype(c.id);
                      soundFX.playCheckmarkPop();
                    }}
                    className={`group p-3 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer text-center flex items-center justify-center gap-2 active:scale-95 ${
                      isSelected
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/25 ring-2 ring-blue-400/35 font-bold scale-[1.01]'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 dark:bg-transparent dark:border-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 dark:hover:border-white/10'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isSelected ? 'text-white scale-110 drop-shadow-[0_0_6px_rgba(255,255,255,0.6)]' : c.iconClass
                    }`} />
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. BOUTONS DU BAS */}
          <div className="pt-6 pb-28 sm:pb-32 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playSuccessChime();
                handleFinalSubmit();
              }}
              className="k-btn"
            >
              <Calendar className="w-5 h-5 text-white shrink-0" />
              <span>Enregistrer mon emploi du temps</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playCheckmarkPop();
                setCurrentStep('upload');
              }}
              className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white py-2.5 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour au document</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
