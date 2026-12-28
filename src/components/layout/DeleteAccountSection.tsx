import React, { useState } from 'react';
import { Trash2, AlertTriangle, Loader2 } from 'lucide-react';
import { currentSignInMethod } from '../../lib/firebase';

/**
 * « Supprimer mon compte » (Paramètres) : tout est effacé pour toujours, après confirmation en deux temps
 * (taper SUPPRIMER, puis prouver que c'est bien l'élève : mot de passe ou Google).
 */
const CONFIRM_WORD = 'SUPPRIMER';

const ERROR_TEXT: Record<string, string> = {
  WRONG_PASSWORD: 'Mot de passe incorrect.',
  TOO_MANY_ATTEMPTS: 'Trop d’essais. Réessaie dans quelques minutes.',
  REAUTH_CANCELLED: 'La confirmation Google a été annulée. Réessaie.',
  REAUTH_REQUIRED: 'Par sécurité, reconnecte-toi puis recommence.',
  NETWORK: 'Pas de connexion Internet. Réessaie quand tu es connecté.',
  NOT_SIGNED_IN: 'Tu n’es pas connecté.',
};

export const DeleteAccountSection: React.FC<{ onDeleteAccount: (password?: string) => Promise<void> }> = ({ onDeleteAccount }) => {
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const method = currentSignInMethod();

  const ready = word.trim().toUpperCase() === CONFIRM_WORD && (method !== 'password' || password.length > 0) && !busy;

  const close = () => {
    setOpen(false);
    setWord('');
    setPassword('');
    setError('');
  };

  const confirm = async () => {
    if (!ready) return;
    setBusy(true);
    setError('');
    try {
      await onDeleteAccount(method === 'password' ? password : undefined);
    } catch (e: any) {
      setError(ERROR_TEXT[String(e?.message)] || 'La suppression n’a pas abouti. Réessaie dans un instant.');
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full min-h-[60px] flex items-center gap-3 px-3.5 py-2.5 rounded-2xl k-keep-white bg-white border border-rose-200 hover:bg-rose-50 text-rose-700 dark:bg-transparent dark:border-rose-500/25 dark:hover:bg-rose-500/10 dark:text-rose-300 transition-colors cursor-pointer text-left"
      >
        <span className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-rose-100 dark:bg-rose-500/15" aria-hidden="true"><Trash2 className="w-[18px] h-[18px]" /></span>
        <span className="text-[15px] font-bold">Supprimer mon compte</span>
      </button>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/40 dark:text-rose-100 space-y-3 text-[14px]">
      <div className="flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
        <div className="space-y-1.5">
          <p className="font-extrabold">Supprimer ton compte pour toujours ?</p>
          <p className="leading-relaxed">
            Ta progression, tes XP, ta ligue, tes amis, ton planning et ta mémoire avec KONE seront effacés.
            On ne pourra pas les récupérer. Un abonnement Pro ou Plus en cours sera perdu.
          </p>
          <p className="text-[11px] text-rose-700 dark:text-rose-300">Seuls les reçus de paiement sont gardés (obligation comptable).</p>
        </div>
      </div>

      <label className="block space-y-1">
        <span className="font-semibold">Écris {CONFIRM_WORD} pour confirmer</span>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          autoComplete="off"
          className="w-full px-3 py-2 rounded-lg bg-white border border-rose-300 text-slate-900 dark:bg-slate-950 dark:border-rose-500/40 dark:text-white outline-none focus:ring-2 focus:ring-rose-400"
        />
      </label>

      {method === 'password' ? (
        <label className="block space-y-1">
          <span className="font-semibold">Ton mot de passe</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full px-3 py-2 rounded-lg bg-white border border-rose-300 text-slate-900 dark:bg-slate-950 dark:border-rose-500/40 dark:text-white outline-none focus:ring-2 focus:ring-rose-400"
          />
        </label>
      ) : (
        <p className="text-[11px]">Google va te demander de confirmer ton compte.</p>
      )}

      {error && <p className="font-semibold text-rose-700 dark:text-rose-300">{error}</p>}

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={close}
          disabled={busy}
          className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200 font-semibold cursor-pointer disabled:opacity-50"
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={confirm}
          disabled={!ready}
          className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-extrabold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
          {busy ? 'Suppression…' : 'Supprimer définitivement'}
        </button>
      </div>
    </div>
  );
};
