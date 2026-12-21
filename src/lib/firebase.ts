import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  getAdditionalUserInfo,
  updateProfile,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  EmailAuthProvider,
  type User as FirebaseUser
} from 'firebase/auth';
import { checkAccountExists } from '../services/accountCheck';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
}

export const DEFAULT_FIREBASE_CONFIG: FirebaseConfig = {
  apiKey: "AIzaSyA4Azn3VXwTC2xdAsCm1yMKq0QEoDalzg4",
  authDomain: "konanai-ed046.firebaseapp.com",
  projectId: "konanai-ed046",
  storageBucket: "konanai-ed046.firebasestorage.app",
  messagingSenderId: "928627074050",
  appId: "1:928627074050:web:a5bc9ace090ba9347df31b",
};

/**
 * Retrieves the Firebase configuration strictly from environment variables or project fallback.
 */
export function getFirebaseConfig(): FirebaseConfig {
  // Chaque variable est lue nommément : lire « import.meta.env » en entier ferait copier par Vite
  // TOUTES les variables VITE_/NEXT_PUBLIC_ dans le code public (y compris d'éventuels secrets).
  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || DEFAULT_FIREBASE_CONFIG.apiKey,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || DEFAULT_FIREBASE_CONFIG.authDomain,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_CONFIG.projectId,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || DEFAULT_FIREBASE_CONFIG.storageBucket,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || DEFAULT_FIREBASE_CONFIG.messagingSenderId,
    appId: import.meta.env.VITE_FIREBASE_APP_ID || DEFAULT_FIREBASE_CONFIG.appId,
  };
}

/**
 * Checks if Firebase configuration environment variables are present and valid.
 */
export function isFirebaseConfigured(): boolean {
  const config = getFirebaseConfig();
  return Boolean(config.apiKey && config.projectId && config.authDomain);
}

import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  doc,
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  getDocsFromServer, 
  type QuerySnapshot, 
  type DocumentData 
} from 'firebase/firestore';

/** Normalizes an identifier (Konan ID or email) for invitation matching. */
function normalizeInviteTarget(value: string | undefined | null): string {
  return (value || '').trim().toLowerCase();
}

/** Alphanumeric-only variant (tolerates dashes/spaces typed in Konan IDs). */
function alphaInviteTarget(value: string | undefined | null): string {
  return normalizeInviteTarget(value).replace(/[^a-z0-9@.]/g, '');
}

/**
 * Initializes or retrieves the Firebase app instance safely without throwing unhandled top-level errors.
 */
function getFirebaseApp() {
  try {
    if (getApps().length > 0) {
      return getApp();
    }
    const config = getFirebaseConfig();
    if (config.apiKey && config.projectId) {
      return initializeApp(config);
    }
  } catch (err) {
    console.warn('[Firebase] Safe initialization warning:', err);
  }
  return null;
}

const safeApp = getFirebaseApp();
export const app = safeApp;
export const auth = safeApp ? getAuth(safeApp) : null;
/**
 * Firestore avec cache PERSISTANT (IndexedDB) : emploi du temps, progression et réglages déjà chargés
 * restent lisibles sans Internet, et les écritures faites hors ligne partent toutes seules au retour du
 * réseau. Plusieurs onglets ouverts partagent le même cache. Navigateur sans IndexedDB (navigation
 * privée…) : Firestore garde un cache en mémoire, l'application marche comme avant.
 */
function createFirestore(firebaseApp: NonNullable<typeof safeApp>) {
  try {
    return initializeFirestore(firebaseApp, {
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    });
  } catch (err) {
    console.warn('[Firebase] Cache hors ligne indisponible, Firestore sans persistance :', err);
    return getFirestore(firebaseApp);
  }
}
export const db = safeApp ? createFirestore(safeApp) : null;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// CIRCUIT BREAKER FIRESTORE : Protection anti-quota épuisé et anti-crash
let isFirestoreQuotaExhausted = false;
let quotaExhaustedTimestamp = 0;
const QUOTA_COOLDOWN_MS = 15 * 60 * 1000; // 15 min de pause si quota atteint

export function isFirestoreQuotaBlocked(): boolean {
  if (!isFirestoreQuotaExhausted) return false;
  if (Date.now() - quotaExhaustedTimestamp > QUOTA_COOLDOWN_MS) {
    isFirestoreQuotaExhausted = false;
    return false;
  }
  return true;
}

export function reportFirestoreError(err: any): void {
  const msg = err?.message || String(err || '');
  const code = err?.code || '';
  if (code === 'resource-exhausted' || msg.includes('resource-exhausted') || msg.includes('Quota exceeded')) {
    if (!isFirestoreQuotaExhausted) {
      console.warn('[KONAN Firebase] Quota Cloud Firestore temporairement atteint. Protection activée : utilisation sécurisée du stockage local sans coupure.');
    }
    isFirestoreQuotaExhausted = true;
    quotaExhaustedTimestamp = Date.now();
  }
}

export interface RealAuthUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified?: boolean;
  isNewUser?: boolean;
}

/** Erreur de connexion avec un code lisible par l'interface (auth/user-not-found, auth/email-already-in-use…). */
function authError(code: string, message: string): Error {
  const err = new Error(message);
  (err as any).code = code;
  return err;
}

/**
 * Mot de passe d'un NOUVEAU compte : au moins 8 caractères, avec des lettres et des chiffres.
 * Renvoie le problème à afficher, ou null si le mot de passe convient.
 */
