import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Copy, Loader2, RefreshCw, X } from 'lucide-react';
import {
  PERIOD_LABEL, checkSaspayPayment, declarePayment, startSaspayPayment, subscriptionErrorText,
  type PaidPeriod, type PaymentProvider, type PurchaseTier, type SubscriptionInfo,
} from '../../services/subscriptionApi';

/**
 * Passer à KONAN Pro, à KONAN Plus ou payer KONAN Famille (4 places Plus, 1 mois) :
 *  1. l'élève choisit sa durée ;
 *  2. il paie (SasPay, ou Wave / Orange Money au numéro de KONAN) ;
 *  3. la formule est active TOUT DE SUITE (« en vérification » pour un paiement manuel) ;
 *  4. l'administrateur vérifie plus tard ; un faux numéro retire la formule.
 * Élève Pro qui passe à Plus : Plus remplace Pro tout de suite, les jours de Pro restants sont perdus
 * (choix du fondateur, 2026-11-24). Il doit cocher qu'il l'a compris avant de payer.
 */

const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;
const dateFr = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

const PLAN_NAME: Record<PurchaseTier, string> = { pro: 'Pro', plus: 'Plus', famille: 'Famille' };
const PICKED: Record<PurchaseTier, string> = {
  pro: 'border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/15',
  plus: 'border-orange-500 bg-orange-50 dark:bg-orange-500/15',
  famille: 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/15',
};
const PAY_STYLE: Partial<Record<PurchaseTier, React.CSSProperties>> = {
  plus: { background: '#C2410C', boxShadow: '0 4px 0 #7C2D12' },
  famille: { background: '#047857', boxShadow: '0 4px 0 #064E3B' },
};

interface Props {
  info: SubscriptionInfo | null;
  loading: boolean;
  loadError?: string;
  onClose: () => void;
  onUpdated: (info: SubscriptionInfo) => void;
  onRefresh: () => void;
  /** Durée choisie dans la fiche des formules (mois ou semestre) */
  initialPeriod?: PaidPeriod;
  /** Classe de l'élève (identifiant) : le serveur vend Pro seulement aux classes qui ont les cours */
  gradeLevel?: string;
  /** Pays de l'élève : le serveur vend Pro seulement en Côte d'Ivoire */
  country?: string;
  /** Classe sans cours guidés ni devoirs : avertissement + case « J'ai compris » obligatoire avant de payer */
  noCoursesNotice?: string;
  /** Formule achetée dans cette fiche : KONAN Pro, KONAN Plus ou KONAN Famille */
  tier?: PurchaseTier;
}

