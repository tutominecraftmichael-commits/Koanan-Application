/**
 * Étape 5a de l'accueil anti-burnout : la classe (et le pays, discret).
 * Seconde, Première A/C/D, Terminale A/C/D, Université (licence ENTD / SRIT, autre licence, BTS ou prépa).
 * La classe lue sur l'emploi du temps est proposée d'office.
 */
import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../../lib/curriculum/types';
import { COUNTRIES } from '../../../lib/country';

const LYCEE: Array<{ level: string; options: Array<{ id: CurriculumGradeLevel; label: string }> }> = [
  { level: 'Seconde', options: [{ id: 'seconde_a', label: 'A' }, { id: 'seconde_c', label: 'C' }] },
  { level: 'Première', options: [{ id: 'premiere_a1', label: 'A1' }, { id: 'premiere_a2', label: 'A2' }, { id: 'premiere_c', label: 'C' }, { id: 'premiere_d', label: 'D' }] },
  { level: 'Terminale', options: [{ id: 'terminale_a1', label: 'A1' }, { id: 'terminale_a2', label: 'A2' }, { id: 'terminale_c', label: 'C' }, { id: 'terminale_d', label: 'D' }] },
];

const UNIVERSITE: Array<{ id: CurriculumGradeLevel; label: string; hint: string }> = [
  { id: 'lmd_entd_l1', label: 'Licence 1 ENTD', hint: 'Économie numérique' },
  { id: 'lmd_srit_l1', label: 'Licence 1 SRIT', hint: 'Réseaux et télécoms' },
  { id: 'superieur_lmd', label: 'Autre licence', hint: 'Université ou grande école' },
  { id: 'superieur_bts', label: 'BTS ou prépa', hint: 'Brevet de technicien supérieur, classes prépa' },
];

const isUniversity = (g: CurriculumGradeLevel | null) => Boolean(g && UNIVERSITE.some((u) => u.id === g));

export const ClassStep: React.FC<{
  initialGrade: CurriculumGradeLevel | null;
  initialCountry: string;
  onBack: () => void;
  onDone: (grade: CurriculumGradeLevel, country: string) => void;
}> = ({ initialGrade, initialCountry, onBack, onDone }) => {
  const [grade, setGrade] = useState<CurriculumGradeLevel | null>(initialGrade);
  const [uni, setUni] = useState(isUniversity(initialGrade));
  const [country, setCountry] = useState(initialCountry);

  const chip = (selected: boolean) =>
    `flex h-12 min-w-[56px] flex-1 items-center justify-center rounded-xl border text-[15px] font-semibold transition-colors cursor-pointer ${
      selected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300'
    }`;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white">
      <div className="flex items-center px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-32 pt-3">
        <h1 className="m-0 text-[26px] font-semibold leading-tight text-[#0F172A]">Tu es en quelle classe ?</h1>
        <p className="m-0 mt-2 text-[15px] leading-snug text-[#64748B]">Pour te donner les bonnes matières et le programme de ta série.</p>

        <div className="kb-stagger mt-6 space-y-4">
          {LYCEE.map((row) => (
            <div key={row.level}>
              <p className="m-0 mb-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#64748B]">{row.level}</p>
              <div className="flex gap-2">
                {row.options.map((o) => (
                  <button key={o.id} type="button" aria-pressed={grade === o.id} aria-label={`${row.level} ${o.label}`} onClick={() => { setGrade(o.id); setUni(false); }} className={chip(grade === o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="m-0 mb-2 text-[13px] font-medium uppercase tracking-[0.08em] text-[#64748B]">Après le bac</p>
            <button
              type="button"
              aria-expanded={uni}
              onClick={() => { setUni(true); if (!isUniversity(grade)) setGrade(null); }}
              className={`${chip(uni)} w-full`}
            >
              Université
            </button>
            {uni && (
              <ul className="kb-stagger m-0 mt-2 list-none space-y-2 p-0">
                {UNIVERSITE.map((u) => (
                  <li key={u.id}>
                    <button
                      type="button"
                      aria-pressed={grade === u.id}
                      onClick={() => setGrade(u.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${grade === u.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold text-[#0F172A]">{u.label}</span>
                        <span className="block text-[13px] text-[#64748B]">{u.hint}</span>
                      </span>
                      {grade === u.id && <Check className="h-5 w-5 shrink-0 text-blue-600" strokeWidth={3} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <label className="mt-6 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <span className="text-[14px] text-[#64748B]">Pays</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="max-w-[60%] cursor-pointer appearance-none bg-transparent text-right text-[15px] font-semibold text-[#0F172A] outline-none"
          >
            {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        </label>
      </div>

      <div className="kb-dock fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-md">
          <button
            type="button"
            disabled={!grade}
            onClick={() => grade && onDone(grade, country)}
            className="h-14 w-full rounded-2xl bg-blue-600 text-[16px] font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-200 disabled:text-[#64748B] cursor-pointer disabled:cursor-default"
          >
            Voir ma semaine
          </button>
        </div>
      </div>
    </div>
  );
};
