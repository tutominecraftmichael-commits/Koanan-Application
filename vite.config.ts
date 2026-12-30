import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Ordre d'arrivée à l'ouverture de KONAN (2026-12-30), appliqué à la page construite :
 * 1. la feuille de style passe après l'écran d'ouverture : « KONAN » s'affiche sans l'attendre ;
 * 2. les fichiers du premier écran (visiteur : l'accueil ; élève : son espace) sont notés sur #konan-splash,
 *    et public/konan-splash.js les demande en même temps que l'application.
 */
const FIRST_SCREENS = { 'data-visiteur': 'BurnoutOnboarding.tsx', 'data-eleve': 'HomeV2.tsx' };
function openingOrder(): Plugin {
  return {
    name: 'konan-opening-order',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const chunks = Object.values(bundle ?? {}).filter((c) => c.type === 'chunk');
        const byName = new Map(chunks.map((c) => [c.fileName, c]));
        const filesOf = (screen: string) => {
          const first = chunks.find((c) => c.facadeModuleId?.endsWith(`/${screen}`));
          if (!first) throw new Error(`[ouverture] écran introuvable dans la construction : ${screen}`);
          const seen = new Set<string>();
          const walk = (name: string) => {
            if (seen.has(name) || html.includes(name)) return;
            seen.add(name);
            byName.get(name)?.imports.forEach(walk);
          };
          walk(first.fileName);
          return [...seen].map((f) => `/${f}`).join(' ');
        };
        const attrs = Object.entries(FIRST_SCREENS).map(([attr, screen]) => `${attr}="${filesOf(screen)}"`).join(' ');
        const css = html.match(/[ \t]*<link rel="stylesheet"[^>]*href="\/assets\/[^>]*>\n?/)?.[0];
        const splashScript = '<script src="/konan-splash.js"></script>';
        if (!css || !html.includes(splashScript) || !html.includes('<div id="konan-splash"')) throw new Error('[ouverture] index.html a changé : revoir openingOrder (vite.config.ts)');
        return html
          .replace(css, '')
          .replace(splashScript, `${splashScript}\n    ${css.trim()}`)
          .replace('<div id="konan-splash"', `<div id="konan-splash" ${attrs}`);
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Clé Gemini : UNIQUEMENT côté serveur (api/extract-timetable.js). Jamais injectée dans le code public.
  // En développement local, on la passe au serveur Vite (process.env), qui n'est pas envoyé au navigateur.
  const serverGeminiKey = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY || '';
  if (serverGeminiKey && !process.env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = serverGeminiKey;
  const buildTimestamp = Date.now().toString();

  return {
    plugins: [
      react(),
      tailwindcss(),
      openingOrder(),
      {
        name: 'generate-version-json',
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'version.json',
            source: JSON.stringify({
              version: buildTimestamp,
              buildTime: new Date().toISOString()
            })
          });
        }
      },
      {
        name: 'admin-api-dev-server',
        configureServer(server) {
          server.middlewares.use('/version.json', (_req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
              version: buildTimestamp,
              buildTime: new Date().toISOString()
            }));
          });
          server.middlewares.use('/api/admin-data', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/admin-data.js');
              await handler(req, res);
            } catch (err: any) {
              console.error('[admin-api-dev-server] Erreur:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
          });
          server.middlewares.use('/api/extract-timetable', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/extract-timetable.js');
              await handler(req, res);
            } catch (err: any) {
              console.error('[extract-timetable-dev] Erreur:', err?.message);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Internal Server Error' }));
            }
          });
          server.middlewares.use('/api/cron-notifications', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/cron-notifications.js');
              await handler(req, res);
            } catch (err: any) {
              console.error('[cron-notifications-dev] Erreur:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
          });
          // Vérification « ce compte existe-t-il ? » (connexion / inscription)
          server.middlewares.use('/api/account-exists', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/account-exists.js');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
          });
          // Enregistrement des appareils et des alertes (notifications)
          server.middlewares.use('/api/push-sync', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/push-sync.js');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err?.message || 'Internal Server Error' }));
            }
          });
          // Progression des cours guidés copiée dans le compte de l'élève
          server.middlewares.use('/api/learning-sync', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/learning-sync.js');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err?.message || 'Internal Server Error' }));
            }
          });
          // Méthode Feynman : explication orale ou écrite analysée par Gemini
          server.middlewares.use('/api/feynman', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/feynman.js');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err?.message || 'Internal Server Error' }));
            }
          });
          // Devoirs : sujet de 2 h au format officiel, et correction de la copie photographiée.
          // Chemins ÉCRITS EN ENTIER : un chemin calculé (`./api/${route}.js`) n'est pas suivi par Vite
          // et serait cherché dans node_modules/.vite-temp (« Cannot find module »).
          const examRoutes: Record<string, () => Promise<any>> = {
            // @ts-ignore
            'exam-sujet': () => import('./api/exam-sujet.js'),
            // @ts-ignore
            'exam-correct': () => import('./api/exam-correct.js'),
            // Ligue : classement de la semaine et XP vérifiés par le serveur
            // @ts-ignore
            'league': () => import('./api/league.js'),
            // Abonnements payés par Wave / Orange Money (zone de test « zz_test_ » sur l'ordinateur)
            // @ts-ignore
            'subscription': () => import('./api/subscription.js'),
          };
          for (const [route, load] of Object.entries(examRoutes)) {
            server.middlewares.use(`/api/${route}`, async (req, res) => {
              try {
                const { default: handler } = await load();
                await handler(req, res);
              } catch (err: any) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, error: err?.message || 'Internal Server Error' }));
              }
            });
          }
          // Banc d'essai des messages de KONAN (développement uniquement)
          server.middlewares.use('/api/konan-voice', async (req, res) => {
            try {
              // @ts-ignore
              const { default: handler } = await import('./api/konan-voice.js');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
          });
        }
      }
    ],
    // Bibliothèques chargées à la demande : préparées dès le démarrage du serveur de développement.
    // Sans cela, Vite les découvre en pleine session, se « réoptimise » et peut renvoyer des 504
    // (page blanche) jusqu'au redémarrage.
    optimizeDeps: {
      include: ['pdfjs-dist', '@google/genai', 'katex'],
    },
    // Bibliothèques qui ne changent presque jamais, rangées à part (2026-12-30) : à chaque mise en ligne, l'élève
    // ne retélécharge que le code de KONAN, pas React ni Firebase (déjà gardés sur son téléphone).
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](?:react|react-dom|scheduler|tailwind-merge|clsx)[\\/]/ },
              { name: 'firebase', test: /node_modules[\\/](?:@firebase|firebase|re2js|idb)[\\/]/ },
            ],
          },
        },
      },
    },
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: {
      '__APP_BUILD_ID__': JSON.stringify(buildTimestamp),
    },
    server: {
      host: true,
      port: 5173,
    },
  };
})