export function checkNewPassword(password: string): string | null {
  const p = String(password || '');
  if (p.length < 8) return 'Ton mot de passe doit comporter au moins 8 caractères.';
  if (!/[A-Za-zÀ-ÿ]/.test(p) || !/\d/.test(p)) return 'Ton mot de passe doit contenir des lettres ET des chiffres.';
  return null;
}

/**
 * Mode de connexion Google :
 * - 'login'  : « J'ai déjà un compte » — le compte Google doit déjà exister dans KONAN ;
 * - 'signup' : inscription d'un nouveau — le compte Google ne doit PAS encore exister ;
 * - 'any'    : ancien comportement (connexion ou création).
 */
export type GoogleAuthMode = 'login' | 'signup' | 'any';
const GOOGLE_MODE_KEY = 'konan_google_auth_mode';

/** Applique la règle du mode après une connexion Google (popup ou redirection). */
async function enforceGoogleMode(mode: GoogleAuthMode, user: FirebaseUser, isNewUser: boolean): Promise<void> {
  if (mode === 'login' && isNewUser) {
    // Google vient de créer un compte : ce n'était donc pas un compte KONAN existant -> on l'annule
    try { await user.delete(); } catch { /* supprimé ou session déjà fermée */ }
    try { if (auth) await firebaseSignOut(auth); } catch { /* ignore */ }
    throw authError('auth/user-not-found', "Aucun compte KONAN n'existe avec ce compte Google. Crée ton compte en touchant « Commencer ».");
  }
  if (mode === 'signup' && !isNewUser) {
    try { if (auth) await firebaseSignOut(auth); } catch { /* ignore */ }
    throw authError('auth/email-already-in-use', 'Ce compte Google est déjà inscrit sur KONAN. Connecte-toi avec « J’ai déjà un compte ».');
  }
}

/**
 * Checks whether an email/Gmail address already exists in Firebase Auth,
 * Cloud Firestore `users` collection, or local storage.
 */
export async function checkEmailExistsInDatabase(email: string): Promise<boolean> {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail) return false;

  // 1. Check Firebase Auth sign-in methods
  if (auth) {
    try {
      const methods = await fetchSignInMethodsForEmail(auth, cleanEmail);
      if (Array.isArray(methods) && methods.length > 0) {
        return true;
      }
    } catch {
      // Enumeration protection may be enabled; proceed to Firestore check
    }
  }

  // 2. Check Cloud Firestore `users` collection
  if (db && !isFirestoreQuotaBlocked()) {
    try {
      const usersRef = collection(db, 'users');
      const q1 = query(usersRef, where('email', '==', cleanEmail));
      const snap1 = await getDocs(q1);
      if (!snap1.empty) return true;

      const q2 = query(usersRef, where('userAccount.email', '==', cleanEmail));
      const snap2 = await getDocs(q2);
      if (!snap2.empty) return true;
    } catch (err) {
      reportFirestoreError(err);
    }
  }

  return false;
}

/**
 * Helper to detect mobile browsers where popups might be blocked or undesirable
 */
export function isMobileBrowser(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
}

/**
 * Real Google Sign-in with Popup via Firebase Authentication
 */
export async function signInWithGoogleReal(mode: GoogleAuthMode = 'any'): Promise<RealAuthUser> {
  if (!auth) {
    throw new Error('CONFIG_MISSING: Firebase n\'est pas encore configuré.');
  }

  // Bascule automatique de 127.0.0.1 vers localhost si nécessaire pour Google OAuth
  if (typeof window !== 'undefined' && window.location.hostname === '127.0.0.1') {
    const targetUrl = window.location.href.replace('127.0.0.1', 'localhost');
    console.info('[KONAN Auth] Bascule de 127.0.0.1 vers localhost pour autoriser Firebase OAuth...');
    window.location.href = targetUrl;
    return new Promise(() => {});
  }

  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const additionalInfo = getAdditionalUserInfo(result);
    await enforceGoogleMode(mode, user, additionalInfo?.isNewUser === true);
    let alreadyExists = additionalInfo?.isNewUser === false;

    if (!alreadyExists && db && !isFirestoreQuotaBlocked()) {
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          alreadyExists = true;
        }
      } catch (err) {
        reportFirestoreError(err);
      }
    }

    if (!alreadyExists && typeof window !== 'undefined' && window.localStorage) {
      try {
        if (window.localStorage.getItem(`konan_ai_user_state_${user.uid}`)) {
          alreadyExists = true;
        }
      } catch {
        // Ignore storage error
      }
    }

    return {
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      isNewUser: !alreadyExists,
    };
  } catch (error: any) {
    console.error('Firebase Google Sign-In Error:', error?.code);

    // Règle du mode (compte inexistant / déjà inscrit) : message tel quel
    if (error.code === 'auth/user-not-found' || error.code === 'auth/email-already-in-use') throw error;
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('La fenêtre de connexion Google a été fermée avant la validation.');
    }
    if (error.code === 'auth/unauthorized-domain') {
      if (typeof window !== 'undefined' && window.location.hostname === '127.0.0.1') {
        const targetUrl = window.location.href.replace('127.0.0.1', 'localhost');
        window.location.href = targetUrl;
        return new Promise(() => {});
      }
      const err = new Error('Domaine non autorisé. Ouvrez l\'application sur http://localhost:5173 ou connectez-vous par Email.');
      (err as any).code = 'auth/unauthorized-domain';
      throw err;
    }
    if (error.code === 'auth/popup-blocked') {
      const err = new Error('POPUP_BLOCKED');
      (err as any).code = 'auth/popup-blocked';
      throw err;
    }
    if (error.code === 'auth/cancelled-popup-request') {
      throw new Error('Requête annulée suite à une ouverture concurrente.');
    }
    if (error.code === 'auth/network-request-failed') {
      // Plus aucune « session de démonstration » sans vraie connexion, même en local
      throw new Error('Erreur de réseau : vérifiez votre connexion Internet.');
    }

    throw new Error(error.message || 'Une erreur est survenue lors de la connexion Google.');
  }
}

