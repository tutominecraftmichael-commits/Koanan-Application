/**
 * SUJET D'ÉPREUVE (interro 1 h, devoir 2 h, examen 4 h) — FICHE AU FORMAT OFFICIEL, AVEC LE LOGO DE KONAN
 * 1. KONAN rédige un sujet complet sur les chapitres du devoir (modèle officiel de la matière, sur 20),
 *    puis dit « J'ai fini ! » ; le sujet reste face cachée jusqu'à « Faire le devoir » ;
 * 2. l'élève compose sur sa feuille de copie en lisant la fiche (ExamPaper : feuille blanche, ni copie, ni
 *    impression, filigrane à son nom) ; le chrono reste en haut de l'écran, partout dans KONAN (il peut rendre avant) ;
 * 3. il photographie sa copie : KONAN la corrige avec le barème et donne la note sur 20 (« Je… ») ;
 * 4. il valide sa séance.
 * Le sujet, l'heure de début et la correction sont gardés sur le téléphone : si l'élève quitte, il reprend.
 * Les photos ne sont gardées nulle part : envoyées une fois pour la correction, puis oubliées.
 */
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Clock, FileText, Trash2, ChevronDown, ChevronUp, Check, X, Minus, AlertTriangle, Target, PenLine, MessageCircle } from 'lucide-react';
import { studyGoalInfo } from '../../lib/studyGoals';
import type { StudySession } from '../../types';
import type { CurriculumGradeLevel, StemSubjectId } from '../../lib/curriculum/types';
import { GRADE_LEVELS } from '../../lib/curriculum/types';
import { canonicalGradeLevel, studentClassLabel } from '../../lib/curriculum/curriculumMatcher';
import { PlainTextContext, SujetText } from './sujetText';
import { KonanPlush, type PlushMood } from '../../components/common/KonanPlush';
import type { TutorContext } from '../../services/tutorApi';
import { HelpCircle } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { getStudentCountry } from '../../lib/curriculum/subjectVisibility';
import { afterShine } from '../../lib/shineClick';
import { soundFX } from '../../lib/audioEffects';
import { LITERARY_EXAM_SUBJECTS } from '../../lib/exam/examPrepRules';
import { type ChartKind } from './SujetChart';
import { ExamPaper, ExamTimerPill, SujetReady } from './ExamPaper';
import { deLabel } from '../../lib/frenchText';
import { writeRunningExam, type RunningExam } from './runningExam';

export interface ExamSujetViewProps {
  userId: string;
  session: StudySession;
  subjectName: string;
  stemSubjectId: StemSubjectId;
  gradeLevel: CurriculumGradeLevel;
  onExit: () => void;
  /** noXp : copie rendue hors temps (plus de 2 h + 15 min) → séance validée sans XP. */
  onComplete: (sessionId: string, opts?: { noXp?: boolean }) => void;
  /** « Je ne comprends pas » sur une question ratée : KONAN explique cette erreur dans la discussion. */
  onNotUnderstood?: (context: TutorContext) => void;
  /** Type d'épreuve (devoir noté dans l'EDT) : interro 1 h, devoir 2 h, examen 4 h. */
  kind?: ExamKind;
  /** Nom de l'élève, écrit sur la fiche et en filigrane. */
  studentName?: string;
  /** Ce qu'il faut pour rouvrir l'épreuve depuis la pastille du chrono (gardé tant que l'épreuve court). */
  resumePayload?: unknown;
}

export type ExamKind = 'interro' | 'devoir' | 'examen';
export const EXAM_KIND_INFO: Record<ExamKind, { sec: number; label: string; paper: string }> = {
  interro: { sec: 60 * 60, label: '1 h', paper: 'Interrogation écrite' },
  devoir: { sec: 2 * 60 * 60, label: '2 h', paper: 'Devoir blanc' },
  examen: { sec: 4 * 60 * 60, label: '4 h', paper: 'Examen blanc' },
};

interface SujetQuestion { numero: string; texte: string; points: number }
type SujetTable = { colonnes: string[]; lignes: string[][] };
/** Document numéroté (texte ou tableau de valeurs), affiché dans son cadre. */
interface SujetDocument { id: string; titre: string; texte: string; tableau: SujetTable | null; graphique?: ChartKind | null }
interface SujetExercice {
  numero: number;
  points: number;
  nature?: string;
  consigne: string;
  contexte: string;
  /** Sujets rédigés depuis le 2026-11-17 : documents fournis (jamais de document cité mais invisible). */
  documents?: SujetDocument[];
  donnees: string;
  tableau: SujetTable | null;
  questions: SujetQuestion[];
  grille?: { critere: string; indicateurs: string; points: number }[];
  /** Texte à lignes numérotées (Français, commentaire de document en Histoire-Géo). */
  texteNumerote?: boolean;
  /** Exercice où l'élève traite un seul des sujets proposés. */
  auChoix?: boolean;
}
export interface Sujet {
  titre: string;
  matiere: string;
  duree: string;
  /** Type d'épreuve (sujets depuis le 2026-12-15) ; absent = devoir de 2 h. */
  kind?: ExamKind;
  source?: string;
  exercices: SujetExercice[];
  corrige: { exercice: number; question: string; reponse: string; etapes?: string[]; resultat?: string; points: number }[];
  /** Relu par un deuxième passage de l'IA avant l'élève (sujets depuis le 2026-11-23). */
  relecture?: { relu: boolean; corrigees: number; restantes: number };
}
type QuestionStatut = 'juste' | 'partiel' | 'faux' | 'absent';
interface CorrectionQuestion {
  numero: string;
  obtenu: number;
  sur: number | null;
  statut: QuestionStatut;
  copie: string;
  attendu: string;
  erreur: string;
}
export interface Correction {
  lisible: boolean;
  note: number | null;
  exercices: {
    numero: number;
    obtenu: number;
    sur: number;
    commentaire: string;
    questions?: CorrectionQuestion[];
    grille?: { critere: string; obtenu: number; sur: number }[];
  }[];
  appreciation: string;
  /** Clarté du raisonnement et présentation de la copie (corrections depuis le 2026-12-15). */
  presentation?: string;
  conseils: string[];
  pointsForts?: string[];
  aRevoir?: { notion: string; pourquoi: string }[];
  /** KONAN Plus : ce qu'il faut corriger en priorité pour atteindre l'objectif, et l'objectif lui-même */
  versObjectif?: string;
  objectif?: string;
}
/** Temps mis, d'après le chrono du serveur (ou du téléphone s'il était hors ligne au départ). */
interface ExamTiming { startedAt: number; endsAt: number; submittedAt: number; elapsedMinutes: number; lateMinutes: number }
interface Saved {
  sujet: Sujet;
  chapterTitles: string[];
  startedAt?: number;
  correction?: Correction;
  timing?: ExamTiming;
  /** Alertes déjà données (« m30 », « m5 », « fin ») : jamais deux fois. */
  alerts?: string[];
}

