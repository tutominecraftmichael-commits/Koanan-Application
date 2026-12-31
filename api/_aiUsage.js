/**
 * KONAN AI - Compteurs de l'IA : prendre AVANT d'appeler Gemini, rendre si l'élève n'a rien reçu.
 *
 * Avant (lot 2, 2026-12-30), le compteur était lu, puis augmenté après la réponse : dix demandes envoyées en même temps
 * passaient toutes, et une copie illisible n'était jamais comptée alors que l'IA, elle, était payée. Maintenant tout se
 * décide dans une transaction : une demande réussie coûte une lecture et une écriture par compteur.
 *
 * Un compteur = un document { date: 'AAAA-MM-JJ', champ: nombre…, mois: { id: 'AAAA-MM', champ: nombre… } }.
 * Un autre jour : les nombres du jour repartent vraiment de zéro ; « mois » reste, et repart le 1er du mois.
 */

/** Essais payés mais sans résultat (photo illisible, réponse inutilisable) : au plus 5 par jour. */
export const WASTED_PER_DAY = 5;
/** Même demande renvoyée le même jour (réseau coupé pendant la réponse) : 2 reprises, non décomptées. */
export const REDO_PER_DAY = 2;

export const dayOf = (nowMs = Date.now()) => new Date(nowMs).toISOString().slice(0, 10);
export const monthOf = (day) => day.slice(0, 7);
const num = (v) => Math.max(0, Number(v) || 0);

/** L'IA a répondu (donc a été payée), mais rien d'utilisable ; une panne ou un refus de Google ne coûte rien. */
export const paidForNothing = (e) => e instanceof SyntaxError || /^(BAD_AI_ANSWER|NO_AUDIO|AUDIO_TOO_SHORT)$/.test(String(e?.message || ''));

/**
 * Prend une unité dans un ou plusieurs compteurs (tous, ou aucun).
 * @param docs [{ ref, add: { champ: 1 }, max?: { champ: limite }, month?: { champ: limite }, stop?: { champ: seuil }, redo?: { field, key }, info?, partage? }]
 *   month : champ compté aussi sur le mois civil (Infinity : compté, jamais refusé) ; stop : refuse dès que ce champ
 *   atteint le seuil ; redo : même demande déjà comptée aujourd'hui = reprise gratuite ; partage : compteur de la
 *   famille, qui suit celui de l'élève (premier de la liste) : gratuit quand c'est une reprise, rendu avec lui.
 * @returns { ok: true, counts, items, day } ou { ok: false, index, field, byMonth, counts } (compteur et champ qui refusent)
 */
export async function takeUsage(db, docs, nowMs = Date.now()) {
  const day = dayOf(nowMs);
  return db.runTransaction(async (tx) => {
    const snaps = await Promise.all(docs.map((d) => tx.get(d.ref)));
    const counts = snaps.map((s) => {
      const d = (s.exists && s.data()) || {};
      return d.date === day ? d : { date: day, ...(d.mois?.id === monthOf(day) ? { mois: d.mois } : {}) };
    });
    const items = [];
    let redone = false;
    for (const [index, d] of docs.entries()) {
      const s = counts[index];
      const { field, key } = d.redo || {};
      const again = Boolean(key) && (s[`cles_${field}`] || []).includes(key) && num(s[`reprises_${field}`]) < REDO_PER_DAY;
      if (index === 0) redone = again;
      const add = again ? { [`reprises_${field}`]: 1 } : d.partage && redone ? {} : d.add;
      const month = Object.keys(d.month || {}).filter((f) => add[f]);
      for (const f of month) if (num(s.mois?.[f]) + add[f] > d.month[f]) return { ok: false, index, field: f, byMonth: true, counts };
      for (const [f, limit] of Object.entries(d.stop || {})) if (num(s[f]) >= limit) return { ok: false, index, field: f, counts };
      for (const [f, n] of Object.entries(add)) if (num(s[f]) + n > (d.max?.[f] ?? Infinity)) return { ok: false, index, field: f, counts };
      items.push({ ref: d.ref, add, month, partage: Boolean(d.partage), ...(key && !again ? { field, key } : {}) });
    }
    items.forEach((it, i) => {
      const next = { ...counts[i], ...(docs[i].info || {}) };
      for (const [f, n] of Object.entries(it.add)) next[f] = num(next[f]) + n;
      if (it.month.length) next.mois = { ...next.mois, id: monthOf(day), ...Object.fromEntries(it.month.map((f) => [f, num(next.mois?.[f]) + it.add[f]])) };
      if (it.key) next[`cles_${it.field}`] = [...(next[`cles_${it.field}`] || []), it.key].slice(-10);
      counts[i] = next;
      tx.set(it.ref, next);
    });
    return { ok: true, day, items, counts };
  });
}

/**
 * Rend ce qui a été pris (l'élève n'a rien reçu).
 * fields : seulement ces champs. wasted : nom du champ où noter un essai payé pour rien ; dans ce cas les compteurs
 * suivants (toute l'appli) ne sont pas rendus, puisque la dépense a eu lieu. Celui de la famille l'est toujours.
 */
export async function giveBack(db, ticket, { fields = null, wasted = '' } = {}) {
  const items = ticket.items.filter((it, i) => i === 0 || !wasted || it.partage);
  try {
    await db.runTransaction(async (tx) => {
      const snaps = await Promise.all(items.map((it) => tx.get(it.ref)));
      items.forEach((it, i) => {
        const s = snaps[i].exists ? snaps[i].data() : null;
        const back = Object.keys(it.add).filter((f) => !fields || fields.includes(f));
        const month = s?.mois?.id === monthOf(ticket.day) ? it.month.filter((f) => back.includes(f)) : [];
        const next = { ...s };
        if (month.length) next.mois = { ...s.mois, ...Object.fromEntries(month.map((f) => [f, Math.max(0, num(s.mois[f]) - it.add[f])])) };
        if (s?.date !== ticket.day) { // minuit est passé : il ne reste que le mois à rendre
          if (month.length) tx.set(it.ref, next);
          return;
        }
        for (const f of back) next[f] = Math.max(0, num(next[f]) - it.add[f]);
        if (it.key && !fields) next[`cles_${it.field}`] = (next[`cles_${it.field}`] || []).filter((k) => k !== it.key);
        if (wasted && i === 0) next[wasted] = num(next[wasted]) + 1;
        tx.set(it.ref, next);
      });
    });
  } catch (e) {
    console.warn('[ai-usage] compteur non rendu :', String(e?.message || e).slice(0, 120));
  }
}