/**
 * Real Google Sign-in via Redirect (ideal for Mobile Safari / Chrome Mobile)
 */
export async function signInWithGoogleRedirectReal(mode: GoogleAuthMode = 'any'): Promise<void> {
  if (!auth) {
    throw new Error('CONFIG_MISSING: Firebase n\'est pas configuré.');
  }
  // Le mode est retrouvé au retour de Google (la page est rechargée entre-temps)
  try { sessionStorage.setItem(GOOGLE_MODE_KEY, mode); } catch { /* ignore */ }

  if (typeof window !== 'undefined' && window.location.hostname === '127.0.0.1') {
    window.location.href = window.location.href.replace('127.0.0.1', 'localhost');
    return new Promise(() => {});
  }

  try {
    await signInWithRedirect(auth, googleProvider);
  } catch (error: any) {
    console.error('Firebase Google Redirect Error:', error);
    if (error.code === 'auth/unauthorized-domain') {
      const err = new Error('UNAUTHORIZED_DOMAIN');
      (err as any).code = 'auth/unauthorized-domain';
      throw err;
    }
    throw new Error(error.message || 'Une erreur est survenue lors de la redirection Google.');
  }
}

/**
 * Check redirect result when app reloads after a Google redirect
 */
export async function checkGoogleRedirectResult(): Promise<RealAuthUser | null> {
  if (!auth) return null;
  try {
    const result = await getRedirectResult(auth);
    if (result && result.user) {
      let mode: GoogleAuthMode = 'any';
      try {
        mode = (sessionStorage.getItem(GOOGLE_MODE_KEY) as GoogleAuthMode) || 'any';
        sessionStorage.removeItem(GOOGLE_MODE_KEY);
      } catch { /* ignore */ }
      await enforceGoogleMode(mode, result.user, getAdditionalUserInfo(result)?.isNewUser === true);
      return {
        uid: result.user.uid,
        displayName: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
      };
    }
    return null;
  } catch (error: any) {
    console.error('Firebase Redirect Result Error:', error?.code);
    // Compte Google inexistant (connexion) ou déjà inscrit (inscription) : le message doit s'afficher
    if (error.code === 'auth/user-not-found' || error.code === 'auth/email-already-in-use') throw error;
    if (error.code === 'auth/unauthorized-domain') {
      const err = new Error('UNAUTHORIZED_DOMAIN');
      (err as any).code = 'auth/unauthorized-domain';
      throw err;
    }
    return null;
  }
}

/**
 * Real Firebase Sign-In with Email & Password
 */
