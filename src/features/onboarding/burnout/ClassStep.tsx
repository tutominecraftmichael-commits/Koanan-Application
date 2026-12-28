/**
 * Première page de l'accueil (fondateur, 2026-12-28 : « apprendre d'abord, le compte après ») : la classe (et le pays, discret).
 * Seconde, Première A/C/D, Terminale A/C/D, Université (seulement les filières qui ont des cours : ENTD et SRIT L1/L2 ;
 * pas d'« autre licence » ni de BTS : celui dont la filière ou le pays manque envoie une demande, onRequest).
 */
import React, { useState } from 'react';
import { Check, GraduationCap, Library, School, Sprout } from 'lucide-react';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY, type Tone } from './ui';
import type { CurriculumGradeLevel } from '../../../lib/curriculum/types';
import { AVAILABLE_COUNTRIES } from '../../../lib/country';

const LYCEE: Array<{ level: string; tone: Tone; icon: React.ElementType; options: Array<{ id: CurriculumGradeLevel; label: string }> }> = [
  { level: 'Seconde', tone: 'emerald', icon: Sprout, options: [{ id: 'seconde_a', label: 'A' }, { id: 'seconde_c', label: 'C' }] },
  { level: 'Première', tone: 'violet', icon: School, options: [{ id: 'premiere_a1', label: 'A1' }, { id: 'premiere_a2', label: 'A2' }, { id: 'premiere_c', label: 'C' }, { id: 'premiere_d', label: 'D' }] },
  { level: 'Terminale', tone: 'blue', icon: GraduationCap, options: [{ id: 'terminale_a1', label: 'A1' }, { id: 'terminale_a2', label: 'A2' }, { id: 'terminale_c', label: 'C' }, { id: 'terminale_d', label: 'D' }] },
];

const UNIVERSITE: Array<{ id: CurriculumGradeLevel; label: string; hint: string }> = [
  { id: 'lmd_entd_l1', label: 'Licence 1 ENTD', hint: 'Économie numérique' },
  { id: 'lmd_entd_l2', label: 'Licence 2 ENTD', hint: 'Économie numérique' },
  { id: 'lmd_srit_l1', label: 'Licence 1 SRIT', hint: 'Réseaux et télécoms' },
  { id: 'lmd_srit_l2', label: 'Licence 2 SRIT', hint: 'Réseaux et télécoms' },
];

const isUniversity = (g: CurriculumGradeLevel | null) => Boolean(g && UNIVERSITE.some((u) => u.id === g));

export const ClassStep: React.FC<{
  initialGrade: CurriculumGradeLevel | null;
  initialCountry: string;
  /** Élève qui a déjà un compte : page de connexion */
  onLogin: () => void;
  onDone: (grade: CurriculumGradeLevel, country: string) => void;
  /** Pays ou filière absents : « Demander mes cours » */
  onRequest: () => void;
}> = ({ initialGrade, initialCountry, onLogin, onDone, onRequest }) => {
  const [grade, setGrade] = useState<CurriculumGradeLevel | null>(initialGrade);
  const [uni, setUni] = useState(isUniversity(initialGrade));
  const [country, setCountry] = useState(initialCountry);

  const chip = (selected: boolean) =>
    `flex h-12 min-w-[56px] flex-1 items-center justify-center rounded-xl border-2 text-[15px] font-extrabold transition-colors cursor-pointer ${
      selected ? 'border-blue-600 bg-blue-600 text-white shadow-[0_3px_0_#1E40AF]' : 'border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_3px_0_#E2E8F0] hover:border-blue-300'
    }`;

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="flex items-center justify-end px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onLogin} className="h-10 rounded-xl px-3 text-[14px] font-semibold text-blue-600 hover:bg-blue-50 cursor-pointer">
          J’ai déjà un compte
        </button>
      </div>
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-32 pt-3">
        <h1 className="m-0 text-[27px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Tu es en quelle classe ?</h1>
        <p className="m-0 mt-2 text-[15px] leading-snug text-[#64748B]">On commence tout de suite par une vraie leçon de ta classe.</p>

        <div className="kb-stagger mt-6 space-y-4">
          {LYCEE.map((row) => (
            <div key={row.level} className={`p-3.5 ${KB_CARD}`}>
              <p className="m-0 mb-2.5 flex items-center gap-2.5 text-[15px] font-extrabold text-[#0F172A]"><IconTile tone={row.tone} icon={row.icon} size={32} />{row.level}</p>
              <div className="flex gap-2">
                {row.options.map((o) => (
                  <button key={o.id} type="button" aria-pressed={grade === o.id} aria-label={`${row.level} ${o.label}`} onClick={() => { setGrade(o.id); setUni(false); }} className={chip(grade === o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className={`p-3.5 ${KB_CARD}`}>
            <p className="m-0 mb-2.5 flex items-center gap-2.5 text-[15px] font-extrabold text-[#0F172A]"><IconTile tone="amber" icon={Library} size={32} />Après le bac</p>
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
                      className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors cursor-pointer ${grade === u.id ? 'border-blue-600 bg-blue-50' : 'border-[#E2E8F0] bg-white hover:border-blue-300'}`}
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

        <label className={`mt-4 flex items-center justify-between gap-3 px-4 py-3 ${KB_CARD}`}>
          <span className="text-[14px] text-[#64748B]">Pays</span>
          {AVAILABLE_COUNTRIES.length > 1 ? (
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="max-w-[60%] cursor-pointer appearance-none bg-transparent text-right text-[15px] font-semibold text-[#0F172A] outline-none"
            >
              {AVAILABLE_COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          ) : (
            <span className="text-[15px] font-semibold text-[#0F172A]">{AVAILABLE_COUNTRIES[0].name}</span>
          )}
        </label>
        {/* Dit dès la première page : un élève d'ailleurs ne doit pas faire tout le parcours pour rien */}
        <p className="m-0 mt-4 text-center text-[13.5px] leading-snug text-[#475569]">Les cours suivent le programme de Côte d’Ivoire.</p>
        <button type="button" onClick={onRequest} className="mx-auto min-h-11 rounded-xl px-3 text-[14.5px] font-semibold text-blue-600 hover:bg-blue-50 cursor-pointer">
          Mon pays ou ma filière n’est pas là
        </button>
        <footer className="mt-5 space-y-0.5 border-t border-slate-200 pt-3 text-center text-[11.5px] text-[#64748B]">
          <p className="m-0">KONAN - Anti-Burnout & Product Engineering d'Excellence</p>
          <p className="m-0 font-medium">Conçu et développé par Christ Michaël Boni</p>
        </footer>
      </div>

      <div className="kb-dock fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-md">
          <button
            type="button"
            disabled={!grade}
            onClick={() => grade && onDone(grade, country)}
            className={KB_PRIMARY}
          >
            Continuer
          </button>
        </div>
      </div>
    </div>
  );
};
