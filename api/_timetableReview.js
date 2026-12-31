/**
 * EMPLOI DU TEMPS : LA DEUXIÈME LECTURE (2026-12-31, « augmenter la performance de l'extraction »).
 *
 * Après la première lecture, le code cherche ce qui ne colle pas (deux cours en même temps, jour vide, heure hors de
 * la grille, matière du tableau jamais trouvée…). S'il y a un vrai doute, l'IA regarde le document une deuxième fois,
 * à ces endroits précis, et renvoie seulement ses corrections. Pas de doute : pas de deuxième appel (rien de plus à payer).
 *
 * Fichier pur : aucun appel ici (voir extractTimetable dans _timetableExtract.js).
 */
import { flattenClassCells, isNonCourseLabel, normalizeDay, normalizeTime } from './_timetableExtract.js';

const WEEK = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI'];
const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const nice = (d) => d.charAt(0) + d.slice(1).toLowerCase();
const text = (v, max = 60) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
const same = (a, b) => text(a).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') === text(b).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');

function readCells(cls) {
  return flattenClassCells(cls).map((c, i) => ({
    n: i + 1,
    day: normalizeDay(c.day),
    start: normalizeTime(c.start),
    end: normalizeTime(c.end),
    name: text(c.subject || c.label),
    course: !['pause', 'administratif'].includes(String(c.kind || '').toLowerCase()) && !isNonCourseLabel(c.subject || c.label),
    raw: c,
  }));
}

/**
 * Points douteux d'une lecture : [{ weight, text }]. 2 = presque sûrement une erreur, 1 = à regarder si on relit.
 * missing : matières du tableau des codes absentes de la grille ; doubled : codes lus pour deux matières.
 */
export function readingDoubts(cls, { format, missing = [], doubled = [] } = {}) {
  const doubts = [];
  const add = (weight, t) => doubts.push({ weight, text: t });
  const cells = readCells(cls);
  const timed = cells.filter((c) => c.day && c.start && c.end && toMin(c.end) > toMin(c.start));
  const courses = timed.filter((c) => c.course);

  // Jour ou heures impossibles : la case serait perdue
  for (const c of cells.filter((x) => x.course).slice(0, 80)) {
    const minutes = c.start && c.end ? toMin(c.end) - toMin(c.start) : -1;
    if (!c.day || minutes < 20 || minutes > 600) add(2, `Case ${c.n} (« ${c.name} ») : jour ou heures impossibles (${text(c.raw.day, 12) || 'jour manquant'}, ${text(c.raw.start, 8) || '?'} - ${text(c.raw.end, 8) || '?'}).`);
  }

  // Deux matières en même temps
  let overlaps = 0;
  for (let i = 0; i < courses.length && overlaps < 4; i++) {
    for (let j = i + 1; j < courses.length && overlaps < 4; j++) {
      const [a, b] = [courses[i], courses[j]];
      if (a.day !== b.day || same(a.name, b.name)) continue;
      if (Math.min(toMin(a.end), toMin(b.end)) - Math.max(toMin(a.start), toMin(b.start)) <= 5) continue;
      if (Math.max(toMin(a.end) - toMin(a.start), toMin(b.end) - toMin(b.start)) >= 300) continue; // bande « journée entière »
      if ((text(a.raw.weeks) || text(b.raw.weeks)) && !same(a.raw.weeks, b.raw.weeks)) continue;
      if ((text(a.raw.group) || text(b.raw.group)) && !same(a.raw.group, b.raw.group)) continue;
      overlaps++;
      add(2, `Cases ${a.n} et ${b.n} : « ${a.name} » et « ${b.name} » sont en même temps le ${nice(a.day)} (${a.start}-${a.end} et ${b.start}-${b.end}).`);
    }
  }

  for (const m of missing.slice(0, 5)) add(2, `« ${text(m, 80)} » est dans le tableau des matières, mais dans aucune case de la grille lue.`);
  for (const d of doubled.slice(0, 3)) add(2, `Le code « ${text(d, 20)} » a été lu pour deux matières différentes.`);

  const rows = (Array.isArray(cls?.timeRows) ? cls.timeRows : [])
    .map((r) => ({ start: normalizeTime(r?.start), end: normalizeTime(r?.end) }))
    .filter((r) => r.start && r.end && toMin(r.end) > toMin(r.start));
  if (rows.length >= 3) {
    // Heure qui n'existe pas dans la grille
    const far = (t, list) => Math.min(...list.map((x) => Math.abs(toMin(x) - toMin(t)))) > 10;
    for (const c of courses.filter((x) => far(x.start, rows.map((r) => r.start)) || far(x.end, rows.map((r) => r.end))).slice(0, 4)) {
      add(1, `Case ${c.n} (« ${c.name} », ${nice(c.day)}) : ${c.start}-${c.end} ne correspond à aucune ligne horaire de la grille.`);
    }
  }

  if (format !== 'lmd') {
    if (courses.length && courses.length < 6) add(2, `Seulement ${courses.length} cours lus pour toute la semaine.`);
    const filled = WEEK.filter((d) => timed.some((c) => c.day === d));
    if (filled.length >= 3) for (const d of WEEK) if (!filled.includes(d)) add(2, `Aucune case lue le ${nice(d)}.`);
    // Trou au milieu d'une demi-journée : une vraie heure libre, ou une case oubliée
    const used = rows.filter((r) => courses.some((c) => toMin(c.start) <= toMin(r.start) + 5 && toMin(c.end) >= toMin(r.end) - 5));
    const holes = [];
    for (const d of filled) {
      for (const half of [used.filter((r) => toMin(r.start) < 750), used.filter((r) => toMin(r.start) >= 750)]) {
        const taken = half.map((r) => timed.some((c) => c.day === d && toMin(c.start) < toMin(r.end) - 5 && toMin(c.end) > toMin(r.start) + 5));
        half.forEach((r, i) => { if (!taken[i] && taken.slice(0, i).some(Boolean) && taken.slice(i + 1).some(Boolean)) holes.push(`${nice(d)} ${r.start}-${r.end}`); });
      }
    }
    // Le petit reste (0,01 par trou) départage deux lectures : combler un trou sur quatre compte quand même
    if (holes.length) add((holes.length >= 3 ? 2 : 1) + holes.length * 0.01, `Rien de lu à ces heures, entre deux cours (heure libre, ou case oubliée ?) : ${holes.slice(0, 8).join(', ')}.`);
  }
  return doubts;
}