export async function signInWithEmailReal(
  email: string, 
  password: string
): Promise<RealAuthUser> {
  if (!auth) {
    throw new Error('CONFIG_MISSING: Firebase n\'est pas configuré.');
  }

  const cleanEmail = (email || '').trim().toLowerCase();

  // 1. On essaie D'ABORD la connexion : un email et un mot de passe justes passent toujours.
  //    (La connexion ne crée jamais de compte : aucun risque de « création en douce ».)
  //    La vérification « ce compte existe-t-il ? » ne sert qu'à EXPLIQUER un refus : elle ne bloque
  //    plus une connexion valide quand le serveur de vérification est saturé ou indisponible.
  try {
    const result = await signInWithEmailAndPassword(auth, cleanEmail, password);
    const user = result.user;
    return {
      uid: user.uid,
      displayName: user.displayName || user.email?.split('@')[0] || 'Étudiant',
      email: user.email,
      photoURL: user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.email || 'User')}`,
      isNewUser: false,
    };
  } catch (error: any) {
    console.error('Firebase Email Sign-In Error:', error?.code);

    if (
      error.code === 'auth/user-not-found' ||
      error.code === 'auth/wrong-password' ||
      error.code === 'auth/invalid-credential' ||
      error.code === 'auth/invalid-login-credentials'
    ) {
      // 2. Refus : on demande au serveur POURQUOI, pour donner le bon conseil à l'élève
      let account: { exists: boolean | null; providers: string[]; disabled?: boolean } = { exists: null, providers: [] };
      try {
        account = await checkAccountExists(cleanEmail);
      } catch {
        // vérification saturée : message général
      }
      if (account.exists === false) {
        throw authError('auth/user-not-found', "Ce compte n'existe pas dans KONAN. Crée ton compte en touchant « Commencer ».");
      }
      if (account.exists && account.disabled) {
        throw authError('auth/user-disabled', 'Ce compte étudiant a été désactivé.');
      }
      if (account.exists && !account.providers.includes('password') && account.providers.includes('google.com')) {
        // Firebase remplace le mot de passe par Google quand on se connecte un jour avec Google sur la même adresse
        throw authError(
          'auth/use-google',
          'Ce compte se connecte avec Google (tu t’es déjà connecté avec Google sur cette adresse). Touche « Se connecter avec Google », ou reçois un lien pour créer un mot de passe.',
        );
      }
      throw authError(
        'auth/invalid-credential',
        account.exists
          ? 'Mot de passe incorrect. Vérifie les majuscules, ou reçois un lien pour en choisir un nouveau.'
          : 'Adresse email ou mot de passe incorrect.',
      );
    }
    if (error.code === 'auth/invalid-email') {
      throw new Error('Adresse email invalide.');
    }
    if (error.code === 'auth/user-disabled') {
      throw new Error('Ce compte étudiant a été désactivé.');
    }
    if (error.code === 'auth/too-many-requests') {
      throw new Error('Trop de tentatives infructueuses. Veuillez patienter un instant avant de réessayer.');
    }
    if (error.code === 'auth/operation-not-allowed') {
      throw new Error('Le fournisseur Email/Mot de passe n\'a pas encore été activé dans votre console Firebase (Authentication > Sign-in method).');
    }
    if (error.code === 'auth/network-request-failed') {
      throw new Error('Erreur de réseau : vérifiez votre connexion Internet.');
    }

    throw new Error(error.message || 'Erreur lors de la connexion par email.');
  }
}

/**
 * Real Firebase Sign-Up (Account Creation) with Email & Password
 */
export async function signUpWithEmailReal(
  email: string, 
  password: string, 
  displayName?: string
): Promise<RealAuthUser> {
  if (!auth) {
    throw new Error('CONFIG_MISSING: Firebase n\'est pas configuré.');
  }

  const cleanEmail = (email || '').trim().toLowerCase();

  // Mot de passe solide pour tout nouveau compte
  const passwordProblem = checkNewPassword(password);
  if (passwordProblem) throw authError('auth/weak-password', passwordProblem);

  // L'adresse ne doit PAS déjà avoir un compte : sinon on invite à se connecter (jamais de connexion en douce).
  // Vérification saturée : Firebase tranche (il refuse de toute façon une adresse déjà inscrite).
  let account: { exists: boolean | null; providers: string[] } = { exists: null, providers: [] };
  try {
    account = await checkAccountExists(cleanEmail);
  } catch {
    // on laisse Firebase décider
  }
  if (account.exists) {
    throw authError(
      'auth/email-already-in-use',
      account.providers.includes('google.com') && !account.providers.includes('password')
        ? 'Ce compte existe déjà (créé avec Google). Connecte-toi avec le bouton Google.'
        : 'Ce compte existe déjà. Connecte-toi avec ton mot de passe.',
    );
  }

  try {
    const result = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    const user = result.user;

    const finalName = displayName?.trim() || cleanEmail.split('@')[0] || 'Étudiant';
    const finalAvatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(finalName)}`;

    try {
      await updateProfile(user, {
        displayName: finalName,
        photoURL: finalAvatar,
      });
    } catch (profileErr) {
      console.warn('Could not update initial profile fields:', profileErr);
    }

    // Automatically send verification email upon registration
    try {
      await sendEmailVerification(user);
    } catch (emailVerifErr) {
      console.warn('Could not send initial email verification:', emailVerifErr);
    }

    return {
      uid: user.uid,
      displayName: finalName,
      email: user.email,
      photoURL: finalAvatar,
      emailVerified: user.emailVerified,
      isNewUser: true,
    };
  } catch (error: any) {
    console.error('Firebase Email Sign-Up Error:', error);

    // Le compte existe déjà : on ne connecte JAMAIS en douce, on invite à se connecter
    if (error.code === 'auth/email-already-in-use') {
      throw authError('auth/email-already-in-use', 'Ce compte existe déjà. Connecte-toi avec ton mot de passe.');
    }

    if (error.code === 'auth/weak-password') {
      throw authError('auth/weak-password', 'Mot de passe trop faible : au moins 8 caractères, avec des lettres et des chiffres.');
    }
    if (error.code === 'auth/invalid-email') {
      throw new Error('Format d\'adresse email invalide.');
    }
    if (error.code === 'auth/operation-not-allowed') {
      throw new Error('Le fournisseur Email/Mot de passe n\'a pas encore été activé dans votre console Firebase.');
    }
    if (error.code === 'auth/network-request-failed') {
      throw new Error('Erreur de réseau : vérifiez votre connexion Internet.');
    }

    throw new Error(error.message || 'Erreur lors de la création de votre compte.');
  }
}

/**
 * Real Firebase Password Reset Email
 */
export async function resetPasswordReal(email: string): Promise<void> {
  if (!auth) {
    throw new Error('CONFIG_MISSING: Firebase n\'est pas configuré.');
  }

  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (error: any) {
    console.error('Firebase Password Reset Error:', error);
    if (error.code === 'auth/user-not-found') {
      throw new Error('Aucun compte n\'est associé à cette adresse email.');
    }
    if (error.code === 'auth/invalid-email') {
      throw new Error('Adresse email invalide.');
    }
    if (error.code === 'auth/too-many-requests') {
      throw new Error('Trop de demandes récentes. Veuillez patienter quelques minutes avant de renouveler la réinitialisation.');
    }
    throw new Error(error.message || 'Impossible d\'envoyer l\'email de réinitialisation.');
  }
}

/**
 * Resends email verification to the currently logged in user
 */
export async function sendVerificationEmailToCurrentUser(): Promise<void> {
  if (!auth?.currentUser) {
    throw new Error('Aucun utilisateur connecté.');
  }
  await sendEmailVerification(auth.currentUser);
}

