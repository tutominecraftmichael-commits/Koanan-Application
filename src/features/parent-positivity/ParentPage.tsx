import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Heart } from 'lucide-react';
import { PARENT_INTENTS, parentMessage } from '../../../api/_parentRules.js';
import type { ParentRole } from '../../../api/_parentRules.js';
import type { ParentPublicView } from './parentTypes';

/**
 * Page du PARENT (étape 3, 2026-12-15) : /encourager/<lien>. Sans compte, sans application.
 * Il voit seulement les efforts positifs de son enfant et envoie un encouragement en 1 clic
 * (phrase écrite par KONAN, jamais de texte libre), au plus un toutes les 2 heures.
 */

const ROLES: { id: ParentRole; label: string }[] = [
  { id: 'Maman', label: 'Maman' },
  { id: 'Papa', label: 'Papa' },
  { id: 'Famille', label: 'Tuteur / Famille' },
];
const ROLE_KEY = 'konan_parent_role_v1';
/** « de Moussa », « d’Awa » (élision devant une voyelle ou un h). */
const deName = (name: string) => (/^[aeiouyhàâäéèêëîïôöûüAEIOUYHÀÂÉÈÊÎÏÔÛ]/.test(name) ? `d’${name}` : `de ${name}`);
const hhmm = (ms: number) => new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

interface Props {
  token: string;
  /** Aperçu sans serveur (tests visuels) */
  preview?: ParentPublicView;
}