/** Marge pour photographier et envoyer la copie après la fin (même valeur que le serveur). */
const GRACE_SEC = 15 * 60;
/** Alertes du chrono : à 30 min, à 5 min de la fin, puis la fin (alarme). */
const TIME_ALERTS = [
  { key: 'm30', atRemaining: 30 * 60, text: 'Plus que 30 minutes : relis tes réponses et garde du temps pour la dernière question.' },
  { key: 'm5', atRemaining: 5 * 60, text: 'Plus que 5 minutes : termine ta phrase et prépare-toi à rendre ta copie.' },
  { key: 'fin', atRemaining: 0, text: 'Temps écoulé : pose ton stylo et photographie ta copie (tu as 15 minutes pour l’envoyer).' },
] as const;

/** Temps mis (secours quand le serveur n'a pas de chrono : départ hors ligne). */
function localTiming(startedAt: number, submittedAt: number, durationSec: number): ExamTiming {
  const endsAt = startedAt + durationSec * 1000;
  const over = submittedAt - endsAt;
  return { startedAt, endsAt, submittedAt, elapsedMinutes: Math.round((submittedAt - startedAt) / 60000), lateMinutes: over > GRACE_SEC * 1000 ? Math.round(over / 60000) : 0 };
}

/** « 1 h 52 », « 47 min ». */
const durationLabel = (minutes: number) => (minutes >= 60 ? `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}` : `${minutes} min`);

export { PlainTextContext };

/** « 1. » ou « 1 » → « 1. » ; « Sujet 1 » → « Sujet 1. » (jamais « 1.. »). */
const numLabel = (n: string) => `${String(n || '').replace(/\.+$/, '')}.`;
/** « B.1.a » (question 1.a de la partie B) → « Partie B · question 1.a » ; « 2.b » → « Question 2.b ». */
const questionLabel = (n: string) => { const s = String(n || '').replace(/\.+$/, ''); const m = s.match(/^([A-Z])\.(.+)$/); return m ? `Partie ${m[1]} · question ${m[2]}` : `Question ${s}`; };

const storageKey = (sessionId: string) => `konan_exam_sujet_v1_${sessionId}`;
const pts = (n: number) => `${String(n).replace('.', ',')} point${n > 1 ? 's' : ''}`;
const ptShort = (n: number) => `${String(n).replace('.', ',')} pt${n > 1 ? 's' : ''}`;
/** Heure lisible « 14 h 05 ». */
const clockLabel = (ms: number) => { const d = new Date(ms); return `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`; };

const ERRORS: Record<string, string> = {
  DAILY_LIMIT: 'Tu as déjà eu ton sujet ou ta correction du jour (1 sujet et 1 correction par jour). Reviens demain !',
  MONTH_LIMIT: 'Tu as utilisé tous tes sujets ou toutes tes corrections de ce mois-ci. Ça revient le 1er du mois prochain !',
  FAMILY_LIMIT: 'Ta famille a utilisé tous ses sujets ou toutes ses corrections de ce mois-ci. Ça revient le 1er du mois prochain !',
  TRIES_LIMIT: 'Plusieurs essais n’ont pas abouti aujourd’hui. Réessaie demain. Pour une copie, prends tes photos bien à plat, avec de la lumière.',
  UNAUTHORIZED: 'Connecte-toi à ton compte pour utiliser les sujets de devoir.',
  TOKEN_EXPIRED: 'Ta connexion a expiré : ferme et rouvre KONAN, puis réessaie.',
  AI_UNAVAILABLE: 'L’IA de KONAN ne répond pas pour le moment, malgré plusieurs essais. Rien n’est décompté de ta limite du jour : réessaie dans quelques minutes.',
  AI_QUOTA: 'KONAN a atteint sa limite de travail pour aujourd’hui. Rien n’est décompté de ta limite du jour : réessaie plus tard, ou demain.',
  AI_NOT_CONFIGURED: 'Les sujets de devoir ne sont pas encore activés.',
  TOO_LARGE: 'Tes photos sont trop lourdes. Envoie moins de pages ou reprends-les.',
  NO_TEMPLATE: 'Je n’ai pas encore de modèle de sujet officiel pour cette matière.',
  NETWORK: 'Pas de connexion Internet. Réessaie quand tu es connecté.',
};

/** Message affiché : connu, sinon une panne du service (avec son code), jamais « pas d'Internet » par défaut. */
export const errorMessage = (code?: string) =>
  ERRORS[code || ''] || `Le service des devoirs a un souci${code ? ` (${String(code).slice(0, 60)})` : ''}. Réessaie dans une minute.`;

