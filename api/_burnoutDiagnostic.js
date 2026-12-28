/**
 * Accueil anti-burnout : le diagnostic personnalisé du verdict (appel Gemini n° 2 sur 2 du parcours).
 * Le score est calculé sur le téléphone ; ici, Gemini écrit seulement les phrases des causes,
 * à partir de chiffres vérifiés (aucun texte libre de l'élève n'entre dans la consigne).
 * Si l'IA est lente (plus de 5 s), indisponible ou répond mal : null, et l'appli garde ses causes locales.
 */

const MODEL = 'gemini-3.5-flash-lite';
export const DIAG_TIMEOUT_MS = 5000;

const DAY_NAMES = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const FACTOR_MAX = { sleep: 30, late: 20, load: 25, pauses: 15, decompression: 10 };
const PAUSE_LABEL = {
  marathon: 'enchaîne tout sans pause',
  when_tired: 'fait une pause seulement quand la fatigue arrive',
  pomodoro_25_5: 'fait des pauses régulières',
  blocks_50_10: 'fait des pauses régulières',
};

const num = (v, min, max) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};

/** Chiffres acceptés (bornés) ; null si la demande est incomplète ou fantaisiste. */
export function sanitizeDiagnosticInput(raw) {
  const f = raw && typeof raw === 'object' ? raw : null;
  if (!f) return null;
  const p = f.points && typeof f.points === 'object' ? f.points : {};
  const out = {
    sleepHours: num(f.sleepHours, 3, 12),
    endMinutes: num(f.endMinutes, 15 * 60, 28 * 60),
    revisionHours: num(f.revisionHours, 0, 10),
    schoolHours: num(f.schoolHours, 0, 16),
    pauseStyle: Object.prototype.hasOwnProperty.call(PAUSE_LABEL, f.pauseStyle) ? f.pauseStyle : null,
    decompressionMinutes: num(f.decompressionMinutes, 0, 300),
    score: num(f.score, 8, 98),
    points: {},
    firstClass: f.firstClass == null ? null : num(f.firstClass, 5 * 60, 14 * 60),
    heavyDays: [],
  };
  for (const k of Object.keys(FACTOR_MAX)) {
    const v = num(p[k], 0, FACTOR_MAX[k]);
    if (v === null) return null;
    out.points[k] = v;
  }
  const required = ['sleepHours', 'endMinutes', 'revisionHours', 'schoolHours', 'pauseStyle', 'decompressionMinutes', 'score'];
  if (required.some((k) => out[k] === null)) return null;
  if (Array.isArray(f.heavyDays)) {
    for (const d of f.heavyDays.slice(0, 2)) {
      const day = num(d?.day, 0, 6);
      const hours = num(d?.hours, 0, 16);
      if (day !== null && hours !== null) out.heavyDays.push({ day: Math.round(day), hours });
    }
  }
  return out;
}

function clock(m) {
  const t = ((Math.round(m) % 1440) + 1440) % 1440;
  if (t === 0) return 'minuit';
  const h = Math.floor(t / 60);
  const mm = t % 60;
  return mm ? `${h} h ${String(mm).padStart(2, '0')}` : `${h} h`;
}
function hours(h) {
  const whole = Math.floor(h);
  const min = Math.round((h - whole) * 60);
  if (!whole) return `${min} min`;
  return min ? `${whole} h ${String(min).padStart(2, '0')}` : `${whole} h`;
}

export const DIAG_SYSTEM_INSTRUCTION = [
  'Tu es KONAN, coach scolaire sérieux et bienveillant d’un élève de lycée ou d’université.',
  'Tu tutoies. Français simple et précis, phrases courtes, sans emoji, sans point d’exclamation.',
  'Tu n’es pas médecin : jamais de diagnostic médical, jamais les mots « burn-out », « dépression », « maladie ».',
  'Chaque phrase s’appuie sur un chiffre fourni et n’invente AUCUN autre chiffre.',
  'Tu expliques l’effet concret sur l’élève (mémoire, concentration, fatigue du lendemain), sans encore donner de solution.',
  'Réponds uniquement en JSON : {"causes": ["…", "…"]}.',
].join('\n');

