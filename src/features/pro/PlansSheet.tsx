import React, { useState } from 'react';
import { ArrowLeft, Check, Clock, Crown, MessageCircle, ShieldCheck, Star, User, X } from 'lucide-react';
import { DISPLAY_PLANS, PAYMENTS_OPEN, PLUS_VISIBLE, SEMESTER_MONTHS, formatFcfa, type BillingPeriod } from '../../lib/subscriptionPlans';

/**
 * Page « Abonnements » (refonte du 2026-11-30, maquette du fondateur) : sélecteur Semestriel / Mensuel,
 * puis trois cartes : KONAN Plus (la plus populaire), KONAN Famille (bientôt) et KONAN Pro.
 * Ouverte depuis le badge PRO / PLUS de l'accueil et depuis Profil → « Modèle de paiement ».
 * Lisible en mode jour d'abord, puis dark: (règle du projet).
 *
 * Choix du fondateur (2026-11-30) :
 * - KONAN Famille affichée « Bientôt » : rien n'est vendu tant que le suivi parental WhatsApp n'existe pas ;
 * - pas de ligne « Bilan hebdomadaire par e-mail » (pas encore construit) ;
 * - prix Pro inchangés (12 500 F / semestre, 2 500 F / mois) ;
 * - la carte Pro montre ses VRAIS avantages (les objectifs personnalisés sont réservés à Plus).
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
  /** Pro vendu pour la classe de l'élève ? (seulement les classes qui ont les cours et les devoirs) */
  proAvailable?: boolean;
  /** Explication quand Pro n'est pas vendu (autre pays) */
  unavailableText?: string;
  /** Avertissement avant de payer (classe qui n'a pas encore les cours) : le bouton reste actif */
  noticeText?: string;
  onClose: () => void;
  onChoosePro: (period: 'mois' | 'semestre') => void;
  /** Payer (ou prolonger) KONAN Plus pour la durée choisie */
  onChoosePlus: (period: 'mois' | 'semestre') => void;
}

const dateFr = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

const PRO = DISPLAY_PLANS.find((p) => p.id === 'pro')!;
const PLUS = DISPLAY_PLANS.find((p) => p.id === 'plus')!;

/** KONAN Famille : 4 places KONAN Plus, forfait semestriel unique. Pas encore en vente. */
const FAMILY_PRICE = 60_000;
const FAMILY_SEATS = 4;

const PLUS_FEATURES = [
  'KONE s’adapte à ton objectif (moyenne, mention, major)',
  '100 messages & 40 réponses vocales / jour',
  'Explication d’exercices en photo (20 photos / jour)',
  'Correction de devoirs en photo avec note sur 20 (3 / jour)',
];
const FAMILY_FEATURES = [
  'Tout KONAN Plus pour 4 membres (comptes séparés)',
  'Suivi parental automatique sur WhatsApp (notes, assiduité, heures)',
  'Double vérification & consentement parental sécurisé',
  'Idéal pour frères & sœurs ou groupe de 4 camarades',
];
const PRO_FEATURES = [
  'Préparation aux devoirs : sujets de 2 h corrigés sur 20',
  'KONE, ton tuteur IA : 30 messages / jour',
  'Méthode Feynman à l’oral (3 / jour)',
  'Imports d’emploi du temps illimités (PDF, photo ou texte)',
];

type Tone = 'amber' | 'cyan' | 'slate';
const CHECK_TONE: Record<Tone, string> = {
  amber: 'text-amber-600 dark:text-amber-400',
  cyan: 'text-sky-600 dark:text-cyan-400',
  slate: 'text-slate-500 dark:text-slate-300',
};

