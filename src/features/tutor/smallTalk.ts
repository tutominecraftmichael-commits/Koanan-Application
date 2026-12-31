/**
 * « Bonjour », « merci », « au revoir » : KONE répond avec une phrase déjà prête (fondateur, 2026-12-31). Rien ne part à
 * l'IA et aucun message n'est décompté. Au moindre doute (un chiffre, un autre mot, un cours de langue) : null, et le
 * message part à l'IA comme d'habitude. Calcul pur (testé par scripts/testKone.ts).
 */
import type { TutorMessage } from '../../services/tutorApi';

const HELLO = 'bonjour|bjr|bonsoir|bsr|salut|slt|coucou|cc|hello|hey|hi|yo|rebonjour';
const HOW = 'comment ca va|comment vas tu|comment tu vas|tu vas bien|ca va bien|ca va|sa va|cava|cv';
const THANKS = '(?:(?:ok|okay|d accord|super|cool|genial|parfait) )?(?:merci|mrc)(?: (?:beaucoup|bien|infiniment|a toi|d avance|pour tout|pour ton aide|pour l explication|pour tes explications))?';
const BYE = 'au revoir|a demain|a plus tard|a plus|a bientot|a la prochaine|bye bye|bye|ciao|tchao|bonne nuit|bonne soiree|bonne journee';
const NAMES = 'kone|konan|mon ami|prof|professeur|madame|monsieur';
/** Le message entier doit être fait de ces mots-là. */
const ONLY = new RegExp(`^(?:(?:${HELLO}|${HOW}|${THANKS}|${BYE}|${NAMES}|et)(?: |$))+$`);
const has = (words: string, text: string) => new RegExp(`(?:^| )(?:${words})(?: |$)`).test(text);

/** Cours de langue, ou question de KONE sur ces mots (« Comment dit-on « bonjour » ? ») : « hello » peut être SA RÉPONSE. */
const LANGUAGE = /anglais|allemand|espagnol|english|deutsch|tradui|dit-on|politesse|salutation|[«"“][^»"”]{0,60}\b(?:bonjour|bonsoir|salut|hello|merci|thank|au revoir|goodbye)\b/i;

export interface SmallTalkContext { prenom?: string; matiere?: string; notion?: string; /** Dernier vrai message de KONE */ last?: TutorMessage }

export function smallTalkReply(raw: string, { prenom, matiere = '', notion = '', last }: SmallTalkContext = {}): string | null {
  if (raw.length > 80 || /[\d=+*/<>$^%]/.test(raw)) return null;
  const said = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  if (!said || !ONLY.test(said)) return null;
  if (LANGUAGE.test(`${matiere} ${notion} ${last?.notion || ''} ${last?.text || ''}`)) return null;

  const name = prenom ? ` ${prenom}` : '';
  // Une question de KONE attend sa réponse : on la rappelle, rien n'est perdu
  const waiting = !!last && last.etape !== 'conclusion' && (/\?/.test(last.text.slice(-400)) || !!last.choix?.length);

  if (has(BYE, said)) {
    const bye = has('bonne nuit', said) ? `Bonne nuit${name} ! Repose-toi bien.` : `À bientôt${name} !`;
    return last ? `${bye} Tu retrouveras notre discussion ici pendant 7 jours.` : bye;
  }
  if (has(THANKS, said)) {
    return waiting
      ? `Avec plaisir${name} ! Ma question t’attend plus haut : réponds-y quand tu veux.`
      : `Avec plaisir${name} ! Si autre chose te bloque, écris-moi.`;
  }
  const hello = has(HELLO, said);
  const how = has(HOW, said);
  // « Ça va » sans bonjour ni « ? » : c'est peut-être sa réponse à KONE ; un prénom seul ne veut rien dire
  if (!hello && !(how && raw.includes('?'))) return null;
  const word = has('bonsoir|bsr', said) ? 'Bonsoir' : has('bonjour|bjr|rebonjour', said) ? 'Bonjour' : 'Salut';
  const open = `${hello ? `${word}${name} !` : ''}${how ? ' Je vais bien, merci !' : ''}`.trim();
  if (waiting) return `${open} On reprend où on en était : ma question t’attend plus haut. Si autre chose te bloque, écris-moi.`;
  const topic = last?.notion || notion;
  return topic
    ? `${open} On travaille « ${topic} » ? Dis-moi ce qui te bloque : un mot, une étape, l’exemple…`
    : `${open} Dis-moi la matière et ce qui te bloque, et on commence.`;
}
