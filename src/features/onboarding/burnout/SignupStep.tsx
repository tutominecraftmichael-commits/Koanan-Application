/**
 * Dernière étape de l'accueil : créer son compte (Google ou email) pour garder sa leçon d'essai et / ou son rythme.
 * Mêmes règles que l'ancien accueil : l'inscription refuse un compte qui existe déjà
 * (l'élève est alors invité à se connecter).
 */
import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays, Eye, EyeOff, HeartPulse, Mail, RotateCcw, Smartphone, Zap } from 'lucide-react';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY, type Tone } from './ui';

type Benefit = { icon: React.ElementType; tone: Tone; text: string };
const DEVICES: Benefit = { icon: Smartphone, tone: 'violet', text: 'Tout te suit sur tes appareils' };
/** Seulement ce que l'élève a vraiment : sa leçon faite, son rythme réglé, ou les deux. */
const benefitsOf = (trial: { firstTry: number; total: number; xp: number } | null, hasPlan: boolean): Benefit[] => {
  const plan: Benefit[] = hasPlan ? [
    { icon: CalendarDays, tone: 'blue', text: 'Ton planning du soir, prêt chaque jour' },
    { icon: HeartPulse, tone: 'rose', text: 'Ton indice de surcharge suivi semaine après semaine' },
  ] : [];
  if (!trial) return [...plan, DEVICES];
  const list: Benefit[] = [
    { icon: Zap, tone: 'amber', text: `Tes ${trial.xp} XP et ta leçon déjà faite` },
    ...(trial.firstTry < trial.total ? [{ icon: RotateCcw, tone: 'blue', text: 'Tes questions ratées, à revoir au bon moment' } as Benefit] : []),
    ...(hasPlan ? plan : [{ icon: BookOpen, tone: 'emerald', text: 'Les leçons de ta classe, même sans Internet' } as Benefit]),
    DEVICES,
  ];
  return list.slice(0, 4);
};
import type { UserAccount } from '../../../types';
import { checkNewPassword, signInWithGoogleReal, signUpWithEmailReal } from '../../../lib/firebase';
import { generateKonanId } from '../../../lib/konanId';
import { validateStrictEmail } from '../../../lib/emailValidation';

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** Pendant l'inscription, l'appli ne doit pas ouvrir le compte avant que le rythme soit enregistré (App, écoute Firebase). */
export function markOnboardingInProgress(on: boolean): void {
  try {
    if (on) sessionStorage.setItem('konan_onboarding_in_progress', 'true');
    else sessionStorage.removeItem('konan_onboarding_in_progress');
  } catch { /* stockage indisponible */ }
}

function profileOf(user: { uid: string; email: string | null; photoURL?: string | null }, name: string, academicLevel: string): UserAccount {
  return {
    name,
    email: user.email || '',
    avatar: user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
    googleId: user.uid,
    konanId: generateKonanId(user.uid || user.email || undefined),
    academicLevel,
    isLoggedIn: true,
    isDemo: false,
    planTier: 'free',
    lastSyncedAt: new Date().toISOString(),
  };
}

