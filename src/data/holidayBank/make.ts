import { VF, type HolidayBankItem } from './types';

/** Fabrique une question de la banque (Vrai/Faux reconnu tout seul). */
export function bankQ(id: string, chapterId: string, prompt: string, options: string[], correctAnswerIndex: number, explanation: string): HolidayBankItem {
  const isVF = options.length === 2 && options[0] === VF[0] && options[1] === VF[1];
  return { id: `hb_${id}`, chapterId, type: isVF ? 'true_false' : 'mcq', prompt, options, correctAnswerIndex, explanation };
}

/**
 * Même question pour plusieurs chapitres jumeaux (ex. barycentre de 1re C et de 1re D, chapitres différents) :
 * un identifiant par chapitre, suffixé _c / _d… dans l'ordre donné.
 */
export function bankQs(id: string, chapters: Record<string, string>, prompt: string, options: string[], correctAnswerIndex: number, explanation: string): HolidayBankItem[] {
  return Object.entries(chapters).map(([suffix, ch]) => bankQ(`${id}_${suffix}`, ch, prompt, options, correctAnswerIndex, explanation));
}

export { VF };
