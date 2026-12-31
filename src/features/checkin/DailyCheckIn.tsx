import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Globe2, Heart, Lock, Users } from 'lucide-react';
import type { ClassSlot } from '../../types';
import { HOMEWORK_EVENT, listHomework } from '../../lib/homework';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { QUEST_EVENT } from '../../lib/questTime';
import { checkCommunityText, communityErrorMessage } from '../../../api/_communityRules.js';
import { PARENT_OPEN_EVENT, readCachedConfig } from '../parent-positivity/parentStore';
import {
  dayLoad, dismissCheckIn, readCheckInHistory, saveCheckIn, shouldTriggerDailyCheckIn,
  type CheckInMood, type CheckInVisibility, type DayLoad,
} from './checkInLogic';

/**
 * Feuille « Comment était ta journée aujourd'hui ? » (étape 1 du check-in émotionnel).
 * Elle s'ouvre toute seule sur l'accueil quand shouldTriggerDailyCheckIn le permet, se ferme par « Plus tard »
 * (la question ne revient pas avant 48 h), et ne touche à rien d'autre de l'accueil.
 */

const MOODS: { id: CheckInMood; emoji: string; label: string; tone: string }[] = [
  { id: 'great', emoji: '🔥', label: 'Top / Fier de moi', tone: 'border-orange-200 bg-orange-50 text-orange-900 dark:border-orange-400/30 dark:bg-orange-500/10 dark:text-orange-100' },
  { id: 'ok', emoji: '🙂', label: 'Ça a été', tone: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-100' },
  { id: 'tired', emoji: '😮‍💨', label: 'Fatigué / Chargé', tone: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-100' },
  { id: 'hard', emoji: '😞', label: 'Difficile / Découragé', tone: 'border-violet-200 bg-violet-50 text-violet-900 dark:border-violet-400/30 dark:bg-violet-500/10 dark:text-violet-100' },
];

const VISIBILITY: { id: CheckInVisibility; label: string; Icon: typeof Lock }[] = [
  { id: 'private', label: 'Pour moi uniquement', Icon: Lock },
  { id: 'friends', label: 'Mes amis seulement', Icon: Users },
  { id: 'public', label: 'La communauté', Icon: Globe2 },
];

const REASSURE: Record<'tired' | 'hard', string> = {
  tired: "Merci de me l'avoir dit. Après une journée pareille, souffler, c'est aussi travailler. Ce soir, fais simple.",
  hard: "Les journées difficiles passent. Tu as tenu jusqu'au bout, et c'est déjà beaucoup. Demain est un autre jour.",
};

function subtitleFor(load: DayLoad): string {
  if (load.hasEvaluation) return "Tu avais une évaluation aujourd'hui. Prends 10 secondes pour souffler.";
  if (load.hours >= 7) return `${String(load.hours).replace('.', ',')} h de cours aujourd'hui : grosse journée ! Prends 10 secondes pour souffler.`;
  return "Tu as eu une journée bien remplie aujourd'hui. Prends 10 secondes pour souffler.";
}

const hasEvaluationToday = (uid: string, now: Date) => {
  const today = localYmd(now);
  try { return listHomework(uid).some((h) => h.date === today); } catch { return false; }
};

interface Props {
  userId: string;
  classSlots?: ClassSlot[];
  /** Classe affichée sur le post partagé (si la fiche de ligue n'en a pas) */
  classLabel?: string;
  /** Aperçu / tests : ouvre la feuille sans vérifier l'heure ni la charge. */
  forceOpen?: boolean;
}

export const DailyCheckIn: React.FC<Props> = ({ userId, classSlots, classLabel, forceOpen = false }) => {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // pour l'animation d'entrée / sortie
  const [load, setLoad] = useState<DayLoad>({ subjects: 0, hours: 0, hasEvaluation: false });
  const [mood, setMood] = useState<CheckInMood | null>(null);
  const [message, setMessage] = useState('');
  const [visibility, setVisibility] = useState<CheckInVisibility>('private');
  const [reassure, setReassure] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [inviteParents, setInviteParents] = useState(false);
  const timers = useRef<number[]>([]);

  // Vérifie à l'ouverture de l'accueil, au retour dans l'appli, à chaque devoir noté et toutes les minutes
  useEffect(() => {
    if (!userId) return;
    const check = () => {
      if (open) return;
      const now = new Date();
      const l = dayLoad(classSlots || [], now, hasEvaluationToday(userId, now));
      if (forceOpen || shouldTriggerDailyCheckIn(l, readCheckInHistory(userId), now)) {
        setLoad(l);
        setOpen(true);
      }
    };
    check();
    const id = window.setInterval(check, 60_000);
    window.addEventListener(HOMEWORK_EVENT, check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(id);
      window.removeEventListener(HOMEWORK_EVENT, check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [userId, classSlots, forceOpen, open]);

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const close = useCallback(() => {
    setShown(false);
    timers.current.push(window.setTimeout(() => {
      setOpen(false);
      setMood(null);
      setMessage('');
      setVisibility('private');
      setReassure(null);
      setError('');
      setInviteParents(false);
    }, 250));
  }, []);

  const later = () => {
    dismissCheckIn(userId);
    close();
  };

  const submit = () => {
    if (!mood) return;
    // Partagé : mêmes règles que la communauté (pas d'insulte, de moquerie, de lien ni de numéro)
    if (visibility !== 'private') {
      const check = checkCommunityText(message, 280, { allowEmpty: true });
      if (!check.ok) { setError(communityErrorMessage(check.reason)); return; }
    }
    const entry = saveCheckIn(userId, { mood, message, visibility, dayLoadHours: load.hours });
    window.dispatchEvent(new Event(QUEST_EVENT)); // « Fatigué » : le programme du soir se raccourcit tout de suite
    if (entry.visibility !== 'private') {
      // Publication dans la Communauté en arrière-plan ; hors connexion, elle partira à l'ouverture du fil
      void import('../community/communityApi').then((m) => m.shareCheckIn(userId, entry, classLabel)).catch(() => {});
    }
    if (mood === 'tired' || mood === 'hard') {
      // « La Positivité » (étape 3) : si l'élève l'a choisi, ses parents voient « journée intense » (jamais le texte)
      void import('../parent-positivity/parentStore').then((m) => m.syncParentEfforts(userId, { energyAlert: true })).catch(() => {});
      setReassure(REASSURE[mood]);
      // Pas encore de lien parents : un accès discret pour les inviter (un peu plus de temps pour le lire)
      const offerParents = !readCachedConfig(userId);
      setInviteParents(offerParents);
      timers.current.push(window.setTimeout(close, offerParents ? 5000 : 2000));
    } else {
      close();
    }
  };

  if (!open) return null;

  const positive = mood === 'great' || mood === 'ok';
  const sharing = visibility !== 'private';

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="checkin-title">
      <div
        aria-hidden
        className={`absolute inset-0 bg-slate-950/40 transition-opacity duration-[250ms] motion-reduce:transition-none ${shown ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-[250ms] ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden />
        {!reassure && (
          <button
            type="button"
            onClick={later}
            className="absolute right-4 top-3.5 rounded-full px-2.5 py-1 text-xs font-semibold text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:text-slate-500 dark:hover:text-slate-300 dark:hover:bg-slate-800"
          >
            Plus tard
          </button>
        )}

        {reassure ? (
          <div className="flex flex-col items-center py-4 text-center" aria-live="polite">
            <span aria-hidden="true" className="kb-mascot-in flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
              <Heart className="h-8 w-8 fill-current" />
            </span>
            <p className="mt-3 max-w-xs text-[15px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{reassure}</p>
            {inviteParents && (
              <button
                type="button"
                onClick={() => { close(); window.dispatchEvent(new Event(PARENT_OPEN_EVENT)); }}
                className="mt-3 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-[13px] font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200 cursor-pointer"
              >
                💛 Inviter mes parents à m'encourager
              </button>
            )}
          </div>
        ) : !mood ? (
          // Écran 1 : l'humeur en un geste
          <div>
            <h2 id="checkin-title" className="font-display pr-20 text-xl font-bold text-slate-900 dark:text-white">Comment était ta journée aujourd'hui ?</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{subtitleFor(load)}</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 px-3 py-4 text-sm font-bold transition-transform active:scale-[0.97] ${m.tone}`}
                >
                  <span className="text-3xl leading-none" aria-hidden>{m.emoji}</span>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          // Écran 2 : un mot (facultatif) et qui peut le voir
          <div>
            <h2 id="checkin-title" className="font-display pr-20 text-lg font-bold text-slate-900 dark:text-white">
              <span className="mr-1.5" aria-hidden>{MOODS.find((m) => m.id === mood)?.emoji}</span>
              {MOODS.find((m) => m.id === mood)?.label}
            </h2>
            <button type="button" onClick={() => setMood(null)} className="mt-0.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400">
              Changer
            </button>
            <textarea
              value={message}
              onChange={(e) => { setMessage(e.target.value); setError(''); }}
              maxLength={280}
              rows={3}
              placeholder={positive ? "Partage ta victoire (ex : J'ai eu 16/20 au devoir de Maths !)" : "Qu'est-ce qui a été dur aujourd'hui ? Vide ton sac..."}
              className="mt-3 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Qui peut voir ce message">
              {VISIBILITY.map(({ id, label, Icon }) => {
                const on = visibility === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setVisibility(id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${on
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                    {label}
                  </button>
                );
              })}
            </div>
            {sharing && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {visibility === 'friends' ? 'Visible par tes amis dans l’onglet Entraide.' : 'Visible par tous dans l’onglet Entraide (prénom et classe seulement).'}
              </p>
            )}
            {error && <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-300" role="alert">{error}</p>}
            <button
              type="button"
              onClick={submit}
              className="mt-4 w-full rounded-2xl bg-[#2563EB] py-3.5 text-[15px] font-bold text-white shadow-[0_4px_0_#1d4ed8] active:translate-y-[2px] active:shadow-[0_2px_0_#1d4ed8]"
            >
              {sharing ? 'Partager' : 'Enregistrer'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
