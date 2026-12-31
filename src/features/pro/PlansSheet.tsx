import React, { useState } from 'react';
import {
  CalendarCheck, Camera, Check, ClipboardCheck, FileText, HeartHandshake, MessageCircle, Mic, ShieldCheck, Target, TrendingUp, Users, X,
} from 'lucide-react';
import { DISPLAY_PLANS, FAMILY_OPEN, FAMILY_PLAN, PAYMENTS_OPEN, PLUS_VISIBLE, SEMESTER_MONTHS, formatFcfa } from '../../lib/subscriptionPlans';

/**
 * Page « Abonnements » (refaite le 2026-12-28, fondateur : « je n'aime pas, c'est pas bien fait »).
 * Avant : trois longues cartes à faire défiler. Maintenant : les trois prix se voient d'un coup d'œil, l'élève
 * touche une formule, ses avantages s'affichent dessous, et UN seul bouton reste en bas.
 *
 * - Prix : tous viennent de lib/subscriptionPlans (Pro et Plus : les mêmes que le serveur).
 * - KONAN Famille reste « Bientôt » (FAMILY_OPEN) : rien n'est vendu tant que le suivi des parents n'existe pas.
 * - Aucune mention « la plus populaire » : on n'a pas de chiffre qui le prouve.
 */

interface Props {
  currentTier: 'free' | 'pro' | 'plus';
  /** Fin de l'abonnement payé (null : pas de date, par exemple Pro offert avant l'ouverture du paiement) */
  endsAt?: string | null;
  provisional?: boolean;
  /** Offre de lancement en cours (Pro offert) */
  grace?: boolean;
  /** Le paiement est ouvert : un abonné peut prolonger. Sinon (Pro offert), pas de bouton « Prolonger ». */
  canRenew?: boolean;
  /** Pro vendu pour la classe de l'élève ? */
  proAvailable?: boolean;
  /** Explication quand Pro n'est pas vendu */
  unavailableText?: string;
  /** Avertissement avant de payer (classe qui n'a pas encore les cours) : le bouton reste actif */
  noticeText?: string;
  onClose: () => void;
  onChoosePro: (period: 'mois' | 'semestre') => void;
  /** Payer (ou prolonger) KONAN Plus pour la durée choisie */
  onChoosePlus: (period: 'mois' | 'semestre') => void;
  /** Payer KONAN Famille */
  onChooseFamily: () => void;
  /** Place en Famille : { active, owner } */
  family?: { active: boolean; owner: boolean };
  /** Ouvre « Ma famille » (ou la page pour taper un code) */
  onOpenFamily: () => void;
}

type PlanKey = 'pro' | 'plus' | 'famille';
type Billing = 'monthly' | 'semester';

const dateFr = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

const PRO = DISPLAY_PLANS.find((p) => p.id === 'pro')!;
const PLUS = DISPLAY_PLANS.find((p) => p.id === 'plus')!;
/** Mois offerts en payant 6 mois d'un coup (calculé : 6 mois au prix de 5) */
const FREE_MONTHS = SEMESTER_MONTHS - PRO.prices.semester / PRO.prices.monthly;

const LOOK: Record<PlanKey, {
  name: string; pitch: string; intro: string;
  /** Tuile choisie, pastille des avantages, bouton */
  tile: string; dot: string; button: string; shadow: string; text: string;
}> = {
  pro: {
    name: 'Pro', pitch: 'Pour préparer tes devoirs', intro: 'Tout le Gratuit, et en plus :',
    tile: 'border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/15',
    dot: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    button: '#2563EB', shadow: '#1E40AF', text: 'text-blue-700 dark:text-blue-300',
  },
  plus: {
    name: 'Plus', pitch: 'KONE t’aide encore plus', intro: 'Tout Pro, et en plus :',
    tile: 'border-orange-500 bg-orange-50 dark:border-orange-400 dark:bg-orange-500/15',
    dot: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
    button: '#C2410C', shadow: '#7C2D12', text: 'text-orange-700 dark:text-orange-300',
  },
  famille: {
    name: 'Famille', pitch: `KONAN Plus pour ${FAMILY_PLAN.seats} élèves`, intro: 'Toutes les fonctions de Plus pour chacun, et :',
    tile: 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/15',
    dot: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    button: '#047857', shadow: '#064E3B', text: 'text-emerald-700 dark:text-emerald-300',
  },
};

