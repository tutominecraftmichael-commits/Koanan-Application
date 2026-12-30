import React from 'react';
import { MathRenderer, SmartKeyFormulaBox, VisualSchemaRenderer } from '../common/MathRenderer';
import type { PointFormula, PointVisualSchema, StepKind } from '../../lib/curriculum/types';
import { keepSignsInCourse } from './typography';
import './paper.css';

/** Un texte du cours : ponctuation jamais seule à la ligne. */
export const Prose: React.FC<{ text: string }> = ({ text }) => <MathRenderer text={keepSignsInCourse(text)} />;

export const PaperFormula: React.FC<{ formula: PointFormula }> = ({ formula }) => (
  <SmartKeyFormulaBox name={formula.name} formula={formula.formula} note={formula.note} className="mt-3" />
);

/** La feuille de cahier où le cours est écrit. `count` : le numéro de la page, en haut à droite (« 1/4 »). */
export const Paper: React.FC<{ children: React.ReactNode; className?: string; count?: string }> = ({ children, className = '', count }) => (
  <div className={`k-paper ${className}`}>
    {count && <p className="absolute right-4 top-4 text-[13px] font-black tabular-nums text-slate-500 dark:text-slate-400">{count}</p>}
    {children}
  </div>
);

/** Petit titre bleu en capitales, en haut de la feuille (il laisse la place du numéro de page). */
export const PaperLabel: React.FC<{ children: React.ReactNode; warning?: boolean }> = ({ children, warning = false }) => (
  <p className={`mb-1 pr-12 text-[12px] font-black uppercase leading-[18px] tracking-[0.07em] ${warning ? 'text-orange-700 dark:text-orange-300' : 'text-blue-700 dark:text-blue-300'}`}>{children}</p>
);

/** Un texte passé au surligneur jaune. */
export const Fluo: React.FC<{ children: React.ReactNode; warning?: boolean }> = ({ children, warning = false }) => (
  <span className={`k-fluo ${warning ? 'k-fluo-piege' : ''}`}>{children}</span>
);

const TAG: Record<StepKind, string> = { definition: 'Définition', propriete: 'À savoir', methode: 'Méthode', piege: 'Piège', exemple: 'Exemple' };

/** Titre surligné, avec la nature de l'idée au-dessus. */
export const PaperTitle: React.FC<{ kind?: StepKind; tag?: string; title: string }> = ({ kind, tag, title }) => (
  <div className="mb-3">
    {(tag || kind) && <PaperLabel warning={kind === 'piege'}>{tag || TAG[kind!]}</PaperLabel>}
    <h2 className="font-display text-[19px] font-black leading-[1.35] text-slate-900 dark:text-white flat:text-[17px]">
      <Fluo warning={kind === 'piege'}><Prose text={title} /></Fluo>
    </h2>
  </div>
);

/** Le texte du cours : lignes courtes, puces, mots définis en gras. */
export const PaperText: React.FC<{ text: string }> = ({ text }) => (
  <div className="space-y-2.5 text-[16px] leading-[1.6] text-slate-800 dark:text-slate-100 flat:text-[15px]">
    {text.split('\n').map((l) => l.trim()).filter(Boolean).map((line, i) => {
      if (!/^[-•]/.test(line)) return <p key={i}><Prose text={line} /></p>;
      const clean = line.replace(/^[-•]\s*/, '');
      const colon = clean.indexOf(':');
      // « terme : définition » : le terme en gras (jamais coupé au milieu d'une formule)
      const term = colon > 0 && colon < 55 && (clean.slice(0, colon).match(/\$/g) || []).length % 2 === 0 ? clean.slice(0, colon).trim() : '';
      return (
        <div key={i} className="flex items-start gap-2.5">
          <span aria-hidden="true" className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
          <p className="min-w-0">
            {term ? <><strong className="font-extrabold text-slate-900 dark:text-white"><Prose text={term} />&nbsp;:</strong> <Prose text={clean.slice(colon + 1).trim()} /></> : <Prose text={clean} />}
          </p>
        </div>
      );
    })}
  </div>
);

/** Formule, règle, conseil et figure d'une idée, sous son texte. */
export const PaperExtras: React.FC<{
  formula?: PointFormula; rule?: string; tip?: string; figure?: PointVisualSchema;
  /** Qui donne le conseil : « Mon conseil » quand KONAN parle (rendez-vous). */
  tipLabel?: string;
  /** Après la figure (expérience à manipuler). */
  children?: React.ReactNode;
}> = ({ formula, rule, tip, figure, tipLabel = 'Mon conseil', children }) => (
  <>
    {formula && <PaperFormula formula={formula} />}
    {figure && <VisualSchemaRenderer schema={figure} />}
    {children}
    {rule && (
      <div className="mt-3 rounded-xl border-l-4 border-amber-400 bg-amber-50 px-3.5 py-2.5 dark:bg-amber-400/10">
        <p className="text-[12px] font-black uppercase tracking-[0.06em] text-amber-800 dark:text-amber-300">À retenir</p>
        <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-slate-900 dark:text-white"><Prose text={rule} /></p>
      </div>
    )}
    {tip && <p className="mt-3 text-[14.5px] leading-snug text-slate-700 dark:text-slate-300"><strong className="font-extrabold">{tipLabel}&nbsp;:</strong> <Prose text={tip} /></p>}
  </>
);
