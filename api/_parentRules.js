/**
 * « La Positivité » — encouragement parental par lien léger (fondateur, étape 3, 2026-12-15) : règles PURES,
 * utilisées par la page parent, l'appli de l'élève ET le serveur.
 *
 * Le parent n'écrit jamais de texte libre : il choisit qui il est (Maman, Papa, Famille) et une intention ;
 * KONAN envoie une phrase toute faite, bienveillante. Rien ne peut donc blesser l'élève ni servir de messagerie.
 */

export const PARENT_ROLES = ['Maman', 'Papa', 'Famille'];

/** Intentions et phrases (la première de chaque liste est celle du cahier des charges). */
export const PARENT_INTENTS = [
  {
    id: 'soutenir',
    emoji: '😉',
    label: 'Soutenir dans la difficulté',
    messages: [
      'Ne perds pas espoir, ça fait partie du processus 😉',
      'Les jours difficiles passent. On croit en toi, ne lâche rien 😉',
      'Une mauvaise journée ne dit rien de ce que tu vaux. On est avec toi 😉',
    ],
  },
  {
    id: 'feliciter',
    emoji: '🔥',
    label: 'Féliciter les efforts',
    messages: [
      'Bravo pour ta régularité aujourd’hui, tes efforts vont payer 🔥',
      'On voit tout le travail que tu fournis. Continue, c’est comme ça qu’on réussit 🔥',
      'Chaque leçon compte. On est fiers de ta persévérance 🔥',
    ],
  },
  {
    id: 'force',
    emoji: '💪',
    label: 'Donner de la force',
    messages: [
      'Continue comme ça, on est fiers de ton sérieux 💪',
      'Tu as tout ce qu’il faut pour y arriver. Courage 💪',
      'Prends soin de toi et avance à ton rythme, on est derrière toi 💪',
    ],
  },
];

/** Deux heures entre deux encouragements envoyés par le même lien. */
export const PARENT_SEND_COOLDOWN_MS = 2 * 60 * 60 * 1000;
export const PARENT_MAX_ENCOURAGEMENTS = 30;

/** Phrase générée pour une intention (variante bornée). null si l'intention n'existe pas. */
export function parentMessage(intentId, variant = 0) {
  const intent = PARENT_INTENTS.find((i) => i.id === intentId);
  if (!intent) return null;
  const n = intent.messages.length;
  const v = Number.isInteger(variant) ? ((variant % n) + n) % n : 0;
  return intent.messages[v];
}

/** « Maman t'encourage », « Papa t'encourage », « Ta famille t'encourage ». */
export function senderLine(role) {
  return role === 'Maman' ? 'Maman t’encourage' : role === 'Papa' ? 'Papa t’encourage' : 'Ta famille t’encourage';
}

/** Lien partageable : jeton long et aléatoire (base64url, 24 caractères). */
export const isParentToken = (t) => typeof t === 'string' && /^[A-Za-z0-9_-]{20,40}$/.test(t);