const FEATURES: Record<PlanKey, Array<{ icon: React.ElementType; title: string; detail: string }>> = {
  pro: [
    { icon: ClipboardCheck, title: 'Tes devoirs corrigés sur 20', detail: 'Séries de 30 questions, et 8 sujets de 2 h corrigés par mois.' },
    { icon: MessageCircle, title: 'KONE, ton prof particulier', detail: 'Tu ne comprends pas ? Il t’explique. 150 messages et 30 réponses à voix haute par mois.' },
    { icon: Mic, title: 'Explique ta leçon à voix haute', detail: 'KONE t’écoute et te corrige, 3 fois par jour.' },
    { icon: CalendarCheck, title: 'Emploi du temps : change-le quand tu veux', detail: 'En photo, en PDF ou en texte. 8 lectures par jour.' },
  ],
  plus: [
    { icon: Camera, title: 'Prends ton exercice en photo', detail: 'KONE le lit et t’explique la méthode. 20 photos par jour.' },
    { icon: FileText, title: 'Fais corriger le devoir de ton prof', detail: 'Photo de l’énoncé et de ta copie : note sur 20. 12 par mois, 3 par jour au plus.' },
    { icon: ClipboardCheck, title: 'Plus de devoirs corrigés', detail: '12 sujets de 2 h corrigés par mois, au lieu de 8.' },
    { icon: MessageCircle, title: 'Deux fois plus de KONE', detail: '300 messages et 60 réponses à voix haute par mois.' },
    { icon: Target, title: 'KONE suit ton objectif', detail: '12 de moyenne, une mention ou major : il s’adapte.' },
    { icon: TrendingUp, title: 'Où gagner tes points', detail: 'Matière par matière, à partir de tes moyennes.' },
  ],
  famille: [
    { icon: Users, title: `${FAMILY_PLAN.seats} comptes séparés`, detail: 'Pour des frères et sœurs, ou un groupe de camarades.' },
    { icon: ClipboardCheck, title: 'Chaque mois, à partager entre vous', detail: '20 sujets corrigés, 20 devoirs en photo, 600 messages à KONE et 120 réponses à voix haute.' },
    { icon: HeartHandshake, title: 'Les parents suivent sur WhatsApp', detail: 'Les notes et la régularité de chaque élève.' },
    { icon: ShieldCheck, title: 'Avec l’accord des parents', detail: 'Rien n’est envoyé sans leur autorisation.' },
  ],
};

