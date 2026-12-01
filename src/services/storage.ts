import type { Subject, ClassSlot, StudyPreferences, StudySession, StudyLog, UserAccount, UserStreak, PlanTier, AcademicGoal, PlusInvitationNotification, WeeklySummary, GamificationState } from '../types';
import type { AvatarConfig } from '../lib/avatar/avatarCatalog';
import { mergeGamification } from '../lib/gamification/gamification';
import { KONE_BATTERY_DEFAULT, clampKoneBattery, mergeKoneBatteryState, toLocalYmd } from '../lib/gamification/koneBattery';
import { ACADEMIC_PRESETS, DEFAULT_PREFERENCES } from '../lib/presets';
import { generateId, isNonAcademicSubject } from '../lib/utils';
import { generateOptimizedStudyPlan } from './plannerAlgorithm';
import { generateKonanId } from '../lib/konanId';

const LEGACY_STORAGE_KEY = 'konan_ai_academic_state_v1';
const USER_STORAGE_PREFIX = 'konan_ai_user_';
const DEMO_STORAGE_KEY = 'konan_ai_demo_state_v1';
const ACTIVE_SESSION_KEY = 'konan_ai_active_session_v1';
export const PLUS_REGISTRY_KEY = 'konan_plus_registry_v1';
export const INVITATIONS_STORAGE_KEY = 'konan_plus_invitations_v1';

export interface AppState {
  studentName: string;
  academicLevel: string;
  userAccount?: UserAccount;
  subjects: Subject[];
  classSlots: ClassSlot[];
  preferences: StudyPreferences;
  studySessions: StudySession[];
  logs: StudyLog[];
  completedOnboarding: boolean;
  isDemoMode?: boolean;
  streak?: UserStreak;
  /** XP et réputation (gamification) */
  gamification?: GamificationState;
  /** Monnaie virtuelle Or (initialisée à 100 côté serveur et synchronisée depuis Firestore) */
  gold?: number;
  /** Configuration de l'avatar animé personnalisé */
  avatarConfig?: AvatarConfig | null;
  /** IDs des skins achetés avec les pièces d'or */
  unlockedItems?: string[];
  planTier?: PlanTier;
  cycleCompletedDate?: string; // YYYY-MM-DD
  // Weekly Recap & Archiving fields
  weeklySummaries?: WeeklySummary[];
  currentWeekMonday?: string; // YYYY-MM-DD
  pendingWeeklyRecap?: WeeklySummary | null;
  // KONAN PLUS fields
  konanId?: string; // Personal student ID
  invitedIds?: string[]; // Up to 4 invited student IDs
  invitedEmails?: string[]; // Up to 4 invited emails
  academicGoal?: AcademicGoal; // 'target_12' | 'target_16' | 'major_promotion'
  coachingSessionsRemaining?: number; // 2 per week
  lastCoachingDate?: string;
  isGroupGuest?: boolean;
  invitedBy?: {
    name: string;
    konanId: string;
    email?: string;
  };
  privacyPolicyAccepted?: boolean;
  privacyPolicyAcceptedAt?: string;
  pdfImportsCount?: number;
  /** Dernière modification du profil par l'élève (nom, classe, photo) : la version la plus récente gagne. */
  profileUpdatedAt?: string;
  /** Dernier changement de NOM : le suivant n'est possible que 3 mois plus tard. */
  nameChangedAt?: string;
  /** Batterie & humeur de la mascotte KONÉ (0 à 100, par défaut 100) */
  koneBattery?: number;
  koneBatteryUpdatedAt?: string;
  konePenalizedKeys?: string[];
  koneBaselineDate?: string;
  koneBaselineAt?: string;
}

/** Valeur posée par défaut avant que l'élève n'indique sa vraie classe : ne doit jamais écraser une vraie classe. */
const PLACEHOLDER_LEVEL = 'Licence Universitaire';

const isoTime = (iso?: string): number => {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? t : 0;
};

/**
 * Profil fusionné (ce téléphone ↔ compte) : nom, classe et photo.
 * - la modification la plus récente gagne (date profileUpdatedAt) ;
 * - sans date des deux côtés : le compte gagne, sauf valeur vide ou classe « par défaut ».
 */
export function mergeProfile(local: AppState, cloud: any) {
  const localNewer = isoTime(local.profileUpdatedAt) > isoTime(cloud?.profileUpdatedAt);
  const pick = (localVal?: string, cloudVal?: string, placeholder?: string): string | undefined => {
    const l = (localVal || '').trim();
    const c = (cloudVal || '').trim();
    if (localNewer) return l || c || undefined;
    if (placeholder && c === placeholder && l && l !== placeholder) return l;
    return c || l || undefined;
  };
  const cloudAvatar: string | undefined = cloud?.userAccount?.customAvatar;
  const localAvatar: string | undefined = local.userAccount?.customAvatar;
  return {
    studentName: pick(local.studentName, cloud?.studentName) || local.studentName,
    academicLevel: pick(local.academicLevel, cloud?.academicLevel, PLACEHOLDER_LEVEL) || local.academicLevel,
    // Photo : '' = retirée volontairement (à respecter), undefined = jamais choisie sur cet appareil
    customAvatar: localNewer
      ? (localAvatar ?? cloudAvatar)
      : (cloudAvatar !== undefined ? cloudAvatar : localAvatar),
    gradeLevel: localNewer
      ? (local.preferences?.gradeLevel ?? cloud?.preferences?.gradeLevel)
      : (cloud?.preferences?.gradeLevel ?? local.preferences?.gradeLevel),
    profileUpdatedAt: localNewer ? local.profileUpdatedAt : (cloud?.profileUpdatedAt || local.profileUpdatedAt),
  };
}

/**
 * Creates an empty, pristine state for a newly registered real user.
 * ZERO demo classes, ZERO demo subjects, ZERO demo logs.
 */
export function createEmptyUserState(
  user: UserAccount, 
  preferencesOverrides?: Partial<StudyPreferences>
): AppState {
  const preferences: StudyPreferences = {
    ...DEFAULT_PREFERENCES,
    studentName: user.name,
    academicLevel: user.academicLevel || 'Licence Universitaire',
    ...preferencesOverrides,
  };

  const assignedKonanId = user.konanId || generateKonanId(user.googleId || user.email);

  return {
    studentName: user.name,
    academicLevel: user.academicLevel || 'Licence Universitaire',
    konanId: assignedKonanId,
    gold: 100,
    koneBattery: clampKoneBattery(user.koneBattery, KONE_BATTERY_DEFAULT),
    koneBatteryUpdatedAt: user.koneBatteryUpdatedAt || new Date().toISOString(),
    konePenalizedKeys: [],
    koneBaselineDate: toLocalYmd(new Date()),
    koneBaselineAt: new Date().toISOString(),
    privacyPolicyAccepted: user.privacyPolicyAccepted ?? false,
    privacyPolicyAcceptedAt: user.privacyPolicyAcceptedAt,
    userAccount: {
      ...user,
      konanId: assignedKonanId,
      koneBattery: clampKoneBattery(user.koneBattery, KONE_BATTERY_DEFAULT),
      koneBatteryUpdatedAt: user.koneBatteryUpdatedAt || new Date().toISOString(),
      isDemo: false,
      isLoggedIn: user.isLoggedIn ?? false,
      planTier: user.planTier || 'free',
      privacyPolicyAccepted: user.privacyPolicyAccepted ?? false,
      privacyPolicyAcceptedAt: user.privacyPolicyAcceptedAt,
    },
    subjects: [],
    classSlots: [],
    preferences,
    studySessions: [],
    logs: [],
    completedOnboarding: false,
    isDemoMode: false,
    planTier: user.planTier || 'free',
    streak: {
      currentStreak: 0,
      bestStreak: 0,
      completedDates: [],
      freezesAvailable: 3,
      freezeDates: [],
    },
  };
}

