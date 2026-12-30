import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

/**
 * Page du PARENT pour le bilan de la semaine par e-mail (fondateur, 2026-12-15) : /bilan-parent/<jeton>.
 * Sans compte. Le parent ACCEPTE en touchant un bouton (jamais à la simple ouverture du lien : certains
 * services d'e-mail ouvrent les liens tout seuls). `?stop=1` (lien de chaque e-mail) : ne plus recevoir.
 */

type Status = 'pending' | 'confirmed' | 'stopped';
/** « de Moussa », « d’Awa » (élision devant une voyelle ou un h). */
const deName = (name: string) => (/^[aeiouyhàâäéèêëîïôöûü]/i.test(name) ? `d’${name}` : `de ${name}`);

interface Props {
  token: string;
  /** Aperçu sans serveur (tests visuels) */
  preview?: { firstName: string; status: Status };
}

export const ParentReportPage: React.FC<Props> = ({ token, preview }) => {
  const wantsStop = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('stop') === '1';
  const [view, setView] = useState<{ firstName: string; status: Status } | null>(preview || null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Status | null>(null);

  useEffect(() => {
    (window as Window & { __konanHideSplash?: () => void }).__konanHideSplash?.();
    document.title = 'KONAN — Bilan de la semaine';
  }, []);

  useEffect(() => {
    if (preview) return;
    let alive = true;
    void import('./parentApi').then(({ fetchReportView }) => fetchReportView(token)).then((r) => {
      if (!alive) return;
      if (r.ok) setView({ firstName: r.data.firstName, status: r.data.status });
      else setError(r.error === 'NOT_FOUND' ? 'gone' : 'network');
    });
    return () => { alive = false; };
  }, [token, preview]);

  const decide = async (accept: boolean) => {
    if (busy) return;
    setBusy(true);
    if (preview) { setBusy(false); setDone(accept ? 'confirmed' : 'stopped'); return; }
    const { decideReport } = await import('./parentApi');
    const r = await decideReport(token, accept);
    setBusy(false);
    if (r.ok) setDone(r.data.status);
    else setError(r.error === 'NOT_FOUND' ? 'gone' : 'network');
  };

  const name = view?.firstName || 'votre enfant';
  const status = done || view?.status;
  const primary = 'w-full rounded-2xl bg-[#2563EB] py-3.5 text-[15.5px] font-bold text-white shadow-[0_4px_0_#1d4ed8] active:translate-y-[2px] active:shadow-[0_2px_0_#1d4ed8] disabled:opacity-60 cursor-pointer';
  const quiet = 'w-full rounded-2xl border border-slate-200 bg-white py-3 text-[14.5px] font-semibold text-slate-600 disabled:opacity-60 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-300 cursor-pointer';

  return (
    <main className="min-h-[100dvh] bg-slate-50 text-slate-900 dark:bg-[#0F172A] dark:text-white">
      <div className="mx-auto w-full max-w-md px-4 pb-10 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <header className="flex items-center gap-3">
          <img src="/icons/konan-logo-devoir.webp" alt="KONAN" className="h-11 w-11 rounded-xl object-contain" />
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400">Espace parents</p>
            <h1 className="font-display text-[20px] font-bold leading-tight">Bilan de la semaine</h1>
          </div>
        </header>

        {error === 'gone' ? (
          <p className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 text-center text-[15px] font-semibold text-slate-600 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-300">
            Ce lien n’est plus valide. Vous ne recevrez aucun bilan.
          </p>
        ) : !view ? (
          error === 'network'
            ? <p className="mt-8 text-center text-[15px] font-semibold text-slate-600 dark:text-slate-300">Pas de connexion. Vérifiez internet puis rouvrez le lien.</p>
            : <div className="mt-6 h-40 animate-pulse rounded-3xl bg-slate-200 dark:bg-[#1E293B]" aria-hidden />
        ) : (
          <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#1E293B]" aria-live="polite">
            {status === 'confirmed' && !wantsStop ? (
              <>
                <CheckCircle2 className="h-10 w-10 text-emerald-500" aria-hidden />
                <p className="mt-3 text-[18px] font-bold">C’est noté !</p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Chaque dimanche soir, vous recevrez par e-mail le bilan des efforts {deName(name)} : jours de travail, leçons terminées, matières travaillées.
                </p>
                <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">Un seul e-mail par semaine. Ses notes et ses messages restent privés. Pas de bilan les semaines sans travail.</p>
                {done === 'confirmed' ? null : (
                  <button type="button" onClick={() => void decide(false)} disabled={busy} className={`mt-5 ${quiet}`}>Ne plus recevoir ce bilan</button>
                )}
              </>
            ) : status === 'stopped' ? (
              <>
                <p className="text-[18px] font-bold">C’est arrêté.</p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">Vous ne recevrez plus le bilan {deName(name)}.</p>
                <button type="button" onClick={() => void decide(true)} disabled={busy} className={`mt-5 ${quiet}`}>Finalement, je veux le recevoir</button>
              </>
            ) : wantsStop ? (
              <>
                <p className="text-[18px] font-bold">Ne plus recevoir le bilan {deName(name)} ?</p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">Vous ne recevrez plus aucun e-mail de KONAN à ce sujet.</p>
                <button type="button" onClick={() => void decide(false)} disabled={busy} className={`mt-5 ${primary}`}>Oui, ne plus recevoir</button>
              </>
            ) : (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-300" aria-hidden>
                  <Mail className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[18px] font-bold leading-snug">Recevoir chaque dimanche le bilan des efforts {deName(name)} ?</p>
                <ul className="mt-3 space-y-1.5 text-[14.5px] text-slate-700 dark:text-slate-200">
                  <li>📅 Ses jours de travail de la semaine</li>
                  <li>📘 Les leçons terminées et les matières travaillées</li>
                  <li>💛 Un bouton pour l’encourager en 1 clic</li>
                </ul>
                <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">Un seul e-mail par semaine. Ses notes et ses messages restent privés. Vous pourrez arrêter à tout moment.</p>
                <button type="button" onClick={() => void decide(true)} disabled={busy} className={`mt-5 ${primary}`}>Oui, je veux le recevoir</button>
                <button type="button" onClick={() => void decide(false)} disabled={busy} className={`mt-2 ${quiet}`}>Non merci</button>
              </>
            )}
          </section>
        )}
      </div>
    </main>
  );
};

export default ParentReportPage;
