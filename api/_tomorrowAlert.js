/**
 * Notification « Pour demain » (fondateur, 2026-12-25) : UNE par soir, environ 1 h après la fin des cours
 * (18 h sans cours), qui dit EXACTEMENT quoi faire (« 2 mini-leçons de Maths, 1 de Philosophie ») et dont le
 * clic ouvre directement la première mini-leçon. Pas envoyée si la bougie est déjà allumée (une mini-leçon
 * suffit : journée réussie).
 * Texte écrit ici, sans IA : il doit être juste au mot près (matières, nombres), et il ne coûte rien.
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */

const KIND_LABEL = { devoir: 'ton devoir', interro: 'ton interro', examen: 'ton examen' };
const KIND_TITLE = { devoir: 'Devoir', interro: 'Interro', examen: 'Examen' };

/** Ne garde que des données propres (déposées par l'application) ; null si rien d'utilisable. */
export function cleanPourDemain(raw) {
  if (!raw || typeof raw !== 'object') return null;
  // « soir » : pas de cours à préparer (vacances)
  const pour = raw.pour === 'lundi' || raw.pour === 'soir' ? raw.pour : 'demain';
  const items = (Array.isArray(raw.items) ? raw.items : [])
    .slice(0, 6)
    .map((i) => {
      if (!i || typeof i !== 'object') return null;
      const key = typeof i.key === 'string' && /^[A-Za-z0-9_:-]{1,60}$/.test(i.key) ? i.key : '';
      const matiere = typeof i.matiere === 'string'
        ? Array.from(i.matiere).filter((ch) => ch.charCodeAt(0) >= 32 && ch !== '<' && ch !== '>').join('').trim().slice(0, 40)
        : '';
      const n = Math.round(Number(i.n));
      if (!key || !matiere || !Number.isFinite(n) || n < 1 || n > 3) return null;
      return { key, matiere, n, ...(KIND_LABEL[i.devoir] ? { devoir: i.devoir } : {}) };
    })
    .filter(Boolean);
  return { pour, items };
}

/**
 * La même notification une semaine plus tard (élève qui n'a pas rouvert KONAN) : les devoirs sont passés, et on ne
 * sait plus s'il a cours ce jour-là (vacances) → texte neutre « ce soir ».
 */
export function nextWeekPourDemain(raw) {
  const p = cleanPourDemain(raw);
  return p ? { ...p, pour: 'soir', items: p.items.filter((i) => !i.devoir) } : null;
}

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

/** « de Maths », « d’Histoire », « d’Anglais » (élision devant une voyelle ou un h). */
export function deOf(name) {
  return /^[aeiouyhàâäéèêëîïôöùûü]/i.test(name) ? `d’${name}` : `de ${name}`;
}

/** « 2 mini-leçons de Maths », puis « 1 de SVT » (la suite de la liste). */
function linePhrase(item, first) {
  if (item.devoir) return `${item.n} mini-leçon${item.n > 1 ? 's' : ''} pour ${KIND_LABEL[item.devoir]} ${deOf(item.matiere)}`;
  return first ? `${item.n} mini-leçon${item.n > 1 ? 's' : ''} ${deOf(item.matiere)}` : `${item.n} ${deOf(item.matiere)}`;
}

/** « 2 mini-leçons de Maths, 2 de SVT et 1 de Philosophie ». */
export function planPhrase(items) {
  const parts = items.map((it, i) => linePhrase(it, i === 0 || Boolean(items[i - 1]?.devoir)));
  if (parts.length <= 1) return parts[0] || '';
  return `${parts.slice(0, -1).join(', ')} et ${parts[parts.length - 1]}`;
}

/** Prénom de l'élève (fiche cloud), ou vide. */
export function firstNameOf(userData) {
  const raw = String(userData?.preferences?.studentName || userData?.studentName || userData?.userAccount?.name || '').trim();
  const first = raw.split(/\s+/)[0] || '';
  return /compte|démo|demo/i.test(raw) ? '' : first.slice(0, 20);
}

/**
 * Titre et texte de la notification. `seed` varie la tournure d'un soir à l'autre ; `recent` (derniers
 * titres et textes reçus) évite de répéter le même titre.
 */
export function tomorrowMessage(pourDemain, { prenom = '', seed = '', recent = [] } = {}) {
  const p = cleanPourDemain(pourDemain) || { pour: 'demain', items: [] };
  const free = p.pour === 'soir';
  const when = p.pour === 'lundi' ? 'lundi' : 'demain';
  const When = when === 'lundi' ? 'Lundi' : 'Demain';
  const h = hash(`${seed}|${p.items.map((i) => i.key).join(',')}`);
  const pick = (list) => {
    const fresh = list.filter((t) => !recent.includes(t));
    const pool = fresh.length ? fresh : list;
    return pool[h % pool.length];
  };

  if (!p.items.length) {
    return {
      title: pick([prenom ? `${prenom}, une mini-leçon ce soir ?` : 'Une mini-leçon ce soir ?', 'Ta bougie t’attend']),
      body: 'Une seule suffit pour allumer ta bougie. Touche ici pour commencer.',
      source: 'pour_demain',
    };
  }

  const subjects = p.items.map((i) => i.matiere);
  const list = subjects.length <= 3 ? subjects.join(', ') : `${subjects.slice(0, 3).join(', ')}…`;
  const hw = p.items.find((i) => i.devoir);
  const titles = hw
    ? [`${KIND_TITLE[hw.devoir]} ${deOf(hw.matiere)} bientôt`, prenom ? `${prenom}, on prépare ${KIND_LABEL[hw.devoir]} ?` : `On prépare ${KIND_LABEL[hw.devoir]} ?`]
    : free
      ? [`Ce soir : ${list}`, prenom ? `${prenom}, on avance un peu ce soir ?` : 'On avance un peu ce soir ?', 'Ton plan de ce soir est prêt']
    : [`Pour ${when} : ${list}`, prenom ? `${prenom}, on prépare ${when} ?` : `On prépare ${when} ?`, `Ton plan pour ${when} est prêt`];
  const plan = planPhrase(p.items);
  const bodies = [
    `${plan}. Touche ici : la première s’ouvre directement.`,
    `Ce soir : ${plan}. Une seule suffit déjà pour allumer ta bougie.`,
    free ? `${plan}. Quelques minutes suffisent, puis la soirée est à toi.` : `${plan}, pour revoir ce que tu as fait en classe. ${When} matin, ce sera déjà révisé.`,
  ];
  return { title: pick(titles), body: pick(bodies), source: 'pour_demain' };
}

/** Contenu envoyé au téléphone : le clic ouvre la première mini-leçon (ou la page du devoir). */
export function tomorrowPayload(message, alert) {
  const first = cleanPourDemain(alert?.pourDemain)?.items[0];
  return JSON.stringify({
    title: message.title,
    body: message.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    tag: 'konan-pour-demain',
    data: {
      url: first ? `/?pourdemain=${encodeURIComponent(first.key)}` : '/',
      sessionId: alert?.sessionId || 'pour-demain',
      kind: 'pour_demain',
      alertKey: `${alert?.sessionId}_${alert?.date}_${alert?.kind}`,
      source: message.source,
    },
  });
}
