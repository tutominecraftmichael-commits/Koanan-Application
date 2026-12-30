/**
 * FICHE D'ÉPREUVE (fondateur 2026-12-15) : le sujet présenté comme un vrai sujet imprimé.
 * - En-tête encadré : logo KONAN (cube) en haut à gauche, type d'épreuve et matière dans un cadre au centre,
 *   classe, durée et barème à droite ; puis le nom de l'élève, sa classe (ou filière) et la date.
 * - Consignes et règles encadrées, puis les exercices : titre souligné, points à droite, questions numérotées.
 * - Toujours une feuille blanche à police sérieuse, même en mode sombre ; elle s'imprime telle quelle.
 * - ExamTimerPill : le chrono en petite pastille, en haut de l'écran, tant que l'épreuve n'est pas rendue.
 */
import React, { useEffect, useState } from 'react';
import { Clock, FileCheck2 } from 'lucide-react';
import type { Sujet } from './ExamSujetView';
import { SujetText } from './sujetText';
import { SujetChart } from './SujetChart';
import './examPaper.css';

type Exercice = Sujet['exercices'][number];
type Table = NonNullable<Exercice['tableau']>;

export interface ExamPaperProps {
  sujet: Sujet;
  /** « Devoir blanc », « Interrogation », « Examen blanc ». */
  kindLabel: string;
  student: { name: string; classe: string; filiere?: string };
  dureeLabel: string;
  dateLabel: string;
  chapterTitles?: string[];
  /** Consignes et règles de l'épreuve (calculatrice, présentation…). */
  consignes: string[];
  /** Sujet face cachée tant que l'épreuve n'a pas commencé. */
  hidden?: boolean;
  /** Heures de début et de fin, affichées une fois l'épreuve commencée. */
  timeLabel?: string;
  sheetRef?: React.Ref<HTMLElement>;
}

const frPts = (n: number) => `${String(n).replace('.', ',')} pt${n > 1 ? 's' : ''}`;
const frPoints = (n: number) => `${String(n).replace('.', ',')} point${n > 1 ? 's' : ''}`;
/** « 2.a », « 2 b », « 3.1 » : sous-question, décalée comme sur les sujets officiels. */
const isSub = (numero: string) => /^\d+\s*[.\-)]?\s*([a-z]|\d+)\s*\)?$/i.test(String(numero).trim().replace(/^[A-Z]\.(?=\d)/, '').replace(/\.$/, ''));
/** « B.2.a » (question 2.a de la partie B, numéro interne) → « 2.a. » sur la feuille, comme les sujets officiels. */
const shown = (n: string) => String(n || '').replace(/^[A-Z]\.(?=\d)/, '');
const numLabel = (n: string) => `${shown(n).replace(/[.)\s]+$/, '')}.`;