function readSaved(sessionId: string): Saved | null {
  try {
    const raw = localStorage.getItem(storageKey(sessionId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function writeSaved(sessionId: string, s: Saved) {
  try {
    localStorage.setItem(storageKey(sessionId), JSON.stringify(s));
  } catch {
    // stockage plein : le sujet reste affiché, sans reprise
  }
}

/** Photo de copie réduite (≈ 1600 px, JPEG) : lisible et légère à envoyer. */
export async function compressPhoto(file: File | Blob, max = 1600, quality = 0.72): Promise<{ mimeType: string; data: string; preview: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('CANVAS');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { mimeType: 'image/jpeg', data: dataUrl.split(',')[1] || '', preview: dataUrl };
}

async function callApi(path: string, body: unknown): Promise<any> {
  const user = auth?.currentUser;
  if (!user) throw Object.assign(new Error('UNAUTHORIZED'), { code: 'UNAUTHORIZED' });
  const token = await user.getIdToken();
  let res: Response;
  try {
    res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
  } catch {
    // Seul cas où c'est vraiment la connexion : la requête n'est jamais arrivée au serveur
    throw Object.assign(new Error('NETWORK'), { code: 'NETWORK' });
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success) throw Object.assign(new Error(json?.error || 'AI_UNAVAILABLE'), { code: json?.error || 'AI_UNAVAILABLE' });
  return json;
}

/**
 * Appel avec un nouvel essai automatique si l'IA n'a pas répondu (panne passagère, délai dépassé) :
 * l'élève voit « je réessaie » au lieu d'une erreur. Pas de nouvel essai si la limite du jour est atteinte.
 */
export async function callApiWithRetry(path: string, body: unknown, onRetry: (attempt: number) => void): Promise<any> {
  const RETRY_DELAYS_MS = [6000];
  for (let attempt = 0; ; attempt++) {
    try {
      return await callApi(path, body);
    } catch (e: any) {
      if (e?.code !== 'AI_UNAVAILABLE' || attempt >= RETRY_DELAYS_MS.length) throw e;
      onRetry(attempt + 1);
      await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
    }
  }
}

export const ExamSujetView: React.FC<ExamSujetViewProps> = (props) => (
  <PlainTextContext.Provider value={(LITERARY_EXAM_SUBJECTS as readonly string[]).includes(props.stemSubjectId)}>
    <ExamSujetViewInner {...props} />
  </PlainTextContext.Provider>
);

const ExamSujetViewInner: React.FC<ExamSujetViewProps> = ({ userId: _userId, session, subjectName, stemSubjectId, gradeLevel, onExit, onComplete, onNotUnderstood, kind: kindProp, studentName, resumePayload }) => {
  const [saved, setSaved] = useState<Saved | null>(() => readSaved(session.id));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'sujet' | 'correction' | null>(null);
  // L'IA n'a pas répondu du premier coup : KONAN réessaie tout seul (message rassurant pendant ce temps)
  const [retrying, setRetrying] = useState(false);
  // Type d'épreuve : celui du sujet déjà rédigé (reprise), sinon celui du devoir
  const kind: ExamKind = saved?.sujet.kind || kindProp || 'devoir';
  const KIND = EXAM_KIND_INFO[kind] || EXAM_KIND_INFO.devoir;
  const DURATION_SEC = KIND.sec;
  const [photos, setPhotos] = useState<{ mimeType: string; data: string; preview: string }[]>([]);
  const [showPhotos, setShowPhotos] = useState(false);
  const [showCorrige, setShowCorrige] = useState(false);
  const [now, setNow] = useState(Date.now());
  const fileRef = useRef<HTMLInputElement>(null);
  // Nom de la classe sur le sujet (et pour KONAN qui le rédige). Avant : « Seconde » par défaut, donc un élève
  // de Tle A (ancien identifiant sans numéro) recevait un sujet « pour la classe de Seconde ».
  const canonical = canonicalGradeLevel(gradeLevel);
  const gradeLabel = GRADE_LEVELS.find((g) => g.id === canonical)?.badge || studentClassLabel(gradeLevel) || '';

  // 1. Le sujet : repris s'il existe déjà pour cette séance, sinon rédigé par KONAN
  const generate = async () => {
    setError(null);
    setBusy('sujet');
    try {
      const [{ getCurriculumChapters, loadCurriculumFor }] = await Promise.all([import('../../lib/curriculum/curriculumRegistry')]);
      await loadCurriculumFor(gradeLevel, [stemSubjectId]);
      const wanted = new Set(session.examChapterIds || []);
      const chapters = getCurriculumChapters(stemSubjectId, gradeLevel).filter((c) => wanted.has(c.id));
      if (!chapters.length) throw Object.assign(new Error('NO_CHAPTERS'), { code: 'NO_CHAPTERS' });
      const json = await callApiWithRetry('/api/exam-sujet', {
        subjectKey: stemSubjectId,
        gradeId: canonical, // forme officielle : le serveur choisit le bon modèle (1re A1, Tle A1…)
        classe: gradeLabel,
        matiere: subjectName,
        chapitres: chapters.map((c) => ({ titre: c.title, notions: c.points.map((p) => p.title) })),
        country: getStudentCountry(), // hors Côte d'Ivoire : aucune mention ivoirienne dans le sujet
        kind, // interro 1 h, devoir 2 h, examen 4 h
      }, () => setRetrying(true));
      const next: Saved = { sujet: { ...json.sujet, kind: json.sujet?.kind || kind }, chapterTitles: chapters.map((c) => c.title) };
      writeSaved(session.id, next);
      setSaved(next);
      try { soundFX.playSuccessChime(); } catch { /* son facultatif */ }
    } catch (e: any) {
      setError(e?.code === 'NO_CHAPTERS'
        ? 'Je ne trouve plus les chapitres de ce devoir. Modifie ton devoir dans « Matières » pour les choisir.'
        : errorMessage(e?.code));
    } finally {
      setBusy(null);
      setRetrying(false);
    }
  };

  useEffect(() => {
    if (!saved && !busy && !error) generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Chronomètre de 2 h (l'élève peut rendre avant ; il n'est jamais bloqué)
  useEffect(() => {
    if (!saved?.startedAt || saved.correction) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [saved?.startedAt, saved?.correction]);

  // Départ : le chrono démarre tout de suite, puis l'heure du serveur fait foi (elle sert aux rappels et au
  // calcul du retard). Hors ligne : l'heure du téléphone sert de secours.
  const startExam = async () => {
    if (!saved) return;
    const local = Date.now();
    const first = { ...saved, startedAt: local };
    writeSaved(session.id, first);
    setSaved(first);
    setNow(local);
    const running = (startedAt: number): RunningExam => ({ sessionId: session.id, startedAt, durationSec: DURATION_SEC, label: subjectName, payload: resumePayload ?? null });
    writeRunningExam(running(local));
    try { soundFX.playCheckmarkPop(); } catch { /* son */ }
    try {
      const json = await callApi('/api/exam-sujet', { action: 'start', sessionId: session.id, kind });
      const serverStart = Number(json?.startedAt);
      if (serverStart > 0) {
        writeRunningExam(running(serverStart));
        setSaved((cur) => {
          if (!cur) return cur;
          const next = { ...cur, startedAt: serverStart };
          writeSaved(session.id, next);
          return next;
        });
      }
    } catch {
      // hors ligne : le chrono du téléphone continue
    }
  };

  // Alertes du chrono (30 min, 5 min, fin) : son et vibration ; à la fin, une alarme. Seule la dernière alerte
  // atteinte sonne (un élève qui rouvre KONAN en retard entend l'alarme, pas les trois d'un coup).
  const [timeAlert, setTimeAlert] = useState<{ key: string; text: string } | null>(null);
  useEffect(() => {
    if (!saved?.startedAt || saved.correction) return;
    const remainingSec = DURATION_SEC - Math.floor((now - saved.startedAt) / 1000);
    const reached = TIME_ALERTS.filter((a) => remainingSec <= a.atRemaining);
    const last = reached[reached.length - 1];
    if (!last || (saved.alerts || []).includes(last.key)) return;
    const next = { ...saved, alerts: [...new Set([...(saved.alerts || []), ...reached.map((a) => a.key)])] };
    writeSaved(session.id, next);
    setSaved(next);
    setTimeAlert({ key: last.key, text: last.text });
    try {
      if (last.key === 'fin') soundFX.playStudyAlertAlarm();
      else soundFX.playNotificationPing();
      navigator.vibrate?.(last.key === 'fin' ? [400, 200, 400, 200, 800] : [200]);
    } catch { /* son ou vibration indisponibles */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, saved?.startedAt, saved?.correction]);

  const addPhotos = async (files: FileList | null) => {
    if (!files?.length) return;
    setError(null);
    try {
      const room = Math.max(0, 4 - photos.length);
      const list = await Promise.all([...files].slice(0, room).map((f) => compressPhoto(f)));
      setPhotos((p) => [...p, ...list].slice(0, 4));
    } catch {
      setError('Je n’arrive pas à ouvrir cette photo. Réessaie avec l’appareil photo.');
    }
  };

  const sendCopy = async () => {
    if (!saved || !photos.length) return;
    setError(null);
    setBusy('correction');
    try {
      const json = await callApiWithRetry('/api/exam-correct', {
        classe: gradeLabel,
        matiere: saved.sujet.matiere || subjectName,
        sujet: { exercices: saved.sujet.exercices, corrige: saved.sujet.corrige },
        images: photos.map(({ mimeType, data }) => ({ mimeType, data })),
        sessionId: session.id, // chrono du serveur : temps mis et éventuel retard
        country: getStudentCountry(),
      }, () => setRetrying(true));
      const correction: Correction = json.correction;
      if (correction.lisible) {
        // Temps mis : chrono du serveur, sinon celui du téléphone (départ hors ligne)
        const timing: ExamTiming | undefined = json.timing?.startedAt
          ? json.timing
          : saved.startedAt ? localTiming(saved.startedAt, Date.now(), DURATION_SEC) : undefined;
        const next = { ...saved, correction, timing };
        writeSaved(session.id, next);
        setSaved(next);
        writeRunningExam(null, session.id); // copie corrigée : plus de chrono en haut de l'écran
        saveDevoirMistakes(_userId, saved.sujet, correction); // KONAN s'en souviendra dans « Je ne comprends pas »
        setPhotos([]); // les photos sont oubliées dès la correction
        try { soundFX.playVictoryJingle(); } catch { /* son */ }
      } else {
        setError(correction.appreciation);
      }
    } catch (e: any) {
      setError(errorMessage(e?.code));
    } finally {
      setBusy(null);
      setRetrying(false);
    }
  };

  const finish = afterShine(() => {
    try { localStorage.removeItem(storageKey(session.id)); } catch { /* rien */ }
    writeRunningExam(null, session.id);
    // Copie rendue hors temps : devoir validé, mais sans XP
    onComplete(session.id, { noXp: Boolean(saved?.timing && saved.timing.lateMinutes > 0) });
  });

  // ------------------------------------------------------------------ chargement / erreur avant sujet
  if (!saved) {
    return (
      <div className="max-w-md mx-auto py-14 px-4 text-center space-y-4">
        {busy ? (
          <>
            <p className="text-base font-black text-slate-900 dark:text-white">Ton sujet {deLabel(subjectName)}</p>
            <WaitingKonan
              steps={SUJET_STEPS}
              note={retrying ? 'Le premier essai n’a pas abouti : je recommence, ne quitte pas cette page.' : 'Environ 2 minutes (un peu plus pour un examen) : je rédige un sujet complet, puis je relis tout avant de te le donner.'}
            />
          </>
        ) : (
          <>
            <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{error}</p>
            <div className="grid gap-2">
              <button type="button" onClick={generate} className="w-full py-3 rounded-2xl bg-blue-600 text-white font-black uppercase shadow-[0_4px_0_#1D4ED8] cursor-pointer">Réessayer</button>
              <button type="button" onClick={onExit} className="w-full py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm cursor-pointer">Retour</button>
            </div>
          </>
        )}
      </div>
    );
  }

  const { sujet, correction } = saved;
  const remaining = saved.startedAt ? Math.max(0, DURATION_SEC - Math.floor((now - saved.startedAt) / 1000)) : DURATION_SEC;
  const timeUp = Boolean(saved.startedAt) && remaining === 0;

  // ------------------------------------------------------------------ résultat de la correction
  if (correction && correction.note !== null) {
    return (
      <div className="max-w-2xl mx-auto py-6 px-4 space-y-5 animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-2">
          <div className="flex justify-center"><ResultPlush note={correction.note} /></div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white">Ta copie est corrigée</h1>
          <div className="inline-flex items-baseline gap-1 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border-2 border-b-[6px] border-blue-300 dark:border-blue-600">
            <span className="text-5xl font-black text-blue-600 dark:text-blue-400 tabular-nums">{String(correction.note).replace('.', ',')}</span>
            <span className="text-base font-bold text-slate-500 dark:text-slate-400">/ 20</span>
          </div>
          <p className="text-sm font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">{mention(correction.note)}</p>
        </div>

        {/* Temps mis : dans les temps, ou hors temps (copie corrigée, mais sans XP) */}
        {saved.timing && (saved.timing.lateMinutes > 0 ? (
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-100">
            <Clock className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="m-0 text-sm"><strong>Hors temps (+{durationLabel(saved.timing.lateMinutes)})</strong> : ta copie est corrigée, mais cette épreuve ne rapporte pas de XP. Au vrai devoir, la copie est ramassée à la fin du temps !</p>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-100">
            <Clock className="w-5 h-5 shrink-0" />
            <p className="m-0 text-sm"><strong>Rendu dans les temps</strong> : en {durationLabel(Math.min(saved.timing.elapsedMinutes, DURATION_SEC / 60))} sur {KIND.label}.</p>
          </div>
        ))}

        <CorrectionReport correction={correction} sujet={sujet} onAsk={onNotUnderstood} />

        <button type="button" onClick={() => setShowCorrige((v) => !v)} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
          {showCorrige ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {showCorrige ? 'Cacher le corrigé' : 'Voir le corrigé'}
        </button>
        {showCorrige && <Corrige sujet={sujet} />}

        <button type="button" onClick={finish} className="relative overflow-hidden konan-btn-shine w-full py-4 rounded-2xl font-black uppercase tracking-wide active:translate-y-1 cursor-pointer konan-btn">
          Valider ma séance
        </button>
      </div>
    );
  }

  // ------------------------------------------------------------------ sujet prêt : « J'ai fini ! », face cachée
  if (!saved.startedAt) {
    return (
      <SujetReady
        kindLabel={KIND.paper}
        matiere={sujet.matiere || subjectName}
        exercices={sujet.exercices.length}
        dureeLabel={KIND.label}
        onStart={startExam}
        onLater={onExit}
        relu={Boolean(sujet.relecture?.relu)}
      />
    );
  }

  // ------------------------------------------------------------------ fiche d'épreuve (protégée)
  const level = GRADE_LEVELS.find((g) => g.id === canonical);
  const superieur = level?.category === 'superieur';
  // LMD : « Licence 1 » en classe, « ENTD (LMD) » en filière
  const student = superieur
    ? {
        name: studentName || 'Étudiant',
        classe: (level?.label.match(/Licence\s*\d/) || [gradeLabel])[0],
        filiere: `${(level?.badge || gradeLabel).split(' ')[0]} (LMD)`,
      }
    : { name: studentName || 'Élève', classe: gradeLabel };
  const dateLabel = new Date(saved.startedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const consignes = [
    `Ce sujet comporte ${sujet.exercices.length} exercice${sujet.exercices.length > 1 ? 's' : ''}. Il est noté sur 20 points.`,
    LITERARY_EXAM_SUBJECTS.includes(stemSubjectId as (typeof LITERARY_EXAM_SUBJECTS)[number])
      ? 'Rédige sur ta feuille de copie, au stylo, dans un français soigné.'
      : 'Toute calculatrice scientifique est autorisée. Rédige sur ta feuille de copie.',
    'La clarté, la précision des raisonnements et la présentation de la copie seront prises en compte.',
    'Ce sujet est personnel : il ne s’imprime pas, ne se copie pas et ne se partage pas.',
  ];
  return (
    <div className="max-w-3xl mx-auto pb-6 px-2.5 sm:px-4 space-y-4">
      {/* Barre fixe en haut : retour et chrono (il continue aussi ailleurs dans KONAN, en pastille) */}
      <div className="kp-bar">
        <div className="kp-bar-in">
          <button type="button" onClick={onExit} className="p-2 rounded-xl text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer" aria-label="Quitter (ton sujet est gardé, le chrono continue)">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <ExamTimerPill remainingSec={remaining} inline />
        </div>
      </div>
      <div className="kp-bar-space" aria-hidden />

      {/* Alerte du chrono (30 min, 5 min, fin) */}
      {timeAlert && !correction && (
        <div role="alert" className={`flex items-start gap-2.5 p-3.5 rounded-2xl border-2 text-sm font-bold ${timeAlert.key === 'fin' ? 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-500/15 dark:border-rose-500/40 dark:text-rose-100' : 'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-500/10 dark:border-amber-500/40 dark:text-amber-100'}`}>
          <Clock className="w-5 h-5 shrink-0" />
          <span className="flex-1">{timeAlert.text}</span>
          <button type="button" onClick={() => setTimeAlert(null)} aria-label="Fermer" className="p-0.5 rounded cursor-pointer opacity-70 hover:opacity-100"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* La fiche d'épreuve : feuille blanche, en-tête encadré, filigrane au nom de l'élève, ni copie ni impression */}
      <ExamPaper
        sujet={sujet}
        kindLabel={KIND.paper}
        student={student}
        dureeLabel={KIND.label}
        dateLabel={dateLabel}
        chapterTitles={saved.chapterTitles}
        consignes={consignes}
        timeLabel={`Début ${clockLabel(saved.startedAt)} · Fin ${clockLabel(saved.startedAt + DURATION_SEC * 1000)}`}
      />

      {/* Actions */}

      {error && <p className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-200 text-sm font-semibold">{error}</p>}

      {!showPhotos ? (
        <button type="button" onClick={() => setShowPhotos(true)} className="w-full py-4 rounded-2xl bg-blue-600 text-white font-black uppercase tracking-wide shadow-[0_4px_0_#1D4ED8] active:translate-y-1 cursor-pointer flex items-center justify-center gap-2">
          <FileText className="w-5 h-5" /> {timeUp ? 'Le temps est écoulé : faire corriger ma copie' : 'J’ai terminé : faire corriger ma copie'}
        </button>
      ) : (
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 space-y-3">
          <p className="text-sm font-black text-slate-900 dark:text-white">Prends ta copie en photo (1 à 4 pages)</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pose la feuille à plat, avec de la lumière. Les photos servent seulement à la correction : je ne les garde pas.</p>
          <input ref={fileRef} type="file" accept="image/*" capture="environment" multiple className="hidden" onChange={(ev) => { addPhotos(ev.target.files); ev.target.value = ''; }} />
          {photos.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {photos.map((p, i) => (
                <div key={i} className="relative">
                  <img src={p.preview} alt={`Page ${i + 1}`} className="w-full aspect-[3/4] object-cover rounded-xl border-2 border-slate-200 dark:border-slate-700" />
                  <button type="button" onClick={() => setPhotos((list) => list.filter((_, j) => j !== i))} className="absolute top-1 right-1 p-1 rounded-lg bg-white/90 text-rose-600 cursor-pointer" aria-label={`Retirer la page ${i + 1}`}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
          {photos.length < 4 && (
            <button type="button" onClick={() => fileRef.current?.click()} className="w-full py-3 rounded-2xl border-2 border-dashed border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300 font-black text-sm cursor-pointer flex items-center justify-center gap-2">
              <Camera className="w-5 h-5" /> {photos.length ? 'Ajouter une page' : 'Photographier ma copie'}
            </button>
          )}
          <button
            type="button"
            disabled={!photos.length || busy === 'correction'}
            onClick={sendCopy}
            className="relative overflow-hidden konan-btn-shine w-full py-4 rounded-2xl bg-blue-600 text-white font-black uppercase tracking-wide shadow-[0_4px_0_#1D4ED8] active:translate-y-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            {busy === 'correction' ? (retrying ? 'Je recommence la correction…' : 'Je corrige ta copie…') : 'Envoyer ma copie à KONAN'}
          </button>
          {/* KONAN corrige : la peluche réfléchit et dit où il en est (≈ 40 s) */}
          {busy === 'correction' && (
            <div className="pt-2">
              <WaitingKonan
                steps={CORRECTION_STEPS}
                note={retrying ? 'Le premier essai n’a pas abouti : je recommence, ne quitte pas cette page.' : 'Environ 40 secondes. Ne quitte pas cette page.'}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ====================================================================== CORRECTION STRUCTURÉE
const fr = (n: number) => String(n).replace('.', ',');

/** Mention habituelle des bulletins ivoiriens. */
export function mention(note: number): string {
  if (note >= 18) return 'Excellent';
  if (note >= 16) return 'Très bien';
  if (note >= 14) return 'Bien';
  if (note >= 12) return 'Assez bien';
  if (note >= 10) return 'Passable';
  return 'Insuffisant';
}

const STATUT_STYLE: Record<QuestionStatut, { label: string; Icon: React.FC<{ className?: string }>; chip: string; edge: string }> = {
  juste: { label: 'Juste', Icon: Check, chip: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300', edge: 'border-l-emerald-500' },
  partiel: { label: 'En partie', Icon: AlertTriangle, chip: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300', edge: 'border-l-amber-500' },
  faux: { label: 'Faux', Icon: X, chip: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300', edge: 'border-l-rose-500' },
  absent: { label: 'Non traitée', Icon: Minus, chip: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300', edge: 'border-l-slate-300 dark:border-l-slate-600' },
};

/** Une ligne « étiquette : valeur » du détail d'une question. */
const DetailRow: React.FC<{ label: string; text: string; tone?: 'neutral' | 'good' | 'bad' }> = ({ label, text, tone = 'neutral' }) => (
  <div className="grid grid-cols-[88px_1fr] gap-2 text-[13px] leading-snug">
    <span className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400 pt-0.5">{label}</span>
    <span className={`min-w-0 ${tone === 'good' ? 'text-emerald-800 dark:text-emerald-200 font-semibold' : tone === 'bad' ? 'text-rose-800 dark:text-rose-200' : 'text-slate-700 dark:text-slate-200'}`}>
      <SujetText text={text} />
    </span>
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{children}</p>
);

// ---------------------------------------------------------------------------
// KONAN pendant l'attente (2026-11-23) : la peluche réfléchit, main au menton, et dit ce qu'elle fait,
// étape par étape (rédaction ≈ 1 min, relecture, correction ≈ 40 s) : l'attente paraît vivante, pas figée.
// ---------------------------------------------------------------------------
export const SUJET_STEPS: [number, string][] = [
  [0, 'Je choisis les exercices dans tes chapitres…'],
  [12, 'Je rédige les questions au format officiel…'],
  [28, 'J’écris le corrigé détaillé et le barème…'],
  [42, 'Je relis tout comme un professeur : je refais chaque calcul…'],
  [62, 'Je corrige ce que la relecture a trouvé…'],
  [100, 'Dernières vérifications, c’est presque prêt…'],
];
const CORRECTION_STEPS: [number, string][] = [
  [0, 'Je lis ta copie…'],
  [8, 'Je corrige l’exercice 1, question par question…'],
  [18, 'Je compare chaque réponse avec le corrigé…'],
  [30, 'Je compte tes points avec le barème officiel…'],
  [40, 'Je prépare tes conseils pour le vrai devoir…'],
];

export const WaitingKonan: React.FC<{ steps: [number, string][]; note?: string }> = ({ steps, note }) => {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const t0 = Date.now();
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - t0) / 1000)), 1000);
    return () => clearInterval(t);
  }, []);
  const current = [...steps].reverse().find(([s]) => elapsed >= s)?.[1] || steps[0][1];
  return (
    <div className="flex flex-col items-center gap-3 text-center" aria-live="polite">
      <KonanPlush variant="body" size={150} mood="think" />
      <p key={current} className="text-sm font-bold text-slate-800 dark:text-slate-100 animate-in fade-in duration-300">{current}</p>
      {note && <p className="text-xs text-slate-500 dark:text-slate-400">{note}</p>}
    </div>
  );
};

/** La peluche réagit à la note : applaudit (≥ 14), pouce levé (≥ 10), encourage (sinon), puis revient au repos. */
export const ResultPlush: React.FC<{ note: number }> = ({ note }) => {
  const reaction: PlushMood = note >= 14 ? 'celebrate' : note >= 10 ? 'happy' : 'encourage';
  const [mood, setMood] = useState<PlushMood>('idle');
  useEffect(() => {
    const a = setTimeout(() => setMood(reaction), 500);
    const b = setTimeout(() => setMood('idle'), reaction === 'celebrate' ? 4200 : 3600);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [reaction]);
  return <KonanPlush variant="body" size={140} mood={mood} />;
};

/**
 * Erreurs du devoir gardées sur le téléphone : KONAN s'en souvient dans « Je ne comprends pas »
 * (même clé lue par TutorChat). 20 dernières au plus.
 */
export const DEVOIR_ERRORS_KEY = (uid: string) => `konan_devoir_errors_${uid}`;
export function saveDevoirMistakes(uid: string, sujet: Sujet, correction: Correction) {
  try {
    const found = correction.exercices.flatMap((e) => (e.questions || [])
      .filter((q) => q.statut === 'faux' || q.statut === 'partiel')
      .map((q) => ({
        matiere: sujet.matiere,
        question: questionText(sujet, e.numero, q.numero) || `Exercice ${e.numero}, question ${q.numero}`,
        reponse: q.copie,
        erreur: q.erreur,
        at: Date.now(),
      })));
    if (!found.length) return;
    const prev = JSON.parse(localStorage.getItem(DEVOIR_ERRORS_KEY(uid)) || '[]');
    localStorage.setItem(DEVOIR_ERRORS_KEY(uid), JSON.stringify([...found, ...(Array.isArray(prev) ? prev : [])].slice(0, 20)));
  } catch { /* stockage indisponible : sans gravité */ }
}

const qNorm = (v: string) => String(v ?? '').toLowerCase().replace(/[\s.:)]+/g, '');
function questionText(sujet: Sujet, exercice: number, numero: string): string {
  const ex = sujet.exercices.find((e) => e.numero === exercice);
  const q = ex?.questions.find((x) => qNorm(x.numero) === qNorm(numero));
  return (q?.texte || ex?.consigne || '').slice(0, 400);
}

/**
 * Bulletin de correction : bilan chiffré, points forts / à revoir, puis chaque exercice question par question
 * (statut, points, ta réponse, l'attendu, ton erreur) et la grille critère par critère, enfin les conseils numérotés.
 * Une ancienne correction (sans détail) s'affiche avec le commentaire de l'exercice seulement.
 */
export const CorrectionReport: React.FC<{ correction: Correction; sujet: Sujet; onAsk?: (context: TutorContext) => void }> = ({ correction, sujet, onAsk }) => {
  const allQuestions = correction.exercices.flatMap((e) => e.questions || []);
  const count = (s: QuestionStatut) => allQuestions.filter((q) => q.statut === s).length;
  const pointsForts = correction.pointsForts || [];
  const aRevoir = correction.aRevoir || [];
  return (
    <div className="space-y-5">
      {/* 1. Bilan en chiffres */}
      {allQuestions.length > 0 && (
        <div className="grid grid-cols-4 gap-2 text-center">
          {(['juste', 'partiel', 'faux', 'absent'] as QuestionStatut[]).map((s) => {
            const { label, Icon, chip } = STATUT_STYLE[s];
            return (
              <div key={s} className={`py-2 rounded-xl ${chip}`}>
                <Icon className="w-4 h-4 mx-auto" />
                <p className="text-lg font-black tabular-nums leading-tight">{count(s)}</p>
                <p className="text-[10px] font-bold uppercase leading-tight">{label}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Points forts et notions à revoir */}
      {(pointsForts.length > 0 || aRevoir.length > 0) && (
        <div className="grid sm:grid-cols-2 gap-3">
          {pointsForts.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/30 space-y-2">
              <SectionTitle>Ce que tu maîtrises</SectionTitle>
              <ul className="space-y-1.5">
                {pointsForts.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-emerald-900 dark:text-emerald-100"><Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />{p}</li>
                ))}
              </ul>
            </div>
          )}
          {aRevoir.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30 space-y-2">
              <SectionTitle>À revoir</SectionTitle>
              <ul className="space-y-2">
                {aRevoir.map((r, i) => (
                  <li key={i} className="text-sm">
                    <p className="font-black text-amber-900 dark:text-amber-100">{r.notion}</p>
                    {r.pourquoi && <p className="text-[13px] text-amber-800 dark:text-amber-200">{r.pourquoi}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 3. Le mot de KONAN */}
      <div className="flex gap-3 p-3.5 rounded-2xl bg-blue-50 border-2 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/30">
        <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-300" aria-hidden="true" />
        <p className="min-w-0 text-sm leading-relaxed text-blue-900 dark:text-blue-100">{correction.appreciation}</p>
      </div>

      {/* 3 bis. Raisonnement et présentation : ils comptent dans la note (points retirés question par question) */}
      {correction.presentation && (
        <div className="flex gap-3 p-3.5 rounded-2xl bg-white border-2 border-slate-200 dark:bg-slate-900 dark:border-slate-700">
          <PenLine className="w-5 h-5 shrink-0 mt-0.5 text-slate-500 dark:text-slate-400" />
          <div className="min-w-0 space-y-0.5">
            <SectionTitle>Raisonnement et présentation</SectionTitle>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{correction.presentation}</p>
          </div>
        </div>
      )}

      {/* 3 bis. KONAN Plus : vers ton objectif (la note reste celle du barème officiel) */}
      {correction.versObjectif && (() => {
        const goal = studyGoalInfo(correction.objectif);
        if (!goal) return null;
        const gap = correction.note != null ? Math.max(0, goal.targetValue - correction.note) : null;
        const reached = gap === 0;
        return (
          <div className="p-3.5 rounded-2xl bg-white border-2 border-slate-900 dark:bg-white/[0.03] dark:border-amber-300/50 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <Target className="w-4 h-4" /> Vers ton objectif : {goal.short}
              </span>
              {gap !== null && (
                <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-[12px] font-black tabular-nums ${reached ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200' : 'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200'}`}>
                  {reached ? 'Objectif atteint' : `Encore ${fr(gap)} pt${gap > 1 ? 's' : ''}`}
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">{correction.versObjectif}</p>
          </div>
        );
      })()}

      {/* 4. Détail exercice par exercice */}
      <div className="space-y-3">
        <SectionTitle>Détail de la correction</SectionTitle>
        {correction.exercices.map((e) => (
          <section key={e.numero} className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 overflow-hidden">
            <header className="p-3.5 space-y-2 bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-black text-slate-900 dark:text-white">Exercice {e.numero}</span>
                <span className="text-sm font-black tabular-nums text-slate-800 dark:text-slate-100">{fr(e.obtenu)} / {fr(e.sur)}</span>
              </div>
              <div className="h-2 rounded-full bg-white dark:bg-slate-900 overflow-hidden">
                <div
                  className={`h-full rounded-full ${e.obtenu >= e.sur * 0.75 ? 'bg-emerald-500' : e.obtenu >= e.sur * 0.4 ? 'bg-amber-500' : 'bg-rose-500'}`}
                  style={{ width: `${e.sur ? Math.min(100, (e.obtenu / e.sur) * 100) : 0}%` }}
                />
              </div>
              {e.commentaire && <p className="text-[13px] text-slate-600 dark:text-slate-300">{e.commentaire}</p>}
            </header>

            {(e.questions?.length || 0) > 0 && (
              <ol className="divide-y divide-slate-100 dark:divide-slate-800">
                {e.questions!.map((q, i) => {
                  const st = STATUT_STYLE[q.statut] || STATUT_STYLE.faux;
                  return (
                    <li key={i} className={`p-3.5 space-y-2 border-l-4 ${st.edge}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-black text-slate-900 dark:text-white">{questionLabel(q.numero)}</span>
                        <span className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-black ${st.chip}`}>
                            <st.Icon className="w-3 h-3" />{st.label}
                          </span>
                          <span className="text-xs font-black tabular-nums text-slate-600 dark:text-slate-300">
                            {fr(q.obtenu)}{q.sur !== null ? ` / ${fr(q.sur)}` : ''} pt
                          </span>
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {q.copie && <DetailRow label="Ta réponse" text={q.copie} />}
                        {q.attendu && <DetailRow label="Attendu" text={q.attendu} tone="good" />}
                        {q.erreur && <DetailRow label="Ton erreur" text={q.erreur} tone="bad" />}
                      </div>
                      {/* KONAN explique cette erreur en discussion (mode « Je ne comprends pas ») */}
                      {onAsk && q.statut !== 'juste' && (
                        <button
                          type="button"
                          onClick={() => onAsk({
                            matiere: sujet.matiere,
                            notion: `Devoir — exercice ${e.numero}, question ${numLabel(q.numero).replace(/\.$/, '')}`,
                            reference: [
                              `Question : ${questionText(sujet, e.numero, q.numero)}`,
                              q.copie ? `Réponse de l'élève : ${q.copie}` : 'L’élève n’a pas répondu.',
                              q.attendu ? `Réponse attendue : ${q.attendu}` : '',
                              q.erreur ? `Erreur relevée : ${q.erreur}` : '',
                            ].filter(Boolean).join('\n'),
                          })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-blue-200 dark:border-blue-400/40 text-blue-800 dark:text-blue-200 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-blue-400/10 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" /> Je ne comprends pas mon erreur
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}

            {(e.grille?.length || 0) > 0 && (
              <div className="p-3.5 space-y-2 border-t-2 border-slate-100 dark:border-slate-800">
                <SectionTitle>Grille de notation</SectionTitle>
                {e.grille!.map((g, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="min-w-0 font-semibold text-slate-700 dark:text-slate-200">{g.critere}</span>
                      <span className="shrink-0 font-black tabular-nums text-slate-800 dark:text-slate-100">{fr(g.obtenu)} / {fr(g.sur)}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-blue-600" style={{ width: `${g.sur ? Math.min(100, (g.obtenu / g.sur) * 100) : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* 5. Plan d'action numéroté */}
      {correction.conseils.length > 0 && (
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 space-y-2.5">
          <SectionTitle>À faire avant le devoir</SectionTitle>
          <ol className="space-y-2">
            {correction.conseils.map((c, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                <span className="w-6 h-6 shrink-0 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center">{i + 1}</span>
                <span className="min-w-0 pt-0.5">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

/** Corrigé type, exercice par exercice et question par question : étapes numérotées, puis la réponse finale encadrée. */
export const Corrige: React.FC<{ sujet: Sujet }> = ({ sujet }) => (
  <div className="space-y-3">
    {sujet.exercices.map((e) => (
      <section key={e.numero} className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 overflow-hidden">
        <header className="px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between gap-3">
          <span className="text-sm font-black text-slate-900 dark:text-white">Corrigé de l’exercice {e.numero}</span>
          <span className="text-xs font-black text-slate-500 dark:text-slate-400">{pts(e.points)}</span>
        </header>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {sujet.corrige.filter((c) => c.exercice === e.numero).map((c, i) => {
            const etapes = c.etapes && c.etapes.length ? c.etapes : null;
            return (
              <div key={i} className="p-3.5 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-slate-900 dark:text-white">{questionLabel(c.question)}</span>
                  <span className="text-xs font-black text-slate-500 dark:text-slate-400 tabular-nums">{ptShort(c.points)}</span>
                </div>
                {etapes ? (
                  <ol className="space-y-1.5">
                    {etapes.map((step, j) => (
                      <li key={j} className="flex gap-2 text-slate-700 dark:text-slate-200">
                        <span className="w-5 h-5 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700 text-[11px] font-black flex items-center justify-center text-slate-700 dark:text-slate-200">{j + 1}</span>
                        <span className="min-w-0"><SujetText text={step.replace(/^\s*étape\s*\d+\s*[:.-]\s*/i, '')} /></span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-slate-700 dark:text-slate-200"><SujetText text={c.reponse} /></p>
                )}
                {c.resultat && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/30">
                    <span className="text-[11px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300 mr-2">Réponse</span>
                    <span className="font-bold text-emerald-900 dark:text-emerald-100"><SujetText text={c.resultat} /></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {e.grille && (
          <div className="px-3.5 py-3 border-t-2 border-slate-100 dark:border-slate-800 space-y-1.5">
            <SectionTitle>Grille de notation</SectionTitle>
            {e.grille.map((g) => (
              <div key={g.critere} className="grid grid-cols-[1fr_auto] gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span><strong className="text-slate-800 dark:text-slate-100">{g.critere}</strong> : {g.indicateurs}</span>
                <span className="font-black tabular-nums">{ptShort(g.points)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    ))}
  </div>
);
