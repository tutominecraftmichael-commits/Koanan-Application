/**
 * Texte d'un sujet de devoir : formules rendues (matières scientifiques), texte simple (matières littéraires),
 * retours à la ligne gardés, pas de fausses fractions. Partagé par l'écran du devoir et la fiche d'épreuve.
 */
import React, { useContext } from 'react';
import { MathRenderer } from '../../components/common/MathRenderer';

/**
 * Une barre oblique ENTRE DEUX MOTS (« trajectoire / constante ») n'est pas une fraction : on l'écrit
 * « trajectoire ; constante » hors des formules $…$, sinon l'affichage la dessinerait en fraction empilée.
 * Les vraies fractions (dans les formules, ou entre nombres et unités courtes comme km/h) ne sont pas touchées.
 */
function noWordFractions(text: string): string {
  return (text || '')
    .split(/(\$[^$]*\$)/g)
    .map((seg, i) => (i % 2 === 1 ? seg : seg.replace(/(\p{L}{3,})\s*\/\s*(\p{L}{3,})/gu, '$1 ; $2')))
    .join('');
}

/** Vrai pour le Français et l'Histoire-Géo : texte simple, sans moteur de formules (qui pourrait abîmer la prose). */
export const PlainTextContext = React.createContext(false);

/** Matières littéraires : si l'IA glisse un peu de LaTeX (« $1\text{ cm}$ »), on l'écrit en clair (« 1 cm »). */
function plainText(text: string): string {
  return (text || '').replace(/\$([^$]*)\$/g, (_, inner: string) =>
    inner
      .replace(/\\(?:text|mathrm|textrm)\{([^}]*)\}/g, '$1')
      .replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
      .replace(/\\times/g, '×')
      .replace(/\\%/g, '%')
      .replace(/\\[,;!: ]/g, ' ')
      .replace(/[{}\\]/g, '')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

/**
 * Morceaux à écrire tels quels, jamais transformés par l'afficheur de formules des cours :
 * « Document 1a », « Documents 1a et 1b » (avant : « 1a » devenait une formule, affichée « 1𝑇 ») et les unités
 * « mmol/L », « g/L », « km/h », « m/s » (avant : dessinées en fraction empilée).
 */
// + le verbe « a » après un nombre (« la solution x = -3 a été oubliée » : avant, « -3 a » devenait « -3𝑎 »)
const PROTECTED_PLAIN = /(\bDocuments?\s+\d+\s*[a-z]?(?:\s*(?:,|et|à)\s*\d+\s*[a-z]?)*(?![\p{L}\d])|\b[mµkcd]?(?:mol|g|L|m|s|V|A|W|J|N|Pa|h)\s*\/\s*[mµkcd]?(?:L|m|s|h|min|kg|g|mol|m²|m³)(?![\p{L}\d])|(?<=\d)\s+a(?=\s+\p{L}{2,}))/gu;

/** Découpe un texte en morceaux « à écrire tels quels » et « à confier à l'afficheur de formules » (les $…$ ne sont jamais coupés). */
function splitProtected(text: string): { plain: boolean; text: string }[] {
  const maths: string[] = [];
  const masked = text.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, (m) => `\u0000${maths.push(m) - 1}\u0000`);
  return masked
    .split(PROTECTED_PLAIN)
    .map((part, i) => ({ plain: i % 2 === 1, text: part.replace(/\u0000(\d+)\u0000/g, (_, k: string) => maths[Number(k)]) }))
    .filter((p) => p.text);
}

/** Texte du sujet : formules rendues (matières scientifiques), retours à la ligne gardés, pas de fausses fractions. */
export const SujetText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const plain = useContext(PlainTextContext);
  return (
    <span className={`whitespace-pre-line ${className}`}>
      {plain
        ? plainText(text)
        : splitProtected(text || '').map((p, i) => (p.plain ? <span key={i}>{p.text}</span> : <MathRenderer key={i} text={noWordFractions(p.text)} />))}
    </span>
  );
};