const PaperTable: React.FC<{ table: Table }> = ({ table }) => {
  // Cellules courtes (valeurs, lettres) centrées ; phrases à gauche
  const short = (c: string) => String(c).length <= 12;
  return (
    <div className="kp-table-wrap">
      <table className="kp-table">
        <thead>
          <tr>{table.colonnes.map((c, i) => <th key={i}><SujetText text={c} /></th>)}</tr>
        </thead>
        <tbody>
          {table.lignes.map((row, r) => (
            <tr key={r}>
              {row.map((c, j) => <td key={j} className={short(c) ? 'kp-c' : ''}><SujetText text={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PaperLines: React.FC<{ text: string }> = ({ text }) => {
  const lines = (text || '').split('\n');
  let reference = '';
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  if (lines.length > 1 && /^\s*texte\b.*konan/i.test(lines[lines.length - 1])) reference = lines.pop()!.trim();
  let n = 0;
  return (
    <div>
      <div className="kp-lines">
        {lines.map((line, i) => {
          if (!line.trim()) return <div key={i} style={{ height: 10 }} aria-hidden />;
          n += 1;
          return (
            <div key={i} className="kp-line">
              <span className="kp-line-n">{n % 5 === 0 ? n : ''}</span>
              <span><SujetText text={line.trim()} /></span>
            </div>
          );
        })}
      </div>
      {reference && <p style={{ textAlign: 'right', fontStyle: 'italic', fontSize: 13, marginTop: 4 }}>{reference}</p>}
    </div>
  );
};

const PaperExercise: React.FC<{ e: Exercice }> = ({ e }) => {
  const contexte = e.contexte
    ? <div className="kp-block kp-context">{e.texteNumerote ? <PaperLines text={e.contexte} /> : <SujetText text={e.contexte} />}</div>
    : null;
  const documents = (e.documents || []).map((d, i) => (
    <div key={i} className="kp-block kp-doc">
      <p className="kp-doc-cap">{d.id}{d.titre ? <> : <i><SujetText text={d.titre} /></i></> : null}</p>
      {d.texte && <p><SujetText text={d.texte} /></p>}
      {d.tableau && d.graphique && <div style={{ margin: '6px 0' }}><SujetChart table={d.tableau} kind={d.graphique} title={d.titre} /></div>}
      {d.tableau && <PaperTable table={d.tableau} />}
    </div>
  ));
  const table = e.tableau && e.tableau.colonnes.length > 0 ? <div className="kp-block"><PaperTable table={e.tableau} /></div> : null;
  const donnees = e.donnees
    ? <p className="kp-block kp-donnees"><b>Données : </b><SujetText text={e.donnees.replace(/^\s*données\s*:\s*/i, '')} /></p>
    : null;
  const consigne = e.consigne ? <p className="kp-block kp-consigne"><SujetText text={e.consigne} /></p> : null;
  const questions = e.questions.length > 0 ? (
    <div className="kp-block">
      {e.questions.map((q, i) => /^partie\b/i.test(q.numero) ? (
        // « Partie B » : intertitre souligné, puis le texte d'introduction de la partie
        <div key={i} style={{ marginTop: 14 }}>
          <p style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}>{q.numero}</p>
          {q.texte && <p style={{ marginTop: 4 }}><SujetText text={q.texte} /></p>}
        </div>
      ) : (
        <div key={i} className={`kp-q ${isSub(q.numero) ? 'kp-sub' : ''}`}>
          <span className="kp-q-num">{numLabel(q.numero || String(i + 1))}</span>
          <span><SujetText text={q.texte} /></span>
          <span className="kp-q-pts">{q.points > 0 ? frPts(q.points) : ''}</span>
        </div>
      ))}
    </div>
  ) : null;
  return (
    <section className="kp-ex">
      <h2 className="kp-ex-title">
        <span>Exercice {e.numero}{e.auChoix ? ' (au choix)' : ''}</span>
        <span className="kp-pts">({frPoints(e.points)})</span>
      </h2>
      {/* Situation : texte, documents, tableau, données, puis consigne et questions (ordre des sujets officiels).
          Tests objectifs : consigne, documents, tableau, questions, puis données. */}
      {e.contexte
        ? <>{contexte}{documents}{table}{donnees}{consigne}{questions}</>
        : <>{consigne}{documents}{table}{questions}{donnees}</>}
    </section>
  );
};

/**
 * Filigrane : le nom de l'élève et la date, répétés en travers de la feuille. Une capture ou une photo du sujet
 * porte toujours le nom de celui qui l'a fait sortir (KONAN ne peut pas empêcher une photo prise avec un autre téléphone).
 */
function watermarkUrl(text: string): string {
  const safe = text.replace(/[<>&"']/g, ' ');
  // Motif étroit (≈ la largeur d'une feuille sur téléphone) : le nom se lit en entier à chaque ligne
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="170"><text x="150" y="90" text-anchor="middle" transform="rotate(-22 150 85)" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#0f172a" fill-opacity="0.08">${safe}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Sujet protégé (fondateur 2026-12-15 : pas d'impression, pas de copier-coller, pas d'envoi à un ami ou à une IA) :
 * texte non sélectionnable, pas de menu « Copier » (appui long, clic droit), raccourcis Ctrl+C / Ctrl+P / Ctrl+S
 * bloqués, rien à l'impression, et la feuille se floute dès que l'élève quitte KONAN (autre appli, autre fenêtre).
 */
function useSheetProtection(active: boolean) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!active) return;
    const block = (e: Event) => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'p', 's', 'a', 'u'].includes(e.key.toLowerCase())) e.preventDefault();
      if (e.key === 'PrintScreen') setAway(true);
    };
    const onHide = () => setAway(document.visibilityState === 'hidden');
    const onBlur = () => setAway(true);
    const onFocus = () => setAway(false);
    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    window.addEventListener('beforeprint', onBlur);
    return () => {
      document.removeEventListener('copy', block);
      document.removeEventListener('cut', block);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('beforeprint', onBlur);
    };
  }, [active]);
  return { away: active && away, back: () => setAway(false) };
}

export const ExamPaper: React.FC<ExamPaperProps> = ({
  sujet, kindLabel, student, dureeLabel, dateLabel, chapterTitles = [], consignes, hidden, timeLabel, sheetRef,
}) => {
  const total = sujet.exercices.reduce((s, e) => s + (e.auChoix ? 0 : e.points), 0) + sujet.exercices.filter((e) => e.auChoix).reduce((m, e) => Math.max(m, e.points), 0);
  const { away, back } = useSheetProtection(!hidden);
  const stop = (e: React.SyntheticEvent) => e.preventDefault();
  return (
    <div className="kp-wrap">
    <article
      ref={sheetRef}
      className={`kp-sheet kp-protected ${away ? 'kp-away' : ''}`}
      aria-label={`Sujet : ${kindLabel} de ${sujet.matiere}`}
      onCopy={stop}
      onCut={stop}
      onContextMenu={stop}
      onDragStart={stop}
      style={hidden ? undefined : { backgroundImage: watermarkUrl(`${student.name} · KONAN`), backgroundPosition: 'center top' }}
    >
      <header className="kp-head">
        <div className="kp-logo">
          <img src="/icons/konan-logo-devoir.webp" alt="" />
          <span>KONAN</span>
        </div>
        <div className="kp-center">
          <p className="kp-motto">Révise comme les meilleurs.</p>
          <p className="kp-kind">{kindLabel}</p>
          <p className="kp-epreuve">Épreuve de</p>
          {/* Le mot le plus long décide de la taille (« Histoire-Géographie » se coupe au trait d'union) */}
          {(() => {
            const longest = Math.max(...sujet.matiere.split(/[\s-]+/).map((w) => w.length));
            const size = longest > 13 ? 'kp-xlong' : longest > 8 ? 'kp-long' : '';
            return <div className={`kp-matiere ${size}`}>{sujet.matiere.replace(/-/g, '-​')}</div>;
          })()}
        </div>
        <div className="kp-meta">
          <p>Classe : <b>{student.classe}</b></p>
          <p>Durée : <b>{dureeLabel}</b></p>
          <p>Noté sur <b>{total || 20}</b></p>
        </div>
      </header>

      <div className="kp-student">
        <p>Nom et prénoms : <span className="kp-dots">{student.name}</span></p>
        <p>Date : {dateLabel}</p>
        {student.filiere && <p>Filière : <b>{student.filiere}</b></p>}
        {timeLabel && <p><b>{timeLabel}</b></p>}
      </div>

      <div className="kp-rules">
        {consignes.map((c, i) => <p key={i}>{c}</p>)}
      </div>

      {chapterTitles.length > 0 && (
        <p className="kp-chapters"><b>Chapitres :</b> {chapterTitles.join(' ; ')}</p>
      )}

      {hidden ? (
        <div className="kp-hidden">
          <p><b>Le sujet est prêt, face cachée.</b></p>
          <p>Prépare ta feuille de copie et ton stylo. Il s’affiche quand tu lances l’épreuve.</p>
        </div>
      ) : (
        <>
          {sujet.exercices.map((e) => <PaperExercise key={e.numero} e={e} />)}
          <p className="kp-end">FIN DU SUJET</p>
        </>
      )}
    </article>
    {/* Élève parti sur une autre appli ou fenêtre : le sujet reste flou tant qu'il n'est pas revenu */}
    {away && (
      <button type="button" className="kp-away-msg" onClick={back}>
        <b>Sujet masqué</b>
        <span>Ton sujet reste dans KONAN : il ne s’imprime pas et ne se copie pas. Touche ici pour le revoir.</span>
      </button>
    )}
    <p className="kp-print-msg">Ce sujet KONAN ne s’imprime pas.</p>
    </div>
  );
};

/**
 * « J'ai fini ! » : le sujet est prêt, l'épreuve est résumée, et l'élève ouvre la fiche.
 * Le chrono ne démarre qu'au bouton (comme au vrai devoir : on retourne la feuille au signal).
 */
export const SujetReady: React.FC<{
  kindLabel: string; matiere: string; exercices: number; dureeLabel: string; onStart: () => void; onLater?: () => void;
  /** Le sujet a été relu par un deuxième passage de l'IA (sinon on ne le dit pas). */
  relu?: boolean;
}> = ({ kindLabel, matiere, exercices, dureeLabel, onStart, onLater, relu = true }) => (
  <div className="mx-auto max-w-md px-4 py-10 text-center">
    <span aria-hidden="true" className="kb-mascot-in mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
      <FileCheck2 className="h-10 w-10" strokeWidth={2.2} />
    </span>
    <p className="mt-4 font-display text-[24px] font-black leading-tight text-slate-900 dark:text-white">J’ai fini ton sujet !</p>
    <p className="mt-1.5 text-[14.5px] leading-snug text-slate-600 dark:text-slate-300">
      {kindLabel} de {matiere} : {exercices} exercice{exercices > 1 ? 's' : ''}, noté sur 20.{relu ? ' Je l’ai relu et vérifié.' : ''}
    </p>
    <div className="mt-5 grid grid-cols-3 gap-2 text-center">
      {[
        { k: 'Durée', v: dureeLabel },
        { k: 'Exercices', v: String(exercices) },
        { k: 'Barème', v: '/ 20' },
      ].map((x) => (
        <div key={x.k} className="k-card py-2.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{x.k}</p>
          <p className="text-[17px] font-black text-slate-900 dark:text-white">{x.v}</p>
        </div>
      ))}
    </div>
    <p className="mt-4 text-[13px] leading-snug text-slate-500 dark:text-slate-400">
      Prépare ta feuille de copie et ton stylo. Le chrono démarre quand tu ouvres le sujet ; il reste affiché en haut de l’écran.
    </p>
    <button
      type="button"
      onClick={onStart}
      className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-4 text-[16px] font-black uppercase tracking-wide shadow-[0_4px_0_#1D4ED8] active:translate-y-1 cursor-pointer"
      style={{ color: '#FFFFFF' }}
    >
      <Clock className="h-5 w-5" /> Faire le devoir ({dureeLabel})
    </button>
    {onLater && (
      <button type="button" onClick={onLater} className="mt-2.5 w-full rounded-2xl py-2.5 text-[14px] font-bold text-slate-500 dark:text-slate-400 cursor-pointer">
        Plus tard (ton sujet est gardé)
      </button>
    )}
  </div>
);

/** « 1:42:05 » */
const fmt = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

/** Chrono en pastille, en haut à droite de l'écran : orange sous 5 min, rouge à la fin. */
export const ExamTimerPill: React.FC<{ remainingSec: number; onClick?: () => void; label?: string; inline?: boolean }> = ({ remainingSec, onClick, label, inline }) => {
  const over = remainingSec <= 0;
  const warn = !over && remainingSec <= 5 * 60;
  return (
    <button type="button" onClick={onClick} className={`kp-timer ${inline ? 'kp-inline' : ''} ${over ? 'kp-over' : warn ? 'kp-warn' : ''}`} aria-label={over ? 'Temps écoulé' : `Temps restant ${fmt(remainingSec)}`}>
      <Clock style={{ width: 15, height: 15 }} />
      {over ? 'Temps écoulé' : fmt(remainingSec)}
      {label && <small>{label}</small>}
    </button>
  );
};