/**
 * Creates the simulated demo state based on the pre-filled preset (Alexandre Étudiant).
 */
export function createInitialStateFromPreset(presetId: string = 'cs-engineering'): AppState {
  const preset = ACADEMIC_PRESETS.find(p => p.id === presetId) || ACADEMIC_PRESETS[0];

  const subjects: Subject[] = preset.subjects.map(s => ({
    ...s,
    id: generateId(),
  }));

  const classSlots: ClassSlot[] = preset.defaultClasses.map(c => ({
    id: generateId(),
    subjectId: subjects[c.subjectIndex]?.id || subjects[0].id,
    dayOfWeek: c.dayOfWeek,
    startTime: c.startTime,
    endTime: c.endTime,
    type: c.type,
    room: c.room,
  }));

  const preferences: StudyPreferences = {
    ...DEFAULT_PREFERENCES,
    studentName: 'Alexandre Étudiant',
    academicLevel: preset.level,
  };

  const studySessions = generateOptimizedStudyPlan(subjects, classSlots, preferences, 'free');

  const logs: StudyLog[] = [];

  return {
    studentName: preferences.studentName,
    academicLevel: preset.level,
    planTier: 'free',
    konanId: 'KN-784201',
    koneBattery: KONE_BATTERY_DEFAULT,
    koneBatteryUpdatedAt: new Date().toISOString(),
    konePenalizedKeys: [],
    koneBaselineDate: toLocalYmd(new Date()),
    koneBaselineAt: new Date().toISOString(),
    userAccount: {
      name: 'Alexandre Étudiant (Compte Démo)',
      email: 'alexandre.universite@etudiant.univ.fr',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      googleId: 'google-demo',
      konanId: 'KN-784201',
      academicLevel: preset.level,
      isLoggedIn: true,
      isDemo: true,
      planTier: 'free',
      lastSyncedAt: new Date().toISOString(),
    },
    subjects,
    classSlots,
    preferences,
    studySessions,
    logs,
    completedOnboarding: true,
    isDemoMode: true,
    streak: {
      currentStreak: 0,
      bestStreak: 0,
      completedDates: [],
      freezesAvailable: 3,
      freezeDates: [],
    },
  };
}

/**
 * Loads the state for a specific authenticated user.
 */
