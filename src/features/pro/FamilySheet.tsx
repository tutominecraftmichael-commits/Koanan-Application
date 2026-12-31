import React, { useEffect, useState } from 'react';
import { Check, Copy, Loader2, MessageCircle, UserPlus, X } from 'lucide-react';
import { askFamily, subscriptionErrorText, type FamilyState } from '../../services/subscriptionApi';
import { familyInviteText } from '../../lib/familyLink';

/**
 * « Ma famille » (KONAN Famille, 2026-12-31) : 4 places KONAN Plus payées en une fois.
 * - Celui qui a payé voit le code, l'envoie sur WhatsApp, et peut libérer une place.
 * - Les autres tapent le code (ou touchent le lien reçu), et peuvent partir.
 * - Tous voient ce qui reste de la réserve commune du mois.
 * Aucune note ni aucune activité des autres élèves n'est montrée ici : seulement leur prénom.
 */

const LEFT: Array<[keyof FamilyState['left'], string]> = [
  ['sujet', 'sujets de devoir'], ['correction', 'corrections de copie'], ['photoCorrection', 'devoirs du prof en photo'],
  ['count', 'messages à KONE'], ['voice', 'réponses à voix haute'], ['feynman', 'explications à KONE'],
];
const dateFr = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const spaced = (code: string) => `${code.slice(0, 3)} ${code.slice(3)}`;
const LINK = 'inline-flex min-h-11 cursor-pointer items-center text-[14px] font-bold disabled:opacity-60';

interface ViewProps {
  /** undefined : chargement ; null : pas encore dans une famille */
  family: FamilyState | null | undefined;
  /** Code reçu par lien */
  initialCode?: string;
  busy: boolean;
  error: string;
  onClose: () => void;
  onJoin: (code: string) => void;
  onLeave: () => void;
  onRemove: (memberId: string) => void;
  onNewCode: () => void;
  onReload: () => void;
  /** Celui qui a payé prolonge (absent : la formule n'est pas en vente) */
  onRenew?: () => void;
}

