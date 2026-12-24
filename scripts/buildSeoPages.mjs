/**
 * Pages publiques des cours pour Google (dist/cours/… + dist/sitemap.xml), APRÈS `vite build`.
 * Le code TypeScript des cours est chargé par Vite en mode serveur (aucun outil en plus à installer).
 * Usage : node scripts/buildSeoPages.mjs [dossier]   (lancé par `npm run build`, dossier = dist par défaut)
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('[seo] dist/index.html absent : lancer `vite build` d’abord.');
  process.exit(1);
}

const t0 = Date.now();
const server = await createServer({
  root,
  configFile: false,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const mod = await server.ssrLoadModule('/scripts/seo/seoPages.ts');
  const katexDir = path.join(root, 'node_modules', 'katex', 'dist');
  const res = mod.generate(dist, katexDir);
  for (const w of res.warnings) console.warn(`[seo] ${w}`);
  console.log(`[seo] ${res.chapters} chapitres, ${res.pages} pages, sitemap.xml écrit (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
} finally {
  await server.close();
}
