/**
 * Fausse base Firestore en mémoire pour les tests du serveur : aucun appel réseau, aucune vraie donnée.
 * Elle COMPTE les lectures, écritures et suppressions comme Firestore les facture (offre gratuite : 50 000 lectures,
 * 20 000 écritures et 20 000 suppressions par jour) : une lecture par document rendu, une au moins par recherche.
 */
import { FieldPath, FieldValue } from 'firebase-admin/firestore';

const isMap = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype;
const isDelete = (v) => Boolean(v?.isEqual && v.constructor?.name !== 'FieldPath' && v.isEqual(FieldValue.delete()));

export function fakeDb(seed = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, structuredClone(v)]));
  const count = { reads: 0, writes: 0, deletes: 0 };
  /** Lectures par collection, pour savoir d'où elles viennent. */
  const byCol = {};
  const read = (col, n) => { count.reads += n; byCol[col] = (byCol[col] || 0) + n; };

  const resolve = (old, v) => {
    const name = v?.constructor?.name || '';
    if (/Increment/.test(name)) return (Number(old) || 0) + v.operand;
    if (/ArrayUnion/.test(name)) return [...(Array.isArray(old) ? old : []), ...v.elements.filter((e) => !(old || []).includes(e))];
    if (/ArrayRemove/.test(name)) return (Array.isArray(old) ? old : []).filter((e) => !v.elements.includes(e));
    return structuredClone(v);
  };
  const setIn = (target, path, v) => {
    let o = target;
    for (const seg of path.slice(0, -1)) o = o[seg] = isMap(o[seg]) ? o[seg] : {};
    const last = path.at(-1);
    if (isDelete(v)) delete o[last]; else o[last] = resolve(o[last], v);
  };
  const merge = (target, data) => {
    for (const [k, v] of Object.entries(data)) {
      if (isMap(v)) { target[k] = isMap(target[k]) ? target[k] : {}; merge(target[k], v); } else setIn(target, [k], v);
    }
    return target;
  };
  const segs = (p) => (p instanceof FieldPath ? p.segments || p._segments : String(p).split('.'));
  const getIn = (d, path) => segs(path).reduce((o, s) => (o === undefined || o === null ? undefined : o[s]), d);

  /** Version de chaque document, pour les écritures « seulement si rien n'a changé » (lastUpdateTime). */
  const versions = new Map();
  const bump = (key) => versions.set(key, (versions.get(key) || 0) + 1);
  const isCondition = (v) => isMap(v) && Object.keys(v).length === 1 && ('lastUpdateTime' in v || 'exists' in v);
  const check = (col, id, cond) => {
    const key = `${col}/${id}`;
    if (!store.has(key)) throw Object.assign(new Error(`NOT_FOUND ${key}`), { code: 5 });
    if ('lastUpdateTime' in cond && cond.lastUpdateTime !== (versions.get(key) || 0) + 1) throw Object.assign(new Error('FAILED_PRECONDITION'), { code: 9 });
  };
  const snap = (col, id) => {
    const d = store.get(`${col}/${id}`);
    return { id, exists: d !== undefined, updateTime: (versions.get(`${col}/${id}`) || 0) + 1, ref: ref(col, id), data: () => structuredClone(d), get: (f) => structuredClone(getIn(d, f)) };
  };
  const doWrite = {
    set: (col, id, data, o) => { count.writes += 1; bump(`${col}/${id}`); store.set(`${col}/${id}`, merge(o?.merge ? structuredClone(store.get(`${col}/${id}`) || {}) : {}, data)); },
    create: (col, id, data) => {
      if (store.has(`${col}/${id}`)) throw Object.assign(new Error('ALREADY_EXISTS'), { code: 6 });
      doWrite.set(col, id, data);
    },
    update: (col, id, ...args) => {
      if (args.length === 2 && isMap(args[0]) && isCondition(args[1])) check(col, id, args.pop());
      const cur = store.get(`${col}/${id}`);
      if (!cur) throw Object.assign(new Error(`NOT_FOUND ${col}/${id}`), { code: 5 });
      count.writes += 1;
      const next = structuredClone(cur);
      if (args.length === 1) for (const [k, v] of Object.entries(args[0])) setIn(next, k.split('.'), v);
      else for (let i = 0; i < args.length; i += 2) setIn(next, segs(args[i]), args[i + 1]);
      bump(`${col}/${id}`);
      store.set(`${col}/${id}`, next);
    },
    delete: (col, id, cond) => { if (cond) check(col, id, cond); count.deletes += 1; bump(`${col}/${id}`); store.delete(`${col}/${id}`); },
  };
  let autoId = 0;
  function ref(col, id) {
    return {
      id, _col: col, path: `${col}/${id}`,
      get: async () => { read(col, 1); return snap(col, id); },
      set: async (d, o) => doWrite.set(col, id, d, o),
      create: async (d) => doWrite.create(col, id, d),
      update: async (...a) => doWrite.update(col, id, ...a),
      delete: async (cond) => doWrite.delete(col, id, cond),
    };
  }
  const sameType = (a, b) => typeof a === typeof b && a !== null;
  const TESTS = {
    '==': (a, b) => a === b,
    '<': (a, b) => sameType(a, b) && a < b, '<=': (a, b) => sameType(a, b) && a <= b,
    '>': (a, b) => sameType(a, b) && a > b, '>=': (a, b) => sameType(a, b) && a >= b,
    in: (a, b) => b.includes(a),
    'array-contains': (a, b) => Array.isArray(a) && a.includes(b),
  };
  function query(col, conds = [], order = null, max = Infinity, after = '') {
    return {
      _query: true,
      where: (f, op, v) => query(col, [...conds, [f, op, v]], order, max, after),
      orderBy: (f, dir = 'asc') => query(col, conds, [f, dir], max, after),
      limit: (n) => query(col, conds, order, n, after),
      startAfter: (v) => query(col, conds, order, max, v),
      select() { return this; },
      get: async () => {
        let ids = [...store.keys()].filter((k) => k.startsWith(`${col}/`)).map((k) => k.slice(col.length + 1)).filter((id) => !id.includes('/'));
        ids = ids.filter((id) => conds.every(([f, op, v]) => TESTS[op](getIn(store.get(`${col}/${id}`), f), v)));
        if (order?.[0] === '__name__') ids = ids.sort().filter((id) => id > after);
        else if (order) {
          const val = (id) => getIn(store.get(`${col}/${id}`), order[0]);
          ids = ids.filter((id) => val(id) !== undefined).sort((a, b) => (val(a) < val(b) ? -1 : 1) * (order[1] === 'desc' ? -1 : 1));
        }
        const docs = ids.slice(0, max).map((id) => snap(col, id));
        read(col, Math.max(1, docs.length));
        return { docs, size: docs.length, empty: !docs.length, forEach: (fn) => docs.forEach(fn) };
      },
    };
  }
  const getAll = async (...refs) => Promise.all(refs.filter((r) => r?._col).map((r) => r.get()));
  const writer = (ops) => {
    const w = {};
    for (const op of ['set', 'create', 'update', 'delete']) w[op] = (r, ...a) => { ops.push(() => doWrite[op](r._col, r.id, ...a)); return w; };
    return w;
  };
  /** Transactions l'une après l'autre : la vraie base verrouille les documents lus, deux demandes ne se croisent pas. */
  let queue = Promise.resolve();
  const transaction = async (fn) => {
    const ops = [];
    const out = await fn({ get: (r) => { if (ops.length) throw new Error('lecture après écriture dans une transaction'); return r.get(); }, getAll, ...writer(ops) });
    ops.forEach((run) => run());
    return out;
  };
  const db = {
    store, count, byCol,
    /** Remet les compteurs à zéro et rend ce qui a été compté depuis la dernière fois. */
    take() { const out = { ...count, byCol: { ...byCol } }; count.reads = count.writes = count.deletes = 0; for (const k of Object.keys(byCol)) delete byCol[k]; return out; },
    data: (path) => structuredClone(store.get(path)),
    collection: (col) => ({ ...query(col), doc: (id) => ref(col, id === undefined ? `auto${(autoId += 1)}` : String(id)) }),
    getAll,
    runTransaction(fn) {
      const run = queue.then(() => transaction(fn));
      queue = run.catch(() => {});
      return run;
    },
    batch() { const ops = []; return { ...writer(ops), commit: async () => { ops.forEach((run) => run()); } }; },
    async recursiveDelete(r) { for (const k of [...store.keys()]) if (k === r.path || k.startsWith(`${r.path}/`)) { count.deletes += 1; store.delete(k); } },
  };
  return db;
}