export const ParentPage: React.FC<Props> = ({ token, preview }) => {
  const [view, setView] = useState<ParentPublicView | null>(preview || null);
  const [error, setError] = useState('');
  const [role, setRole] = useState<ParentRole | null>(() => {
    try { const r = localStorage.getItem(ROLE_KEY); return r === 'Maman' || r === 'Papa' || r === 'Famille' ? r : null; } catch { return null; }
  });
  const [intent, setIntent] = useState<string | null>(null);
  const [variant, setVariant] = useState(0);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [nextAt, setNextAt] = useState<number>(0);

  useEffect(() => {
    (window as Window & { __konanHideSplash?: () => void }).__konanHideSplash?.();
    document.title = 'KONAN — Espace Positivité';
  }, []);

  useEffect(() => {
    if (preview) { setNextAt(preview.nextSendAt || 0); return; }
    let alive = true;
    void import('./parentApi').then(({ fetchParentView }) => fetchParentView(token)).then((r) => {
      if (!alive) return;
      if (r.ok) { setView(r.data); setNextAt(r.data.nextSendAt || 0); }
      else setError(r.error === 'NOT_FOUND' ? 'gone' : r.error === 'DISABLED' ? 'paused' : 'network');
    });
    return () => { alive = false; };
  }, [token, preview]);

  const pickRole = (r: ParentRole) => {
    setRole(r);
    try { localStorage.setItem(ROLE_KEY, r); } catch { /* navigateur privé */ }
  };

  const send = async () => {
    if (!role || !intent || busy) return;
    setBusy(true);
    if (preview) {
      setBusy(false);
      setSent(parentMessage(intent, variant));
      setNextAt(Date.now() + 2 * 3600 * 1000);
      return;
    }
    const { sendParentEncouragement } = await import('./parentApi');
    const r = await sendParentEncouragement(token, role, intent, variant);
    setBusy(false);
    if (r.ok) { setSent(r.data.message); setNextAt(r.data.nextSendAt); return; }
    const next = (r as { nextSendAt?: number }).nextSendAt;
    if (r.error === 'TOO_SOON' && next) setNextAt(next);
    else setError(r.error === 'NOT_FOUND' ? 'gone' : r.error === 'DISABLED' ? 'paused' : 'network-send');
  };

  const name = view?.firstName || 'votre enfant';
  const waiting = nextAt > Date.now() && !sent;

  return (
    <main className="min-h-[100dvh] bg-slate-50 text-slate-900 dark:bg-[#0F172A] dark:text-white">
      <div className="mx-auto w-full max-w-md px-4 pb-10 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <header className="flex items-center gap-3">
          <img src="/icons/konan-logo-devoir.webp" alt="KONAN" className="h-11 w-11 rounded-xl object-contain" />
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400">Espace Positivité</p>
            <h1 className="font-display text-[20px] font-bold leading-tight">Les efforts {deName(name)}</h1>
          </div>
        </header>

        {error === 'gone' || error === 'paused' ? (
          <p className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 text-center text-[15px] font-semibold text-slate-600 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-300">
            {error === 'gone'
              ? 'Ce lien n’est plus valide. Demandez à votre enfant de vous renvoyer son lien depuis KONAN.'
              : 'Ce lien est en pause pour le moment.'}
          </p>
        ) : !view ? (
          error === 'network'
            ? <p className="mt-8 text-center text-[15px] font-semibold text-slate-600 dark:text-slate-300">Pas de connexion. Vérifiez internet puis rouvrez le lien.</p>
            : <div className="mt-6 space-y-3" aria-hidden>{[0, 1].map((i) => <div key={i} className="h-24 animate-pulse rounded-3xl bg-slate-200 dark:bg-[#1E293B]" />)}</div>
        ) : (
          <>
            {/* Efforts (100 % positif) */}
            <div className="mt-5 space-y-3">
              {view.streak && (
                <div className="rounded-3xl border border-amber-200 bg-white p-4 dark:border-amber-400/20 dark:bg-[#1E293B]">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-amber-700 dark:text-amber-300">Régularité</p>
                  <p className="mt-1 text-[22px] font-extrabold">🔥 {view.streak.days} jour{view.streak.days > 1 ? 's' : ''} d’affilée</p>
                  <p className="mt-0.5 text-[13.5px] text-slate-600 dark:text-slate-400">
                    {view.streak.litToday ? `${name} a déjà révisé aujourd’hui.` : `${name} révise chaque jour sur KONAN.`}
                  </p>
                </div>
              )}
              {view.engagement && (
                <div className="rounded-3xl border border-emerald-200 bg-white p-4 dark:border-emerald-400/20 dark:bg-[#1E293B]">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-300">Engagement</p>
                  {view.engagement.lessons7d > 0 && (
                    <p className="mt-1 text-[22px] font-extrabold">📘 {view.engagement.lessons7d} leçon{view.engagement.lessons7d > 1 ? 's' : ''} cette semaine</p>
                  )}
                  {view.engagement.activeDays7 > 0 && (
                    <p className="mt-0.5 text-[13.5px] text-slate-600 dark:text-slate-400">A travaillé {view.engagement.activeDays7} jour{view.engagement.activeDays7 > 1 ? 's' : ''} sur les 7 derniers.</p>
                  )}
                </div>
              )}
              {view.intenseDay && (
                <div className="rounded-3xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-400/20 dark:bg-sky-400/10">
                  <p className="text-[15px] font-bold text-sky-900 dark:text-sky-100">😮‍💨 Journée intense aujourd’hui</p>
                  <p className="mt-0.5 text-[13.5px] text-sky-800 dark:text-sky-200">Un mot d’encouragement lui ferait du bien.</p>
                </div>
              )}
              {!view.streak && !view.engagement && !view.intenseDay && (
                <div className="rounded-3xl border border-slate-200 bg-white p-4 text-[14px] text-slate-600 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-300">
                  Chaque petit pas compte. Un mot de votre part peut lui donner de l’élan.
                </div>
              )}
            </div>

            {sent ? (
              <div className="mt-6 rounded-3xl border border-emerald-200 bg-white p-6 text-center dark:border-emerald-400/20 dark:bg-[#1E293B]" aria-live="polite">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden />
                <p className="mt-3 text-[18px] font-extrabold">C’est envoyé !</p>
                <p className="mt-1 text-[14.5px] text-slate-600 dark:text-slate-300">{name} vient de recevoir votre encouragement sur KONAN.</p>
                <p className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-[14px] font-semibold text-amber-900 dark:bg-amber-400/10 dark:text-amber-100">« {sent} »</p>
                {nextAt > 0 && <p className="mt-3 text-[12.5px] text-slate-500 dark:text-slate-400">Prochain encouragement possible à {hhmm(nextAt)}.</p>}
              </div>
            ) : waiting ? (
              <div className="mt-6 flex items-start gap-3 rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#1E293B]">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden />
                <p className="text-[14.5px] text-slate-700 dark:text-slate-200">
                  Un encouragement a déjà été envoyé récemment. Le prochain sera possible à <b>{hhmm(nextAt)}</b>.
                </p>
              </div>
            ) : (
              <section className="mt-6" aria-label="Envoyer un encouragement">
                <h2 className="font-display text-[17px] font-bold">Envoyer un encouragement</h2>
                <p className="mt-3 text-[13px] font-semibold text-slate-500 dark:text-slate-400">Vous êtes :</p>
                <div className="mt-1.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Vous êtes">
                  {ROLES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      role="radio"
                      aria-checked={role === r.id}
                      onClick={() => pickRole(r.id)}
                      className={`rounded-full border px-4 py-2 text-[14px] font-bold cursor-pointer ${role === r.id
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-200'}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <p className="mt-4 text-[13px] font-semibold text-slate-500 dark:text-slate-400">Votre intention :</p>
                <div className="mt-1.5 space-y-2" role="radiogroup" aria-label="Votre intention">
                  {PARENT_INTENTS.map((it) => {
                    const on = intent === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => { setIntent(it.id); setVariant(0); }}
                        className={`w-full rounded-2xl border-2 px-4 py-3 text-left cursor-pointer transition-colors ${on
                          ? 'border-amber-400 bg-amber-50 dark:border-amber-400/60 dark:bg-amber-400/10'
                          : 'border-slate-200 bg-white dark:border-white/10 dark:bg-[#1E293B]'}`}
                      >
                        <span className="text-[15px] font-bold">{it.emoji} {it.label}</span>
                        {on && (
                          <span className="mt-1.5 block text-[14.5px] font-semibold italic text-amber-900 dark:text-amber-100">« {parentMessage(it.id, variant)} »</span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {intent && (
                  <button type="button" onClick={() => setVariant((v) => v + 1)} className="mt-2 text-[13px] font-semibold text-[#2563EB] dark:text-blue-400 cursor-pointer">
                    Une autre phrase
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void send()}
                  disabled={!role || !intent || busy}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-4 text-[16px] font-bold text-white shadow-[0_4px_0_#1d4ed8] active:translate-y-[2px] active:shadow-[0_2px_0_#1d4ed8] disabled:opacity-50 cursor-pointer"
                >
                  <Heart className="h-5 w-5 fill-current" aria-hidden />
                  {busy ? 'Envoi…' : 'Envoyer cette énergie positive'}
                </button>
                {!role || !intent ? (
                  <p className="mt-2 text-center text-[12.5px] text-slate-500 dark:text-slate-400">Choisissez qui vous êtes et une intention.</p>
                ) : null}
                {error === 'network-send' && <p className="mt-2 text-center text-[13px] font-semibold text-rose-600 dark:text-rose-300">Pas de connexion. Réessayez.</p>}
              </section>
            )}

            <p className="mt-8 text-center text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
              Vous voyez seulement les efforts {deName(name)}. Ses notes et ses messages dans KONAN restent privés.
            </p>
          </>
        )}
      </div>
    </main>
  );
};

export default ParentPage;