const FeatureList: React.FC<{ items: string[]; tone: Tone; muted?: boolean }> = ({ items, tone, muted }) => (
  <ul className="mt-4 space-y-2">
    {items.map((t) => (
      <li key={t} className="flex items-start gap-2.5">
        <Check className={`w-4 h-4 mt-0.5 shrink-0 stroke-[3] ${CHECK_TONE[tone]}`} />
        <span className={`text-[13px] leading-snug ${muted ? 'text-slate-500 dark:text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>{t}</span>
      </li>
    ))}
  </ul>
);

const Price: React.FC<{ amount: number; per: string; muted?: boolean }> = ({ amount, per, muted }) => (
  <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
    <span className={`text-[30px] sm:text-[32px] leading-none font-black tracking-tight tabular-nums ${muted ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
      {formatFcfa(amount)} F CFA
    </span>
    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">/ {per}</span>
  </div>
);

export const PlansSheet: React.FC<Props> = ({ currentTier, endsAt, provisional, grace = false, canRenew = true, proAvailable = true, unavailableText, noticeText, onClose, onChoosePro, onChoosePlus }) => {
  // Semestriel actif par défaut (choix du fondateur)
  const [billing, setBilling] = useState<BillingPeriod>('semester');
  const isPro = currentTier === 'pro';
  const isPlus = currentTier === 'plus';
  const semester = billing === 'semester';
  const period: 'mois' | 'semestre' = semester ? 'semestre' : 'mois';
  const perMonth = (plan: typeof PRO) => Math.round(plan.prices.semester / SEMESTER_MONTHS);
  const saving = (plan: typeof PRO) => plan.prices.monthly * SEMESTER_MONTHS - plan.prices.semester;
  // Économie réelle du semestre (calculée, jamais arrondie à la hausse dans le texte)
  const savingPct = Math.round((saving(PLUS) / (PLUS.prices.monthly * SEMESTER_MONTHS)) * 100);

  const proCanAct = !isPlus && !(isPro && !canRenew);

  return (
    <div className="fixed inset-0 z-[95] bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Abonnements KONAN">
      <div className="w-full sm:max-w-xl max-h-[96vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/10 shadow-2xl">
        {/* En-tête : retour, titre, fermer */}
        <div className="sticky top-0 z-10 flex items-center gap-2 px-3 sm:px-4 py-3 bg-slate-50/95 dark:bg-[#0B1220]/95 backdrop-blur border-b border-slate-200 dark:border-white/10">
          <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5" aria-label="Retour">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">Abonnements</h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Comparer les offres</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5" aria-label="Fermer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3.5 sm:px-5 pt-4 pb-6 space-y-4">
          {/* Abonnement en cours */}
          {(isPro || isPlus) && (
            <div className="rounded-2xl border border-amber-300 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.05] px-4 py-3 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold text-slate-900 dark:text-white">
                  KONAN {isPlus ? 'Plus' : 'Pro'} actif{endsAt ? ` jusqu’au ${dateFr(endsAt)}` : ''}
                </p>
                {endsAt && (
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400">
                    {grace ? 'Offert pendant le lancement. Abonne-toi dès maintenant : ton abonnement commencera à la fin de l’offre.' : provisional ? 'Paiement en cours de vérification.' : 'Paiement vérifié. Prolonge avant la fin : les jours restants sont conservés.'}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Sélecteur Semestriel / Mensuel (semestriel par défaut) */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10" role="tablist" aria-label="Durée de l'abonnement">
            {([['semester', 'Semestriel'], ['monthly', 'Mensuel']] as const).map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={billing === id} onClick={() => setBilling(id)}
                className={`py-2.5 rounded-xl text-sm font-bold transition-all ${billing === id ? 'bg-white text-slate-900 shadow-sm dark:bg-white/10 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                {label}
                {id === 'semester' && <span className="ml-1 text-amber-600 dark:text-amber-400">(Éco. −{savingPct} %)</span>}
              </button>
            ))}
          </div>

          {/* 1. KONAN PLUS — la plus populaire */}
          {PLUS_VISIBLE && (
            <div className="relative pt-3">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 z-[1] inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-400 dark:bg-[#1A1606] dark:text-amber-300 dark:border-amber-400/60">
                <Crown className="w-3.5 h-3.5" /> {isPlus ? 'Ta formule' : 'Plus populaire'}
              </span>
              <div className="rounded-3xl p-5 border-2 border-amber-400/80 bg-gradient-to-br from-amber-50 to-white shadow-[0_0_0_4px_rgba(251,191,36,0.08)] dark:border-amber-400/40 dark:from-amber-400/[0.07] dark:to-white/[0.01] dark:shadow-[0_0_30px_-12px_rgba(251,191,36,0.45)]">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">KONAN Plus</h3>
                <Price amount={PLUS.prices[billing]} per={semester ? 'semestre' : 'mois'} />
                <p className="mt-1 text-[12px] font-semibold text-amber-700 dark:text-amber-400">
                  {semester ? `Soit ${formatFcfa(perMonth(PLUS))} F par mois • Économise ${formatFcfa(saving(PLUS))} F` : 'Sans engagement'}
                </p>
                {semester && (
                  <span className="mt-2 inline-block px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                    Ou {formatFcfa(PLUS.prices.monthly)} F CFA / mois
                  </span>
                )}
                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tout KONAN Pro, et en plus :</p>
                <FeatureList items={PLUS_FEATURES} tone="amber" />
                {isPlus && !canRenew ? (
                  <p className="mt-5 text-center text-xs font-bold text-slate-600 dark:text-slate-300">Ta formule actuelle</p>
                ) : (
                  <>
                    <button type="button" onClick={() => onChoosePlus(period)}
                      className="mt-5 w-full py-3.5 rounded-2xl text-[15px] font-black bg-amber-400 text-slate-950 hover:bg-amber-300 active:scale-[0.99] transition shadow-sm">
                      {isPlus ? 'Prolonger mon abonnement' : 'Passer à KONAN Plus'}
                    </button>
                    {isPro && <p className="mt-2 text-center text-[11px] text-slate-500 dark:text-slate-400">Plus remplace ton Pro tout de suite : tes jours de Pro restants sont perdus.</p>}
                  </>
                )}
              </div>
            </div>
          )}

          {/* 2. KONAN FAMILLE — bientôt (rien n'est vendu tant que le suivi WhatsApp n'existe pas).
              Forfait semestriel uniquement : la carte n'apparaît PAS dans l'onglet Mensuel (choix du fondateur). */}
          {semester && (
          <div className="relative pt-3">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 z-[1] inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider whitespace-nowrap bg-sky-50 text-sky-800 border border-sky-300 dark:bg-[#0A1A24] dark:text-cyan-300 dark:border-cyan-400/50">
              <MessageCircle className="w-3.5 h-3.5" /> Pack 4 places — WhatsApp parents
            </span>
            <div className="rounded-3xl p-5 border border-sky-300 bg-gradient-to-br from-sky-50 to-white dark:border-cyan-400/30 dark:from-cyan-400/[0.06] dark:to-white/[0.01]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">KONAN Famille</h3>
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <div className="flex -space-x-2">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-7 h-7 rounded-full flex items-center justify-center bg-slate-200 border-2 border-white dark:bg-slate-700 dark:border-[#0B1220]">
                        <User className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" />
                      </span>
                    ))}
                    <span className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black bg-slate-300 text-slate-700 border-2 border-white dark:bg-slate-600 dark:text-white dark:border-[#0B1220]">+{FAMILY_SEATS}</span>
                  </div>
                  <span className="w-7 h-7 rounded-full flex items-center justify-center bg-emerald-500">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </span>
                </div>
              </div>
              <Price amount={FAMILY_PRICE} per="semestre" />
              <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                {`Soit ${formatFcfa(FAMILY_PRICE / FAMILY_SEATS)} F par place • Forfait semestriel unique`}
              </p>
              <FeatureList items={FAMILY_FEATURES} tone="cyan" />
              <div className="mt-5 w-full py-3.5 rounded-2xl text-[15px] font-black text-center bg-sky-100 text-sky-800 border border-sky-200 dark:bg-white/[0.04] dark:text-cyan-300 dark:border-cyan-400/20 inline-flex items-center justify-center gap-2" aria-disabled="true">
                <Clock className="w-4 h-4" /> Bientôt disponible
              </div>
              <p className="mt-2 text-center text-[11px] text-slate-500 dark:text-slate-400">Le suivi parental arrive bientôt : tu n’as rien à payer d’ici là.</p>
            </div>
          </div>
          )}

          {/* 3. KONAN PRO */}
          <div className="rounded-3xl p-5 border border-slate-300 bg-white dark:border-white/10 dark:bg-white/[0.02]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-black text-slate-900 dark:text-white inline-flex items-center gap-2"><Star className="w-5 h-5 fill-slate-400 text-slate-400 dark:fill-slate-300 dark:text-slate-300" /> KONAN Pro</h3>
              {isPro && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-slate-300 text-slate-700 dark:border-white/20 dark:text-slate-200">Ta formule</span>}
            </div>
            <Price amount={PRO.prices[billing]} per={semester ? 'semestre' : 'mois'} />
            <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
              {semester ? `Soit ${formatFcfa(perMonth(PRO))} F par mois • Ou ${formatFcfa(PRO.prices.monthly)} F CFA / mois` : 'Sans engagement'}
            </p>
            <FeatureList items={PRO_FEATURES} tone="slate" />
            {isPro && !canRenew && <p className="mt-5 text-center text-xs font-bold text-slate-600 dark:text-slate-300">Ta formule actuelle</p>}
            {proCanAct && !proAvailable && (
              <div className="mt-5 rounded-2xl px-4 py-3 text-center bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                <p className="text-[13px] font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-700 dark:text-amber-300" /> Pas encore disponible pour toi</p>
                <p className="mt-1 text-[11.5px] text-slate-600 dark:text-slate-400">{unavailableText || 'KONAN Pro est ouvert de la Seconde à la Terminale et en Licence 1, là où les cours et les devoirs sont prêts. Ta classe arrive : tu n’as rien à payer d’ici là.'}</p>
              </div>
            )}
            {proCanAct && proAvailable && noticeText && (
              <p className="mt-5 rounded-2xl px-4 py-3 text-[12px] font-bold leading-snug text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
                ⚠️ {noticeText}
              </p>
            )}
            {proCanAct && proAvailable && (
              <button type="button" onClick={() => onChoosePro(period)}
                className="mt-5 w-full py-3.5 rounded-2xl text-[15px] font-black border-2 border-slate-300 text-slate-900 hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/5 transition">
                {isPro ? (grace ? 'M’abonner pour la suite' : 'Prolonger mon abonnement') : PAYMENTS_OPEN ? 'Découvrir KONAN Pro' : 'Activer KONAN Pro (offert)'}
              </button>
            )}
          </div>

          <p className="px-2 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {PAYMENTS_OPEN
              ? 'Paiement sécurisé par mobile money (Wave, Orange Money, MTN, Moov ou Djamo). Sans engagement : tu paies seulement la période choisie.'
              : 'KONAN Pro est offert pendant le lancement.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlansSheet;