export function loadUserState(uid: string, fallbackUser?: UserAccount): AppState {
  if (!uid || uid === 'guest' || uid === 'google-demo' || uid === 'demo') {
    return createEmptyUserState({
      name: 'Étudiant',
      email: '',
      avatar: '',
      googleId: 'guest',
      academicLevel: 'Licence Universitaire',
      isLoggedIn: false,
      isDemo: false,
      planTier: 'free',
      lastSyncedAt: new Date().toISOString(),
    });
  }

  const assignedKonanId = fallbackUser?.konanId || generateKonanId(uid);
  const user = fallbackUser || {
    name: 'Étudiant',
    email: '',
    avatar: '',
    googleId: uid,
    academicLevel: 'Licence Universitaire',
    konanId: assignedKonanId,
    isLoggedIn: true,
    isDemo: false,
    lastSyncedAt: new Date().toISOString(),
  };

  const baseEmptyState = createEmptyUserState({ ...user, konanId: assignedKonanId });

  try {
    const raw = localStorage.getItem(`${USER_STORAGE_PREFIX}${uid}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const resolvedKonanId = (typeof parsed.konanId === 'string' && parsed.konanId.trim())
          ? parsed.konanId.trim().toUpperCase()
          : (parsed.userAccount?.konanId?.trim()?.toUpperCase() || assignedKonanId);

        // Palier actif : Supporte le palier PRO librement
        const isProTier = (parsed.planTier === 'pro' || parsed.userAccount?.planTier === 'pro' || fallbackUser?.planTier === 'pro') && parsed.planTier !== 'plus';
        const resolvedPlanTier: PlanTier = isProTier ? 'pro' : 'free';

        const hasCompleted = Array.isArray(parsed.studySessions) && parsed.studySessions.some((s: StudySession) => s.completed);

        const userPreferences = parsed.preferences ? { ...baseEmptyState.preferences, ...parsed.preferences } : baseEmptyState.preferences;
        if (!isProTier && (userPreferences.pacing === 'feynman' || userPreferences.pacing === 'time_blocking')) {
          userPreferences.pacing = 'pomodoro';
          userPreferences.combinedPacings = ['pomodoro'];
        }

        const sanitizedSubjects: Subject[] = (Array.isArray(parsed.subjects) ? parsed.subjects : [])
          .filter((s: Subject) => !isNonAcademicSubject(s.name));
        const validSubjectIds = new Set(sanitizedSubjects.map((s: Subject) => s.id));

        const sanitizedStudySessions: StudySession[] = (Array.isArray(parsed.studySessions) ? parsed.studySessions : [])
          .filter((sess: StudySession) => {
            if (isNonAcademicSubject(sess.title)) return false;
            if (sess.subjectId && !validSubjectIds.has(sess.subjectId)) return false;
            return true;
          })
          .map((sess: StudySession) => {
            if (!isProTier && (sess.pacingMethod === 'feynman' || sess.pacingMethod === 'time_blocking')) {
              const subject = sanitizedSubjects.find((s: Subject) => s.id === sess.subjectId);
              const subName = subject?.name || 'Matière';
              return {
                ...sess,
                pacingMethod: 'pomodoro',
                durationMinutes: 25,
                title: `Pomodoro (25m) : ${subName}`,
                description: 'Micro-session Pomodoro de 25 min à fond, coupure nette de 5 min.',
                objectives: [
                  '25 min à fond sans distraction',
                  'Fiche mémo des points clés',
                  'Auto-test en fin de bloc',
                ],
              };
            }
            return sess;
          });

        const sanitizedResult: AppState = {
          ...baseEmptyState,
          ...parsed,
          studentName: parsed.studentName || user.name,
          academicLevel: parsed.academicLevel || user.academicLevel || 'Licence Universitaire',
          konanId: resolvedKonanId,
          subjects: sanitizedSubjects,
          classSlots: Array.isArray(parsed.classSlots) ? parsed.classSlots : [],
          studySessions: sanitizedStudySessions,
          logs: hasCompleted ? (Array.isArray(parsed.logs) ? parsed.logs : []) : [],
          preferences: userPreferences,
          streak: parsed.streak ? { ...baseEmptyState.streak, ...parsed.streak } : baseEmptyState.streak,
          invitedIds: [],
          invitedEmails: [],
          academicGoal: undefined,
          coachingSessionsRemaining: 0,
          planTier: resolvedPlanTier,
          isGroupGuest: false,
          koneBattery: clampKoneBattery(parsed.koneBattery ?? parsed.userAccount?.koneBattery, KONE_BATTERY_DEFAULT),
          koneBatteryUpdatedAt: parsed.koneBatteryUpdatedAt || parsed.userAccount?.koneBatteryUpdatedAt || baseEmptyState.koneBatteryUpdatedAt,
          konePenalizedKeys: Array.isArray(parsed.konePenalizedKeys) ? parsed.konePenalizedKeys : [],
          koneBaselineDate: parsed.koneBaselineDate || baseEmptyState.koneBaselineDate,
          koneBaselineAt: parsed.koneBaselineAt || baseEmptyState.koneBaselineAt,
          privacyPolicyAccepted: parsed.privacyPolicyAccepted ?? parsed.userAccount?.privacyPolicyAccepted ?? false,
          privacyPolicyAcceptedAt: parsed.privacyPolicyAcceptedAt ?? parsed.userAccount?.privacyPolicyAcceptedAt,
          userAccount: parsed.userAccount ? {
            ...user,
            ...parsed.userAccount,
            konanId: resolvedKonanId,
            koneBattery: clampKoneBattery(parsed.koneBattery ?? parsed.userAccount?.koneBattery, KONE_BATTERY_DEFAULT),
            koneBatteryUpdatedAt: parsed.koneBatteryUpdatedAt || parsed.userAccount?.koneBatteryUpdatedAt || baseEmptyState.koneBatteryUpdatedAt,
            planTier: resolvedPlanTier,
            isGroupGuest: false,
            academicGoal: undefined,
            invitedIds: [],
            invitedEmails: [],
            coachingSessionsRemaining: 0,
            privacyPolicyAccepted: parsed.privacyPolicyAccepted ?? parsed.userAccount?.privacyPolicyAccepted ?? false,
            privacyPolicyAcceptedAt: parsed.privacyPolicyAcceptedAt ?? parsed.userAccount?.privacyPolicyAcceptedAt,
          } : {
            ...user,
            konanId: resolvedKonanId,
            planTier: resolvedPlanTier,
            isGroupGuest: false,
            academicGoal: undefined,
            invitedIds: [],
            invitedEmails: [],
            coachingSessionsRemaining: 0,
            privacyPolicyAccepted: parsed.privacyPolicyAccepted ?? false,
            privacyPolicyAcceptedAt: parsed.privacyPolicyAcceptedAt,
          },
          isDemoMode: false,
        };

        const hadPlus = parsed.planTier === 'plus' || parsed.userAccount?.planTier === 'plus' || Boolean(parsed.isGroupGuest) || Boolean(parsed.userAccount?.isGroupGuest);
        if (hadPlus) {
          try {
            localStorage.setItem(`${USER_STORAGE_PREFIX}${uid}`, JSON.stringify(sanitizedResult));
          } catch {}
        }

        return sanitizedResult;
      }
    }
  } catch (err) {
    console.warn(`Failed to load state for user ${uid}, falling back to base empty state`, err);
  }

  try {
    localStorage.setItem(`${USER_STORAGE_PREFIX}${uid}`, JSON.stringify(baseEmptyState));
  } catch {}
  return baseEmptyState;
}

import { 
  syncUserStateToCloud, 
  loadUserStateFromCloud, 
  syncCloudPlusInvitation, 
  updateCloudInvitationStatus,
  deleteCloudPlusInvitation,
  isCloudSyncBlocked
} from '../lib/firebase';

/**
 * Saves a real user's private state to localStorage and syncs to Cloud Firestore
 * so all devices (PC, mobile, tablet) share the exact same timetable and subjects.
 */
export async function saveUserState(uid: string, state: AppState): Promise<void> {
  if (isCloudSyncBlocked()) return; // compte en cours de suppression
  const rawTier = state.planTier || state.userAccount?.planTier;
  const targetTier: PlanTier = (rawTier === 'pro' || rawTier === 'plus') ? rawTier : 'free';
  const sanitizedState: AppState = {
    ...state,
    planTier: targetTier,
    isGroupGuest: false,
    academicGoal: undefined,
    invitedIds: [],
    invitedEmails: [],
    coachingSessionsRemaining: 0,
    userAccount: state.userAccount ? {
      ...state.userAccount,
      planTier: targetTier,
      isGroupGuest: false,
      academicGoal: undefined,
      invitedIds: [],
      invitedEmails: [],
      coachingSessionsRemaining: 0,
    } : undefined,
  };

  try {
    localStorage.setItem(`${USER_STORAGE_PREFIX}${uid}`, JSON.stringify(sanitizedState));
  } catch (err) {
    console.error(`Failed to persist user state for ${uid}`, err);
  }

  // Cross-device Cloud Sync
  // RGPD Guard: synchroniser sur Firestore UNIQUEMENT si l'utilisateur a accepté la politique de confidentialité
  const isConsentGiven = Boolean(sanitizedState.privacyPolicyAccepted || sanitizedState.userAccount?.privacyPolicyAccepted);
  if (!sanitizedState.isDemoMode && uid && uid !== 'google-demo' && isConsentGiven) {
    try {
      await syncUserStateToCloud(uid, {
        studentName: sanitizedState.studentName,
        academicLevel: sanitizedState.academicLevel,
        planTier: targetTier,
        subjects: sanitizedState.subjects,
        classSlots: sanitizedState.classSlots,
        preferences: sanitizedState.preferences,
        studySessions: sanitizedState.studySessions,
        logs: sanitizedState.logs,
        completedOnboarding: sanitizedState.completedOnboarding,
        userAccount: sanitizedState.userAccount,
        invitedEmails: [],
        invitedIds: [],
        konanId: sanitizedState.konanId || sanitizedState.userAccount?.konanId,
        academicGoal: undefined,
        coachingSessionsRemaining: 0,
        lastCoachingDate: sanitizedState.lastCoachingDate,
        privacyPolicyAccepted: sanitizedState.privacyPolicyAccepted ?? sanitizedState.userAccount?.privacyPolicyAccepted,
        privacyPolicyAcceptedAt: sanitizedState.privacyPolicyAcceptedAt ?? sanitizedState.userAccount?.privacyPolicyAcceptedAt,
        profileUpdatedAt: sanitizedState.profileUpdatedAt,
        koneBattery: clampKoneBattery(sanitizedState.koneBattery ?? sanitizedState.userAccount?.koneBattery, KONE_BATTERY_DEFAULT),
        koneBatteryUpdatedAt: sanitizedState.koneBatteryUpdatedAt || sanitizedState.userAccount?.koneBatteryUpdatedAt || new Date().toISOString(),
        konePenalizedKeys: Array.isArray(sanitizedState.konePenalizedKeys) ? sanitizedState.konePenalizedKeys : [],
        ...(sanitizedState.koneBaselineDate ? { koneBaselineDate: sanitizedState.koneBaselineDate } : {}),
        ...(sanitizedState.koneBaselineAt ? { koneBaselineAt: sanitizedState.koneBaselineAt } : {}),
        ...(sanitizedState.gamification ? { gamification: sanitizedState.gamification } : {}),
        ...(sanitizedState.nameChangedAt ? { nameChangedAt: sanitizedState.nameChangedAt } : {}),
      });
    } catch (err) {
      console.warn('syncUserStateToCloud failed in saveUserState:', err);
    }
  }
}

/**
 * Fetches user data from Cloud Firestore and merges into local state.
 * Enables seamless multi-device synchronization (Wave8, any smartphone, tablet, or PC).
 */
export async function fetchAndMergeCloudState(
  uid: string,
  currentState: AppState,
  report?: { cloudReached?: boolean },
): Promise<AppState> {
  if (!uid || uid === 'google-demo') return currentState;
  try {
    const cloudData = await loadUserStateFromCloud(uid);
    // Le cloud a vraiment répondu (pas de coupure réseau ni de délai dépassé)
    if (report) report.cloudReached = Boolean(cloudData);

    const hasCloudSubjects = Array.isArray(cloudData?.subjects) && cloudData.subjects.length > 0;
    const hasLocalSubjects = Array.isArray(currentState.subjects) && currentState.subjects.length > 0;

    // Case 1: Cloud already has subjects saved from another device (e.g. Wave8, other phone or PC)
    if (hasCloudSubjects) {
      const resolvedMergedTier: PlanTier = (
        cloudData.planTier === 'pro' || 
        cloudData.userAccount?.planTier === 'pro' || 
        currentState.planTier === 'pro' || 
        currentState.userAccount?.planTier === 'pro'
      ) ? 'pro' : 'free';

      const isPro = resolvedMergedTier === 'pro';

      const mergedSubjects: Subject[] = (Array.isArray(cloudData.subjects) ? cloudData.subjects : [])
        .filter((s: Subject) => !isNonAcademicSubject(s.name))
        .map((s: Subject) => {
          const localSub = currentState.subjects?.find((ls: Subject) => 
            ls.id === s.id || ls.name.toLowerCase().trim() === s.name.toLowerCase().trim()
          );
          return {
            ...s,
            examDate: s.examDate || localSub?.examDate || undefined,
            examType: s.examType || localSub?.examType || undefined,
            examTime: s.examTime || localSub?.examTime || undefined,
            topics: (Array.isArray(s.topics) && s.topics.length > 0) ? s.topics : (localSub?.topics || []),
          };
        });

      // Inclusion des matières créées localement qui ne sont pas encore sur le cloud
      (currentState.subjects || []).forEach((ls: Subject) => {
        if (!isNonAcademicSubject(ls.name)) {
          const alreadyExists = mergedSubjects.some((ms: Subject) => 
            ms.id === ls.id || ms.name.toLowerCase().trim() === ls.name.toLowerCase().trim()
          );
          if (!alreadyExists) {
            mergedSubjects.push(ls);
          }
        }
      });

      const validSubjectIds = new Set(mergedSubjects.map((s: Subject) => s.id));

      const mergedClassSlots: ClassSlot[] = Array.isArray(cloudData.classSlots) ? cloudData.classSlots : currentState.classSlots;
      const rawPreferences = cloudData.preferences
        ? { ...currentState.preferences, ...cloudData.preferences }
        : currentState.preferences;

      const mergedPreferences: StudyPreferences = {
        ...rawPreferences,
        pacing: (!isPro && (rawPreferences.pacing === 'feynman' || rawPreferences.pacing === 'time_blocking')) ? 'pomodoro' : rawPreferences.pacing,
        combinedPacings: isPro 
          ? (Array.isArray(rawPreferences.combinedPacings) && rawPreferences.combinedPacings.length > 0 ? rawPreferences.combinedPacings : [rawPreferences.pacing])
          : [(!isPro && (rawPreferences.pacing === 'feynman' || rawPreferences.pacing === 'time_blocking')) ? 'pomodoro' : rawPreferences.pacing],
      };

      // Semaine du planning : ce téléphone est peut-être déjà passé à la semaine suivante alors que le cloud
      // a encore l'ancienne (ou l'inverse). On garde le planning de la semaine la plus récente, avec SA date
      // de semaine : sinon les jours suivants comptaient comme « manqués » (bug du 2026-11-16).
      const localSessions: StudySession[] = Array.isArray(currentState.studySessions) ? currentState.studySessions : [];
      const cloudSessions: StudySession[] = Array.isArray(cloudData.studySessions) ? cloudData.studySessions : [];
      const localWeek = currentState.currentWeekMonday || '';
      const cloudWeek = typeof cloudData.currentWeekMonday === 'string' ? cloudData.currentWeekMonday : '';
      const keepLocalWeek = localSessions.length > 0 && (cloudSessions.length === 0 || Boolean(localWeek && cloudWeek && localWeek > cloudWeek));
      const mergedWeekMonday = keepLocalWeek ? (localWeek || cloudWeek) : (cloudWeek || localWeek);
      // Une séance terminée sur un appareil reste terminée (jamais « manquée » à cause d'une copie en retard)
      const otherCopy = new Map((keepLocalWeek ? cloudSessions : localSessions).filter((s) => s?.id).map((s) => [s.id, s]));
      const withCompletions = (keepLocalWeek ? localSessions : cloudSessions).map((sess: StudySession) => {
        const other = otherCopy.get(sess.id);
        if (sess.completed || !other?.completed || !other.completedAt) return sess;
        return { ...sess, completed: true, completedAt: other.completedAt, ...(other.mistakes !== undefined ? { mistakes: other.mistakes } : {}) };
      });

      let mergedStudySessions: StudySession[] = withCompletions
        .filter((sess: StudySession) => {
          if (isNonAcademicSubject(sess.title)) return false;
          if (sess.subjectId && !validSubjectIds.has(sess.subjectId)) return false;
          return true;
        })
        .map((sess: StudySession) => {
          if (!isPro && (sess.pacingMethod === 'feynman' || sess.pacingMethod === 'time_blocking')) {
            const subject = mergedSubjects.find((s: Subject) => s.id === sess.subjectId);
            const subName = subject?.name || 'Matière';
            return {
              ...sess,
              pacingMethod: 'pomodoro',
              durationMinutes: 25,
              title: `Pomodoro (25m) : ${subName}`,
              description: 'Micro-session Pomodoro de 25 min à fond, coupure nette de 5 min.',
              objectives: [
                '25 min à fond sans distraction',
                'Fiche mémo des points clés',
                'Auto-test en fin de bloc',
              ],
            };
          }
          return sess;
        });

      // If study sessions are empty on cloud, generate them from the subjects and slots
      if ((!mergedStudySessions || mergedStudySessions.length === 0) && mergedSubjects.length > 0) {
        mergedStudySessions = generateOptimizedStudyPlan(mergedSubjects, mergedClassSlots, mergedPreferences, resolvedMergedTier);
      }

      const assignedKonanId = cloudData.konanId || currentState.konanId || currentState.userAccount?.konanId || generateKonanId(uid);

      const profile = mergeProfile(currentState, cloudData);
      const mergedBattery = mergeKoneBatteryState(currentState, cloudData);
      const merged: AppState = {
        ...currentState,
        ...mergedBattery,
        studentName: profile.studentName,
        academicLevel: profile.academicLevel,
        profileUpdatedAt: profile.profileUpdatedAt,
        planTier: resolvedMergedTier,
        completedOnboarding: cloudData.completedOnboarding ?? true,
        subjects: mergedSubjects,
        classSlots: mergedClassSlots,
        preferences: {
          ...mergedPreferences,
          studentName: profile.studentName,
          academicLevel: profile.academicLevel,
          ...(profile.gradeLevel ? { gradeLevel: profile.gradeLevel } : {}),
        },
        studySessions: mergedStudySessions,
        ...(mergedWeekMonday ? { currentWeekMonday: mergedWeekMonday } : {}),
        logs: Array.isArray(cloudData.logs) ? cloudData.logs : currentState.logs,
        cycleCompletedDate: cloudData.cycleCompletedDate !== undefined ? cloudData.cycleCompletedDate : currentState.cycleCompletedDate,
        gamification: mergeGamification(currentState.gamification, cloudData.gamification),
        nameChangedAt: [currentState.nameChangedAt, cloudData.nameChangedAt].filter(Boolean).sort().pop(),
        konanId: assignedKonanId,
        invitedIds: [],
        invitedEmails: [],
        academicGoal: undefined,
        coachingSessionsRemaining: 0,
        lastCoachingDate: cloudData.lastCoachingDate || currentState.lastCoachingDate,
        privacyPolicyAccepted: cloudData.privacyPolicyAccepted !== undefined ? cloudData.privacyPolicyAccepted : currentState.privacyPolicyAccepted,
        privacyPolicyAcceptedAt: cloudData.privacyPolicyAcceptedAt || currentState.privacyPolicyAcceptedAt,
        userAccount: currentState.userAccount ? {
          ...currentState.userAccount,
          planTier: resolvedMergedTier,
          name: profile.studentName,
          academicLevel: profile.academicLevel,
          customAvatar: profile.customAvatar,
          konanId: assignedKonanId,
          koneBattery: mergedBattery.koneBattery,
          koneBatteryUpdatedAt: mergedBattery.koneBatteryUpdatedAt,
          invitedIds: [],
          invitedEmails: [],
          academicGoal: undefined,
          isGroupGuest: false,
          coachingSessionsRemaining: 0,
          privacyPolicyAccepted: cloudData.privacyPolicyAccepted !== undefined ? cloudData.privacyPolicyAccepted : currentState.userAccount.privacyPolicyAccepted,
          privacyPolicyAcceptedAt: cloudData.privacyPolicyAcceptedAt || currentState.userAccount.privacyPolicyAcceptedAt,
        } : undefined,
      };

      try {
        localStorage.setItem(`${USER_STORAGE_PREFIX}${uid}`, JSON.stringify(merged));
      } catch {}

      // Si le cloud contenait un compte Plus obsolète, écraser sur Firestore avec le statut assaini
      if (cloudData.planTier === 'plus' || cloudData.userAccount?.planTier === 'plus' || cloudData.isGroupGuest) {
        saveUserState(uid, merged);
      }

      return merged;
    }

    // Case 2: Cloud has no subjects, but THIS device has subjects
    if (!hasCloudSubjects && hasLocalSubjects) {
      console.log(`[Sync] Pushing timetable from current device to Cloud Firestore for user ${uid}`);
      saveUserState(uid, currentState);
      return currentState;
    }

    // Case 3: Cloud has profile meta
    if (cloudData && (cloudData.studentName || cloudData.academicLevel || cloudData.planTier)) {
      const resolvedCloudTier: PlanTier = (cloudData.planTier === 'pro' || currentState.planTier === 'pro' || currentState.userAccount?.planTier === 'pro' || cloudData.userAccount?.planTier === 'pro') ? 'pro' : 'free';
      const profile = mergeProfile(currentState, cloudData);
      const mergedBattery = mergeKoneBatteryState(currentState, cloudData);
      const merged: AppState = {
        ...currentState,
        ...mergedBattery,
        studentName: profile.studentName,
        academicLevel: profile.academicLevel,
        profileUpdatedAt: profile.profileUpdatedAt,
        preferences: {
          ...currentState.preferences,
          studentName: profile.studentName,
          academicLevel: profile.academicLevel,
          ...(profile.gradeLevel ? { gradeLevel: profile.gradeLevel } : {}),
        },
        planTier: resolvedCloudTier,
        gamification: mergeGamification(currentState.gamification, cloudData.gamification),
        nameChangedAt: [currentState.nameChangedAt, cloudData.nameChangedAt].filter(Boolean).sort().pop(),
        privacyPolicyAccepted: cloudData.privacyPolicyAccepted !== undefined ? cloudData.privacyPolicyAccepted : currentState.privacyPolicyAccepted,
        privacyPolicyAcceptedAt: cloudData.privacyPolicyAcceptedAt || currentState.privacyPolicyAcceptedAt,
        userAccount: currentState.userAccount ? {
          ...currentState.userAccount,
          planTier: resolvedCloudTier,
          name: profile.studentName,
          academicLevel: profile.academicLevel,
          customAvatar: profile.customAvatar,
          koneBattery: mergedBattery.koneBattery,
          koneBatteryUpdatedAt: mergedBattery.koneBatteryUpdatedAt,
          isGroupGuest: false,
          academicGoal: undefined,
          invitedIds: [],
          invitedEmails: [],
          coachingSessionsRemaining: 0,
          privacyPolicyAccepted: cloudData.privacyPolicyAccepted !== undefined ? cloudData.privacyPolicyAccepted : currentState.userAccount.privacyPolicyAccepted,
          privacyPolicyAcceptedAt: cloudData.privacyPolicyAcceptedAt || currentState.userAccount.privacyPolicyAcceptedAt,
        } : undefined,
      };
      try {
        localStorage.setItem(`${USER_STORAGE_PREFIX}${uid}`, JSON.stringify(merged));
      } catch {}
      if (cloudData.planTier === 'plus' || cloudData.userAccount?.planTier === 'plus' || cloudData.isGroupGuest) {
        saveUserState(uid, merged);
      }
      return merged;
    }
  } catch (err) {
    console.warn('Could not merge cloud state:', err);
  }
  return currentState;
}

/**
 * Loads Demo state.
 */
export function loadDemoState(): AppState {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.subjects && parsed.subjects.length > 0) {
        const hasCompleted = Array.isArray(parsed.studySessions) && parsed.studySessions.some((s: StudySession) => s.completed);
        const isDemoPro = (parsed.planTier === 'pro' || parsed.userAccount?.planTier === 'pro');
        const demoTier: PlanTier = isDemoPro ? 'pro' : 'free';
        const demoPreferences = parsed.preferences ? { ...parsed.preferences } : undefined;
        if (!isDemoPro && demoPreferences && (demoPreferences.pacing === 'feynman' || demoPreferences.pacing === 'time_blocking')) {
          demoPreferences.pacing = 'pomodoro';
          demoPreferences.combinedPacings = ['pomodoro'];
        }

        return { 
          ...parsed, 
          planTier: demoTier,
          userAccount: parsed.userAccount ? {
            ...parsed.userAccount,
            planTier: demoTier,
          } : undefined,
          preferences: demoPreferences || parsed.preferences,
          logs: hasCompleted ? (parsed.logs || []) : [],
          isDemoMode: true 
        };
      }
    }
  } catch (err) {
    console.warn('Failed to load demo state, falling back to fresh demo preset', err);
  }
  return createInitialStateFromPreset('cs-engineering');
}

/**
 * Saves Demo state.
 */
export function saveDemoState(state: AppState): void {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save demo state', err);
  }
}

/**
 * Active Session management (keeps track of who is logged in or if demo is active)
 */
export interface ActiveSession {
  uid?: string;
  isDemo: boolean;
  email?: string;
  name?: string;
  avatar?: string;
  academicLevel?: string;
}

export function getActiveSession(): ActiveSession | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        // Purger automatiquement les identifiants réservés ou les sessions démo résiduelles
        if (parsed.uid === 'guest' || parsed.uid === 'google-demo' || parsed.uid === 'demo' || parsed.isDemo) {
          localStorage.removeItem(ACTIVE_SESSION_KEY);
          return null;
        }
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading active session', e);
  }
  return null;
}

export function setActiveSession(session: ActiveSession | null): void {
  try {
    if (session) {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
  } catch (e) {
    console.error('Error writing active session', e);
  }
}

/**
 * Backward compatibility functions
 */
export function loadAppState(): AppState {
  try {
    // Purger toute session résiduelle au démarrage : à l'entrée dans l'application,
    // l'utilisateur n'est jamais pré-connecté à un compte et arrive sur un état propre.
    setActiveSession(null);

    // État Invité totalement propre et neutre (ZÉRO cours démo, ZÉRO matières pré-remplies, non connecté)
    let deviceStudentId = '';
    try {
      deviceStudentId = localStorage.getItem('konan_device_student_id') || '';
      if (!deviceStudentId) {
        deviceStudentId = generateKonanId();
        localStorage.setItem('konan_device_student_id', deviceStudentId);
      }
    } catch {
      deviceStudentId = generateKonanId();
    }

    const guestUser: UserAccount = {
      name: 'Étudiant',
      email: '',
      avatar: '',
      googleId: 'guest',
      academicLevel: 'Licence Universitaire',
      planTier: 'free',
      isDemo: false,
      isLoggedIn: false,
      lastSyncedAt: new Date().toISOString(),
      konanId: deviceStudentId,
    };

    return {
      ...createEmptyUserState(guestUser),
      konanId: deviceStudentId,
      isDemoMode: false,
    };
  } catch (err) {
    console.error('loadAppState error, returning fallback empty state:', err);
    return createEmptyUserState({
      name: 'Étudiant',
      email: '',
      avatar: '',
      googleId: 'guest',
      academicLevel: 'Licence Universitaire',
      planTier: 'free',
      isDemo: false,
      isLoggedIn: false,
      lastSyncedAt: new Date().toISOString(),
    });
  }
}

export function saveAppState(state: AppState): void {
  if (state.userAccount?.isLoggedIn && !state.isDemoMode && state.userAccount.googleId) {
    saveUserState(state.userAccount.googleId, state);
  } else if (state.isDemoMode) {
    saveDemoState(state);
  } else {
    try {
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save legacy state', e);
    }
  }
}

export function exportStateToJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateFromJson(jsonString: string): AppState | null {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }

    if (!Array.isArray(parsed.subjects)) {
      return null;
    }

    // Clean and validate subjects
    const validSubjects = parsed.subjects
      .filter((s: any) => s && typeof s === 'object' && typeof s.name === 'string' && s.name.trim().length > 0 && !isNonAcademicSubject(s.name))
      .map((s: any) => ({
        id: typeof s.id === 'string' && s.id.length > 0 ? s.id.slice(0, 50) : generateId(),
        name: String(s.name).trim().slice(0, 100),
        code: typeof s.code === 'string' ? s.code.trim().slice(0, 30) : undefined,
        color: typeof s.color === 'string' && /^#[0-9A-Fa-f]{3,8}$/.test(s.color) ? s.color : '#6366F1',
        coefficient: typeof s.coefficient === 'number' && !isNaN(s.coefficient) ? Math.max(1, Math.min(20, s.coefficient)) : 1,
        difficulty: typeof s.difficulty === 'number' && !isNaN(s.difficulty) ? Math.max(1, Math.min(5, s.difficulty)) : 3,
        targetHoursPerWeek: typeof s.targetHoursPerWeek === 'number' && !isNaN(s.targetHoursPerWeek) ? Math.max(0, Math.min(50, s.targetHoursPerWeek)) : 4,
        description: typeof s.description === 'string' ? s.description.slice(0, 300) : undefined,
      }));

    const validSubjectIdSet = new Set(validSubjects.map((s: any) => s.id));

    // Clean and validate class slots
    const validClassSlots = Array.isArray(parsed.classSlots)
      ? parsed.classSlots.filter((cs: any) => cs && typeof cs === 'object' && typeof cs.subjectId === 'string')
      : [];

    // Clean and validate study sessions
    const validStudySessions = Array.isArray(parsed.studySessions)
      ? parsed.studySessions.filter((ss: any) => 
          ss && typeof ss === 'object' && typeof ss.id === 'string' &&
          !isNonAcademicSubject(ss.title) &&
          (!ss.subjectId || validSubjectIdSet.has(ss.subjectId))
        )
      : [];

    // Clean logs
    const validLogs = Array.isArray(parsed.logs)
      ? parsed.logs.filter((lg: any) => lg && typeof lg === 'object' && typeof lg.id === 'string')
      : [];

    const defaultState = loadDemoState();

    const sanitizedState: AppState = {
      studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim().length > 0
        ? parsed.studentName.trim().slice(0, 80)
        : defaultState.studentName,
      academicLevel: typeof parsed.academicLevel === 'string' && parsed.academicLevel.trim().length > 0
        ? parsed.academicLevel.trim().slice(0, 60)
        : defaultState.academicLevel,
      planTier: (parsed.planTier === 'pro') ? 'pro' : 'free',
      konanId: typeof parsed.konanId === 'string' && /^KN-[A-Z0-9]{4,10}$/i.test(parsed.konanId.trim())
        ? parsed.konanId.trim().toUpperCase()
        : defaultState.konanId,
      subjects: validSubjects,
      classSlots: validClassSlots,
      preferences: parsed.preferences && typeof parsed.preferences === 'object'
        ? { ...DEFAULT_PREFERENCES, ...parsed.preferences }
        : DEFAULT_PREFERENCES,
      studySessions: validStudySessions,
      logs: validLogs,
      completedOnboarding: Boolean(parsed.completedOnboarding),
      isDemoMode: Boolean(parsed.isDemoMode),
    };

    saveAppState(sanitizedState);
    return sanitizedState;
  } catch (err) {
    console.error('Invalid JSON structure for import', err);
  }
  return null;
}

/**
 * Generates an instant, portable cross-device transfer code (Mobile ➔ PC).
 * Enables instantaneous sync without waiting for cloud database provisioning.
 */
export function generateSyncCode(state: AppState): string {
  try {
    const payload = {
      v: 1,
      t: new Date().toISOString(),
      studentName: state.studentName,
      academicLevel: state.academicLevel,
      planTier: (state.planTier === 'pro' || state.userAccount?.planTier === 'pro') ? 'pro' : 'free',
      subjects: state.subjects || [],
      classSlots: state.classSlots || [],
      preferences: state.preferences || DEFAULT_PREFERENCES,
      studySessions: state.studySessions || [],
      logs: state.logs || [],
      completedOnboarding: state.completedOnboarding,
    };
    const json = JSON.stringify(payload);
    // Safe UTF-8 Base64 encoding
    const base64 = btoa(
      encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) =>
        String.fromCharCode(parseInt(p1, 16))
      )
    );
    return `KONAN-SYNC-${base64}`;
  } catch (err) {
    console.error('Failed to generate sync code:', err);
    return '';
  }
}

/**
 * Imports an instant sync code generated from another device (e.g. phone)
 * and reconstructs the complete student environment on this device (e.g. PC).
 */
export function importSyncCode(rawInput: string, currentAccount?: UserAccount): AppState | null {
  try {
    const input = rawInput.trim();
    let data: any = null;

    if (input.startsWith('KONAN-SYNC-')) {
      const base64 = input.replace(/^KONAN-SYNC-/, '');
      const decoded = decodeURIComponent(
        Array.prototype.map
          .call(atob(base64), (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      data = JSON.parse(decoded);
    } else if (input.startsWith('{')) {
      // Fallback: direct JSON paste
      data = JSON.parse(input);
    }

    if (!data || !Array.isArray(data.subjects)) {
      return null;
    }

    const resolvedImportTier: PlanTier = (data.planTier === 'pro') ? 'pro' : 'free';

    const importedState: AppState = {
      studentName: data.studentName || currentAccount?.name || 'Étudiant',
      academicLevel: data.academicLevel || currentAccount?.academicLevel || 'Licence Universitaire',
      planTier: resolvedImportTier,
      subjects: data.subjects || [],
      classSlots: data.classSlots || [],
      preferences: data.preferences || DEFAULT_PREFERENCES,
      studySessions: data.studySessions || [],
      logs: data.logs || [],
      completedOnboarding: data.completedOnboarding ?? (data.subjects.length > 0),
      isDemoMode: false,
      userAccount: currentAccount
        ? {
            ...currentAccount,
            name: data.studentName || currentAccount.name,
            academicLevel: data.academicLevel || currentAccount.academicLevel,
            planTier: resolvedImportTier,
            isGroupGuest: false,
          }
        : undefined,
    };

    return importedState;
  } catch (err) {
    console.error('Failed to import sync code:', err);
    return null;
  }
}

/**
 * Registers an ID or email as a known KONAN PLUS subscriber in local storage registry.
 * DÉSACTIVÉ : Modes Pro et Plus désactivés.
 */
export function registerPlusUser(_konanId?: string, _email?: string): void {
  try {
    localStorage.removeItem(PLUS_REGISTRY_KEY);
  } catch (e) {
    console.warn('Failed to clean plus registry:', e);
  }
}

/**
 * Deregisters an ID or email from the PLUS local registry when revoked/removed.
 */
export function deregisterPlusUser(identifier?: string): void {
  if (!identifier) return;
  try {
    const raw = localStorage.getItem(PLUS_REGISTRY_KEY);
    if (!raw) return;
    const registry: string[] = JSON.parse(raw);
    const cleanUpper = identifier.trim().toUpperCase();
    const cleanLower = identifier.trim().toLowerCase();
    const filtered = registry.filter(item => item !== cleanUpper && item !== cleanLower);
    localStorage.setItem(PLUS_REGISTRY_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.warn('Failed to deregister plus user:', e);
  }
}

/**
 * Checks whether an ID or email ALREADY has KONAN PLUS active.
 * RÈGLE ABSOLUE : Mode PRO et Mode PLUS désactivés.
 * TOUS les comptes sans aucune exception sont en Gratuit ('free').
 */
export function isTargetAlreadyPlus(_identifier: string): boolean {
  return false;
}

/**
 * Migration d'assainissement :
 * Seul le palier PLUS (réservé aux groupes et en attente des passerelles mobiles Wave / OM) est suspendu.
 * Les anciens comptes Plus ou invités de groupe retombent sur Gratuit.
 * Les comptes KONAN PRO sont intégralement préservés.
 */
export function enforcePlusAccountsMigration(): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    // 1. Purger l'ancien registre Plus
    localStorage.removeItem(PLUS_REGISTRY_KEY);

    // 2. Parcourir et assainir uniquement les comptes 'plus' résiduels
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      if (key.startsWith(USER_STORAGE_PREFIX) || key === DEMO_STORAGE_KEY || key === LEGACY_STORAGE_KEY) {
        try {
          const raw = localStorage.getItem(key);
          if (!raw) continue;
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            const hadPlus = parsed.planTier === 'plus'
              || parsed.userAccount?.planTier === 'plus'
              || Boolean(parsed.isGroupGuest) || Boolean(parsed.userAccount?.isGroupGuest);

            if (hadPlus) {
              const updatedState = {
                ...parsed,
                planTier: 'free',
                isGroupGuest: false,
                academicGoal: undefined,
                invitedIds: [],
                invitedEmails: [],
                coachingSessionsRemaining: 0,
                userAccount: parsed.userAccount ? {
                  ...parsed.userAccount,
                  planTier: 'free',
                  isGroupGuest: false,
                  academicGoal: undefined,
                  invitedIds: [],
                  invitedEmails: [],
                  coachingSessionsRemaining: 0,
                } : undefined,
              };

              localStorage.setItem(key, JSON.stringify(updatedState));
            }
          }
        } catch {}
      }
    }
  } catch (err) {
    console.warn('Erreur migration Plus vers gratuit:', err);
  }
}

export const enforceAllAccountsFreeMigration = enforcePlusAccountsMigration;

// Exécution immédiate au démarrage
enforcePlusAccountsMigration();

export const invitationBroadcastChannel = typeof window !== 'undefined' && typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('konan_plus_invitations_channel')
  : null;

/**
 * Notifications and invitations strictly expire and disappear after 24 hours.
 */
export const NOTIFICATION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export function isInvitationExpired(inv: { createdAt: string; updatedAt?: string; acceptedAt?: string }): boolean {
  const timestamp = inv.updatedAt || inv.acceptedAt || inv.createdAt;
  if (!timestamp) return false;
  const time = new Date(timestamp).getTime();
  if (isNaN(time)) return false;
  return (Date.now() - time) > NOTIFICATION_TTL_MS;
}

/**
 * Loads all invitations from storage and automatically purges items older than 24 hours.
 */
export function getPlusInvitations(): PlusInvitationNotification[] {
  try {
    const raw = localStorage.getItem(INVITATIONS_STORAGE_KEY);
    if (!raw) return [];
    const list: PlusInvitationNotification[] = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    
    // Automatically purge notifications older than 24 hours
    const fresh = list.filter(inv => !isInvitationExpired(inv));
    if (fresh.length !== list.length) {
      localStorage.setItem(INVITATIONS_STORAGE_KEY, JSON.stringify(fresh));
    }
    return fresh;
  } catch {
    return [];
  }
}

/**
 * Merges cloud invitations from Firestore with local invitations, ignoring expired ones.
 */
export function mergeInvitationsFromCloud(cloudInvitations: PlusInvitationNotification[]): PlusInvitationNotification[] {
  if (!Array.isArray(cloudInvitations) || cloudInvitations.length === 0) return getPlusInvitations();
  try {
    const local = getPlusInvitations();
    const map = new Map<string, PlusInvitationNotification>();
    local.forEach(inv => map.set(inv.id, inv));
    cloudInvitations.forEach(inv => {
      // Discard invitations older than 24 hours
      if (isInvitationExpired(inv)) return;

      const existing = map.get(inv.id);
      if (existing) {
        // Prevent stale cloud 'pending' status from reverting an already 'accepted' or 'declined' invitation
        if ((existing.status === 'accepted' || existing.status === 'declined') && inv.status === 'pending') {
          map.set(inv.id, {
            ...inv,
            status: existing.status,
            acceptedByName: existing.acceptedByName || inv.acceptedByName,
            acceptedByKonanId: existing.acceptedByKonanId || inv.acceptedByKonanId,
            acceptedAt: existing.acceptedAt || inv.acceptedAt,
            updatedAt: existing.updatedAt || inv.updatedAt,
          });
          return;
        }
      }
      map.set(inv.id, { ...(existing || {}), ...inv });
    });
    const merged = Array.from(map.values()).filter(inv => !isInvitationExpired(inv));
    localStorage.setItem(INVITATIONS_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return getPlusInvitations();
  }
}

/**
 * Saves a new invitation to storage and immediately syncs to Cloud Firestore and BroadcastChannel.
 */
export function savePlusInvitation(invitation: PlusInvitationNotification): void {
  try {
    const existing = getPlusInvitations();
    // Replace if already exists with same id or target
    const filtered = existing.filter(i => i.id !== invitation.id);
    filtered.push(invitation);
    localStorage.setItem(INVITATIONS_STORAGE_KEY, JSON.stringify(filtered));
    
    // Broadcast across tabs in the same browser
    invitationBroadcastChannel?.postMessage({ type: 'INVITATION_SAVED', invitation });
  } catch (err) {
    console.error('Failed to save invitation:', err);
  }

  // Cross-device synchronization via Cloud Firestore
  syncCloudPlusInvitation(invitation).catch((err) => {
    console.warn('Cloud invitation sync error:', err);
  });
}

/**
 * Gets all pending invitations for a specific user (by konanId or email) strictly within 24 hours.
 */
export function getPendingInvitationsForUser(konanId?: string, email?: string): PlusInvitationNotification[] {
  const invitations = getPlusInvitations();
  const cleanId = (konanId || '').trim().toLowerCase();
  const cleanIdAlpha = cleanId.replace(/[^a-z0-9]/g, '');
  const cleanEmail = (email || '').trim().toLowerCase();

  return invitations.filter(inv => {
    if (inv.status !== 'pending') return false;
    if (isInvitationExpired(inv)) return false;
    const target = (inv.targetKonanIdOrEmail || '').trim().toLowerCase();
    const targetAlpha = target.replace(/[^a-z0-9]/g, '');

    if (cleanId && (target === cleanId || (cleanIdAlpha && targetAlpha === cleanIdAlpha))) return true;
    if (cleanEmail && target === cleanEmail) return true;
    return false;
  });
}

/**
 * Updates status of an invitation ('accepted' or 'declined') locally and in Cloud Firestore.
 * Carries the accepted user's name and ID so the owner is notified with full credentials.
 */
export function updateInvitationStatus(
  id: string, 
  status: 'accepted' | 'declined',
  metadata?: { acceptedByName?: string; acceptedByKonanId?: string }
): void {
  try {
    const existing = getPlusInvitations();
    const updated = existing.map(inv => inv.id === id ? { 
      ...inv, 
      status,
      ...(metadata?.acceptedByName ? { acceptedByName: metadata.acceptedByName } : {}),
      ...(metadata?.acceptedByKonanId ? { acceptedByKonanId: metadata.acceptedByKonanId } : {}),
      acceptedAt: status === 'accepted' ? (inv.acceptedAt || new Date().toISOString()) : inv.acceptedAt,
      updatedAt: new Date().toISOString()
    } : inv);
    localStorage.setItem(INVITATIONS_STORAGE_KEY, JSON.stringify(updated));

    // Broadcast across tabs in the same browser
    invitationBroadcastChannel?.postMessage({ 
      type: 'STATUS_UPDATED', 
      id, 
      status,
      metadata 
    });
  } catch (err) {
    console.error('Failed to update invitation status:', err);
  }

  // Cross-device update via Cloud Firestore
  updateCloudInvitationStatus(id, status, metadata).catch((err) => {
    console.warn('Cloud invitation status update error:', err);
  });
}

/**
 * Removes an invitation completely from local storage and Cloud Firestore,
 * revokes access, and frees up the slot for a new member.
 */
export function removePlusInvitation(targetIdOrEmail: string, ownerKonanId?: string): void {
  try {
    const existing = getPlusInvitations();
    const cleanTarget = (targetIdOrEmail || '').trim().toLowerCase().replace(/[^a-z0-9@.]/g, '');
    const cleanOwnerId = (ownerKonanId || '').trim().toUpperCase();

    const toRemove: PlusInvitationNotification[] = [];
    const remaining = existing.filter(inv => {
      const invTarget = (inv.targetKonanIdOrEmail || '').trim().toLowerCase().replace(/[^a-z0-9@.]/g, '');
      const invAcceptedId = (inv.acceptedByKonanId || '').trim().toLowerCase().replace(/[^a-z0-9@.]/g, '');
      const invSenderId = (inv.senderKonanId || '').trim().toUpperCase();

      const matchesTarget = invTarget === cleanTarget || (invAcceptedId && invAcceptedId === cleanTarget);
      const matchesOwner = !cleanOwnerId || invSenderId === cleanOwnerId;

      if (matchesTarget && matchesOwner) {
        toRemove.push(inv);
        return false;
      }
      return true;
    });

    localStorage.setItem(INVITATIONS_STORAGE_KEY, JSON.stringify(remaining));

    // Deregister from Plus registry
    deregisterPlusUser(targetIdOrEmail);

    // Broadcast across tabs in the same browser
    invitationBroadcastChannel?.postMessage({ 
      type: 'STATUS_UPDATED', 
      targetIdOrEmail,
      removed: true 
    });

    // Delete or revoke in Cloud Firestore
    toRemove.forEach(inv => {
      deleteCloudPlusInvitation(inv.id).catch((err) => {
        console.warn('Cloud invitation deletion warning:', err);
      });
    });
  } catch (err) {
    console.error('Failed to remove invitation:', err);
  }
}


