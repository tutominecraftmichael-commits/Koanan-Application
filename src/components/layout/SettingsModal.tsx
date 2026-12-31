import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, Check, ChevronRight, Clock3, CloudOff, CreditCard, Database, Download, LogOut, Moon, Music, RotateCcw, Shield, ShieldCheck,
  Sun, Target, Upload, Users, Vibrate, Volume2, X,
} from 'lucide-react';
import { canVibrate, isMusicOn, isSfxOn, isVibrateOn, setMusicOn, setSfxOn, setVibrateOn } from '../../lib/soundSettings';
import { studyGoalInfo } from '../../lib/studyGoals';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { getDisplayAvatar } from '../../lib/avatar';
import type { UserAccount, AcademicGoal } from '../../types';
import { DeleteAccountSection } from './DeleteAccountSection';
import { CourseRequestStep } from '../../features/onboarding/burnout/CourseRequestStep';
import { currentSignInMethod } from '../../lib/firebase';
import { soundFX } from '../../lib/audioEffects';
import { useTheme } from '../../context/ThemeContext';
import { checkStudentName, nextNameChangeAt } from '../../../api/_nameRules.js';
import { LMD_PROGRAMS } from '../../lib/curriculum/lmdTracks';
import { AVAILABLE_COUNTRIES, COUNTRIES, OUTSIDE_PROGRAM_TEXT, PROGRAM_COUNTRY, followsIvorianProgram, normalizeCountry } from '../../lib/country';

/**
 * PARAMÈTRES (rangés le 2026-12-28, fondateur : « c'est pas bien fait, il faut réorganiser ça »).
 * Une page courte de réglages en lignes, et deux pages à part : « Mon nom, ma classe » et « Mes données ».
 * La galerie est partie dans le Profil (c'est là qu'on change son look). Lisible en mode jour d'abord.
 */

/** Seulement les classes qui ont des cours (pas de 3ème ni de BTS pour l'instant). */
const PREDEFINED_LYCEE_CLASSES = [
  'Seconde A', 'Seconde C', 'Première A1', 'Première A2', 'Première C', 'Première D',
  'Terminale A1', 'Terminale A2', 'Terminale C', 'Terminale D',
];

const CARD = 'overflow-hidden rounded-2xl border border-slate-200 k-keep-white bg-white dark:border-white/[0.08] dark:bg-slate-900';
const ROWS = `${CARD} divide-y divide-slate-100 dark:divide-white/[0.06]`;
const FIELD = 'h-12 w-full rounded-xl border k-keep-white bg-white px-3.5 text-[16px] font-semibold text-slate-900 focus:outline-none focus:border-blue-500 dark:bg-slate-950/60 dark:text-white';

/** Petit titre au-dessus d'un groupe. */
const Group: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h3 className="m-0 mb-2 px-1 text-[14px] font-bold text-slate-700 dark:text-slate-300">{title}</h3>
    {children}
  </section>
);

const IconBox: React.FC<{ children: React.ReactNode; on?: boolean }> = ({ children, on }) => (
  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${on ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300' : 'bg-slate-100 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200'}`} aria-hidden="true">{children}</span>
);

/** Ligne à toucher : icône, mot, valeur, flèche. */
const Row: React.FC<{ icon: React.ReactNode; label: string; hint?: string; value?: string; onClick: () => void }> = ({ icon, label, hint, value, onClick }) => (
  <button type="button" onClick={onClick} className="flex min-h-[60px] w-full cursor-pointer items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]">
    <IconBox>{icon}</IconBox>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{label}</span>
      {hint && <span className="block text-[13px] leading-snug text-slate-600 dark:text-slate-400">{hint}</span>}
    </span>
    {value && <span className="shrink-0 text-[13.5px] font-bold text-blue-700 dark:text-blue-300">{value}</span>}
    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
  </button>
);

/** Ligne avec interrupteur (sons, musique, vibrations). */
const SwitchRow: React.FC<{ icon: React.ReactNode; label: string; hint: string; on: boolean; onChange: (on: boolean) => void }> = ({ icon, label, hint, on, onChange }) => (
  <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex min-h-[60px] w-full cursor-pointer items-center gap-3 px-3.5 py-2.5 text-left">
    <IconBox on={on}>{icon}</IconBox>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{label}</span>
      <span className="block text-[13px] leading-snug text-slate-600 dark:text-slate-400">{hint}</span>
    </span>
    <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}>
      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-[left] ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </span>
  </button>
);

