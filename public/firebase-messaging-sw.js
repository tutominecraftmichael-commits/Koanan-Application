/* eslint-disable no-undef */
// Service Worker de KONAN : notifications push (Web Push standard + clés VAPID) ET fonctionnement hors ligne.
//
// Il ne charge plus Firebase Messaging : l'ancien script (importé depuis www.gstatic.com) abonnait le
// téléphone avec une AUTRE clé que celle du serveur, ce qui cassait l'abonnement à chaque ouverture,
// et pouvait faire échouer l'installation du Service Worker hors connexion. Le nom du fichier est
// conservé pour que les téléphones déjà inscrits reçoivent cette version automatiquement.
//
// Hors ligne (2026-11-25) : l'interface est gardée dès l'installation, et chaque morceau de l'application
// (pages, cours guidés, QCM : ce sont des fichiers /assets/… dont le nom change à chaque modification)
// est gardé au moment où il est chargé. Un cours ouvert une fois reste donc disponible sans Internet.
// Les fichiers /assets/ ne changent jamais de contenu : ils sont gardés d'une version à l'autre.

const SW_VERSION = 'v-2026-12-30-01';
const SHELL_CACHE = 'konan-shell-v1';   // page d'accueil, icônes, petits fichiers fixes (rafraîchis à chaque version)
const ASSETS_CACHE = 'konan-assets-v1'; // morceaux de l'application et cours (nom unique par contenu)
// Voix des explications animées (2026-12-25) : nom unique par texte dit, donc jamais périmées ;
// gardées d'une version à l'autre (comme les cours), les moins récemment écoutées partent d'abord.
const VOICES_CACHE = 'konan-voices-v1';
const KEEP_CACHES = [SHELL_CACHE, ASSETS_CACHE, VOICES_CACHE];
const MAX_ASSETS = 400; // au-delà, les plus anciens morceaux sont oubliés
// Voix + minutages gardés au plus (≈ 600 phrases ≈ 20 mini-leçons ≈ 12 Mo) : place limitée sur les petits téléphones
const MAX_VOICE_FILES = 1200;
const SHELL_FILES = [
  '/', '/manifest.json', '/konan-splash.js', '/favicon.svg', '/favicon.png',
  '/icons/konan-icon-192.png', '/icons/apple-touch-icon.png',
];
// Réseau très lent (2026-12-30) : au-delà de ce délai, la page gardée s'ouvre, au lieu d'un écran bleu qui dure
const NAVIGATION_WAIT_MS = 2500;
// Même clé publique que l'application (src/services/webPushService.ts)
const VAPID_PUBLIC_KEY = 'BFMUUoknQ9de4CCl1wew4j3SGHtMDBRpk9DhE1vAH3OewLXF8m43FhO26yq1X5eeOZ97jNvbScN_41u10gxy4PY';

function vapidKeyBytes() {
  const padding = '='.repeat((4 - (VAPID_PUBLIC_KEY.length % 4)) % 4);
  const raw = atob((VAPID_PUBLIC_KEY + padding).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

// Le navigateur renouvelle parfois l'abonnement push de lui-même (expiration, mise à jour de Chrome).
// Sans ce relais, l'ancien abonnement meurt côté serveur et les notifications s'arrêtent jusqu'à la
// prochaine ouverture de KONAN. Ici, le nouvel abonnement est transmis au serveur aussitôt, appli fermée.
self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil((async () => {
    const oldEndpoint = event.oldSubscription?.endpoint;
    if (!oldEndpoint) return; // sans l'ancien abonnement, l'application se réinscrira à sa prochaine ouverture
    let sub = event.newSubscription;
    if (!sub) {
      sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: vapidKeyBytes() });
    }
    await fetch('/api/push-sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'resubscribe', oldEndpoint, subscription: sub.toJSON() }),
    });
  })().catch(() => {}));
});

/** Réponse qu'on peut garder : réussie, et jamais la page HTML que Vercel renvoie pour un fichier absent. */
function cacheable(response, expectHtml = false) {
  if (!response || !response.ok || response.type === 'opaque') return false;
  const type = response.headers.get('content-type') || '';
  return expectHtml ? type.includes('text/html') : !type.includes('text/html');
}

