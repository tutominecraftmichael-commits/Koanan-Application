import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { adminCourseRequests, type CourseRequest } from '../../services/courseRequest';

/** Console administrateur : cours demandés par les élèves dont le pays ou la filière n'est pas dans KONAN. */
const when = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });

export const CourseRequestsPanel: React.FC = () => {
  const [requests, setRequests] = useState<CourseRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const show = useCallback((r: Awaited<ReturnType<typeof adminCourseRequests>>) => {
    setLoading(false);
    setFailed(!r.ok);
    if (r.ok) setRequests(r.requests);
  }, []);
  const load = (deleteId?: string) => { setLoading(true); void adminCourseRequests(deleteId).then(show); };
  useEffect(() => { void adminCourseRequests().then(show); }, [show]);

  // Combien de demandes par pays : aide à choisir le prochain à préparer
  const byCountry = [...requests.reduce((m, r) => m.set(r.country, (m.get(r.country) || 0) + 1), new Map<string, number>())]
    .sort((a, b) => b[1] - a[1]);

  return (
    <section className="p-5 rounded-3xl bg-[#0D1527] border border-slate-800/80 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center"><BookOpen className="w-5 h-5" /></span>
          <div>
            <h2 className="text-sm sm:text-base font-black text-white">Cours demandés ({requests.length})</h2>
            <p className="text-[11px] text-slate-400">Élèves dont le pays ou la filière n’est pas encore dans KONAN.</p>
          </div>
        </div>
        <button onClick={() => load()} disabled={loading} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-1.5 disabled:opacity-50">
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Actualiser
        </button>
      </div>

      {failed && <p className="text-xs text-rose-300">Impossible de lire les demandes pour le moment.</p>}
      {!failed && !loading && requests.length === 0 && <p className="text-xs text-slate-400">Aucune demande pour l’instant.</p>}
      {byCountry.length > 0 && <p className="text-xs text-slate-300">{byCountry.map(([c, n]) => `${c} : ${n}`).join(' · ')}</p>}

      <ul className="space-y-2 max-h-[420px] overflow-y-auto">
        {requests.map((r) => (
          <li key={r.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <b className="text-white break-words min-w-0">{r.country} · {r.level}</b>
              <span className="shrink-0 text-slate-400">{when(r.createdAt)}</span>
            </div>
            <p className="break-words">{r.courses}</p>
            <div className="flex items-center justify-between gap-3">
              <span className="break-all">{r.contact || 'Pas de contact'}</span>
              <button onClick={() => { if (window.confirm('Effacer cette demande ?')) load(r.id); }} disabled={loading} className="shrink-0 underline text-slate-400 hover:text-rose-300 disabled:opacity-50">effacer</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