/** Classe à toucher. */
const ClassChip: React.FC<{ label: string; on: boolean; onPick: () => void }> = ({ label, on, onPick }) => (
  <button type="button" aria-pressed={on} onClick={onPick}
    className={`min-h-11 cursor-pointer rounded-xl border px-3 text-[14px] font-bold transition-colors ${on
      ? 'border-blue-600 bg-blue-600 text-white'
      : 'border-slate-300 k-keep-white bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'}`}>
    {label}
  </button>
);

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userAccount?: UserAccount;
  studentName?: string;
  academicLevel?: string;
  isDemoMode?: boolean;
  onLogout?: () => void;
  /** « Supprimer mon compte » : efface tout (absent = bouton caché : invité, démo) */
  onDeleteAccount?: (password?: string) => Promise<void>;
  onUpdateProfile?: (updated: {
    name: string;
    academicLevel: string;
    phoneNumber?: string;
    countryCode?: string;
    /** Pays de l'élève (lib/country) */
    country?: string;
  }) => void;
  /** Pays enregistré (absent = ancien compte = Côte d'Ivoire) */
  country?: string;
  onExportData?: () => void;
  onImportData?: () => void;
  onResetData?: () => void;
  planTier?: 'free' | 'pro' | 'plus';
  /** Ouvre la page des formules (Pro, Plus, Famille) */
  onOpenPlans?: () => void;
  /** « Ma famille » (absent : pas de place en Famille, et formule pas encore en vente) */
  onOpenFamily?: () => void;
  /** Compte administrateur : formule essayée sans payer (« Mode Pro » / « Mode Plus ») */
  adminTier?: 'pro' | 'plus';
  onSetAdminTier?: (tier: 'pro' | 'plus') => void;
  /** Compte administrateur : ouvre la console (paiements à vérifier) */
  onOpenAdmin?: () => void;
  /** Fin de l'abonnement payé (affichée sous la formule) */
  subscriptionEndsAt?: string | null;
  academicGoal?: AcademicGoal;
  /** KONAN Plus (ou administrateur) : affiche « Mon objectif » */
  showGoal?: boolean;
  onOpenGoalModal?: () => void;
  onOpenPrivacyModal?: () => void;
  /** Dernier changement de nom (le suivant n'est possible que 3 mois après) */
  nameChangedAt?: string;
}

