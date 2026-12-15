import React, { useEffect, useState } from 'react';
import { Check, Copy, Heart, RefreshCw, Share2 } from 'lucide-react';
import type { ParentShareConfig } from './parentTypes';
import { cacheConfig, readCachedConfig, receiveLocal, refreshParent, syncParentEfforts } from './parentStore';
import { useParentInbox } from './ParentRuntime';

/**
 * Carte du Profil « La Positivité — Lien Parents » (étape 3, 2026-12-15).
 * L'élève partage un lien (WhatsApp…) ; ses parents voient ses efforts et l'encouragent en 1 clic.
 * L'élève choisit ce qu'ils voient. Jamais les textes de ses check-ins.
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
  const { config: live } = useParentInbox();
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

  const enabled = config ? config.isEnabled : true;

  return (
    <section className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white p-4 dark:border-amber-400/20 dark:from-[#1E293B] dark:to-[#0F172A]" aria-labelledby="parent-link-title">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300" aria-hidden>
          <Heart className="h-5 w-5 fill-current" />
        </span>
        <div className="min-w-0">
          <h2 id="parent-link-title" className="font-display text-[16px] font-bold text-slate-900 dark:text-white">La Positivité — Lien Parents</h2>
          <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
            Tes parents voient tes efforts{firstName ? `, ${firstName},` : ''} et t'envoient un encouragement en 1 clic. Sans rien installer, sans compte. Jamais tes notes ni ce que tu écris.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => void share()}
        disabled={busy || !enabled}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3.5 text-[15px] font-bold text-white shadow-[0_4px_0_#1d4ed8] active:translate-y-[2px] active:shadow-[0_2px_0_#1d4ed8] disabled:opacity-60 cursor-pointer"
      >
        <Share2 className="h-4 w-4" /> Partager mon lien d'encouragement
      </button>
      <button
        type="button"
        onClick={() => void copy()}
        disabled={busy || !enabled}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-2.5 text-[14px] font-semibold text-slate-700 disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 cursor-pointer"
      >
        {copied ? <><Check className="h-4 w-4 text-emerald-600" /> Lien copié !</> : <><Copy className="h-4 w-4" /> Copier le lien</>}
      </button>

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
          <button type="button" onClick={() => void simulate()} disabled={busy} className="text-[11.5px] font-semibold text-slate-400 underline decoration-dotted hover:text-slate-600 dark:text-slate-500 cursor-pointer">
            Simuler un encouragement parent (Test)
          </button>
        )}
      </div>
    </section>
  );
};