export const PlansSheet: React.FC<Props> = ({ currentTier, endsAt, provisional, grace = false, canRenew = true, proAvailable = true, unavailableText, noticeText, onClose, onChoosePro, onChoosePlus, onChooseFamily, family, onOpenFamily }) => {
  const isPro = currentTier === 'pro';
  const isPlus = currentTier === 'plus';
  const [billing, setBilling] = useState<Billing>('monthly');
  const [picked, setPicked] = useState<PlanKey>(isPlus ? 'plus' : 'pro');
  const semester = billing === 'semester';
  const period: 'mois' | 'semestre' = semester ? 'semestre' : 'mois';
  const look = LOOK[picked];
  const plans: PlanKey[] = PLUS_VISIBLE ? ['pro', 'plus', 'famille'] : ['pro', 'famille'];

  const priceOf = (k: PlanKey) => (k === 'famille' ? FAMILY_PLAN.monthly : (k === 'pro' ? PRO : PLUS).prices[billing]);
  const perOf = (k: PlanKey) => (k === 'famille' || !semester ? 'par mois' : 'pour 6 mois');
  const inFamily = Boolean(family?.active);
  const mine = (k: PlanKey) => (k === 'famille' ? inFamily : !inFamily && ((k === 'pro' && isPro) || (k === 'plus' && isPlus)));

  // Phrase sous le nom de la formule (seulement quand elle apprend quelque chose)
  const priceNote = picked === 'famille'
    ? `Soit ${formatFcfa(FAMILY_PLAN.monthly / FAMILY_PLAN.seats)} F par élève et par mois.`
    : semester && FREE_MONTHS > 0 ? `Tu paies ${SEMESTER_MONTHS - FREE_MONTHS} mois, le ${SEMESTER_MONTHS}e est offert.` : '';

  // Bouton du bas : une seule action possible, ou une phrase qui dit pourquoi il n'y en a pas
  let action: (() => void) | null = null;
  let label = '';
  let closed = '';
  if (picked === 'famille' && family) { action = onOpenFamily; label = 'Voir ma famille'; }
  else if (picked === 'famille' && FAMILY_OPEN) { action = onChooseFamily; label = 'Choisir Famille'; }
  else if (picked === 'famille') closed = 'Bientôt disponible';
  else if (inFamily) closed = 'Déjà compris dans ta famille';
  else if (picked === 'pro' && isPlus) closed = 'Déjà compris dans ton KONAN Plus';
  else if (mine(picked) && !canRenew) closed = 'C’est ta formule';
  else if (picked === 'pro' && !proAvailable) closed = 'Pas encore disponible pour toi';
  else {
    action = picked === 'pro' ? () => onChoosePro(period) : () => onChoosePlus(period);
    label = mine(picked)
      ? (grace && picked === 'pro' ? 'M’abonner pour la suite' : `Prolonger ${look.name}`)
      : !PAYMENTS_OPEN && picked === 'pro' ? 'Activer Pro (offert)' : `Choisir ${look.name}`;
  }

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center bg-slate-950/55 sm:items-center sm:p-4 flat:p-2" role="dialog" aria-modal="true" aria-label="Abonnements KONAN">
      <div className="relative flex max-h-[96dvh] w-full flex-col overflow-hidden rounded-t-[28px] k-keep-white bg-white shadow-2xl sm:max-w-md sm:rounded-[28px] duo:max-w-3xl dark:bg-[#0B1326]">
        <button type="button" onClick={onClose} aria-label="Fermer"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm hover:text-slate-900 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white">
          <X className="h-5 w-5" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain duo:grid duo:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
          {/* Haut (à gauche sur ordinateur et téléphone couché) : titre, durée, les trois prix */}
          <div className="bg-gradient-to-b from-[#DCEBFF] to-[#F1F7FF] px-4 pb-4 pt-4 dark:from-[#14264D] dark:to-[#0F1B36] flat:px-3 flat:pb-3 flat:pt-3 lg:px-5 lg:py-6">
            <div className="pr-11 duo:pr-0">
              <h2 className="m-0 font-display text-[23px] font-black leading-tight text-slate-900 dark:text-white flat:text-[19px]">Choisis ta formule</h2>
              <p className="m-0 mt-0.5 text-[13.5px] leading-snug text-slate-700 dark:text-slate-300 flat:text-[12.5px]">Tu paies une fois, rien n’est prélevé après.</p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1 rounded-2xl border border-[#C7DBF7] k-keep-white bg-white p-1 dark:border-white/10 dark:bg-white/[0.07]" role="group" aria-label="Durée">
              {([['monthly', '1 mois'], ['semester', '6 mois']] as const).map(([id, text]) => (
                <button key={id} type="button" aria-pressed={billing === id} onClick={() => setBilling(id)}
                  className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-[14.5px] font-bold ${billing === id ? 'bg-blue-600 text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                  {text}
                  {id === 'semester' && FREE_MONTHS > 0 && (
                    <span className="whitespace-nowrap rounded-full bg-emerald-700 px-2 py-0.5 text-[12px] font-bold" style={{ color: '#fff' }}>{FREE_MONTHS} offert</span>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-[18px] grid gap-2" style={{ gridTemplateColumns: `repeat(${plans.length}, minmax(0, 1fr))` }}>
              {plans.map((k) => {
                const on = picked === k;
                return (
                  <button key={k} type="button" aria-pressed={on} onClick={() => setPicked(k)}
                    className={`relative flex min-w-0 cursor-pointer flex-col items-center rounded-2xl border-2 border-b-[5px] px-1 pb-2.5 pt-3.5 text-center active:translate-y-[2px] active:border-b-[3px] ${on ? LOOK[k].tile : 'border-slate-200 k-keep-white bg-white dark:border-white/10 dark:bg-white/[0.04]'}`}>
                    <span className={`font-display text-[16px] font-black leading-none ${LOOK[k].text}`}>{LOOK[k].name}</span>
                    <span className="mt-1.5 whitespace-nowrap text-[19px] font-black leading-none tabular-nums text-slate-900 dark:text-white duo:text-[17px]">
                      {formatFcfa(priceOf(k))}<span className="text-[13px]"> F</span>
                    </span>
                    <span className="mt-1 text-[11.5px] font-semibold leading-tight text-slate-600 dark:text-slate-300">{perOf(k)}</span>
                    {(mine(k) || (k === 'famille' && !FAMILY_OPEN)) && (
                      <span className={`absolute -top-[11px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 text-[11.5px] font-bold leading-[20px] ${mine(k) ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-white'}`}>
                        {mine(k) ? 'Ta formule' : 'Bientôt'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Détail de la formule touchée */}
          <div className="px-4 pb-4 pt-4 flat:px-3 flat:pt-3 duo:pr-14 lg:px-6 lg:py-6">
            {(isPro || isPlus) && endsAt && (
              <p className="m-0 mb-3 flex items-start gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-[13px] leading-snug text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
                <ShieldCheck className="mt-px h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  <b>KONAN {isPlus ? 'Plus' : 'Pro'} jusqu’au {dateFr(endsAt)}.</b>{' '}
                  {inFamily ? 'C’est ta famille qui te le donne.' : grace ? 'Offert pendant le lancement : si tu t’abonnes, ça commence à la fin de l’offre.'
                    : provisional ? 'Ton paiement est en cours de vérification.'
                    : 'Si tu prolonges, tes jours restants sont gardés.'}
                </span>
              </p>
            )}

            <h3 className="m-0 font-display text-[20px] font-black leading-tight text-slate-900 dark:text-white">KONAN {look.name}</h3>
            <p className={`m-0 mt-0.5 text-[14.5px] font-bold ${look.text}`}>{look.pitch}</p>
            {priceNote && <p className="m-0 mt-1 text-[13.5px] leading-snug text-slate-600 dark:text-slate-300">{priceNote}</p>}

            <p className="m-0 mt-3.5 text-[13.5px] font-bold text-slate-900 dark:text-white">{look.intro}</p>
            <ul className="m-0 mt-2 list-none space-y-3 p-0">
              {FEATURES[picked].map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${look.dot}`} aria-hidden="true"><Icon className="h-[18px] w-[18px]" strokeWidth={2.3} /></span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-bold leading-snug text-slate-900 dark:text-white">{title}</span>
                    <span className="block text-[13px] leading-snug text-slate-600 dark:text-slate-300">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="m-0 mt-4 flex items-start gap-2 border-t border-slate-200 pt-3 text-[13px] leading-snug text-slate-600 dark:border-white/10 dark:text-slate-300">
              <Check className="mt-px h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
              <span>En Gratuit, tu gardes toutes tes leçons, tes quêtes, tes révisions et la ligue.</span>
            </p>
          </div>
        </div>

        {/* Bas fixe : ce qu'il faut savoir avant de payer, puis un seul bouton */}
        <div className="shrink-0 border-t border-slate-200 k-keep-white bg-white px-4 pt-3 dark:border-white/10 dark:bg-[#0B1326] flat:px-3 flat:pt-2" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
          {action && noticeText && <p className="m-0 mb-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[12.5px] font-semibold leading-snug text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">{noticeText}</p>}
          {action && picked === 'plus' && isPro && <p className="m-0 mb-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[12.5px] font-semibold leading-snug text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">Plus remplace ton Pro tout de suite : tes jours de Pro restants sont perdus.</p>}
          {action ? (
            <button type="button" onClick={action} className="k-btn flat:!min-h-[44px]" style={{ background: look.button, boxShadow: `0 4px 0 ${look.shadow}` }}>
              {label}{PAYMENTS_OPEN && !(picked === 'famille' && family) ? ` · ${formatFcfa(priceOf(picked))} F` : ''}
            </button>
          ) : (
            <p className="m-0 flex min-h-[50px] items-center justify-center rounded-2xl bg-slate-100 px-3 text-center text-[15px] font-bold text-slate-600 dark:bg-white/[0.07] dark:text-slate-300 flat:min-h-[42px]">{closed}</p>
          )}
          <p className="m-0 mt-2.5 text-center text-[12px] leading-snug text-slate-600 dark:text-slate-400">
            {picked === 'famille' && !FAMILY_OPEN && !family ? 'Le suivi des parents est en préparation : tu n’as rien à payer.'
              : picked === 'famille' && !family ? <button type="button" onClick={onOpenFamily} className="min-h-11 cursor-pointer text-[14px] font-bold text-blue-700 dark:text-blue-300">J’ai reçu un code de famille</button>
              : inFamily ? 'Tu n’as rien à payer.'
              : !action && picked === 'pro' && !proAvailable && !isPlus ? (unavailableText || 'Les cours de ta classe arrivent : tu n’as rien à payer.')
              : PAYMENTS_OPEN ? 'Wave, Orange Money, MTN, Moov ou Djamo'
              : 'KONAN Pro est offert pendant le lancement.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlansSheet;