/**
 * Sign out user from Firebase
 */
export async function signOutReal(): Promise<void> {
  if (!auth) return;
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Firebase Sign-Out Error:', error);
  }
}

/** Mode de connexion du compte ouvert : 'password' (e-mail), 'google', ou null (pas connecté). */
export function currentSignInMethod(): 'password' | 'google' | null {
  const user = auth?.currentUser;
  if (!user) return null;
  const ids = user.providerData.map((p) => p.providerId);
  if (ids.includes('password')) return 'password';
  if (ids.includes('google.com')) return 'google';
  return null;
}

/**
 * « Supprimer mon compte » : l'élève prouve d'abord que c'est bien lui (mot de passe ou Google),
 * puis le serveur efface toutes ses données et son compte. Codes d'erreur : NOT_SIGNED_IN,
 * WRONG_PASSWORD, REAUTH_CANCELLED, REAUTH_REQUIRED, DELETE_FAILED, NETWORK.
 */
export async function deleteMyAccountReal(password?: string): Promise<void> {
  const user = auth?.currentUser;
  if (!user) throw new Error('NOT_SIGNED_IN');
  try {
    if (currentSignInMethod() === 'password') {
      if (!password || !user.email) throw new Error('WRONG_PASSWORD');
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
    } else {
      await reauthenticateWithPopup(user, googleProvider);
    }
  } catch (e: any) {
    const code = String(e?.code || e?.message || '');
    if (/wrong-password|invalid-credential|invalid-login|WRONG_PASSWORD/.test(code)) throw new Error('WRONG_PASSWORD');
    if (/too-many-requests/.test(code)) throw new Error('TOO_MANY_ATTEMPTS');
    if (/popup|cancelled|user-mismatch/.test(code)) throw new Error('REAUTH_CANCELLED');
    if (/network/.test(code)) throw new Error('NETWORK');
    throw new Error('REAUTH_CANCELLED');
  }
  let res: Response;
  try {
    const token = await user.getIdToken(true); // jeton neuf : il porte l'heure de la nouvelle connexion
    res = await fetch('/api/account-exists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'delete' }),
    });
  } catch {
    throw new Error('NETWORK');
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) throw new Error(json?.error === 'REAUTH_REQUIRED' ? 'REAUTH_REQUIRED' : 'DELETE_FAILED');
}

/**
 * Listen to real Firebase auth state changes
 */
export function onFirebaseAuthStateChange(callback: (user: FirebaseUser | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

let lastSyncedHashByUid: Record<string, string> = {};

export type CloudSyncStatus = 'connected' | 'needs_activation' | 'offline' | 'checking';

export interface CloudStatusInfo {
  status: CloudSyncStatus;
  message?: string;
  consoleUrl: string;
  lastCheckedAt?: string;
}

export const FIREBASE_CONSOLE_FIRESTORE_URL = 'https://console.firebase.google.com/project/konanai-ed046/firestore';

/**
 * Checks the real-time operational status of Cloud Firestore on project konanai-ed046.
 * Distinguishes between:
 * - 'connected': Firestore database is created and ready for multi-device sync.
 * - 'needs_activation': Cloud Firestore API is disabled or database not created in Firebase Console.
 * - 'offline': Device has no active Internet connection.
 */
export async function checkCloudSyncStatus(uid?: string): Promise<CloudStatusInfo> {
  if (!db) {
    return {
      status: 'needs_activation',
      message: 'Firestore non initialisé.',
      consoleUrl: FIREBASE_CONSOLE_FIRESTORE_URL,
      lastCheckedAt: new Date().toISOString(),
    };
  }

  const targetUid = uid || auth?.currentUser?.uid || 'health-check-probe';

  try {
    const probeRef = doc(db, 'users', targetUid);
    const snapPromise = getDoc(probeRef);
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('TIMEOUT_OFFLINE')), 6000)
    );
    await Promise.race([snapPromise, timeoutPromise]);

    return {
      status: 'connected',
      message: 'Cloud Firestore opérationnel. Synchronisation multi-appareils active.',
      consoleUrl: FIREBASE_CONSOLE_FIRESTORE_URL,
      lastCheckedAt: new Date().toISOString(),
    };
  } catch (err: any) {
    const errMsg = String(err?.message || '');
    const errCode = String(err?.code || '');

    if (
      errMsg.includes('Cloud Firestore API has not been used') ||
      errMsg.includes('disabled') ||
      errCode === 'permission-denied'
    ) {
      return {
        status: 'needs_activation',
        message: 'Base Cloud Firestore non créée dans la Console Firebase. Cliquez pour l’activer en 1 clic.',
        consoleUrl: FIREBASE_CONSOLE_FIRESTORE_URL,
        lastCheckedAt: new Date().toISOString(),
      };
    }

    if (errMsg === 'TIMEOUT_OFFLINE' || errCode === 'unavailable' || !navigator.onLine) {
      return {
        status: 'offline',
        message: 'Connexion Internet instable ou hors ligne.',
        consoleUrl: FIREBASE_CONSOLE_FIRESTORE_URL,
        lastCheckedAt: new Date().toISOString(),
      };
    }

    return {
      status: 'needs_activation',
      message: errMsg || 'Accès Cloud Firestore en attente de configuration.',
      consoleUrl: FIREBASE_CONSOLE_FIRESTORE_URL,
      lastCheckedAt: new Date().toISOString(),
    };
  }
}