export const FamilyView: React.FC<ViewProps> = ({ family, initialCode = '', busy, error, onClose, onJoin, onLeave, onRemove, onNewCode, onReload, onRenew }) => {
  const [code, setCode] = useState(initialCode);
  const [copied, setCopied] = useState(false);
  /** Action à confirmer : une place à libérer, un départ, un nouveau code */
  const [asking, setAsking] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* presse-papiers indisponible : le code reste affiché */ }
  };
  const askBox = (question: string, yes: string, act: () => void) => (
    <div className="mt-2 rounded-xl bg-slate-100 p-3 dark:bg-white/[0.06]">
      <p className="m-0 text-[14px] leading-snug text-slate-800 dark:text-slate-100">{question}</p>
      <div className="mt-1 flex gap-5">
        <button type="button" disabled={busy} onClick={() => { setAsking(null); act(); }} className={`${LINK} text-rose-700 dark:text-rose-300`}>{yes}</button>
        <button type="button" disabled={busy} onClick={() => setAsking(null)} className={`${LINK} text-slate-700 dark:text-slate-200`}>Annuler</button>
      </div>
    </div>
  );

  const typed = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const others = family ? family.seats - family.members.length : 0;

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center bg-slate-950/55 sm:items-center sm:p-4 flat:p-2" role="dialog" aria-modal="true" aria-label="Ma famille">
      <div className="relative flex max-h-[96dvh] w-full flex-col overflow-hidden rounded-t-[28px] k-keep-white bg-white shadow-2xl sm:max-w-md sm:rounded-[28px] dark:bg-[#0B1326]">
        <div className="flex shrink-0 items-start gap-3 border-b border-slate-200 px-4 pb-3 pt-4 dark:border-white/10">
          <div className="min-w-0 flex-1">
            <h2 className="m-0 font-display text-[21px] font-black leading-tight text-slate-900 dark:text-white">{family === null ? 'Rejoindre une famille' : 'Ma famille'}</h2>
            {family && (
              <p className="m-0 mt-0.5 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
                {family.active ? <>KONAN Plus pour tous, jusqu’au <b>{dateFr(family.endsAt)}</b>.</> : family.endsAt ? <>Terminée depuis le <b>{dateFr(family.endsAt)}</b>.</> : 'Le paiement n’a pas été accepté.'}
              </p>
            )}
          </div>
          <button type="button" onClick={onClose} aria-label="Fermer" className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"><X className="h-5 w-5" /></button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 pt-4" style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}>
          {error && <p role="alert" className="mx-0 mb-4 mt-0 rounded-xl bg-rose-50 px-3 py-2.5 text-[14px] font-semibold leading-snug text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">{error}</p>}

          {family === undefined && (error
            ? <button type="button" onClick={onReload} className="k-btn">Réessayer</button>
            : <p className="m-0 flex items-center gap-2 text-[15px] text-slate-700 dark:text-slate-300"><Loader2 className="h-5 w-5 animate-spin" /> Chargement…</p>)}

          {family === null && (
            <form onSubmit={(e) => { e.preventDefault(); if (typed.length === 6 && !busy) onJoin(typed); }}>
              <p className="m-0 text-[15px] leading-snug text-slate-700 dark:text-slate-300">La personne qui a payé KONAN Famille a un code. Tape-le : tu as KONAN Plus, et tu gardes ton compte et tes leçons.</p>
              <label htmlFor="code-famille" className="mt-4 block text-[14px] font-bold text-slate-900 dark:text-white">Code de la famille</label>
              <input id="code-famille" value={code} onChange={(e) => setCode(e.target.value.slice(0, 9))} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="AB3 K9Z"
                className="mt-1.5 w-full rounded-2xl border-2 border-slate-300 k-keep-white bg-white px-4 py-3 text-center font-mono !text-[26px] font-bold uppercase tracking-[0.18em] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-white/20 dark:bg-white/[0.05] dark:text-white" />
              <button type="submit" disabled={busy || typed.length !== 6} className="k-btn mt-4 disabled:opacity-60">{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : null} Prendre ma place</button>
            </form>
          )}

          {family && (
            <>
              {!family.active && (family.owner
                ? onRenew && <button type="button" onClick={onRenew} className="k-btn">Prolonger pour tous</button>
                : <p className="m-0 text-[15px] leading-snug text-slate-700 dark:text-slate-300">Quand la personne qui a payé prolonge, tu retrouves KONAN Plus sans rien faire.</p>)}

              {/* Le code à donner : seulement pour celui qui a payé, tant qu'il reste une place */}
              {family.owner && family.active && family.code && others > 0 && (
                <section className="rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-4 dark:border-emerald-400 dark:bg-emerald-500/10">
                  <h3 className="m-0 text-[15px] font-bold text-slate-900 dark:text-white">{others > 1 ? `Il reste ${others} places : invite-les` : 'Il reste 1 place : invite quelqu’un'}</h3>
                  <p className="m-0 mt-2 text-center font-mono text-[30px] font-bold tracking-[0.12em] text-slate-900 dark:text-white">{spaced(family.code)}</p>
                  <a href={`https://wa.me/?text=${encodeURIComponent(familyInviteText(family.code))}`} target="_blank" rel="noopener noreferrer"
                    className="k-btn mt-3 no-underline" style={{ background: '#047857', boxShadow: '0 4px 0 #064E3B' }}><MessageCircle className="h-5 w-5" /> Envoyer sur WhatsApp</a>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-4">
                    <button type="button" onClick={() => void copy(familyInviteText(family.code!))} className={`${LINK} gap-1.5 text-slate-800 dark:text-slate-100`}>{copied ? <><Check className="h-4 w-4" /> Copié</> : <><Copy className="h-4 w-4" /> Copier le message</>}</button>
                    <button type="button" disabled={busy} onClick={() => setAsking('code')} className={`${LINK} text-slate-600 dark:text-slate-300`}>Changer le code</button>
                  </div>
                  {asking === 'code' && askBox('L’ancien code ne marchera plus. Ceux qui sont déjà dans la famille restent.', 'Changer le code', onNewCode)}
                </section>
              )}

              <section>
                <h3 className="m-0 text-[15px] font-bold text-slate-900 dark:text-white">{family.members.length} place{family.members.length > 1 ? 's' : ''} sur {family.seats}</h3>
                <ul className="m-0 mt-2 list-none divide-y divide-slate-200 rounded-2xl border border-slate-200 p-0 dark:divide-white/10 dark:border-white/10">
                  {family.members.map((m) => (
                    <li key={m.id} className="px-3.5 py-2">
                      <div className="flex min-h-11 items-center gap-3">
                        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[15px] font-black text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">{m.name.charAt(0).toUpperCase()}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15.5px] font-bold text-slate-900 dark:text-white">{m.name}{m.me ? ' (toi)' : ''}</span>
                          {m.owner && <span className="block text-[13px] text-slate-600 dark:text-slate-400">A payé la formule</span>}
                        </span>
                        {family.owner && !m.owner && <button type="button" disabled={busy} onClick={() => setAsking(m.id)} className={`${LINK} text-slate-600 dark:text-slate-300`}>Retirer</button>}
                      </div>
                      {asking === m.id && askBox(`${m.name} n’aura plus KONAN Plus avec ta famille. Son compte et ses leçons restent.`, 'Retirer', () => onRemove(m.id))}
                    </li>
                  ))}
                  {Array.from({ length: Math.max(0, others) }, (_, i) => (
                    <li key={`libre${i}`} className="flex min-h-[60px] items-center gap-3 px-3.5 text-[14.5px] text-slate-600 dark:text-slate-400">
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-slate-300 dark:border-white/20"><UserPlus className="h-4 w-4" /></span> Place libre
                    </li>
                  ))}
                </ul>
              </section>

              {family.active && (
                <section>
                  <h3 className="m-0 text-[15px] font-bold text-slate-900 dark:text-white">Ce mois-ci, il reste à toute la famille</h3>
                  <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0">
                    {LEFT.map(([key, label]) => (
                      <li key={key} className="rounded-xl bg-slate-100 px-3 py-2.5 dark:bg-white/[0.06]">
                        <span className="block text-[18px] font-black leading-tight tabular-nums text-slate-900 dark:text-white">{family.left[key]} <span className="text-[13px] font-semibold text-slate-600 dark:text-slate-400">sur {family.limits[key]}</span></span>
                        <span className="block text-[13px] leading-snug text-slate-700 dark:text-slate-300">{label}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="m-0 mt-2 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">Tout revient le 1er du mois. Chacun garde aussi ses limites de KONAN Plus.</p>
                </section>
              )}

              {family.owner && family.active && onRenew && <button type="button" onClick={onRenew} className={`${LINK} text-blue-700 dark:text-blue-300`}>Prolonger d’un mois</button>}
              {!family.owner && (
                <div>
                  <button type="button" disabled={busy} onClick={() => setAsking('partir')} className={`${LINK} text-slate-600 dark:text-slate-300`}>Quitter la famille</button>
                  {asking === 'partir' && askBox(family.active ? 'Tu perds KONAN Plus tout de suite. Tes leçons restent.' : 'Ta place sera libre pour quelqu’un d’autre.', 'Quitter', onLeave)}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface Props {
  initialCode?: string;
  onClose: () => void;
  /** L'élève vient d'entrer ou de partir : sa formule a changé */
  onChanged: (joined: boolean) => void;
  onRenew?: () => void;
}

export const FamilySheet: React.FC<Props> = ({ initialCode, onClose, onChanged, onRenew }) => {
  const [family, setFamily] = useState<FamilyState | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (action: 'state' | 'join' | 'leave' | 'remove' | 'code_new', extra: { code?: string; memberId?: string } = {}) => {
    setBusy(true);
    setError('');
    const r = await askFamily(action, extra);
    setBusy(false);
    if ('error' in r) { setError(subscriptionErrorText(r.error)); return; }
    setFamily(r.family);
    if (action === 'join' || action === 'leave') onChanged(action === 'join');
  };
  useEffect(() => {
    let alive = true;
    void askFamily('state').then((r) => {
      if (!alive) return;
      if ('error' in r) setError(subscriptionErrorText(r.error)); else setFamily(r.family);
    });
    return () => { alive = false; };
  }, []);

  return (
    <FamilyView family={family} initialCode={initialCode} busy={busy} error={error} onClose={onClose} onRenew={onRenew}
      onReload={() => void run('state')} onJoin={(code) => void run('join', { code })} onLeave={() => void run('leave')}
      onRemove={(memberId) => void run('remove', { memberId })} onNewCode={() => void run('code_new')} />
  );
};

export default FamilySheet;
