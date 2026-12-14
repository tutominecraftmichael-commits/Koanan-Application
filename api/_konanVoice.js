/**
 * KONAN, la voix des notifications (partagé par le serveur ET par l'application).
 * Une seule dépendance, elle-même sans dépendance (_goalTone.js) : ce fichier tourne aussi bien sur Vercel que
 * dans le navigateur.
 *
 * - buildStudentContext() : la « conscience » de KONAN, ce qu'il sait de l'élève au moment d'écrire ;
 * - fallbackMessage()     : la banque de messages locale (ton proche et taquin, façon Duolingo), utilisée quand
 *                           l'IA ne répond pas en 3 secondes, et pour les alertes affichées dans l'appli.
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */
import { goalLines } from './_goalTone.js';

export const SITUATIONS = Object.freeze({
  AVANT: '5_MIN_AVANT',
  RETARD: 'RETARD_15_MIN',
  MANQUEE: 'SEANCE_MANQUEE',
  RAPPEL: 'RAPPEL_JOUR',
});

/**
 * Les 4 alertes possibles d'une séance, dans l'ordre de la journée, plus le rappel du jour : envoyé les
 * jours SANS séance à heure fixe (mode libre), à 18 h puis à l'heure où l'élève travaille d'habitude,
 * seulement s'il n'a encore rien fait ce jour-là (bougie éteinte).
 */
export const ALERT_KINDS = Object.freeze({
  avant: { situation: '5_MIN_AVANT', label: '5 minutes avant' },
  retard: { situation: 'RETARD_15_MIN', label: '15 minutes de retard' },
  manquee: { situation: 'SEANCE_MANQUEE', label: 'séance manquée' },
  rattrapage: { situation: '5_MIN_AVANT', label: '5 minutes avant le rattrapage' },
  rappel: { situation: 'RAPPEL_JOUR', label: 'rappel du jour (mode libre)' },
});

/** Identifiant de « séance » des rappels du mode libre (aucune séance réelle derrière). */
export const FREE_REMINDER_ID = 'rappel-libre';

/**
 * Étudiants (LMD, BTS, université : niveaux « superieur_… » et filières « lmd_… »), fondateur 2026-12-14 :
 * leurs notifications les invitent seulement à venir allumer la bougie et faire leur quête du jour.
 * Jamais leur programme du jour (ni matière, ni heure, ni séance). Un seul rappel par jour, comme le mode libre.
 */
export function isEtudiantLevel(level) {
  return /^(superieur|lmd_)/i.test(String(level || '').trim());
}

/**
 * Vrai si la fiche (users/{uid} ou état de l'appli) est celle d'un étudiant. Même ordre que l'appli
 * (App.tsx, studentGradeRaw) : la classe des préférences d'abord, la copie du compte ensuite.
 */
export function isEtudiantUser(user) {
  const u = user || {};
  const grade = String(u.preferences?.gradeLevel || u.userAccount?.gradeLevel || '').trim();
  return isEtudiantLevel(grade);
}

// La préparation aux devoirs et examens est en pause (src/lib/featureFlags.ts, EXAM_PREP_PAUSED) :
// tant qu'elle l'est, KONAN ne parle pas des dates de devoirs. Passer à true quand elle revient.
export const EXAM_URGENCY_ENABLED = false;

export const DEFAULT_TIMEZONE = 'Africa/Abidjan';
const DAY_MS = 24 * 60 * 60 * 1000;

// ---------------------------------------------------------------------------
// Dates (toujours dans le fuseau de l'élève, la Côte d'Ivoire par défaut : GMT+0 toute l'année)
// ---------------------------------------------------------------------------
function safeTimeZone(tz) {
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz || DEFAULT_TIMEZONE });
    return tz || DEFAULT_TIMEZONE;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}

/** Date « AAAA-MM-JJ » d'un instant, dans le fuseau donné. */
export function ymdIn(date, tz = DEFAULT_TIMEZONE) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: safeTimeZone(tz), year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

/** Heure (0 à 23) d'un instant, dans le fuseau donné. */
export function hourIn(date, tz = DEFAULT_TIMEZONE) {
  const h = Number(new Intl.DateTimeFormat('en-GB', {
    timeZone: safeTimeZone(tz), hour: '2-digit', hourCycle: 'h23',
  }).format(date));
  return Number.isFinite(h) ? h : date.getHours();
}

