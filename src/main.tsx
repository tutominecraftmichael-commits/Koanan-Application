import React, { StrictMode, Component, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { GraduationCap } from 'lucide-react'
import './fonts.css'
import './index.css'
import App from './App.tsx'
import { initPwaAutoUpdate } from './services/pwaUpdateService'
import { installShineOnTap } from './lib/shineClick'
import { startContrastGuard } from './lib/contrastGuard'
import './lib/soundSettings' // applique le réglage « Sons » des Paramètres dès le démarrage

// Barre de lumière au toucher des boutons « propres » (valider la séance, rattrapage…)
installShineOnTap()
// Plus aucun texte invisible (foncé sur foncé, clair sur clair), en mode jour comme en mode nuit
startContrastGuard()

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class RootErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Root ErrorBoundary caught an error:', error, errorInfo);
    (window as Window & { __konanHideSplash?: () => void }).__konanHideSplash?.();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
              <GraduationCap className="w-7 h-7 text-indigo-400" />
            </div>
            <h1 className="text-xl font-bold text-white">KONAN — Actualisation Requise</h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Une mise à jour ou un rafraîchissement est nécessaire pour charger l'interface.
            </p>
            {this.state.error?.message && (
              <p className="text-[10px] text-rose-300/80 font-mono bg-rose-950/30 p-2 rounded-xl border border-rose-900/30 break-words text-left">
                {this.state.error.message}
              </p>
            )}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  try {
                    localStorage.removeItem('konan_ai_active_session_v1');
                  } catch {}
                  window.location.reload();
                }}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                Recharger l'application
              </button>
              <button
                onClick={() => {
                  try {
                    localStorage.clear();
                    sessionStorage.clear();
                  } catch {}
                  window.location.href = window.location.origin;
                }}
                className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer border border-slate-700/60"
              >
                Réinitialiser le cache & Relancer
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import { ThemeProvider } from './context/ThemeContext'
import { OfflineBanner } from './components/common/OfflineBanner'

const Stage2PreviewPage = React.lazy(() => import('./features/tutor/Stage2PreviewPage'));
const isStage2Preview =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('preview') === 'etape2';

// « La Positivité » (étape 3, 2026-12-15) : page du parent, sans compte ni application (/encourager/<lien>)
const ParentPage = React.lazy(() => import('./features/parent-positivity/ParentPage'));
const parentToken =
  typeof window !== 'undefined'
    ? (window.location.pathname.match(/^\/encourager\/([A-Za-z0-9_-]{20,40})\/?$/) || [])[1] || null
    : null;
// Bilan de la semaine par e-mail (2026-12-15) : le parent accepte ou arrête (/bilan-parent/<jeton>)
const ParentReportPage = React.lazy(() => import('./features/parent-positivity/ParentReportPage'));
const reportToken =
  typeof window !== 'undefined'
    ? (window.location.pathname.match(/^\/bilan-parent\/([A-Za-z0-9_-]{20,40})\/?$/) || [])[1] || null
    : null;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      <ThemeProvider>
        {parentToken ? (
          <React.Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-[#0F172A]" />}>
            <ParentPage token={parentToken} />
          </React.Suspense>
        ) : reportToken ? (
          <React.Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-[#0F172A]" />}>
            <ParentReportPage token={reportToken} />
          </React.Suspense>
        ) : isStage2Preview ? (
          <React.Suspense fallback={<div className="min-h-screen bg-[#090D16]" />}>
            <Stage2PreviewPage />
          </React.Suspense>
        ) : (
          <>
            <App />
            <OfflineBanner />
          </>
        )}
      </ThemeProvider>
    </RootErrorBoundary>
  </StrictMode>,
);

// Enregistrement & mise à jour active et instantanée du Service Worker pour PWA & Mobile

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const isDev = 
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.hostname.endsWith('.local') ||
    Boolean(import.meta.env.DEV);

  if (!isDev) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/firebase-messaging-sw.js', { scope: '/' })
        .then((registration) => {
          initPwaAutoUpdate(registration);
        })
        .catch((err) => {
          console.warn('[KONAN] Service Worker notice:', err);
        });
    });
  }
}

