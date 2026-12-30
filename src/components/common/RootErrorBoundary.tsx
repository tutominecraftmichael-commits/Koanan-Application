import React from 'react';
import { RefreshCw } from 'lucide-react';
import { crashCameBack, reloadAfterCrash, repairAfterCrash, restartFromAccountCopy } from '../../lib/crashRecovery';

/** Écran affiché quand toute l'appli s'arrête : des mots simples, un gros bouton, jamais de message technique. */
const CrashScreen: React.FC = () => {
  const [again] = React.useState(() => crashCameBack());
  const [busy, setBusy] = React.useState(false);
  const run = (action: () => void | Promise<void>) => () => { setBusy(true); void action(); };
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center px-6 py-10 text-center">
      <div className="w-full max-w-sm">
        <span aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
          <RefreshCw className="h-8 w-8" strokeWidth={2.4} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-slate-900 dark:text-white">
          {again ? 'Ça n’a pas suffi' : 'Oups, KONAN s’est arrêté'}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {again
            ? 'KONAN va retélécharger ses fichiers. Ton compte et ton travail ne bougent pas.'
            : 'Ce n’est pas ta faute. Recharge l’application : ton travail est gardé.'}
        </p>
        <button type="button" disabled={busy} onClick={run(again ? repairAfterCrash : reloadAfterCrash)} className="k-btn mt-6 disabled:opacity-60">
          {busy ? 'Un instant…' : again ? 'Réparer KONAN' : 'Recharger'}
        </button>
        {again && (
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
            <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
              Déjà réparé et ça recommence ? Reprends la copie de ton compte gardée en ligne. Ce que tu as fait sans Internet et qui n’est pas encore envoyé n’y sera pas.
            </p>
            <button
              type="button" disabled={busy} onClick={run(restartFromAccountCopy)}
              className="mt-2 min-h-11 cursor-pointer px-3 text-[14px] font-bold text-blue-700 underline underline-offset-4 disabled:opacity-60 dark:text-blue-300"
            >
              Reprendre ma copie en ligne
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

/** Dernier filet : une erreur que rien d'autre n'a rattrapée. L'erreur reste écrite dans la console, pas à l'écran. */
export class RootErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[KONAN] Arrêt de l’application :', error, info);
    (window as Window & { __konanHideSplash?: () => void }).__konanHideSplash?.();
  }

  render() {
    return this.state.failed ? <CrashScreen /> : this.props.children;
  }
}
