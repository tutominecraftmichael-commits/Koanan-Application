import React, { useEffect, useState } from 'react';
import { Check, Copy, Heart, Mail, RefreshCw, Share2 } from 'lucide-react';
import type { ParentShareConfig } from './parentTypes';
import { cacheConfig, readCachedConfig, receiveLocal, refreshParent, setParentReport, syncParentEfforts } from './parentStore';
import { useParentInbox } from './ParentRuntime';

/**
 * Carte du Profil « La Positivité — Lien Parents » (étape 3, 2026-12-15).
 * D'abord le bilan de la semaine par e-mail (fondateur, 2026-12-15 : « ce n'est pas à l'élève d'envoyer ») :
 * l'élève donne l'e-mail d'un parent une fois, le parent accepte, puis KONAN lui écrit chaque dimanche.
 * Ensuite, en option, le lien d'encouragement à partager (WhatsApp…).
 * L'élève choisit ce que ses parents voient. Jamais les textes de ses check-ins ni ses notes.
 */

const Toggle: React.FC<{ on: boolean; onChange: (v: boolean) => void; label: string; hint?: string; disabled?: boolean }> = ({ on, onChange, label, hint, disabled }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    disabled={disabled}
    onClick={() => onChange(!on)}
    className="flex w-full items-center justify-between gap-3 py-2.5 text-left disabled:opacity-60 cursor-pointer"
  >
    <span className="min-w-0">
      <span className="block text-[14px] font-semibold text-slate-800 dark:text-slate-100">{label}</span>
      {hint && <span className="mt-0.5 block text-[12px] leading-snug text-slate-500 dark:text-slate-400">{hint}</span>}
    </span>
    <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-[#2563EB]' : 'bg-slate-300 dark:bg-slate-600'}`} aria-hidden>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
    </span>
  </button>
);

interface Props {
  uid: string;
  studentName: string;
  /** Bouton « Simuler un encouragement parent (Test) » : compte administrateur ou développement */
  showTest?: boolean;
}

export const ParentLinkCard: React.FC<Props> = ({ uid, studentName, showTest }) => {
  const { config: live, report } = useParentInbox();
  const [email, setEmail] = useState('');
  const [editing, setEditing] = useState(false);
  const [mailMsg, setMailMsg] = useState('');
  const [config, setConfig] = useState<ParentShareConfig | null>(() => live || readCachedConfig(uid));
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => { if (live) setConfig(live); }, [live]);
  useEffect(() => { void refreshParent(uid).catch(() => {}); }, [uid]);

  const firstName = (studentName || '').trim().split(/\s+/)[0] || '';
  const shareText = (url: string) => `Coucou 💛 Voici mon espace KONAN : tu peux voir mes efforts de la semaine et m'envoyer un encouragement en 1 clic, sans rien installer. ${url}`;

  const save = async (patch: Partial<Omit<ParentShareConfig, 'shareToken'>>) => {
    setBusy(true);
    setMsg('');
    if (config) setConfig({ ...config, ...patch });
    const { saveParentConfig } = await import('./parentApi');
    const r = await saveParentConfig(patch, studentName);
    setBusy(false);
    if (!r.ok) { setMsg('Pas de connexion. Réessaie dans un instant.'); if (config) setConfig(config); return null; }
    setConfig(r.data.config);
    cacheConfig(uid, r.data.config);
    void syncParentEfforts(uid, { force: true }).catch(() => {});
    return r.data.config;
  };

  const ensureLink = async () => config || save({ isEnabled: true });

  const share = async () => {
    const cfg = await ensureLink();
    if (!cfg) return;
    const full = shareText(`${window.location.origin}/encourager/${cfg.shareToken}`);
    if (navigator.share) {
      try { await navigator.share({ title: 'Mon espace KONAN', text: full }); return; } catch (e) {
        if ((e as Error)?.name === 'AbortError') return; // l'élève a fermé le menu de partage
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(full)}`, '_blank', 'noopener');
  };

  const copy = async () => {
    const cfg = await ensureLink();
    if (!cfg) return;
    const url = `${window.location.origin}/encourager/${cfg.shareToken}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setMsg(url);
    }
  };

  const reset = async () => {
    setBusy(true);
    const { resetParentLink } = await import('./parentApi');
    const r = await resetParentLink();
    setBusy(false);
    if (r.ok) { setConfig(r.data.config); cacheConfig(uid, r.data.config); setMsg('Nouveau lien créé : l’ancien ne marche plus.'); }
    else setMsg('Pas de connexion. Réessaie dans un instant.');
  };

  const simulate = async () => {
    await ensureLink();
    setBusy(true);
    const { simulateParentEncouragement } = await import('./parentApi');
    const r = await simulateParentEncouragement();
    setBusy(false);
    if (r.ok) receiveLocal(uid, r.data.encouragement);
    else setMsg(r.error === 'ADMIN_ONLY' ? 'Test réservé au compte administrateur.' : 'Pas de connexion. Réessaie dans un instant.');
  };

  const MAIL_ERRORS: Record<string, string> = {
    BAD_EMAIL: 'Cette adresse e-mail n’est pas valide.',
    DAY_LIMIT: 'Trop d’invitations aujourd’hui. Réessaie demain.',
    MAIL_NOT_CONFIGURED: 'L’envoi d’e-mails aux parents arrive très bientôt.',
    MAIL_FAILED: 'L’e-mail n’est pas parti. Réessaie dans un instant.',
    ADMIN_ONLY: 'Test réservé au compte administrateur.',
  };
  const mailError = (code: string) => MAIL_ERRORS[code] || 'Pas de connexion. Réessaie dans un instant.';

  const invite = async () => {
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) { setMailMsg(MAIL_ERRORS.BAD_EMAIL); return; }
    setBusy(true);
    setMailMsg('');
    const { inviteParentEmail } = await import('./parentApi');
    const r = await inviteParentEmail(value, studentName);
    setBusy(false);
    if (!r.ok) { setMailMsg(mailError(r.error)); return; }
    setParentReport(r.data.report);
    setEmail('');
    setEditing(false);
    // Le serveur a créé l'espace parent s'il n'existait pas : on relit les réglages
    void refreshParent(uid).catch(() => {});
  };

  const removeEmail = async () => {
    setBusy(true);
    const { removeParentEmail } = await import('./parentApi');
    const r = await removeParentEmail();
    setBusy(false);
    if (r.ok) { setParentReport(null); setMailMsg('Tes parents ne recevront plus le bilan.'); } else setMailMsg(mailError(r.error));
  };

  const sample = async () => {
    setBusy(true);
    const { sendSampleReport } = await import('./parentApi');
    const r = await sendSampleReport();
    setBusy(false);
    setMailMsg(r.ok ? `Exemple envoyé à ${r.data.to}.` : mailError(r.error));
  };

  const enabled = config ? config.isEnabled : true;
  const showForm = !report || editing;

  return (
    <section className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white p-4 dark:border-amber-400/20 dark:from-[#1E293B] dark:to-[#0F172A]" aria-labelledby="parent-link-title">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300" aria-hidden>
          <Heart className="h-5 w-5 fill-current" />
        </span>
        <div className="min-w-0">
          <h2 id="parent-link-title" className="font-display text-[16px] font-bold text-slate-900 dark:text-white">La Positivité — Lien Parents</h2>
          <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
            Chaque dimanche, KONAN envoie à tes parents le bilan de tes efforts de la semaine{firstName ? `, ${firstName}` : ''}. Tu n'as rien à faire. Jamais tes notes ni ce que tu écris.
          </p>
        </div>
      </div>

      {/* Bilan de la semaine par e-mail : c'est KONAN qui écrit aux parents */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-white/10 dark:bg-[#0F172A]">
        <p className="flex items-center gap-1.5 text-[14px] font-bold text-slate-900 dark:text-white">
          <Mail className="h-4 w-4 text-[#2563EB] dark:text-blue-300" aria-hidden /> Bilan de la semaine par e-mail
        </p>
        {report && !editing && (
          <div className="mt-2" aria-live="polite">
            {report.status === 'confirmed' ? (
              <p className="text-[13.5px] font-semibold text-emerald-700 dark:text-emerald-300">✅ {report.email} reçoit ton bilan chaque dimanche.</p>
            ) : (
              <p className="text-[13.5px] font-semibold text-slate-700 dark:text-slate-200">📩 Invitation envoyée à {report.email}. En attente de son accord.</p>
            )}
            <div className="mt-2 flex flex-wrap gap-3">
              <button type="button" onClick={() => { setEditing(true); setMailMsg(''); }} disabled={busy} className="text-[12.5px] font-semibold text-[#2563EB] dark:text-blue-300 cursor-pointer">
                {report.status === 'confirmed' ? 'Changer d’adresse' : 'Renvoyer ou changer d’adresse'}
              </button>
              <button type="button" onClick={() => void removeEmail()} disabled={busy} className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400 cursor-pointer">Retirer</button>
            </div>
          </div>
        )}
        {showForm && (
          <form className="mt-2" onSubmit={(e) => { e.preventDefault(); void invite(); }}>
            <label htmlFor="parent-email" className="block text-[12.5px] font-semibold text-slate-600 dark:text-slate-400">E-mail d'un parent</label>
            <div className="mt-1 flex gap-2">
              <input
                id="parent-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value.slice(0, 254)); setMailMsg(''); }}
                placeholder="parent@exemple.com"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-[14.5px] text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-white/10 dark:bg-[#1E293B] dark:text-white dark:placeholder:text-slate-500"
              />
              <button type="submit" disabled={busy || !email.trim()} className="shrink-0 rounded-xl bg-[#2563EB] px-4 text-[14px] font-bold text-white disabled:opacity-50 cursor-pointer">
                Inviter
              </button>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
              Ton parent reçoit d'abord un e-mail pour accepter. Rien n'est envoyé sans son accord, et un seul e-mail par semaine.
            </p>
            {editing && (
              <button type="button" onClick={() => { setEditing(false); setMailMsg(''); }} className="mt-1 text-[12px] font-semibold text-slate-500 cursor-pointer">Annuler</button>
            )}
          </form>
        )}
        {mailMsg && <p className="mt-2 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200" role="status">{mailMsg}</p>}
      </div>

      {/* En option : le lien d'encouragement à partager soi-même */}
      <p className="mt-4 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">Tu peux aussi partager toi-même ton lien d'encouragement :</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => void share()}
          disabled={busy || !enabled}
          className="flex items-center justify-center gap-1.5 rounded-2xl border border-[#2563EB]/30 bg-white py-2.5 text-[13.5px] font-bold text-[#2563EB] disabled:opacity-60 dark:border-blue-400/30 dark:bg-white/5 dark:text-blue-300 cursor-pointer"
        >
          <Share2 className="h-4 w-4" /> Partager
        </button>
        <button
          type="button"
          onClick={() => void copy()}
          disabled={busy || !enabled}
          className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-[13.5px] font-semibold text-slate-700 disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 cursor-pointer"
        >
          {copied ? <><Check className="h-4 w-4 text-emerald-600" /> Copié !</> : <><Copy className="h-4 w-4" /> Copier le lien</>}
        </button>
      </div>

      <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100 dark:divide-white/[0.06] dark:border-white/[0.06]">
        <Toggle label="Montrer ma série de révision" hint="La bougie et les jours d'affilée" on={config ? config.shareStreak : true} disabled={busy} onChange={(v) => void save({ shareStreak: v })} />
        <Toggle label="Montrer mes leçons terminées" hint="Le nombre de leçons de la semaine" on={config ? config.shareLessonsCount : true} disabled={busy} onChange={(v) => void save({ shareLessonsCount: v })} />
        <Toggle
          label="Prévenir quand j'ai besoin de soutien"
          hint="Si ton check-in dit « Fatigué » ou « Difficile », tes parents voient seulement « journée intense » (jamais ton texte)."
          on={config ? config.shareEnergyAlert : false}
          disabled={busy}
          onChange={(v) => void save({ shareEnergyAlert: v })}
        />
        {config && (
          <Toggle label="Lien actif" hint="Coupé : la page de tes parents ne s'ouvre plus." on={config.isEnabled} disabled={busy} onChange={(v) => void save({ isEnabled: v })} />
        )}
      </div>

      {msg && <p className="mt-2 break-all text-[12px] font-semibold text-slate-600 dark:text-slate-300">{msg}</p>}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        {config && (
          <button type="button" onClick={() => void reset()} disabled={busy} className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 cursor-pointer">
            <RefreshCw className="h-3.5 w-3.5" /> Changer de lien
          </button>
        )}
        {showTest && (
          <span className="flex flex-col items-end gap-1">
            <button type="button" onClick={() => void simulate()} disabled={busy} className="text-[11.5px] font-semibold text-slate-400 underline decoration-dotted hover:text-slate-600 dark:text-slate-500 cursor-pointer">
              Simuler un encouragement parent (Test)
            </button>
            <button type="button" onClick={() => void sample()} disabled={busy} className="text-[11.5px] font-semibold text-slate-400 underline decoration-dotted hover:text-slate-600 dark:text-slate-500 cursor-pointer">
              M'envoyer un exemple de bilan (Test)
            </button>
          </span>
        )}
      </div>
    </section>
  );
};