type Page = 'main' | 'profil' | 'donnees';
const PAGE_TITLE: Record<Page, string> = { main: 'Paramètres', profil: 'Mon nom, ma classe', donnees: 'Mes données' };

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen, onClose, userAccount, studentName, academicLevel, isDemoMode, onLogout, onDeleteAccount, onUpdateProfile,
  onExportData, onImportData, onResetData, planTier, onOpenPlans, onOpenFamily, adminTier, onSetAdminTier, onOpenAdmin, subscriptionEndsAt,
  academicGoal, showGoal = false, onOpenGoalModal, onOpenPrivacyModal, nameChangedAt, country,
}) => {
  const lockedUntil = nextNameChangeAt(nameChangedAt);
  const { setTheme, preference: themePreference } = useTheme();
  const [page, setPage] = useState<Page>('main');
  const bodyRef = useRef<HTMLDivElement>(null);

  const [editName, setEditName] = useState('');
  const [nameError, setNameError] = useState('');
  const [editFiliere, setEditFiliere] = useState('');
  const [editCountry, setEditCountry] = useState(PROGRAM_COUNTRY);
  // Pays déjà enregistré : gardé dans la liste même si ses cours ne sont pas encore prêts
  const savedCountry = normalizeCountry(country || userAccount?.country) || PROGRAM_COUNTRY;
  const [requesting, setRequesting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [musicOn, setMusicState] = useState(isMusicOn);
  const [sfxOn, setSfxState] = useState(isSfxOn);
  const [vibrateOn, setVibrateState] = useState(isVibrateOn);

  const currentPlan = planTier || userAccount?.planTier || 'free';

  useEffect(() => {
    if (isOpen) {
      setEditName(studentName || userAccount?.name || '');
      setEditFiliere(academicLevel || userAccount?.academicLevel || '');
      setEditCountry(normalizeCountry(country || userAccount?.country) || PROGRAM_COUNTRY);
      setSaveSuccess(false);
      setNameError('');
      setRequesting(false);
    }
  }, [isOpen, studentName, academicLevel, userAccount, country]);

  // À chaque ouverture, on repart de la première page ; à chaque page, du haut
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) setPage('main');
  }
  useEffect(() => { bodyRef.current?.scrollTo?.({ top: 0 }); }, [page]);

  if (!isOpen) return null;

  if (requesting) {
    return (
      <div className="kb-light fixed inset-0 z-[95] overflow-y-auto" role="dialog" aria-modal="true" aria-label="Demander mes cours">
        <CourseRequestStep initialCountry={savedCountry === PROGRAM_COUNTRY ? '' : savedCountry} onBack={() => setRequesting(false)} />
      </div>
    );
  }

  const savedName = studentName || userAccount?.name || 'Élève';
  const savedClass = academicLevel || userAccount?.academicLevel || 'Classe non choisie';
  const method = currentSignInMethod();
  const planName = currentPlan === 'plus' ? 'KONAN Plus' : currentPlan === 'pro' ? 'KONAN Pro' : 'KONAN Gratuit';
  const goal = studyGoalInfo(academicGoal);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onUpdateProfile) return;
    // Le nom est vu par d'autres élèves (ligue) : il doit être correct
    const currentName = (studentName || userAccount?.name || '').trim();
    const wanted = editName.trim() || currentName;
    let finalName = currentName;
    if (wanted !== currentName) {
      // Un seul changement de nom tous les 3 mois
      if (lockedUntil) {
        setNameError(`Tu as déjà changé ton nom. Prochain changement possible le ${new Date(lockedUntil).toLocaleDateString('fr-FR')}.`);
        soundFX.playNotificationPing();
        return;
      }
      const check = checkStudentName(wanted);
      if ('reason' in check) {
        setNameError(check.reason);
        soundFX.playNotificationPing();
        return;
      }
      finalName = check.name;
    }
    setNameError('');
    const finalFiliere = editFiliere.trim() || academicLevel || userAccount?.academicLevel || 'Licence Universitaire';
    onUpdateProfile({ name: finalName, academicLevel: finalFiliere, country: editCountry });
    soundFX.playCheckmarkPop();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  const pickClass = (label: string) => { soundFX.playCheckmarkPop(); setEditFiliere(label); };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/55 sm:p-4 flat:p-2">
      <div role="dialog" aria-modal="true" aria-label={PAGE_TITLE[page]}
        className="flex h-full w-full flex-col overflow-hidden bg-[#EEF3FA] text-slate-900 shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:max-w-lg sm:rounded-[24px] flat:max-h-full dark:bg-[#0A0F1C] dark:text-slate-100">
        {/* Haut : retour (pages à part), titre, fermer */}
        <div className="flex shrink-0 items-center gap-1 border-b border-slate-200 k-keep-white bg-white px-2 py-2 dark:border-white/[0.08] dark:bg-slate-900" style={{ paddingTop: 'max(8px, env(safe-area-inset-top))' }}>
          {page === 'main' ? <span className="w-11" /> : (
            <button type="button" onClick={() => setPage('main')} aria-label="Retour aux paramètres" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]">
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <h2 className="m-0 min-w-0 flex-1 truncate text-center font-display text-[18px] font-black text-slate-900 dark:text-white">{PAGE_TITLE[page]}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={bodyRef} className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 pb-8 pt-4">
          {page === 'main' && (
            <>
              {/* Qui je suis : un toucher pour changer nom, classe, pays */}
              <div className={CARD}>
                <button type="button" onClick={() => setPage('profil')} className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03]">
                  <ProfilePhoto name={savedName} src={getDisplayAvatar(userAccount)} size={56} />
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-[17px] font-bold leading-snug text-slate-900 dark:text-white">{savedName}</span>
                    <span className="block text-[13.5px] text-slate-600 dark:text-slate-400">{savedClass}</span>
                  </span>
                  <span className="shrink-0 text-[14px] font-bold text-blue-700 dark:text-blue-300">Modifier</span>
                </button>
              </div>

              <Group title="Mon abonnement">
                <div className={ROWS}>
                  {onOpenPlans && !onSetAdminTier && (
                    <Row icon={<CreditCard className="h-[18px] w-[18px]" />} label={planName}
                      hint={currentPlan !== 'free' && subscriptionEndsAt
                        ? `Jusqu’au ${new Date(subscriptionEndsAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`
                        : currentPlan === 'free' ? 'Découvre Pro et Plus' : undefined}
                      value="Voir"
                      onClick={() => { onClose(); onOpenPlans(); }} />
                  )}
                  {/* Compte administrateur : il ne paie pas, il choisit la formule à essayer */}
                  {onSetAdminTier && (
                    <div className="flex flex-col gap-2.5 px-3.5 py-3">
                      <p className="m-0 text-[13.5px] leading-snug text-slate-700 dark:text-slate-300"><b>Compte administrateur.</b> Tu ne paies pas : choisis la formule à essayer.</p>
                      <div className="grid grid-cols-2 gap-2">
                        {(['pro', 'plus'] as const).map((tier) => (
                          <button key={tier} type="button" aria-pressed={adminTier === tier} onClick={() => { if (adminTier !== tier) onSetAdminTier(tier); }}
                            className={`min-h-11 cursor-pointer rounded-xl border text-[14px] font-bold ${adminTier === tier ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-800 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200'}`}>
                            Mode {tier === 'plus' ? 'Plus' : 'Pro'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {onSetAdminTier && onOpenPlans && <Row icon={<CreditCard className="h-[18px] w-[18px]" />} label="Page des formules" hint="Comme un élève la voit." onClick={() => { onClose(); onOpenPlans(); }} />}
                  {onOpenFamily && <Row icon={<Users className="h-[18px] w-[18px]" />} label="Ma famille" hint="Les 4 places, le code et ce qui reste ce mois-ci" onClick={() => { onClose(); onOpenFamily(); }} />}
                  {showGoal && onOpenGoalModal && (
                    <Row icon={<Target className="h-[18px] w-[18px]" />} label="Mon objectif" hint={goal ? goal.title : 'KONE s’adapte à ce que tu vises.'} value={goal ? 'Changer' : 'Choisir'} onClick={onOpenGoalModal} />
                  )}
                  {onOpenAdmin && <Row icon={<ShieldCheck className="h-[18px] w-[18px]" />} label="Console admin" hint="Paiements à vérifier" onClick={onOpenAdmin} />}
                </div>
              </Group>

              {/* Fondateur, 2026-12-14 : « Automatique » suit l'heure, comme le ciel de l'accueil */}
              <Group title="Couleur de l’appli">
                <div className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 k-keep-white bg-white p-1 dark:border-white/[0.08] dark:bg-slate-900">
                  {([
                    { mode: 'light' as const, label: 'Jour', Icon: Sun },
                    { mode: 'dark' as const, label: 'Nuit', Icon: Moon },
                    { mode: 'auto' as const, label: 'Auto', Icon: Clock3 },
                  ]).map(({ mode, label, Icon }) => {
                    const active = themePreference === mode;
                    return (
                      <button key={mode} type="button" aria-pressed={active} onClick={() => { setTheme(mode); soundFX.playCheckmarkPop(); }}
                        className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-[14.5px] font-bold transition-colors ${active ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]'}`}>
                        <Icon className="h-4 w-4 shrink-0" /> {label}
                      </button>
                    );
                  })}
                </div>
                {themePreference === 'auto' && <p className="m-0 mt-1.5 px-1 text-[13px] text-slate-600 dark:text-slate-400">Nuit de 19 h à 5 h, jour le reste du temps.</p>}
              </Group>

              {/* Fondateur, 2026-12-21 : les sons se règlent ici, plus de bouton son sur les écrans */}
              <Group title="Sons et vibrations">
                <div className={ROWS}>
                  <SwitchRow icon={<Music className="h-[18px] w-[18px]" />} label="Musique" hint="Musique de fond et des jeux" on={musicOn} onChange={(v) => { setMusicOn(v); setMusicState(v); }} />
                  <SwitchRow icon={<Volume2 className="h-[18px] w-[18px]" />} label="Sons" hint="Bonnes réponses, erreurs, touches" on={sfxOn} onChange={(v) => { setSfxOn(v); setSfxState(v); if (v) soundFX.playCheckmarkPop(); }} />
                  {/* Fondateur 2026-12-25 : allumer l'interrupteur fait vibrer tout de suite (pour vérifier que ça marche) */}
                  <SwitchRow icon={<Vibrate className="h-[18px] w-[18px]" />} label="Vibrations"
                    hint={canVibrate() ? 'Sauf si ton téléphone est en silencieux' : 'Ton téléphone ne le permet pas'}
                    on={vibrateOn} onChange={(v) => { setVibrateOn(v); setVibrateState(v); if (v) { try { navigator.vibrate?.([120, 80, 200]); } catch { /* pas de vibreur */ } } }} />
                </div>
              </Group>

              {/* Fondateur, 2026-12-28 : « il faut préciser qu'on peut utiliser sans Internet » */}
              <Group title="Sans Internet">
                <div className={`${CARD} flex items-start gap-3 px-3.5 py-3`}>
                  <IconBox on><CloudOff className="h-[18px] w-[18px]" /></IconBox>
                  <p className="m-0 min-w-0 flex-1 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
                    <b className="text-slate-900 dark:text-white">Tes leçons marchent sans connexion.</b> Ouvre une leçon une fois avec Internet : toute la matière reste ensuite sur ton téléphone. KONE, la ligue et les devoirs corrigés ont besoin d’Internet.
                  </p>
                </div>
              </Group>

              <Group title="Mon compte">
                <div className={ROWS}>
                  {onOpenPrivacyModal && <Row icon={<Shield className="h-[18px] w-[18px]" />} label="Règles de confidentialité" hint="Ce que KONAN garde, et pourquoi" onClick={() => { onClose(); onOpenPrivacyModal(); }} />}
                  <Row icon={<Database className="h-[18px] w-[18px]" />} label="Mes données" hint={onDeleteAccount ? 'Sauvegarder, effacer, supprimer mon compte' : 'Sauvegarder, effacer'} onClick={() => setPage('donnees')} />
                  {onLogout && (
                    <button type="button" onClick={() => { onLogout(); onClose(); }} className="flex min-h-[60px] w-full cursor-pointer items-center gap-3 px-3.5 py-2.5 text-left hover:bg-rose-50 dark:hover:bg-rose-500/10">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" aria-hidden="true"><LogOut className="h-[18px] w-[18px]" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold text-rose-700 dark:text-rose-300">Se déconnecter</span>
                        {(isDemoMode || method) && <span className="block text-[13px] text-slate-600 dark:text-slate-400">{isDemoMode ? 'Mode démo' : method === 'google' ? 'Connecté avec Google' : 'Connecté avec ton e-mail'}</span>}
                      </span>
                    </button>
                  )}
                </div>
              </Group>
            </>
          )}

          {page === 'profil' && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div>
                <label htmlFor="settings-name" className="mb-1.5 block text-[14.5px] font-bold text-slate-900 dark:text-white">Mon nom</label>
                <input id="settings-name" type="text" value={editName} required maxLength={40} placeholder="Ex : Aya Kouassi"
                  onChange={(e) => { setEditName(e.target.value); if (nameError) setNameError(''); }}
                  readOnly={Boolean(lockedUntil)} aria-invalid={Boolean(nameError)}
                  className={`${FIELD} ${nameError ? 'border-rose-500' : 'border-slate-300 dark:border-white/15'} ${lockedUntil ? 'opacity-70' : ''}`} />
                {nameError ? (
                  <p className="m-0 mt-1.5 text-[13px] font-bold text-rose-700 dark:text-rose-300" role="alert">{nameError}</p>
                ) : (
                  <p className="m-0 mt-1.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                    {lockedUntil
                      ? `Déjà changé : prochain changement possible le ${new Date(lockedUntil).toLocaleDateString('fr-FR')}.`
                      : 'Ton vrai nom, visible dans la ligue. Tu peux le changer une fois tous les 3 mois.'}
                  </p>
                )}
              </div>

              <div>
                <p className="m-0 mb-2 text-[14.5px] font-bold text-slate-900 dark:text-white">Ma classe</p>
                <div className="flex flex-wrap gap-2">
                  {PREDEFINED_LYCEE_CLASSES.map((f) => <ClassChip key={f} label={f} on={editFiliere === f} onPick={() => pickClass(f)} />)}
                </div>
                <p className="m-0 mb-2 mt-4 text-[13.5px] font-bold text-slate-700 dark:text-slate-300">À l’université</p>
                <div className="flex flex-wrap gap-2">
                  {LMD_PROGRAMS.map((prog) => <ClassChip key={prog.gradeLevel} label={prog.displayLabel} on={editFiliere === prog.displayLabel} onPick={() => pickClass(prog.displayLabel)} />)}
                </div>
              </div>

              {/* Pays : les cours et les devoirs suivent le programme de Côte d'Ivoire */}
              <div>
                <label htmlFor="settings-country" className="mb-1.5 block text-[14.5px] font-bold text-slate-900 dark:text-white">Le pays où tu vas à l’école</label>
                <select id="settings-country" value={editCountry} onChange={(e) => setEditCountry(e.target.value)} className={`${FIELD} border-slate-300 dark:border-white/15`}>
                  {COUNTRIES.filter((c) => c.code === savedCountry || AVAILABLE_COUNTRIES.includes(c)).map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                </select>
                {!followsIvorianProgram(editCountry) && <p className="m-0 mt-1.5 text-[13px] font-semibold leading-snug text-amber-800 dark:text-amber-300">{OUTSIDE_PROGRAM_TEXT}</p>}
                <button type="button" onClick={() => setRequesting(true)} className="mt-1 min-h-11 cursor-pointer text-left text-[14px] font-bold text-blue-700 underline underline-offset-4 dark:text-blue-300">
                  Mon pays ou ma filière n’est pas là
                </button>
              </div>

              <button type="submit" className="k-btn">
                {saveSuccess ? <><Check className="h-5 w-5" /> C’est enregistré</> : 'Enregistrer'}
              </button>
            </form>
          )}

          {page === 'donnees' && (
            <>
              <div>
                <p className="m-0 mb-3 px-1 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
                  Tes progrès sont déjà gardés dans ton compte. Cette copie sert seulement si tu veux avoir la tienne.
                </p>
                <div className={ROWS}>
                {onExportData && <Row icon={<Download className="h-[18px] w-[18px]" />} label="Télécharger une copie" hint="Un fichier sur ton téléphone" onClick={onExportData} />}
                {onImportData && <Row icon={<Upload className="h-[18px] w-[18px]" />} label="Remettre une copie" hint="À partir de ce fichier" onClick={() => { onImportData(); onClose(); }} />}
                </div>
              </div>
              {(onResetData || onDeleteAccount) && (
                <Group title="Effacer">
                  <div className="space-y-2.5">
                    {onResetData && (
                      <div className={ROWS}>
                        <Row icon={<RotateCcw className="h-[18px] w-[18px]" />} label="Recommencer à zéro" hint="Efface tes matières et ton emploi du temps" onClick={() => { onResetData(); onClose(); }} />
                      </div>
                    )}
                    {onDeleteAccount && <DeleteAccountSection onDeleteAccount={onDeleteAccount} />}
                  </div>
                </Group>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