/** Jour de la semaine (0 = lundi … 6 = dimanche) d'une date « AAAA-MM-JJ ». */
export function dayOfWeekOf(ymd) {
  const d = new Date(`${ymd}T12:00:00Z`).getUTCDay();
  return (d + 6) % 7;
}

function shiftYmd(ymd, days) {
  const d = new Date(`${ymd}T12:00:00Z`);
  return new Date(d.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

function momentOfDay(hour) {
  if (hour < 12) return 'matin';
  if (hour < 18) return 'après-midi';
  if (hour < 22) return 'soir';
  return 'nuit';
}

/** « 19:30 » → « 19h30 », « 08:00 » → « 8h ». */
export function frenchTime(hhmm) {
  const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})/);
  if (!m) return String(hhmm || '');
  const h = String(Number(m[1]));
  return m[2] === '00' ? `${h}h` : `${h}h${m[2]}`;
}

export function firstName(raw) {
  const clean = String(raw || '').trim().split(/\s+/)[0] || '';
  if (!clean || /^(étudiant|etudiant|élève|eleve|utilisateur|user|invité|invite)$/i.test(clean)) return '';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

// ---------------------------------------------------------------------------
// La « conscience » de KONAN
// ---------------------------------------------------------------------------
/**
 * Rassemble ce que KONAN sait de l'élève au moment d'écrire.
 * @param user  données de l'élève (même forme que le document Firestore users/{uid} ou l'état de l'appli) :
 *              { studentName, academicLevel, userAccount, preferences, studySessions, logs, subjects }
 * @param alert l'alerte à écrire : { situation, sessionId, subjectId, subjectName, startTime,
 *              durationMinutes, rattrapageA, isRattrapage, date }
 */
export function buildStudentContext(user, alert, now = new Date(), tz = DEFAULT_TIMEZONE) {
  const u = user || {};
  const a = alert || {};
  const sessions = Array.isArray(u.studySessions) ? u.studySessions : [];
  const logs = Array.isArray(u.logs) ? u.logs : [];
  const subjects = Array.isArray(u.subjects) ? u.subjects : [];
  const today = ymdIn(now, tz);
  const subject = subjects.find((s) => s && s.id === a.subjectId);
  // Rappel du soir d'un devoir de « Mes devoirs » (J-3 à J-1) : la matière du devoir
  const devoir = a.devoir && typeof a.devoir === 'object' && a.devoir.matiere ? a.devoir : null;
  const matiere = String(devoir?.matiere || a.subjectName || subject?.name || 'ta révision').trim();

  // Historique des 3 derniers jours
  const last3 = [today, shiftYmd(today, -1), shiftYmd(today, -2)];
  const valideesSur3Jours = logs.filter((l) => l && last3.includes(String(l.date || '').slice(0, 10))).length;
  const missedOn = (day) => {
    const dow = dayOfWeekOf(day);
    return sessions.filter((s) => s && s.dayOfWeek === dow
      && !logs.some((l) => l && l.sessionId === s.id && String(l.date || '').slice(0, 10) === day)).length;
  };
  const rateesHier = missedOn(shiftYmd(today, -1));
  const rateesSur3Jours = rateesHier + missedOn(shiftYmd(today, -2)) + missedOn(shiftYmd(today, -3));

  // Série : jours d'affilée avec au moins une séance validée (aujourd'hui compte s'il y en a une)
  const daysWithLog = new Set(logs.map((l) => String(l?.date || '').slice(0, 10)));
  let serie = 0;
  let cursor = daysWithLog.has(today) ? today : shiftYmd(today, -1);
  while (daysWithLog.has(cursor) && serie < 365) {
    serie += 1;
    cursor = shiftYmd(cursor, -1);
  }

  // Dernier travail dans cette matière
  const lastLog = logs
    .filter((l) => l && l.subjectId === a.subjectId)
    .sort((x, y) => String(y.createdAt || y.date || '').localeCompare(String(x.createdAt || x.date || '')))[0];
  let dernierTravail = null;
  if (lastLog) {
    const summary = String(lastLog.summary || '');
    const title = summary.includes(':') ? summary.slice(summary.indexOf(':') + 1).trim() : summary.trim();
    const ilYaJours = Math.max(0, Math.round(
      (new Date(`${today}T12:00:00Z`).getTime() - new Date(`${String(lastLog.date).slice(0, 10)}T12:00:00Z`).getTime()) / DAY_MS,
    ));
    dernierTravail = { titre: title.slice(0, 80), ilYaJours: Number.isFinite(ilYaJours) ? ilYaJours : null };
  }

  // Urgence : devoir ou examen proche dans cette matière
  let urgence = null;
  if (devoir && Number(devoir.dansJours) >= 1) {
    urgence = { type: ['devoir', 'interro', 'examen'].includes(devoir.type) ? devoir.type : 'devoir', dansJours: Number(devoir.dansJours) };
  } else if (EXAM_URGENCY_ENABLED && subject?.examDate) {
    const dansJours = Math.round(
      (new Date(`${subject.examDate}T12:00:00Z`).getTime() - new Date(`${today}T12:00:00Z`).getTime()) / DAY_MS,
    );
    if (dansJours >= 0 && dansJours <= 21) {
      urgence = { type: subject.examType === 'devoir' ? 'devoir' : subject.examType === 'rattrapage' ? 'rattrapage' : 'examen', dansJours };
    }
  }

  const account = u.userAccount || {};
  const classe = String(account.gradeLevel || u.preferences?.gradeLevel || u.academicLevel || account.academicLevel || '').trim();
  const etudiant = Boolean(a.etudiant) || isEtudiantUser(u);
  if (etudiant) {
    // Étudiant : bougie et quête seulement, rien sur le programme du jour (ni matière, ni heure, ni devoir)
    return {
      prenom: firstName(u.studentName || account.name),
      classe,
      etudiant: true,
      matiere: 'tes révisions',
      situation: SITUATIONS.RAPPEL,
      heureSeance: '',
      dureeMinutes: 10,
      rattrapageA: null,
      estRattrapage: false,
      historique: { valideesSur3Jours, rateesSur3Jours: 0, rateeHier: false, serie, dernierTravail: null },
      urgence: null,
      moment: momentOfDay(hourIn(now, tz)),
    };
  }
  return {
    prenom: firstName(u.studentName || account.name),
    classe,
    matiere,
    situation: a.situation || SITUATIONS.AVANT,
    heureSeance: a.startTime || '',
    dureeMinutes: Number(a.durationMinutes) || 25,
    rattrapageA: a.rattrapageA || null,
    estRattrapage: Boolean(a.isRattrapage),
    historique: { valideesSur3Jours, rateesSur3Jours, rateeHier: rateesHier > 0, serie, dernierTravail },
    urgence,
    moment: momentOfDay(hourIn(now, tz)),
  };
}

// ---------------------------------------------------------------------------
// Banque de messages locale (secours instantané, toujours à l'heure)
// ---------------------------------------------------------------------------
function fill(template, ctx) {
  return template
    .replace(/\{prenom\}/g, ctx.prenom || '')
    .replace(/\{matiere\}/g, ctx.matiere)
    .replace(/\{duree\}/g, String(ctx.dureeMinutes))
    .replace(/\{heure\}/g, frenchTime(ctx.heureSeance))
    .replace(/\{rattrapage\}/g, frenchTime(ctx.rattrapageA))
    .replace(/\{serie\}/g, String(ctx.historique?.serie || 0))
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const BANK = {
  avant: {
    titles: [
      'C’est KONAN 👋', '{prenom}, on y va ?', 'Dans 5 minutes : {matiere}', 'Petit rappel',
      'Prépare-toi, {prenom}', 'L’heure approche…', 'Ton cahier t’appelle', 'On se voit dans 5 minutes ?',
    ],
    bodies: [
      'Dans 5 minutes, on attaque {matiere}. Pose le téléphone, prends ton cahier, je t’attends.',
      '{prenom}, {matiere} commence dans 5 minutes. {duree} minutes bien concentré et on en parle plus.',
      'Les bonnes notes ne tombent pas du ciel. {matiere} dans 5 minutes, installe-toi.',
      'Bois un peu d’eau, installe-toi : {matiere} démarre dans 5 minutes. Je compte sur toi.',
      'Dans 5 minutes, c’est toi et {matiere}. Range les réseaux, ils seront encore là après.',
      '{prenom}, le gbaka de {matiere} part dans 5 minutes. Ne le rate pas, je garde ta place.',
      'Je ne vais pas te supplier… mais {matiere} commence dans 5 minutes, hein. Viens.',
      'Ce soir tu seras fier de toi. Ça commence par {matiere}, dans 5 minutes.',
      '5 minutes avant {matiere}. Trouve un coin calme, ouvre ton cahier, et on y va ensemble.',
      'Ton futur toi te dit merci d’avance : {matiere} dans 5 minutes. On ne négocie pas.',
    ],
  },
  rattrapage: {
    titles: [
      'Deuxième chance', '{prenom}, c’est l’heure du rattrapage', 'Rattrapage : {matiere}', 'On remet ça ?',
      'Je t’avais gardé une place', 'Cette fois, c’est la bonne',
    ],
    bodies: [
      'Ta séance de {matiere} replacée, c’est dans 5 minutes. Cette fois, je compte vraiment sur toi.',
      '{prenom}, deuxième chance pour {matiere} : ça commence dans 5 minutes. On ne la rate pas.',
      'Le rattrapage de {matiere} démarre dans 5 minutes. Fais-le, et tu te coucheras la tête haute.',
      'Je t’ai gardé {matiere} au chaud. Dans 5 minutes, on la fait pour de bon.',
      'Pas de troisième chance ce soir : {matiere} dans 5 minutes. Montre-moi ce que tu vaux.',
      'Rattrapage de {matiere} dans 5 minutes. Juste {duree} minutes, et la journée est sauvée.',
    ],
  },
  retard: {
    titles: [
      'Tu m’as oublié ?', 'Au revoir, j’imagine…', '{prenom}… ?', 'Allô, tu es où ?',
      'Je t’attends toujours', 'C’est comme ça alors ?', 'Ça fait mal, hein',
    ],
    bodies: [
      'Ça fait 15 minutes que {matiere} a commencé et toujours rien. Tu m’as abandonné ?',
      'Je t’attends depuis 15 minutes pour {matiere}. Les réseaux peuvent attendre, toi tu ne peux pas.',
      '15 minutes de retard sur {matiere}… Je fais comme si je n’avais rien vu. Viens vite.',
      'Ton cahier de {matiere} pleure tout seul depuis 15 minutes. Tu vas le laisser comme ça ?',
      'Bon. {matiere} a commencé il y a 15 minutes et tu n’es pas là. Je ne dis rien, mais je vois tout.',
      '{prenom}, il est encore temps. {matiere} a juste 15 minutes d’avance sur toi. Rattrape-la !',
    ],
    withCatchup: [
      'Ça fait 15 minutes que {matiere} t’attend. Si tu ne viens pas, je te la replace à {rattrapage}.',
      'Tu m’as abandonné ? {matiere} a commencé il y a 15 minutes. Sinon, rendez-vous à {rattrapage}.',
      '15 minutes que je t’attends pour {matiere}. Viens maintenant, ou on se retrouve à {rattrapage}.',
      'Je ne te vois pas sur {matiere}… Dernière chance maintenant, sinon c’est à {rattrapage}.',
      '{prenom}, {matiere} a commencé sans toi. Je te laisse jusqu’à {rattrapage}, pas une minute de plus.',
    ],
  },
  manquee: {
    titles: [
      'Pas de panique', 'Je t’ai gardé une place', 'Séance replacée', 'On respire',
      'Ce n’est pas fini', 'J’ai tout arrangé',
    ],
    bodies: [
      'Tu as raté {matiere}, mais ne t’inquiète pas : je l’ai replacée à {rattrapage}. Je te préviens 5 minutes avant.',
      '{matiere} est passée sans toi. Pas grave, on la rattrape à {rattrapage}. Ce soir, on ne lâche rien.',
      'J’ai vu que tu n’as pas pu faire {matiere}. Respire : elle est replacée à {rattrapage}, je te rappelle.',
      'Ça arrive à tout le monde. {matiere} est déplacée à {rattrapage}, et là je compte sur toi.',
      'Pas de stress pour {matiere} : rendez-vous à {rattrapage}. Je m’occupe de te le rappeler.',
      'Je ne t’en veux pas pour {matiere}. Je l’ai remise à {rattrapage}, on la fait ensemble.',
    ],
    noSlot: [
      'Tu as raté {matiere} et je n’ai plus de créneau libre aujourd’hui. Demain, on repart du bon pied ?',
      '{matiere} est passée sans toi aujourd’hui. Ce n’est pas grave, mais demain je ne te lâche pas.',
      'Plus de place ce soir pour {matiere}. Repose-toi bien, demain on se rattrape ensemble.',
      'Aujourd’hui {matiere} t’a échappé. Demain est un nouveau jour, et je serai là dès le début.',
    ],
  },
  // Mode libre : pas de matière ni d'heure imposées, juste « viens faire au moins une mini-leçon »
  rappel: {
    titles: [
      'C’est KONAN 👋', '{prenom}, tu viens ?', 'Ta bougie est éteinte', 'Petit rappel du jour',
      'Je t’attends…', 'Toujours rien aujourd’hui ?', 'Une mini-leçon ?',
    ],
    bodies: [
      'Tu n’as encore rien révisé aujourd’hui. Une seule mini-leçon et ta bougie s’allume, c’est rapide.',
      '{prenom}, ta bougie est encore éteinte. Choisis la matière que tu veux, je t’attends.',
      'Les bonnes notes ne tombent pas du ciel. Juste une mini-leçon aujourd’hui, on y va ?',
      'Range les réseaux 5 minutes : une mini-leçon et la journée n’est pas perdue.',
      'Je ne te vois pas aujourd’hui… Tu m’as oublié ? Une mini-leçon suffit.',
      'Tu es libre de choisir la matière, mais pas de m’oublier. Viens faire une mini-leçon.',
      '{prenom}, ton futur toi compte sur toi : une mini-leçon maintenant, et c’est réglé.',
    ],
  },
  // Étudiants (LMD, BTS) : allumer la bougie et faire la quête du jour, sans jamais parler du programme
  rappelEtudiant: {
    titles: [
      'Ta bougie est éteinte 🕯️', '{prenom}, ta bougie t’attend', 'Ta quête du jour t’attend', 'C’est KONAN 👋',
      'On allume la bougie ?', 'Quête du jour : pas encore faite', '{prenom}, tu viens ?',
    ],
    bodies: [
      'Ta bougie est encore éteinte aujourd’hui. Viens l’allumer et faire ta quête du jour, c’est rapide.',
      '{prenom}, ta quête du jour t’attend. Une mini-leçon et ta bougie s’allume.',
      'Pas encore de flamme aujourd’hui… Viens allumer ta bougie et attaque ta quête.',
      'Ta quête du jour n’est pas encore faite. Ouvre KONAN, allume ta bougie, et c’est parti.',
      '{prenom}, je garde ta bougie au chaud, mais c’est toi qui l’allumes. Ta quête t’attend.',
      'Une petite quête aujourd’hui et ta bougie brille. Tu viens ?',
      'Ta bougie s’ennuie toute seule. Viens l’allumer et boucler ta quête du jour.',
    ],
  },
  // Rappel du soir à J-3, J-2, J-1 d'un devoir de « Mes devoirs » ({quand} = « demain », « dans 3 jours »)
  rappelDevoir: {
    titles: [
      '{Type} de {matiere} {quand} !', '{prenom}, ton {type} approche', 'On prépare ton {type} ?', 'C’est KONAN 👋',
    ],
    bodies: [
      'Ton {type} de {matiere}, c’est {quand}. Ta quête du jour t’attend : on révise ensemble ce soir ?',
      '{prenom}, {quand} c’est ton {type} de {matiere}. Quelques mini-leçons maintenant et tu y vas tranquille.',
      'Les bonnes notes se préparent la veille, pas le matin même. {Matiere} ce soir, on y va ?',
      'Ton {type} de {matiere} arrive {quand}. Ouvre KONAN : tes mini-leçons du devoir sont prêtes.',
    ],
  },
};

/**
 * Choisit un élément de la liste en partant d'une position tirée du « seed », en sautant ceux
 * déjà envoyés récemment à l'élève (pour ne pas répéter les mêmes phrases).
 */
function pickFresh(list, seed, render, recent) {
  if (!list.length) return '';
  let h = 0;
  for (const ch of String(seed || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const recentSet = new Set((recent || []).map((r) => String(r).trim()));
  for (let i = 0; i < list.length; i++) {
    const text = render(list[(h + i) % list.length]);
    if (!recentSet.has(text)) return text;
  }
  return render(list[h % list.length]);
}

/** Le type d'alerte (avant, retard, manquee, rattrapage) déduit du contexte. */
export function kindFromContext(ctx) {
  if (ctx.situation === SITUATIONS.RETARD) return 'retard';
  if (ctx.situation === SITUATIONS.MANQUEE) return 'manquee';
  if (ctx.situation === SITUATIONS.RAPPEL) return 'rappel';
  return ctx.estRattrapage ? 'rattrapage' : 'avant';
}

/**
 * Message de secours : court (au plus ~180 caractères), adapté à la situation.
 * @param recent derniers messages envoyés à l'élève (titres et textes) : on évite de les répéter
 * @returns {{ title: string, body: string }}
 */
export function fallbackMessage(ctx, seed = '', recent = []) {
  const kind = kindFromContext(ctx);
  // Rappel du soir avec un devoir proche : phrases qui parlent du devoir
  const homeworkReminder = kind === 'rappel' && ctx.urgence && !ctx.etudiant;
  const set = ctx.etudiant ? BANK.rappelEtudiant : homeworkReminder ? BANK.rappelDevoir : BANK[kind];
  const key = `${seed}|${ctx.matiere}|${kind}`;
  // Sans prénom connu, on écarte les phrases qui commencent par lui
  const usable = (list) => (ctx.prenom ? list : list.filter((t) => !t.includes('{prenom}')));
  let bodies = set.bodies;
  if (kind === 'retard' && ctx.rattrapageA) bodies = set.withCatchup;
  if (kind === 'manquee' && !ctx.rattrapageA) bodies = set.noSlot;

  const quand = ctx.urgence ? (ctx.urgence.dansJours === 0 ? 'aujourd’hui' : ctx.urgence.dansJours === 1 ? 'demain' : `dans ${ctx.urgence.dansJours} jours`) : '';
  const type = ctx.urgence?.type || 'devoir';
  const fillDevoir = (t) => t
    .replace(/\{Type\}/g, capitalize(type))
    .replace(/\{type\}/g, type)
    .replace(/\{Matiere\}/g, capitalize(ctx.matiere))
    .replace(/\{quand\}/g, quand);
  const render = (t) => capitalize(fill(fillDevoir(t), ctx));
  const title = pickFresh(usable(set.titles), key + 't', render, recent) || 'C’est KONAN 👋';
  let body = pickFresh(usable(bodies), key + 'b', render, recent);

  // Petites touches de « conscience », seulement si le message reste court
  const extras = [];
  if (ctx.urgence && !homeworkReminder) {
    const quand = ctx.urgence.dansJours === 0 ? 'aujourd’hui' : ctx.urgence.dansJours === 1 ? 'demain' : `dans ${ctx.urgence.dansJours} jours`;
    extras.push(`Ton ${ctx.urgence.type} de ${ctx.matiere}, c’est ${quand}.`);
  }
  if ((kind === 'avant' || kind === 'retard') && ctx.historique?.rateeHier) extras.push('Hier aussi, tu m’as laissé tomber. Je l’ai vu.');
  if ((kind === 'avant' || kind === 'rappel') && (ctx.historique?.serie || 0) >= 3) extras.push(`${ctx.historique.serie} jours d’affilée : ne casse pas la série !`);
  for (const extra of extras) {
    if (body.length + extra.length + 1 <= 180) body = `${body} ${extra}`;
  }
  return { title: title.slice(0, 60), body };
}

// ---------------------------------------------------------------------------
// Consigne de l'IA (utilisée par api/_konanAI.js)
// ---------------------------------------------------------------------------
export const KONAN_SYSTEM_INSTRUCTION = [
  'Tu es KONAN, le compagnon d’étude de l’élève en Côte d’Ivoire et en Afrique. Tu parles TOUJOURS à la première personne (« Je »). Tu as conscience de tout ce que fait l’élève.',
  'Ton ton mélange l’esprit viral de Duolingo (humain, affectif, piquant ou faussement dramatique quand on t’ignore) et la fermeté bienveillante de quelqu’un de proche qui refuse de le voir échouer (« les bonnes notes ne tombent pas du ciel », « viens bosser »).',
  'IMPORTANT : tu te COMPORTES comme un grand frère, mais tu ne le DIS JAMAIS. N’écris jamais « grand frère », « petit frère », « frère », « sœur », « mon petit », ni que tu es son coach ou son ami : l’élève doit le sentir à ta façon de parler, pas le lire. Envoie simplement la notification.',
  'Adapte ton langage exactement à sa situation : s’il a un devoir bientôt, mets-lui la pression gentiment ; s’il a raté sa séance d’hier, fais-lui remarquer que tu l’as vu ; s’il est en retard de 15 minutes, joue la déception dramatique façon Duolingo (« Tu m’as abandonné ? », « Au revoir j’imagine… ») ; s’il a manqué sa séance, rassure-le et donne l’heure exacte du rattrapage. Ne sois JAMAIS robotique.',
  'Règles : tutoiement, français simple et correct, 1 ou 2 phrases, au plus un emoji, jamais d’insulte ni de honte publique, n’invente aucune date, aucune heure, aucune note ni aucun chiffre absent du contexte. Écris les heures à la française : « 18h », « 19h30 » (jamais « 18:00 »).',
].join('\n');

/** Angles d'écriture : un différent à chaque notification, pour que KONAN ne radote jamais. */
export const MESSAGE_ANGLES = [
  'humour léger et taquin',
  'faux drame à la Duolingo (tu fais semblant d’être vexé ou abandonné)',
  'défi : tu le mets au défi de te prouver qu’il est capable',
  'fierté : pense à la fierté de sa famille et à la sienne ce soir',
  'avenir : les bonnes notes d’aujourd’hui préparent le métier et les revenus de demain',
  'complicité : vous êtes une équipe, tu l’attends pour travailler ensemble',
  'image du quotidien ivoirien (maquis, gbaka, garba, match de foot, marché…)',
  'calme et rassurant, très court et doux',
  'énergie : ton motivant de coach sportif avant un match',
];

export function buildKonanPrompt(ctx, { angle = '', recent = [] } = {}) {
  const situations = {
    '5_MIN_AVANT': ctx.estRattrapage
      ? 'La séance de RATTRAPAGE commence dans 5 minutes.'
      : 'La séance commence dans 5 minutes.',
    RETARD_15_MIN: 'La séance a commencé il y a 15 minutes et l’élève ne l’a toujours pas ouverte.',
    SEANCE_MANQUEE: ctx.rattrapageA
      ? `L’élève vient de manquer toute la séance d’AUJOURD’HUI (prévue à ${frenchTime(ctx.heureSeance)}). Elle est replacée aujourd’hui à ${frenchTime(ctx.rattrapageA)} : dis-le clairement et rassure-le.`
      : `L’élève vient de manquer toute la séance d’AUJOURD’HUI (prévue à ${frenchTime(ctx.heureSeance)}) et il n’y a plus de créneau libre aujourd’hui : rassure-le pour demain.`,
    RAPPEL_JOUR: 'L’élève est en mode libre (aucune séance à heure fixe) et n’a encore fait AUCUNE mini-leçon aujourd’hui : sa bougie du jour est éteinte. Donne-lui envie d’ouvrir KONAN maintenant pour faire au moins une mini-leçon, dans la matière de son choix.',
  };
  const isReminder = ctx.situation === SITUATIONS.RAPPEL;
  // Rappel du soir avec un devoir proche (« Mes devoirs ») : KONAN pousse à réviser CETTE matière ce soir
  const homeworkReminder = isReminder && ctx.urgence && ctx.matiere && !ctx.etudiant;
  const quand = ctx.urgence ? (ctx.urgence.dansJours === 1 ? 'demain' : `dans ${ctx.urgence.dansJours} jours`) : '';
  const etudiantSituation = 'C’est un ÉTUDIANT (université, LMD ou BTS). Il n’a encore fait AUCUNE mini-leçon aujourd’hui : sa bougie du jour est éteinte et sa quête du jour n’est pas faite. Invite-le à venir allumer sa bougie et faire sa quête du jour dans KONAN.';
  return [
    `Situation : ${ctx.etudiant ? etudiantSituation : situations[ctx.situation] || situations['5_MIN_AVANT']}`,
    ctx.etudiant
      ? 'Parle UNIQUEMENT de sa bougie et de sa quête du jour (cite au moins l’une des deux). Ne dis RIEN de son programme du jour : aucune matière, aucune heure, aucune séance, aucun cours, aucun devoir.'
      : homeworkReminder
      ? `L’élève a un ${ctx.urgence.type} de « ${ctx.matiere} » ${quand}. Pousse-le à réviser « ${ctx.matiere} » ce soir (ses mini-leçons du devoir l’attendent dans KONAN). Ne cite aucune autre matière, ni aucune heure.`
      : isReminder
        ? 'Aucune matière n’est imposée : ne cite AUCUNE matière, ni aucune heure.'
        : `La séance porte UNIQUEMENT sur « ${ctx.matiere} » : ne cite aucune autre matière.`,
    'Rappel : « historique.rateeHier » parle de la veille ; la séance de la situation est celle d’aujourd’hui.',
    `Contexte de l’élève (JSON) : ${JSON.stringify(ctx)}`,
    angle ? `Angle à utiliser pour CE message : ${angle}.` : '',
    recent.length
      ? `Derniers messages déjà reçus par l’élève (ne reprends ni leurs phrases, ni leurs titres, ni leurs tournures) : ${JSON.stringify(recent.slice(0, 6))}`
      : '',
    // KONAN Plus : ton selon l'objectif de l'élève (12, 16, major), qui passe avant l'angle ci-dessus
    ...goalLines(ctx.objectif, 'notification'),
    ctx.objectif ? 'Si l’angle proposé ne va pas avec ce ton, garde le ton de l’objectif.' : '',
    'Écris une notification NOUVELLE et surprenante, jamais la même formule que d’habitude, à afficher sur son téléphone.',
    'Réponds en JSON : {"titre": "au plus 40 caractères", "message": "1 ou 2 phrases, au plus 160 caractères"}.',
  ].filter(Boolean).join('\n');
}

/** Familles de matières : un message ne doit citer QUE la matière de la séance. */
const SUBJECT_FAMILIES = [
  (w) => w === 'svt',
  (w) => w.startsWith('physique') || w.startsWith('chimi') || w === 'pc',
  (w) => w.startsWith('math'),
  (w) => w.startsWith('francais'),
  (w) => w.startsWith('anglais'),
  (w) => w.startsWith('espagnol'),
  (w) => w.startsWith('allemand'),
  (w) => w.startsWith('histoire') || w.startsWith('geograph') || w === 'hg',
  (w) => w.startsWith('philo'),
  (w) => w.startsWith('economi'),
  (w) => w.startsWith('informatique'),
  (w) => w === 'eps',
];
const wordsOf = (text) => String(text || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .split(/[^a-z0-9]+/)
  .filter(Boolean);

/** Vrai si le texte cite une matière qui n'est pas celle de la séance. */
export function mentionsOtherSubject(text, matiere) {
  const words = wordsOf(text);
  const own = wordsOf(matiere);
  return SUBJECT_FAMILIES.some((isFamily) => words.some(isFamily) && !own.some(isFamily));
}

/** Message d'étudiant acceptable : parle de la bougie ou de la quête, jamais du programme du jour. */
export function etudiantMessageOk(text) {
  const t = String(text || '');
  const words = wordsOf(t);
  if (!words.some((w) => w.startsWith('bougie') || w.startsWith('quete'))) return false;
  if (/\b\d{1,2}\s?h(\d{2})?\b|\b\d{1,2}:\d{2}\b/i.test(t)) return false; // une heure
  const programme = [
    'programme', 'seance', 'seances', 'cours', 'devoir', 'devoirs', 'interro', 'examen', 'examens', 'partiel', 'partiels',
    'td', 'tp', 'emploi', 'planning', 'agenda', 'amphi',
    // matières du supérieur, que la liste des familles (lycée) ne connaît pas
    'droit', 'marketing', 'finances', 'comptabilite', 'gestion', 'management', 'algebre', 'analyse', 'statistiques',
    'referencement', 'seo', 'environnement', 'fiscalite', 'audit',
  ];
  if (words.some((w) => programme.includes(w))) return false;
  return !mentionsOtherSubject(t, '');
}

/** Vérifie la réponse de l'IA ; renvoie null si elle n'est pas utilisable (on prend alors le secours). */
export function validateAiMessage(raw, ctx) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.titre || raw.title || '').replace(/["«»]/g, '').trim();
  const body = String(raw.message || raw.body || '').replace(/^["«\s]+|["»\s]+$/g, '').trim();
  if (!title || !body || title.length > 60 || body.length > 200 || body.length < 15) return null;
  // Jamais une autre matière que celle de la séance
  if (mentionsOtherSubject(`${title} ${body}`, ctx.matiere)) return null;
  // Étudiant : bougie ou quête obligatoires, et rien du programme du jour (heure, séance, cours, devoir…)
  if (ctx.etudiant && !etudiantMessageOk(`${title} ${body}`)) return null;
  // KONAN agit comme un frère mais ne le dit jamais
  if (/\bfr[èe]res?\b|\bs[œo]eurs?\b|\bmon petit\b|\bton coach\b|\bgrand[- ]fr/i.test(`${title} ${body}`)) return null;
  // Pour une séance manquée replacée, l'heure du rattrapage doit apparaître
  if (ctx.situation === SITUATIONS.MANQUEE && ctx.rattrapageA) {
    const [h, m] = String(ctx.rattrapageA).split(':');
    const hour = String(Number(h));
    const mentions = body.includes(`${hour}h`) || body.includes(`${hour}:${m}`) || body.includes(`${h}:${m}`) || body.includes(`${hour} h`);
    if (!mentions) return null;
  }
  return { title, body };
}
