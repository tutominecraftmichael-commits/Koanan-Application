import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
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

import { ThemeProvider } from './context/ThemeContext'
import { OfflineBanner } from './components/common/OfflineBanner'
import { RootErrorBoundary } from './components/common/RootErrorBoundary'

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