/**
 * Persists user state directly to Cloud Firestore so all devices (PC, mobile, tablet)
 * share the exact same schedule, subjects, and study plans.
 */
/** Compte en cours de suppression : plus aucune copie vers le cloud (sinon la fiche effacée renaîtrait). */
let cloudSyncBlocked = false;
export function setCloudSyncBlocked(blocked: boolean): void {
  cloudSyncBlocked = blocked;
}
export function isCloudSyncBlocked(): boolean {
  return cloudSyncBlocked;
}

export async function syncUserStateToCloud(uid: string, data: any): Promise<{ success: boolean; error?: string }> {
  if (cloudSyncBlocked) return { success: false, error: 'ACCOUNT_DELETION' };
  if (!db || !uid || isFirestoreQuotaBlocked()) return { success: false, error: 'Database or UID missing or quota protected' };

  try {
    const userRef = doc(db, 'users', uid);
    // Sanitize data (remove undefined fields that Firestore doesn't like)
    const sanitized = JSON.parse(JSON.stringify(data));
    // L'Or (gold) et les skins achetés (unlockedItems) sont strictement gérés côté serveur : ne jamais les écraser par un cache local
    delete sanitized.gold;
    delete sanitized.unlockedItems;
    // Cadres de l'Événement Fêtes (gardés à vie) : écrits seulement par le serveur (api/_holidayEvent.js)
    delete sanitized.frames;

    // GARDE STRICTE DE CONFIDENTIALITÉ / RGPD :
    // Tant que l'utilisateur n'a pas accepté la politique de confidentialité,
    // son compte Google, son email et ses données ne doivent JAMAIS être enregistrés dans Firestore.
    const isConsentAccepted = Boolean(sanitized.privacyPolicyAccepted || sanitized.userAccount?.privacyPolicyAccepted);
    if (!isConsentAccepted) {
      console.warn(`[Firebase] syncUserStateToCloud BLOQUÉ pour ${uid} : la politique de confidentialité n'a pas encore été acceptée.`);
      return { success: false, error: 'PRIVACY_POLICY_NOT_ACCEPTED' };
    }

    // Guard 1: Prevent a freshly opened unhydrated device from wiping existing cloud subjects
    if (!sanitized.subjects || sanitized.subjects.length === 0) {
      const existing = await loadUserStateFromCloud(uid);
      if (existing && existing.subjects && existing.subjects.length > 0) {
        console.warn('Prevented accidental overwrite of cloud state by empty local state');
        // Le planning du compte est protégé, mais un nom, une classe, la batterie KONÉ ou une photo modifiés plus
        // récemment sur ce téléphone sont quand même enregistrés (jamais perdus à la reconnexion).
        const localTime = Date.parse(sanitized.profileUpdatedAt || '') || 0;
        const cloudTime = Date.parse(existing.profileUpdatedAt || '') || 0;
        const localBatteryTime = Date.parse(sanitized.koneBatteryUpdatedAt || '') || 0;
        const cloudBatteryTime = Date.parse(existing.koneBatteryUpdatedAt || '') || 0;
        const batteryMissingInCloud = typeof existing.koneBattery !== 'number';
        if (localTime > cloudTime || localBatteryTime > cloudBatteryTime || batteryMissingInCloud) {
          const patch: Record<string, unknown> = { lastSyncedAt: new Date().toISOString() };
          if (localTime > cloudTime) {
            Object.assign(patch, JSON.parse(JSON.stringify({
              konanId: sanitized.konanId || sanitized.userAccount?.konanId,
              studentName: sanitized.studentName,
              academicLevel: sanitized.academicLevel,
              profileUpdatedAt: sanitized.profileUpdatedAt,
              userAccount: {
                konanId: sanitized.userAccount?.konanId || sanitized.konanId,
                name: sanitized.userAccount?.name,
                academicLevel: sanitized.userAccount?.academicLevel,
                customAvatar: sanitized.userAccount?.customAvatar,
                koneBattery: typeof sanitized.koneBattery === 'number' ? sanitized.koneBattery : 100,
              },
            })));
          }
          if (localBatteryTime >= cloudBatteryTime || batteryMissingInCloud) {
            patch.koneBattery = typeof sanitized.koneBattery === 'number' ? sanitized.koneBattery : (typeof existing.koneBattery === 'number' ? existing.koneBattery : 100);
            patch.koneBatteryUpdatedAt = sanitized.koneBatteryUpdatedAt || existing.koneBatteryUpdatedAt || new Date().toISOString();
            if (Array.isArray(sanitized.konePenalizedKeys)) patch.konePenalizedKeys = sanitized.konePenalizedKeys;
            if (sanitized.koneBaselineDate) patch.koneBaselineDate = sanitized.koneBaselineDate;
          }
          await setDoc(userRef, patch, { merge: true });
        }
        return { success: false, error: 'BLOCKED_OVERWRITE_PROTECTION' };
      }
    }

    // Guard 2: Prevent unhydrated payloads without exam dates from wiping out existing cloud homework/exam dates
    if (Array.isArray(sanitized.subjects) && sanitized.subjects.length > 0) {
      const incomingHasExams = sanitized.subjects.some((s: any) => Boolean(s.examDate));
      if (!incomingHasExams) {
        const existing = await loadUserStateFromCloud(uid);
        if (existing && Array.isArray(existing.subjects) && existing.subjects.some((s: any) => Boolean(s.examDate))) {
          sanitized.subjects = sanitized.subjects.map((sub: any) => {
            const cloudSub = existing.subjects.find((cs: any) => 
              cs.id === sub.id || (cs.name && sub.name && cs.name.toLowerCase().trim() === sub.name.toLowerCase().trim())
            );
            if (cloudSub?.examDate) {
              return {
                ...sub,
                examDate: cloudSub.examDate,
                examType: sub.examType || cloudSub.examType || 'devoir',
                examTime: sub.examTime || cloudSub.examTime,
              };
            }
            return sub;
          });
        }
      }
    }

    const currentHash = JSON.stringify(sanitized);
    if (lastSyncedHashByUid[uid] === currentHash) {
      return { success: true };
    }

    await setDoc(userRef, {
      ...sanitized,
      lastSyncedAt: new Date().toISOString()
    }, { merge: true });

    // CRITICAL FIX: Only update hash after successful setDoc to allow retries on temporary failures
    lastSyncedHashByUid[uid] = currentHash;
    return { success: true };
  } catch (err: any) {
    reportFirestoreError(err);
    console.warn('Firestore sync failed (offline or permissions):', err?.message || err);
    return { success: false, error: err?.message || 'SYNC_ERROR' };
  }
}

