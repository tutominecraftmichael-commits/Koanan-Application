/**
 * « Demander mes cours » (fondateur, 2026-12-28) : l'inscription ne montre que les pays et filières disponibles ;
 * celui qui ne trouve pas les siens indique son pays, sa classe et les cours qu'il veut, puis envoie.
 * Ouvert depuis la première page, l'étape « classe » et les Paramètres. Toujours en clair, comme l'accueil.
 */
import React, { useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { COUNTRIES, OTHER_COUNTRY, countryName } from '../../../lib/country';
import { sendCourseRequest } from '../../../services/courseRequest';
import { KB_BG, KB_CARD, KB_PRIMARY } from './ui';

const FIELD = 'mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[16px] text-[#0F172A] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none';
const LABEL = 'block text-[14.5px] font-bold text-[#0F172A]';

export const CourseRequestStep: React.FC<{ onBack: () => void; initialCountry?: string }> = ({ onBack, initialCountry = '' }) => {
  const [code, setCode] = useState(initialCountry);
  const [otherCountry, setOtherCountry] = useState('');
  const [level, setLevel] = useState('');
  const [courses, setCourses] = useState('');
  const [contact, setContact] = useState('');
  const [state, setState] = useState<'edit' | 'sending' | 'sent'>('edit');
  const [error, setError] = useState('');

  const country = code === OTHER_COUNTRY ? otherCountry.trim() : countryName(code);
  const ready = country.length >= 2 && level.trim().length >= 2 && courses.trim().length >= 2;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || state === 'sending') return;
    setError('');
    setState('sending');
    const r = await sendCourseRequest({ country, level: level.trim(), courses: courses.trim(), contact: contact.trim() });
    if ('message' in r) { setError(r.message); setState('edit'); return; }
    setState('sent');
    window.scrollTo(0, 0);
  };

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="flex items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>

      {state === 'sent' ? (
        <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-5 pb-10 text-center" role="status">
          <KonanMascot pose="wave" size={112} />
          <h1 className="m-0 mt-4 text-[27px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Demande envoyée</h1>
          <p className="m-0 mt-2 text-[15.5px] leading-relaxed text-[#475569]">
            {contact.trim()
              ? 'Merci ! On te contacte dès que tes cours sont prêts, ou si on a besoin de tes supports.'
              : 'Merci ! Reviens voir de temps en temps : ta filière apparaîtra à l’inscription quand ses cours seront prêts.'}
          </p>
          <button type="button" onClick={onBack} className={`${KB_PRIMARY} mt-8`}>Retour</button>
        </div>
      ) : (
        <form onSubmit={submit} className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
          <h1 className="m-0 text-[27px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Demande tes cours</h1>
          <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#475569]">
            Pour l’instant, les cours de KONAN suivent le programme de Côte d’Ivoire. Dis-nous ce que tu étudies : on prépare en premier les cours les plus demandés.
          </p>

          <div className={`mt-5 space-y-4 p-4 ${KB_CARD}`}>
            <label className={LABEL}>Ton pays
              <select value={code} onChange={(e) => setCode(e.target.value)} className={`${FIELD} h-12 cursor-pointer font-medium`}>
                <option value="" disabled>Choisis ton pays</option>
                {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
            </label>
            {code === OTHER_COUNTRY && (
              <label className={LABEL}>Lequel ?
                <input value={otherCountry} onChange={(e) => setOtherCountry(e.target.value)} maxLength={40} className={`${FIELD} h-12 font-medium`} />
              </label>
            )}
            <label className={LABEL}>Ta classe ou ta filière
              <input value={level} onChange={(e) => setLevel(e.target.value)} maxLength={80} placeholder="Exemple : Licence 1 Droit" className={`${FIELD} h-12 font-medium`} />
            </label>
            <label className={LABEL}>Les cours que tu veux
              <textarea value={courses} onChange={(e) => setCourses(e.target.value)} maxLength={300} rows={3} placeholder="Exemple : droit civil, droit constitutionnel" className={`${FIELD} resize-none py-3 font-medium leading-snug`} />
            </label>
            <label className={LABEL}>Ton WhatsApp ou ton e-mail <span className="font-medium text-[#64748B]">(facultatif)</span>
              <input value={contact} onChange={(e) => setContact(e.target.value)} maxLength={80} placeholder="+243…" className={`${FIELD} h-12 font-medium`} />
              <span className="mt-1.5 block text-[13px] font-medium leading-snug text-[#64748B]">Pour te prévenir quand tes cours sont prêts. Les autres élèves ne le voient pas.</span>
            </label>
          </div>

          {error && <p role="alert" className="m-0 mt-4 rounded-xl bg-red-50 px-3.5 py-3 text-[14px] leading-snug text-red-700">{error}</p>}

          <button type="submit" disabled={!ready || state === 'sending'} className={`${KB_PRIMARY} mt-5 inline-flex items-center justify-center gap-2`}>
            {state === 'sending' && <Loader2 className="h-5 w-5 animate-spin" />}
            {state === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
          </button>
        </form>
      )}
    </div>
  );
};