/** Interface de base : la page d'accueil, ses fichiers de démarrage (JS, CSS, polices) et les icônes. */
async function precacheShell() {
  const shell = await caches.open(SHELL_CACHE);
  const assets = await caches.open(ASSETS_CACHE);
  await Promise.all(SHELL_FILES.map(async (path) => {
    try {
      const res = await fetch(path, { cache: 'no-cache' });
      if (cacheable(res, path === '/')) await shell.put(path === '/' ? '/index.html' : path, res.clone());
      if (path === '/' && res.ok) {
        // Les fichiers de démarrage cités par la page d'accueil (noms uniques /assets/…)
        const html = await res.text();
        const files = [...new Set(html.match(/\/assets\/[^"'\s)]+\.(?:js|css)/g) || [])];
        const keep = async (file) => {
          try {
            const r = await fetch(file);
            if (!cacheable(r)) return;
            await assets.put(file, r.clone());
            // Les deux polices de l'appli (texte et titres, alphabet latin), citées par la feuille de style
            if (file.endsWith('.css')) {
              const css = await r.text();
              await Promise.all([...new Set(css.match(/\/assets\/(?:nunito|ibm-plex-sans)-latin-[\w-]{8}\.woff2/g) || [])].map(keep));
            }
          } catch { /* sera gardé à sa première utilisation */ }
        };
        await Promise.all(files.map(keep));
      }
    } catch { /* hors ligne pendant l'installation : gardé plus tard */ }
  }));
}

/** Garde au plus MAX_ASSETS morceaux (les plus anciens partent d'abord). */
async function trimAssets() {
  const cache = await caches.open(ASSETS_CACHE);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_ASSETS; i++) await cache.delete(keys[i]);
}

/** Garde au plus MAX_VOICE_FILES voix (vérifié toutes les 25 voix gardées, et à chaque nouvelle version). */
let voicePuts = 0;
async function trimVoices(force = false) {
  if (!force && ++voicePuts % 25 !== 0) return;
  const cache = await caches.open(VOICES_CACHE);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_VOICE_FILES; i++) await cache.delete(keys[i]);
}

/**
 * Une voix (ou son minutage) : la copie gardée d'abord, sinon le réseau, puis gardée.
 * Seules les réponses ENTIÈRES (200) sont gardées : une réponse par morceaux (206) ne peut pas l'être.
 */
async function voiceResponse(event, request) {
  const cache = await caches.open(VOICES_CACHE);
  const cached = await cache.match(request, { ignoreVary: true });
  if (cached) {
    // Remise en fin de liste : une voix réécoutée est gardée plus longtemps
    event.waitUntil(cache.put(request, cached.clone()).catch(() => {}));
    return cached;
  }
  const res = await fetch(request);
  if (res.status === 200 && cacheable(res)) {
    event.waitUntil(cache.put(request, res.clone()).then(() => trimVoices()).catch(() => {}));
  }
  return res;
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(precacheShell().catch(() => {}));
});

self.addEventListener('activate', (event) => {
  // On garde les cours et morceaux déjà enregistrés ; seuls les anciens caches inconnus sont supprimés
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => !KEEP_CACHES.includes(name)).map((name) => caches.delete(name))))
      .then(() => trimAssets())
      .then(() => trimVoices(true))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

function readPush(event) {
  const fallback = {
    title: 'KONAN',
    body: 'C’est l’heure de ta révision. Viens, je t’attends.',
    tag: 'konan-study-alert',
    data: { url: '/' },
  };
  if (!event.data) return fallback;
  try {
    const raw = event.data.json();
    return {
      title: raw.title || raw.notification?.title || fallback.title,
      body: raw.body || raw.notification?.body || fallback.body,
      tag: raw.tag || raw.data?.tag || fallback.tag,
      icon: raw.icon,
      badge: raw.badge,
      data: { url: '/', ...(raw.data || {}) },
    };
  } catch {
    return { ...fallback, body: event.data.text() || fallback.body };
  }
}

/**
 * Son de KONAN (fondateur, 2026-12-29 : le son d'une bonne réponse). Un site ne peut PAS choisir le son d'une
 * notification : appli fermée, c'est celui du téléphone. Quand KONAN est à l'écran, la page joue le sien et répond
 * « joué » : la notification est alors muette, pour ne pas entendre deux sons. Pas de réponse : son du téléphone.
 */
async function konanSoundPlayed() {
  const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const page = pages.find((c) => c.focused) || pages.find((c) => c.visibilityState === 'visible');
  if (!page) return false;
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(false), 600);
    channel.port1.onmessage = (e) => { clearTimeout(timer); resolve(e.data === true); };
    page.postMessage({ type: 'KONAN_NOTIF_SOUND' }, [channel.port2]);
  });
}

self.addEventListener('push', (event) => {
  const msg = readPush(event);
  // Toujours une vraie notification du téléphone (jamais de message affiché dans l'application)
  event.waitUntil((async () => {
    const played = await konanSoundPlayed().catch(() => false);
    await self.registration.showNotification(msg.title, {
      body: msg.body,
      icon: msg.icon || '/icons/konan-notif-192.png',
      badge: msg.badge || '/icons/konan-badge-96.png',
      tag: msg.tag,
      renotify: true,
      // « silent » et « vibrate » ensemble sont refusés par le navigateur
      ...(played ? { silent: true } : { vibrate: [300, 150, 300] }),
      data: msg.data,
    });
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'KONAN_SW_VERSION') event.source?.postMessage({ type: 'KONAN_SW_VERSION', version: SW_VERSION });
});

// Clic sur la notification : ouvre KONAN (ou remet l'onglet au premier plan). « Pour demain » (2026-12-25) :
// l'adresse /?pourdemain=<matière> ouvre directement la mini-leçon ; appli déjà ouverte : on lui transmet
// l'adresse (KONAN_OPEN_URL) au lieu de seulement la remettre au premier plan.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          if (targetUrl !== '/') client.postMessage({ type: 'KONAN_OPEN_URL', url: targetUrl });
          return client.focus();
        }
      }
      return self.clients.openWindow ? self.clients.openWindow(targetUrl) : undefined;
    })
  );
});