export const doubtScore = (doubts) => doubts.reduce((s, d) => s + d.weight, 0);
/** Un seul petit doute ne vaut pas un deuxième appel. */
export const needsReview = (doubts) => doubtScore(doubts) >= 2;

const FIELD = { type: 'string' };
export const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    corrections: {
      type: 'array',
      description: 'Seulement ce qui était faux. Liste vide si la première lecture était juste.',
      items: {
        type: 'object',
        properties: {
          action: { type: 'string', enum: ['modifier', 'supprimer', 'ajouter'] },
          numero: { type: 'integer', description: 'Numéro de la case à modifier ou à supprimer (0 pour « ajouter »)' },
          day: FIELD, start: FIELD, end: FIELD, label: FIELD, subject: FIELD,
          kind: { type: 'string', enum: ['cours', 'tp', 'td', 'cm', 'evaluation', 'pause', 'administratif'] },
          room: FIELD, teacher: FIELD, code: FIELD, weeks: FIELD, group: FIELD, color: FIELD,
        },
        required: ['action', 'numero'],
      },
    },
  },
  required: ['corrections'],
};

export function buildReviewPrompt(cls, doubts) {
  const lines = flattenClassCells(cls).map((c, i) => [i + 1, text(c.day, 10), `${text(c.start, 6)}-${text(c.end, 6)}`, text(c.label, 50), text(c.subject, 50), text(c.kind, 14), text(c.weeks, 20) && `semaines ${text(c.weeks, 20)}`, text(c.group, 14), text(c.code, 14)].filter(Boolean).join(' | '));
  const name = text(cls?.name, 40);
  return `Tu as déjà lu l'emploi du temps joint${name ? ` (classe « ${name} »)` : ''}. Un contrôle a trouvé des points douteux. Regarde le document une deuxième fois, à ces endroits précis, et corrige seulement ce qui est faux.

TA PREMIÈRE LECTURE (numéro | jour | heures | texte de la case | matière | type…) :
${lines.join('\n')}

POINTS DOUTEUX :
${doubts.map((d) => `- ${d.text}`).join('\n')}

COMMENT VÉRIFIER :
- Pour chaque point, retrouve la case dans le document, puis suis les traits de la grille jusqu'à l'en-tête du JOUR et jusqu'à l'en-tête des HEURES. Une case haute ou large couvre plusieurs lignes horaires ou plusieurs colonnes : ses heures vont du haut de la première ligne au bas de la dernière.
- Deux cours en même temps : l'un des deux est souvent dans la colonne d'à côté ou une ligne plus bas. Demi-groupes ou semaines différentes : garde les deux et remplis « group » ou « weeks ».
- Une heure libre est possible : n'ajoute un cours que si tu le LIS dans la case. N'invente rien.

RÉPONSE : la liste « corrections ». « modifier » : numero + seulement les champs qui changent. « supprimer » : numero d'une case qui n'existe pas dans le document. « ajouter » : numero 0 + jour, heures, label, subject, kind d'une case oubliée. Heures en HH:MM. Première lecture juste : liste vide.`;
}

const FIELDS = ['day', 'start', 'end', 'label', 'subject', 'kind', 'room', 'teacher', 'code', 'weeks', 'group', 'color'];

/**
 * Applique les corrections à une copie de la classe. null : rien à changer, ou trop de changements pour être crus
 * (une relecture qui efface ou réécrit presque tout s'est trompée de document ou de classe).
 */
export function applyCorrections(cls, corrections) {
  const cells = (Array.isArray(cls?.cells) ? cls.cells : []).map((c) => ({ ...c }));
  const total = cells.length;
  const removed = new Set();
  const touched = new Set();
  const added = [];
  for (const k of Array.isArray(corrections) ? corrections : []) {
    const i = Number(k?.numero) - 1;
    const fields = Object.fromEntries(FIELDS.filter((f) => typeof k?.[f] === 'string' && k[f].trim()).map((f) => [f, k[f].trim().slice(0, 120)]));
    if (fields.day && !normalizeDay(fields.day)) delete fields.day;
    for (const f of ['start', 'end']) if (fields[f] && !normalizeTime(fields[f])) delete fields[f];
    if (k?.action === 'supprimer' && cells[i]) removed.add(i);
    else if (k?.action === 'modifier' && cells[i] && Object.keys(fields).length) {
      // Nouveau texte de case sans matière : l'ancienne matière ne vaut plus
      if (fields.label && !fields.subject) fields.subject = fields.label;
      Object.assign(cells[i], fields);
      touched.add(i);
    } else if (k?.action === 'ajouter' && fields.day && fields.start && fields.end && (fields.subject || fields.label)) {
      added.push({ kind: 'cours', label: fields.subject || '', subject: fields.label || '', ...fields });
    }
  }
  const changes = removed.size + touched.size + added.length;
  if (!changes || removed.size > Math.max(3, total * 0.3) || changes > Math.max(8, total * 0.5)) return null;
  return { ...cls, cells: [...cells.filter((_, i) => !removed.has(i)), ...added] };
}