export const SignupStep: React.FC<{
  academicLevel: string;
  /** Leçon d'essai faite avant de créer le compte (null : l'élève l'a passée) */
  trial: { firstTry: number; total: number; xp: number } | null;
  /** Rythme du soir négocié (faux : l'élève peut le régler maintenant, onArrange) */
  hasPlan: boolean;
  /** « Régler d'abord mes soirées » : le parcours anti-burnout, puis retour ici */
  onArrange: () => void;
  onBack: () => void;
  onLogin: () => void;
  onRegistered: (profile: UserAccount) => Promise<void> | void;
}> = ({ academicLevel, trial, hasPlan, onArrange, onBack, onLogin, onRegistered }) => {
  const [withEmail, setWithEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exists, setExists] = useState(false);

  const fail = (err: any, fallback: string) => {
    const code = err?.code || '';
    const msg = String(err?.message || '');
    if (code === 'auth/email-already-in-use' || /existe déjà|already-in-use/i.test(msg)) {
      setExists(true);
      setError('Ce compte existe déjà. Connecte-toi pour le retrouver.');
    } else if (code === 'auth/popup-blocked') {
      setError('La fenêtre Google a été bloquée. Autorise les fenêtres pour ce site, ou continue avec ton email.');
    } else {
      setError(msg || fallback);
    }
  };

  const google = async () => {
    setError(null); setExists(false); setBusy(true);
    markOnboardingInProgress(true);
    try {
      const user = await signInWithGoogleReal('signup');
      if (user) await onRegistered(profileOf(user, user.displayName || 'Étudiant', academicLevel));
    } catch (err) {
      markOnboardingInProgress(false);
      fail(err, 'Inscription Google interrompue.');
    } finally {
      setBusy(false);
    }
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); setExists(false);
    if (!email.trim()) { setError('Écris ton adresse email.'); return; }
    const check = validateStrictEmail(email);
    if (!check.isValid) { setError(check.error || 'Adresse email invalide.'); return; }
    const weak = checkNewPassword(password);
    if (weak) { setError(weak); return; }
    setBusy(true);
    markOnboardingInProgress(true);
    try {
      const clean = email.trim().toLowerCase();
      const prefix = clean.split('@')[0] || '';
      const name = prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : 'Étudiant';
      const user = await signUpWithEmailReal(clean, password, name);
      await onRegistered(profileOf({ uid: user.uid, email: user.email || clean, photoURL: user.photoURL }, name, academicLevel));
    } catch (err) {
      markOnboardingInProgress(false);
      fail(err, 'La création du compte a échoué. Réessaie.');
    } finally {
      setBusy(false);
    }
  };

  const input = 'h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[16px] text-[#0F172A] outline-none placeholder:text-slate-400 focus:border-blue-600';

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="flex items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
        <div className="flex justify-center"><span className="kb-mascot-in inline-flex"><KonanMascot pose="jump" size={96} /></span></div>
        <h1 className="m-0 mt-2 text-[27px] font-extrabold leading-tight tracking-tight text-[#0F172A]">{trial ? `Garde ta leçon et tes ${trial.xp} XP` : 'Garde ton rythme'}</h1>
        <p className="m-0 mt-2 text-[15px] leading-snug text-[#64748B]">
          {!trial ? 'Crée ton compte pour garder tout ce qu’on vient de régler.'
            : hasPlan ? 'Crée ton compte pour garder ta leçon et le rythme qu’on vient de régler.'
            : 'Première leçon terminée, bien joué ! Crée ton compte gratuit pour ne pas la perdre.'}
        </p>
        <ul className="kb-stagger m-0 mt-4 list-none space-y-2 p-0">
          {benefitsOf(trial, hasPlan).map((b) => (
            <li key={b.text} className={`flex items-center gap-3 px-3.5 py-2.5 text-[14px] font-semibold text-[#0F172A] ${KB_CARD}`}>
              <IconTile tone={b.tone} icon={b.icon} size={36} />{b.text}
            </li>
          ))}
        </ul>

        {error && (
          <div role="alert" className="kb-pop mt-5 rounded-xl bg-red-50 px-3.5 py-3 text-[14px] text-red-700">
            {error}
            {exists && (
              <button type="button" onClick={onLogin} className="mt-2 block font-semibold text-blue-600 underline-offset-2 hover:underline cursor-pointer">
                Me connecter
              </button>
            )}
          </div>
        )}

        <div className="kb-stagger mt-auto space-y-3 pt-8">
          {!withEmail ? (
            <>
              <button type="button" disabled={busy} onClick={google} className="flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-[#E2E8F0] bg-white text-[16px] font-bold text-[#0F172A] shadow-[0_4px_0_#E2E8F0] hover:bg-slate-50 active:translate-y-[3px] active:shadow-none disabled:opacity-60 cursor-pointer">
                <GoogleIcon /> {busy ? 'Connexion…' : 'Continuer avec Google'}
              </button>
              <button type="button" disabled={busy} onClick={() => { setWithEmail(true); setError(null); }} className={`flex items-center justify-center gap-2.5 ${KB_PRIMARY}`}>
                <Mail className="h-5 w-5" /> Continuer avec un email
              </button>
            </>
          ) : (
            <form onSubmit={submitEmail} className="kb-stagger space-y-3">
              <input type="email" autoComplete="email" inputMode="email" placeholder="Ton adresse email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Choisis un mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} className={`${input} pr-12`} />
                <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-lg text-[#64748B] hover:bg-slate-100 cursor-pointer">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <button type="submit" disabled={busy} className={KB_PRIMARY}>
                {busy ? 'Création du compte…' : 'Créer mon compte'}
              </button>
              <button type="button" onClick={() => { setWithEmail(false); setError(null); }} className="h-11 w-full rounded-xl text-[14px] font-medium text-[#64748B] hover:text-[#0F172A] cursor-pointer">
                Continuer avec Google à la place
              </button>
            </form>
          )}
          {!hasPlan && !withEmail && (
            <button type="button" disabled={busy} onClick={onArrange} className="h-11 w-full rounded-xl text-[14.5px] font-semibold text-blue-600 hover:bg-blue-50 disabled:opacity-60 cursor-pointer">
              Régler d’abord mes soirées (2 min)
            </button>
          )}
          <button type="button" onClick={onLogin} className="h-11 w-full rounded-xl text-[14px] font-medium text-[#64748B] hover:text-[#0F172A] cursor-pointer">
            J’ai déjà un compte
          </button>
        </div>
      </div>
    </div>
  );
};