/**
 * Loads the user state from Cloud Firestore with a resilient timeout.
 */
export async function loadUserStateFromCloud(uid: string): Promise<any | null> {
  if (!db || !uid || isFirestoreQuotaBlocked()) return null;
  try {
    const userRef = doc(db, 'users', uid);
    const snapPromise = getDoc(userRef);
    // 8-second resilient timeout for mobile networks
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000));
    const snap: any = await Promise.race([snapPromise, timeoutPromise]);
    if (snap && typeof snap.exists === 'function' && snap.exists()) {
      return snap.data();
    }
  } catch (err) {
    reportFirestoreError(err);
    console.warn('Firestore load failed (offline or permissions):', err);
  }
  return null;
}

/**
 * One-shot retrieval of user cloud state (replaces deprecated continuous onSnapshot listeners).
 */
export function listenToUserCloudState(
  uid: string, 
  onUpdate: (data: any) => void,
  onError?: (err: any) => void
): () => void {
  if (!db || !uid || isFirestoreQuotaBlocked()) return () => {};
  loadUserStateFromCloud(uid).then(data => {
    if (data) onUpdate(data);
  }).catch(err => {
    if (onError) onError(err);
  });
  return () => {};
}

/**
 * Persists an invitation to Cloud Firestore for cross-device real-time sync.
 */