export const SubscriptionView: React.FC<Props> = ({ info, loading, loadError, onClose, onUpdated, onRefresh, initialPeriod = 'mois', gradeLevel = '', country = 'CI', noCoursesNotice, tier = 'pro' }) => {
  const [understood, setUnderstood] = useState(false);
  const [lossUnderstood, setLossUnderstood] = useState(false);
  const config = info?.config;
  const status = info?.status || null;
  const name = PLAN_NAME[tier];
  const offers = useMemo(() => (config?.offers || []).filter((o) => o.tier === tier), [config, tier]);
  const providers = useMemo(() => Object.keys(config?.receivers || {}) as PaymentProvider[], [config]);
  const [period, setPeriod] = useState<PaidPeriod>(initialPeriod);
  const [provider, setProvider] = useState<PaymentProvider | ''>('');
  const [ref, setRef] = useState('');
  const [phone, setPhone] = useState('');
  const [sentConfirmed, setSentConfirmed] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const offer = offers.find((o) => o.period === period) || offers[0];
  const chosenProvider: PaymentProvider | '' = provider || providers[0] || '';
  const receiver = chosenProvider ? config?.receivers[chosenProvider] : undefined;
  // Formule en cours (n'importe laquelle) et formule de CETTE fiche en cours (→ « Prolonger »)
  const activeTier = status?.tier === 'pro' || status?.tier === 'plus' ? status.tier : null;
  const hasActive = Boolean(activeTier);
  const family = status?.family;
  const isActive = tier === 'famille' ? Boolean(family?.active && family.owner) : activeTier === tier;
  // Élève Pro qui achète Plus : Plus remplace Pro tout de suite (jours de Pro restants perdus). Élève Pro ou Plus qui
  // paie une famille : ses jours à lui continuent de passer en même temps
  const upgrading = !status?.admin && ((tier === 'plus' && activeTier === 'pro') || (tier === 'famille' && Boolean(activeTier) && !family?.active));
  const proDaysLeft = upgrading && status?.endsAt ? Math.max(0, Math.ceil((Date.parse(status.endsAt) - Date.now()) / 86_400_000)) : 0;
  // Élève Plus sur la fiche Pro : Plus contient déjà tout Pro, rien à acheter ici
  const coveredByPlus = tier === 'pro' && activeTier === 'plus';
  // Compte administrateur : il ne paie pas (il change de formule avec « Mode Pro » / « Mode Plus »)
  const adminAccount = Boolean(status?.admin);
  // Sa famille lui donne KONAN Plus : il n'achète rien, sauf s'il prolonge la famille qu'il paie
  const coveredByFamily = Boolean(family?.active) && !(tier === 'famille' && family?.owner);
  const canBuy = !coveredByPlus && !coveredByFamily && !adminAccount;
  const pickedLook = PICKED[tier];
  const payStyle = PAY_STYLE[tier];
  const mustAccept = (noCoursesNotice && !hasActive && !understood) || (upgrading && !lossUnderstood);
  const pending = status?.pending || null;
  // Dernier paiement refusé, seulement s'il est le plus récent (sinon c'est de l'histoire ancienne)
  const rejectedNotice = status?.lastRejected && status.history[0]?.id === status.lastRejected.id ? status.lastRejected : null;

  const copyNumber = async () => {
    if (!receiver) return;
    try {
      await navigator.clipboard.writeText(receiver.number.replace(/\s/g, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* presse-papiers indisponible : le numéro reste affiché */ }
  };

  // ---- SasPay : page de paiement hébergée (Wave, Orange Money, carte), vérifiée par le serveur ----
  const useSaspay = Boolean(config?.enabled && config?.saspay);
  const saspayPending = status?.saspayPending || null;
  const [redirecting, setRedirecting] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checkNote, setCheckNote] = useState('');

  const paySaspay = async () => {
    if (!offer || redirecting || mustAccept) return;
    setRedirecting(true);
    setError('');
    const r = await startSaspayPayment({ tier, period: offer.period, gradeLevel, country });
    if (!r.success) { setRedirecting(false); setError(subscriptionErrorText(r.error)); return; }
    // Au retour de SasPay, l'appli rouvre la fiche de la bonne formule (Pro ou Plus)
    try { localStorage.setItem('konan_saspay_tier', tier); } catch { /* fiche Pro par défaut au retour */ }
    // Même onglet : à la fin du paiement, SasPay ramène l'élève dans KONAN, qui vérifie aussitôt
    window.location.assign(r.checkoutUrl);
  };

  const verifySaspay = async () => {
    if (checking) return;
    setChecking(true);
    setCheckNote('');
    setError('');
    const r = await checkSaspayPayment();
    setChecking(false);
    if (!r.success) { setError(subscriptionErrorText(r.error)); return; }
    const st = r.info.status;
    if (st?.saspayPending) {
      // Rien de confirmé : on n'active rien, on met juste l'affichage à jour
      onUpdated(r.info);
      setCheckNote('Ton paiement n’est pas encore confirmé. Si tu viens de payer, attends une minute puis vérifie à nouveau.');
      return;
    }
    const last = st?.history?.[0];
    const justPaid = last?.provider === 'saspay' && last.status === 'confirmed' && Date.now() - Date.parse(last.declaredAt) < 3 * 3600 * 1000;
    onUpdated(r.info);
    if (!justPaid) setCheckNote('SasPay ne trouve aucun paiement réussi pour l’instant. Si l’argent est parti de ton compte, ne paie pas une deuxième fois : KONAN revérifie tout seul pendant 24 heures. Sinon, tu peux recommencer.');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offer || !chosenProvider || sending) return;
    if (upgrading && !lossUnderstood) { setError('Coche la case pour confirmer que tu as compris que tes jours de Pro restants sont perdus.'); return; }
    if (!sentConfirmed) { setError('Coche la case pour confirmer que tu as bien envoyé l’argent.'); return; }
    setSending(true);
    setError('');
    const r = await declarePayment({ tier, period: offer.period, provider: chosenProvider, ref, payerPhone: phone, gradeLevel, country });
    setSending(false);
    if (!r.success) { setError(subscriptionErrorText(r.error)); return; }
    setRef('');
    setPhone('');
    setSentConfirmed(false);
    onUpdated(r.info);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-slate-900/50 dark:bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={`KONAN ${name}`}>
      <div className="w-full sm:max-w-lg max-h-[95vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] k-keep-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl">
        {/* En-tête */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div>
              <h2 className="font-display text-[19px] font-black text-slate-900 dark:text-white leading-tight">KONAN {name}</h2>
              <p className="text-[12.5px] text-slate-600 dark:text-slate-400">{useSaspay ? 'Wave, Orange Money, MTN, Moov ou Djamo' : 'Paiement par Wave ou Orange Money'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300" aria-label="Fermer"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">

          {loading && !info && (
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><Loader2 className="w-4 h-4 animate-spin" /> Chargement…</div>
          )}
          {!loading && !info && (
            <div className="space-y-2">
              <p className="text-sm text-rose-700 dark:text-rose-300">{subscriptionErrorText(loadError)}</p>
              <button onClick={onRefresh} className="text-sm font-bold text-blue-700 dark:text-blue-300 inline-flex items-center gap-1"><RefreshCw className="w-4 h-4" /> Réessayer</button>
            </div>
          )}

          {/* Abonnement en cours (Pro ou Plus) */}
          {hasActive && status && (
            <div className="rounded-2xl p-4 border-2 border-yellow-400 bg-yellow-50 dark:bg-yellow-500/10">
              {adminAccount ? (
                <>
                  <p className="text-sm font-black text-slate-900 dark:text-white">Compte administrateur : KONAN {activeTier === 'plus' ? 'Plus' : 'Pro'}</p>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">Tu ne paies pas. Pour passer de Pro à Plus (ou revenir), utilise « Mode Pro » / « Mode Plus » dans les Paramètres.</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-black text-slate-900 dark:text-white">Tu es KONAN {activeTier === 'plus' ? 'Plus' : 'Pro'} jusqu’au {dateFr(status.endsAt)}</p>
                  {family?.active ? (
                    <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> {family.owner ? 'Avec la famille que tu paies.' : 'C’est ta famille qui te le donne.'}</p>
                  ) : status.grace && !status.history.some((p) => p.status !== 'rejected') ? (
                    <p className="mt-1 text-xs text-amber-800 dark:text-amber-200">KONAN Pro t’est offert pendant le lancement. Tu peux déjà t’abonner : ton abonnement commencera à la fin de l’offre, sans perdre un seul jour.</p>
                  ) : status.provisional ? (
                    <p className="mt-1 text-xs text-amber-800 dark:text-amber-200 inline-flex items-start gap-1.5"><Clock className="w-4 h-4 shrink-0" /> Paiement en cours de vérification. Si l’argent n’est pas trouvé, ta formule sera retirée.</p>
                  ) : (
                    <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Paiement vérifié.</p>
                  )}
                </>
              )}
            </div>
          )}

          {/* Élève Plus sur la fiche Pro : rien à acheter (Plus contient tout Pro) */}
          {coveredByFamily && !adminAccount && <p className="text-sm text-slate-700 dark:text-slate-300">Tu n’as rien à payer.</p>}
          {coveredByPlus && !coveredByFamily && !adminAccount && (
            <p className="text-sm text-slate-700 dark:text-slate-300">KONAN Plus contient déjà tout KONAN Pro. Pour prolonger, ouvre « KONAN Plus » dans les Paramètres.</p>
          )}

          {/* Paiement en attente sans formule active (élève qui avait eu un paiement refusé) */}
          {pending && !hasActive && (
            <div className="rounded-2xl p-4 border-2 border-amber-400 bg-amber-50 dark:bg-amber-500/10">
              <p className="text-sm font-black text-slate-900 dark:text-white inline-flex items-center gap-1.5"><Clock className="w-4 h-4" /> Paiement en cours de vérification</p>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">Tu deviendras KONAN {PLAN_NAME[pending.tier]} dès que ton paiement de {fcfa(pending.amount)} (n° {pending.ref}) sera vérifié.</p>
            </div>
          )}

          {/* Élève Pro qui passe à Plus : prévenu AVANT de payer que ses jours de Pro restants sont perdus */}
          {upgrading && canBuy && info && config?.enabled && offer && (
            <div className="rounded-2xl p-3.5 bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-300 dark:border-amber-500/40 space-y-2.5">
              <p className="text-[13px] font-bold leading-snug text-amber-900 dark:text-amber-100">
                {tier === 'famille'
                  ? `⚠️ Tu as déjà KONAN ${PLAN_NAME[activeTier!]}${proDaysLeft > 0 ? ` pour ${proDaysLeft} jour${proDaysLeft > 1 ? 's' : ''}` : ''}. Ces jours passent en même temps que ceux de la famille : ils ne s’ajoutent pas après.`
                  : '⚠️ KONAN Plus remplace ton KONAN Pro dès ton paiement.'}
                {tier === 'famille' ? '' : proDaysLeft > 0 ? ` Il te reste ${proDaysLeft} jour${proDaysLeft > 1 ? 's' : ''} de Pro : ils seront perdus (ni remboursés, ni reportés).` : ' Les jours de Pro qu’il te reste seront perdus (ni remboursés, ni reportés).'}
              </p>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={lossUnderstood} onChange={(e) => setLossUnderstood(e.target.checked)} className="mt-0.5 w-5 h-5 accent-blue-600 shrink-0" />
                <span className="text-[13px] font-extrabold text-slate-900 dark:text-white">{tier === 'famille' ? 'J’ai compris : je paie la famille maintenant.' : 'J’ai compris : je passe à Plus maintenant et je perds mes jours de Pro restants.'}</span>
              </label>
            </div>
          )}

          {rejectedNotice && !hasActive && (
            <div className="rounded-2xl p-4 border-2 border-rose-400 bg-rose-50 dark:bg-rose-500/10">
              <p className="text-sm font-black text-rose-900 dark:text-rose-200 inline-flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Paiement n° {rejectedNotice.ref} refusé</p>
              <p className="mt-1 text-xs text-rose-900 dark:text-rose-200">{rejectedNotice.rejectMessage}</p>
            </div>
          )}

          {info && !config?.enabled && !adminAccount && (
            <p className="text-sm text-slate-700 dark:text-slate-300">Le paiement de KONAN {name} n’est pas encore ouvert. Reviens bientôt.</p>
          )}
          {info && config?.enabled && canBuy && !useSaspay && providers.length === 0 && (
            <p className="text-sm text-slate-700 dark:text-slate-300">Le paiement en ligne n’est pas encore ouvert. Reviens bientôt.</p>
          )}
          {info && config?.enabled && canBuy && offers.length === 0 && (
            <p className="text-sm text-slate-700 dark:text-slate-300">KONAN {name} n’est pas encore en vente. Reviens bientôt.</p>
          )}

          {/* Paiement SasPay : choisir la durée, payer sur la page sécurisée, formule activée dès la confirmation */}
          {info && useSaspay && canBuy && offer && (
            <div className="space-y-4">
              {config?.saspaySandbox && (
                <p className="text-[11px] font-bold text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-xl px-3 py-2">Mode test SasPay : aucun argent réel n’est débité.</p>
              )}

              {saspayPending && !isActive && (
                <div className="rounded-2xl p-4 border-2 border-amber-400 bg-amber-50 dark:bg-amber-500/10 space-y-2.5">
                  <p className="text-sm font-black text-slate-900 dark:text-white inline-flex items-center gap-1.5"><Clock className="w-4 h-4" /> Paiement commencé ({fcfa(saspayPending.amount)})</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">Ta formule est activée dès que SasPay confirme ton paiement. Si tu as déjà payé, touche « Vérifier mon paiement ».</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={verifySaspay} disabled={checking}
                      className="flex-1 min-w-[150px] rounded-xl py-2.5 text-sm font-black bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60 inline-flex items-center justify-center gap-1.5">
                      {checking ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Vérifier mon paiement
                    </button>
                    {saspayPending.checkoutUrl && (
                      <a href={saspayPending.checkoutUrl}
                        className="flex-1 min-w-[150px] rounded-xl py-2.5 text-sm font-black text-center border-2 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800">
                        Continuer le paiement
                      </a>
                    )}
                  </div>
                </div>
              )}
              {checkNote && <p role="status" className="text-xs font-bold text-slate-800 dark:text-slate-200">{checkNote}</p>}

              <p className="text-sm font-bold text-slate-900 dark:text-white">{isActive ? (tier === 'famille' ? 'Prolonger la famille' : 'Prolonger mon abonnement') : tier === 'famille' ? '4 places KONAN Plus' : upgrading ? 'Passer à KONAN Plus' : 'Tu paies pour combien de temps ?'}</p>
              <div className={`grid gap-2 ${offers.length > 1 ? 'grid-cols-2' : ''}`}>
                {offers.map((o) => (
                  <button type="button" key={o.period} onClick={() => setPeriod(o.period)}
                    className={`rounded-2xl p-3 text-left border-2 transition ${o.period === offer.period ? pickedLook : 'border-slate-200 dark:border-slate-700 k-keep-white bg-white dark:bg-slate-800/60'}`}>
                    <span className="block text-xs font-bold text-slate-600 dark:text-slate-300">{PERIOD_LABEL[o.period]}</span>
                    <span className="block text-lg font-black text-slate-900 dark:text-white">{fcfa(o.amount)}</span>
                  </button>
                ))}
              </div>

              {noCoursesNotice && !hasActive && (
                <div className="rounded-2xl p-3.5 bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-300 dark:border-amber-500/40 space-y-2.5">
                  <p className="text-[13px] font-bold leading-snug text-amber-900 dark:text-amber-100">⚠️ {noCoursesNotice}</p>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} className="mt-0.5 w-5 h-5 accent-blue-600 shrink-0" />
                    <span className="text-[13px] font-extrabold text-slate-900 dark:text-white">J’ai compris : ma classe n’a pas encore de cours dans KONAN.</span>
                  </label>
                </div>
              )}

              {error && <p className="text-sm font-bold text-rose-700 dark:text-rose-300">{error}</p>}

              <button type="button" onClick={paySaspay} disabled={redirecting || Boolean(mustAccept)}
                className="k-btn disabled:opacity-60" style={payStyle}>
                {redirecting ? <Loader2 className="w-5 h-5 animate-spin" /> : null} Payer {fcfa(offer.amount)}
              </button>
              <p className="text-[12.5px] leading-snug text-center text-slate-600 dark:text-slate-400">Tu paies sur la page sécurisée de SasPay avec Wave, Orange Money, MTN MoMo, Moov Money ou Djamo. KONAN {name} s’active dès que le paiement est confirmé{tier === 'famille' ? ', et tu reçois le code à donner aux 3 autres' : ''}.</p>
            </div>
          )}

          {/* Formulaire : seulement s'il n'y a pas déjà un paiement en attente */}
          {info && config?.enabled && canBuy && !useSaspay && providers.length > 0 && offer && !pending && (
            <form onSubmit={submit} className="space-y-4">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{isActive ? 'Prolonger mon abonnement' : upgrading ? 'Passer à KONAN Plus' : 'Tu paies pour combien de temps ?'}</p>

              {/* 1. Formule */}
              <div className="grid grid-cols-2 gap-2">
                {offers.map((o) => (
                  <button type="button" key={o.period} onClick={() => setPeriod(o.period)}
                    className={`rounded-2xl p-3 text-left border-2 transition ${o.period === offer.period ? pickedLook : 'border-slate-200 dark:border-slate-700 k-keep-white bg-white dark:bg-slate-800/60'}`}>
                    <span className="block text-xs font-bold text-slate-600 dark:text-slate-300">{PERIOD_LABEL[o.period]}</span>
                    <span className="block text-lg font-black text-slate-900 dark:text-white">{fcfa(o.amount)}</span>
                    {o.amount !== o.normalAmount && <span className="block text-[10px] text-slate-500 dark:text-slate-400">vrai prix : {fcfa(o.normalAmount)}</span>}
                  </button>
                ))}
              </div>

              {/* 2. Envoyer l'argent */}
              <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">1. Envoie l’argent</p>
                {providers.length > 1 && (
                  <div className="flex gap-2">
                    {providers.map((p) => (
                      <button type="button" key={p} onClick={() => setProvider(p)}
                        className={`flex-1 rounded-xl py-2 text-sm font-bold border-2 ${p === chosenProvider ? 'border-blue-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-white' : 'border-transparent bg-slate-200/70 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300'}`}>
                        {config.receivers[p]?.label}
                      </button>
                    ))}
                  </div>
                )}
                {receiver && (
                  <>
                    <p className="text-sm text-slate-800 dark:text-slate-200">
                      Envoie exactement <b>{fcfa(offer.amount)}</b> par <b>{receiver.label}</b> au :
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="flex-1 text-xl font-black tracking-wider text-slate-900 dark:text-white">{receiver.number}</span>
                      <button type="button" onClick={copyNumber} className="px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 inline-flex items-center gap-1">
                        <Copy className="w-3.5 h-3.5" /> {copied ? 'Copié' : 'Copier'}
                      </button>
                    </div>
                    {config.receiverName && <p className="text-xs text-slate-600 dark:text-slate-400">Nom affiché : {config.receiverName}</p>}
                  </>
                )}
              </div>

              {/* 3. Déclarer */}
              <div className="space-y-2.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">2. Recopie les informations du paiement</p>
                <label className="block">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Numéro de transaction</span>
                  <input value={ref} onChange={(e) => setRef(e.target.value)} required maxLength={60} autoCapitalize="characters" autoComplete="off"
                    placeholder="Exemple : T_8F3K2M9Q1Z"
                    className="mt-1 w-full rounded-xl px-3 py-2.5 text-sm font-mono bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-400" />
                  <span className="block mt-1 text-[11px] text-slate-600 dark:text-slate-400">Ouvre ce paiement dans ton historique {receiver?.label || ''} (ou dans le SMS de confirmation) : le numéro de transaction y est écrit.</span>
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Numéro de téléphone qui a payé</span>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} required inputMode="tel" maxLength={20} autoComplete="tel"
                    placeholder="07 01 02 03 04"
                    className="mt-1 w-full rounded-xl px-3 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-400" />
                </label>
                <label className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <input type="checkbox" checked={sentConfirmed} onChange={(e) => setSentConfirmed(e.target.checked)} className="mt-0.5 w-4 h-4 accent-blue-600" />
                  <span>J’ai bien envoyé {fcfa(offer.amount)}. Je sais que chaque paiement est vérifié : un faux numéro retire ma formule.</span>
                </label>
              </div>

              {error && <p className="text-sm font-bold text-rose-700 dark:text-rose-300">{error}</p>}

              <button type="submit" disabled={sending}
                className="k-btn disabled:opacity-60" style={payStyle}>
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />} J’ai payé
              </button>
              <p className="text-[12.5px] leading-snug text-center text-slate-600 dark:text-slate-400">Tu deviens KONAN {name} tout de suite. Ton paiement est vérifié ensuite.</p>
            </form>
          )}

          {/* Historique */}
          {status && status.history.length > 0 && (
            <details className="text-xs text-slate-700 dark:text-slate-300">
              <summary className="cursor-pointer font-bold">Mes paiements</summary>
              <ul className="mt-2 space-y-1.5">
                {status.history.map((p) => (
                  <li key={p.id} className="flex justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                    <span>{dateFr(p.declaredAt)} · {fcfa(p.amount)} · n° {p.ref}</span>
                    <span className={p.status === 'confirmed' ? 'text-emerald-700 dark:text-emerald-300 font-bold' : p.status === 'rejected' ? 'text-rose-700 dark:text-rose-300 font-bold' : 'text-amber-700 dark:text-amber-300 font-bold'}>
                      {p.status === 'confirmed' ? 'Vérifié' : p.status === 'rejected' ? 'Refusé' : 'En vérification'}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionView;