/** Consigne : les facteurs qui pèsent, du plus lourd au plus léger (points dans le score). */
export function buildDiagnosticPrompt(f) {
  const facts = {
    sleep: `Sommeil : environ ${hours(f.sleepHours)} par nuit${f.firstClass !== null ? `, premier cours vers ${clock(f.firstClass)}` : ''}`,
    late: `Fin des révisions : vers ${clock(f.endMinutes)}${f.endMinutes > 1440 ? ' du matin' : ''}`,
    load: `Journées chargées : ${hours(f.schoolHours)} de cours + ${hours(f.revisionHours)} de révision le soir${f.heavyDays.length ? ` (jours les plus chargés : ${f.heavyDays.map((d) => `${DAY_NAMES[d.day]} ${hours(d.hours)}`).join(', ')})` : ''}`,
    pauses: `Pauses pendant les révisions : l’élève ${PAUSE_LABEL[f.pauseStyle]}`,
    decompression: `Pause après les cours : environ ${hours(f.decompressionMinutes / 60)} avant de se remettre au travail`,
  };
  const order = Object.keys(FACTOR_MAX)
    .filter((k) => f.points[k] > 0)
    .sort((a, b) => f.points[b] - f.points[a] || f.points[b] / FACTOR_MAX[b] - f.points[a] / FACTOR_MAX[a])
    .slice(0, 3);
  const n = Math.max(1, order.length);
  return [
    `Indice de surcharge de l’élève : ${Math.round(f.score)} %.`,
    'Facteurs qui pèsent, du plus lourd au plus léger :',
    ...order.map((k, i) => `${i + 1}. ${facts[k]}`),
    '',
    `Écris exactement ${n} phrase${n > 1 ? 's' : ''} (une par facteur, dans cet ordre), de 70 à 150 caractères chacune.`,
  ].join('\n');
}

/** Garde seulement une réponse propre : 1 à 3 phrases courtes, sans lien, balise ni mot interdit. */
export function validateDiagnostic(parsed) {
  const list = Array.isArray(parsed?.causes) ? parsed.causes : null;
  if (!list || list.length < 1 || list.length > 3) return null;
  const clean = [];
  for (const item of list) {
    if (typeof item !== 'string') return null;
    const s = item.replace(/\s+/g, ' ').trim();
    if (s.length < 25 || s.length > 190) return null;
    if (/[<>{}*#]|https?:|www\.|burn-?out|d[ée]pression|maladie/i.test(s)) return null;
    clean.push(s);
  }
  return clean;
}

let clientPromise = null;
async function getClient(apiKey) {
  if (!clientPromise) clientPromise = import('@google/genai').then(({ GoogleGenAI }) => new GoogleGenAI({ apiKey }));
  return clientPromise;
}

/** @returns {Promise<{ causes: string[] | null, reason?: string }>} */
export async function writeBurnoutDiagnostic(facts, { apiKey, timeoutMs = DIAG_TIMEOUT_MS } = {}) {
  if (!apiKey) return { causes: null, reason: 'pas de clé IA' };
  let ai;
  try {
    ai = await getClient(apiKey);
  } catch {
    clientPromise = null;
    return { causes: null, reason: 'bibliothèque IA indisponible' };
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => { controller?.abort(); resolve('timeout'); }, timeoutMs);
  });
  try {
    const call = (async () => {
      const response = await ai.models.generateContent({
        model: MODEL,
        contents: [{ role: 'user', parts: [{ text: buildDiagnosticPrompt(facts) }] }],
        config: {
          systemInstruction: DIAG_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          temperature: 0.7,
          maxOutputTokens: 400,
          thinkingConfig: { thinkingLevel: 'minimal' },
          ...(controller ? { abortSignal: controller.signal } : {}),
        },
      });
      return response?.text || '';
    })();
    const result = await Promise.race([call, timeout]);
    if (result === 'timeout') return { causes: null, reason: 'IA trop lente' };
    let parsed = null;
    try { parsed = JSON.parse(String(result).trim()); } catch { parsed = null; }
    const causes = validateDiagnostic(parsed);
    return causes ? { causes } : { causes: null, reason: 'réponse IA inutilisable' };
  } catch (err) {
    return { causes: null, reason: `IA indisponible${err?.status ? ` (${err.status})` : ''}` };
  } finally {
    clearTimeout(timer);
  }
}