/**
 * La page de l'application : réseau d'abord. Sans réponse après NAVIGATION_WAIT_MS, la page gardée s'ouvre.
 * La réponse arrivée trop tard n'est PAS gardée : la page gardée doit rester celle dont les fichiers /assets/
 * sont sur le téléphone (sinon, hors ligne, l'appli ne s'ouvrirait plus). La nouvelle version arrive par
 * version.json (pwaUpdateService), qui vide la page gardée puis recharge.
 */
async function navigationResponse(request, isCoursePage) {
  const network = fetch(request, { cache: 'no-cache' });
  const saved = await caches.match('/index.html', { ignoreVary: true });
  if (saved && !isCoursePage) {
    let timer;
    const late = new Promise((resolve) => { timer = setTimeout(() => resolve(null), NAVIGATION_WAIT_MS); });
    const first = await Promise.race([network, late]).finally(() => clearTimeout(timer));
    if (!first) {
      network.catch(() => {});
      return saved;
    }
    return first;
  }
  return network;
}

// Règles : la page → réseau d'abord (copie gardée pour le hors ligne ou un réseau très lent) ; /assets/
// (application, cours, QCM, polices) → copie gardée d'abord, sinon réseau puis gardée ; images → copie gardée
// affichée tout de suite, puis rafraîchie en silence ; /api/ (KONE, serveur) jamais intercepté ; les autres
// sites (Firebase) jamais interceptés.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/__/')) return;

  if (url.pathname === '/version.json' || url.pathname.endsWith('sw.js')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        // Les pages publiques des cours (/cours/…, pour Google) ne sont PAS l'appli : jamais gardées comme coquille
        const isCoursePage = url.pathname.startsWith('/cours');
        const res = await navigationResponse(request, isCoursePage);
        if (cacheable(res, true) && !isCoursePage) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put('/index.html', copy)).catch(() => {});
        }
        return res;
      } catch {
        const cached = (await caches.match('/index.html', { ignoreVary: true })) || (await caches.match(request, { ignoreVary: true }));
        return cached || new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KONAN</title>'
          + '<body style="font-family:sans-serif;background:#091427;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px">'
          + '<div><h1 style="font-size:20px">Pas d’Internet</h1><p style="opacity:.8">Ouvre KONAN une première fois avec une connexion : ensuite, tes cours restent disponibles hors ligne.</p></div></body>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
        );
      }
    })());
    return;
  }

  if (url.pathname.startsWith('/explainer-audio/')) {
    // Lecture par morceaux (ancienne version de l'appli) : laissée au réseau
    if (request.headers.has('range')) return;
    event.respondWith(voiceResponse(event, request).catch(() => Response.error()));
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSETS_CACHE);
      // ignoreVary : le contenu d'un fichier /assets/ ne dépend jamais des en-têtes de la demande
      const cached = await cache.match(request, { ignoreVary: true });
      if (cached) return cached;
      const res = await fetch(request);
      if (cacheable(res)) cache.put(request, res.clone()).catch(() => {});
      return res;
    })());
    return;
  }

  // Images et icônes : la copie gardée d'abord (aucune attente), rafraîchie en silence pour la fois suivante
  // (et le petit fichier de l'écran d'ouverture, qui ne doit jamais faire attendre l'appli)
  if (/\.(?:png|jpe?g|webp|svg|gif|ico)$/i.test(url.pathname) || url.pathname === '/konan-splash.js') {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(request, { ignoreVary: true });
      const fresh = fetch(request).then((res) => {
        if (cacheable(res)) event.waitUntil(cache.put(request, res.clone()).catch(() => {}));
        return res;
      });
      if (!cached) return fresh.catch(() => Response.error());
      event.waitUntil(fresh.catch(() => {}));
      return cached;
    })());
    return;
  }

  // Autres fichiers du site (sons, réglages) : réseau d'abord, copie gardée pour le hors ligne
  event.respondWith((async () => {
    try {
      const res = await fetch(request);
      if (cacheable(res)) {
        const copy = res.clone();
        caches.open(SHELL_CACHE).then((c) => c.put(request, copy)).catch(() => {});
      }
      return res;
    } catch {
      return (await caches.match(request, { ignoreVary: true })) || Response.error();
    }
  })());
});