export async function syncCloudPlusInvitation(invitation: any): Promise<boolean> {
  if (!db || !invitation?.id) return false;
  try {
    const currentUid = auth?.currentUser?.uid || '';
    const currentEmail = auth?.currentUser?.email || '';
    const invRef = doc(db, 'plus_invitations', invitation.id);
    await setDoc(invRef, {
      ...invitation,
      id: invitation.id,
      senderUid: invitation.senderUid || currentUid,
      senderEmail: invitation.senderEmail || currentEmail,
      targetNormalized: normalizeInviteTarget(invitation.targetKonanIdOrEmail),
      targetAlpha: alphaInviteTarget(invitation.targetKonanIdOrEmail),
      targetUpper: (invitation.targetKonanIdOrEmail || '').trim().toUpperCase(),
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (err) {
    console.warn('Failed to sync invitation to Cloud Firestore:', err);
    return false;
  }
}

/**
 * Updates status of an invitation in Cloud Firestore.
 */
export async function updateCloudInvitationStatus(
  id: string, 
  status: 'accepted' | 'declined',
  metadata?: { acceptedByName?: string; acceptedByKonanId?: string }
): Promise<boolean> {
  if (!db || !id) return false;
  try {
    const invRef = doc(db, 'plus_invitations', id);
    const payload: any = {
      status,
      updatedAt: new Date().toISOString()
    };
    if (metadata?.acceptedByName) payload.acceptedByName = metadata.acceptedByName;
    if (metadata?.acceptedByKonanId) payload.acceptedByKonanId = metadata.acceptedByKonanId;

    try {
      await updateDoc(invRef, payload);
      return true;
    } catch {
      try {
        await setDoc(invRef, payload, { merge: true });
        return true;
      } catch (detailErr) {
        // Safe fallback: if security rules only allow status + updatedAt, perform minimal update
        console.warn('Detailed cloud status update failed, falling back to minimal status:', detailErr);
        await updateDoc(invRef, {
          status,
          updatedAt: new Date().toISOString()
        }).catch(async () => {
          await setDoc(invRef, {
            status,
            updatedAt: new Date().toISOString()
          }, { merge: true });
        });
        return true;
      }
    }
  } catch (err) {
    console.warn('Failed to update invitation status in Cloud Firestore:', err);
    return false;
  }
}

/**
 * Deletes or revokes an invitation from Cloud Firestore so removed members lose access.
 */
export async function deleteCloudPlusInvitation(id: string): Promise<boolean> {
  if (!db || !id) return false;
  try {
    const invRef = doc(db, 'plus_invitations', id);
    // 1. First set status to 'declined' so any real-time listener immediately knows they are removed
    await setDoc(invRef, {
      status: 'declined',
      updatedAt: new Date().toISOString()
    }, { merge: true });

    // 2. Also try deleteDoc
    try {
      await deleteDoc(invRef);
    } catch {
      // If Firestore rules only permit status update, status: declined is already active
    }
    return true;
  } catch (err) {
    console.warn('Failed to delete invitation in Cloud Firestore:', err);
    return false;
  }
}

/**
 * Builds server-side filtered queries matching a student's Konan ID / email.
 * Legacy docs (no targetAlpha) are still matched through targetNormalized.
 */
function buildInvitationQueries(identifiers: string[]) {
  if (!db) return [];
  const cleanIds = Array.from(new Set(identifiers.map(normalizeInviteTarget).filter(Boolean))).slice(0, 30);
  const alphaIds = Array.from(new Set(identifiers.map(alphaInviteTarget).filter(Boolean))).slice(0, 30);
  if (cleanIds.length === 0) return [];
  const colRef = collection(db, 'plus_invitations');
  // Server-side filtering: only this student's invitations travel over the network.
  return [
    query(colRef, where('targetNormalized', 'in', cleanIds)),
    ...(alphaIds.length > 0 ? [query(colRef, where('targetAlpha', 'in', alphaIds))] : []),
  ];
}

function collectSnapshotDocs(snapshot: QuerySnapshot<DocumentData>, into: Map<string, any>) {
  snapshot.forEach(docSnap => {
    const data = docSnap.data();
    into.set(data.id || docSnap.id, { ...data, id: data.id || docSnap.id });
  });
}

/**
 * Listens in real-time to Cloud Firestore for invitations matching this student's IDs or email.
 * One-shot fetch of cloud invitations for user (replaces continuous onSnapshot listener).
 */
export function listenToCloudInvitationsForUser(
  identifiers: string[], 
  onUpdate: (invitations: any[]) => void
): () => void {
  if (isFirestoreQuotaBlocked()) return () => {};
  fetchCloudInvitationsForUser(identifiers).then(invites => {
    if (Array.isArray(invites) && invites.length > 0) {
      onUpdate(invites);
    }
  }).catch(() => {});
  return () => {};
}

/**
 * One-shot fetch straight from the server (bypasses local cache).
 * Safety net when the real-time channel is stalled (VPN, sleeping tab, mobile network).
 */
export async function fetchCloudInvitationsForUser(identifiers: string[]): Promise<any[]> {
  if (isFirestoreQuotaBlocked()) return [];
  const queries = buildInvitationQueries(identifiers);
  if (queries.length === 0) return [];
  const merged = new Map<string, any>();
  try {
    const results = await Promise.allSettled(queries.map(q => getDocsFromServer(q)));
    results.forEach(r => {
      if (r.status === 'fulfilled') collectSnapshotDocs(r.value, merged);
      else if (r.status === 'rejected') reportFirestoreError(r.reason);
    });
  } catch (err) {
    reportFirestoreError(err);
  }
  return Array.from(merged.values());
}

/**
 * One-shot fetch of owner invitations (replaces continuous onSnapshot listener).
 */
export function listenToOwnerCloudInvitations(
  _ownerKonanIdOrUid: string, 
  onUpdate: (invitations: any[]) => void
): () => void {
  fetchAllCloudInvitations().then(all => {
    if (Array.isArray(all) && all.length > 0) {
      onUpdate(all);
    }
  }).catch(() => {});
  return () => {};
}

/**
 * Backward compatibility wrapper : délègue vers la requête protégée par utilisateur.
 */
export function listenToAllCloudInvitations(onUpdate: (invitations: any[]) => void): () => void {
  const currentUid = auth?.currentUser?.uid || '';
  if (!currentUid) return () => {};
  return listenToOwnerCloudInvitations(currentUid, onUpdate);
}

/**
 * Direct fast fetch of invitations from Cloud Firestore restricted to the current authenticated user.
 */
export async function fetchAllCloudInvitations(): Promise<any[]> {
  const currentUid = auth?.currentUser?.uid;
  if (!db || isFirestoreQuotaBlocked() || !currentUid) return [];
  try {
    const colRef = collection(db, 'plus_invitations');
    const q = query(colRef, where('senderUid', '==', currentUid));
    const fetchPromise = getDocs(q);
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3500));
    const snap: any = await Promise.race([fetchPromise, timeoutPromise]);
    if (!snap) return [];

    const all: any[] = [];
    snap.forEach((docSnap: any) => {
      const data = docSnap.data();
      all.push({ ...data, id: data.id || docSnap.id });
    });
    return all;
  } catch (err) {
    reportFirestoreError(err);
    console.warn('fetchAllCloudInvitations error:', err);
    return [];
  }
}

/**
 * Enregistre le token FCM (Firebase Cloud Messaging Web Push)
 * dans le document Firestore de l'étudiant connecté pour les rappels d'étude.
 */
export async function saveUserFCMToken(uid: string, fcmToken: string): Promise<boolean> {
  if (!db || !uid || isFirestoreQuotaBlocked()) {
    console.warn('[Firebase] Impossible d\'enregistrer le token FCM : Firestore non disponible ou quota atteint.');
    return false;
  }
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      fcmToken,
      fcmTokenUpdatedAt: new Date().toISOString(),
      pushNotificationsEnabled: true,
      lastSyncedAt: new Date().toISOString(),
    }, { merge: true });
    return true;
  } catch (err: any) {
    reportFirestoreError(err);
    console.warn('[Firebase] Erreur lors de l\'enregistrement du token FCM dans Firestore:', err);
    return false;
  }
}




