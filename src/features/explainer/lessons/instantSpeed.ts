/**
 * Scénario : la vitesse instantanée sur une chronophotographie (2nde C, leçon 1 « Le mouvement », mini-leçon 8).
 * Fil : l'aiguille du compteur du taxi bouge tout le temps : la vitesse à chaque instant, la vitesse instantanée ;
 * la moyenne, elle, résume tout le trajet → sur un enregistrement, pas de compteur : quelle vitesse en M₂ ? →
 * l'astuce : le point d'avant M₁ et le point d'après M₃, M₂ est au milieu ; durée 2τ → v₂ = M₁M₃ / 2τ, et en
 * général vᵢ = Mᵢ₋₁Mᵢ₊₁ / 2τ → pourquoi pas M₀M₆ (tout le trajet) ni M₂M₃ (seulement après) → le calcul : règle
 * 6,4 cm, conversions 0,064 m et 0,080 s, 0,80 m/s → l'échelle → la vitesse à chaque point : elle grandit,
 * mouvement accéléré → l'élève choisit le point → à retenir → relier.
 * Voix : les points sont écrits comme ils se prononcent (« aime un aime trois »), « vé deux », « tau ».
 */
import type { ExplainerDef } from '../types';
import { InstantStage, type InstantState } from '../stages/InstantStage';

const sheet: InstantState = { mode: 'photo', point: 2 };
const framed: InstantState = { ...sheet, bracket: 'frame', twoTau: true };

export const instantSpeedExplainer: ExplainerDef<InstantState> = {
  id: 'seconde_c_physique_ch1_p8_vitesse_instantanee',
  title: 'La vitesse instantanée',
  question: 'Quelle est la vitesse à un instant précis ?',
  Stage: InstantStage,
  scenes: [
    {
      id: 'compteur',
      text: 'Dans un taxi, regarde le compteur : l’aiguille bouge **tout le temps**. Il accélère, roule, freine…',
      state: { mode: 'speedo' },
      minMs: 8000,
    },
    {
      id: 'instant',
      text: 'À chaque instant, le compteur affiche la vitesse **de cet instant-là** : c’est la **vitesse instantanée**.',
      state: { mode: 'speedo' },
      minMs: 6000,
    },
    {
      id: 'moyenne',
      text: 'La vitesse moyenne, elle, résume **tout le trajet** en un seul nombre. Ce n’est pas la même chose.',
      state: { mode: 'speedo', card: 'avg' },
      minMs: 5500,
    },
    {
      id: 'photo',
      text: 'Voici l’enregistrement d’une balle, avec un point toutes les **τ = 40 ms**. Ici, pas de compteur. Comment trouver sa vitesse au point M₂ ?',
      say: 'Voici l’enregistrement d’une balle, avec un point toutes les quarante millisecondes. Ici, pas de compteur. Comment trouver sa vitesse au point aime deux ?',
      state: { ...sheet, card: 'question' },
      minMs: 7000,
    },
    {
      id: 'encadrer',
      text: 'L’astuce : on prend le point **juste avant**, M₁, et le point **juste après**, M₃.',
      say: 'L’astuce : on prend le point juste avant, aime un, et le point juste après, aime trois.',
      state: { ...sheet, bracket: 'frame' },
      minMs: 5500,
    },
    {
      id: 'milieu',
      text: 'La balle passe par M₂ au milieu de ce petit trajet. Sa vitesse moyenne entre M₁ et M₃ est donc très proche de sa vitesse **en M₂**.',
      say: 'La balle passe par aime deux au milieu de ce petit trajet. Sa vitesse moyenne entre aime un et aime trois est donc très proche de sa vitesse en aime deux.',
      state: { ...sheet, bracket: 'frame' },
      minMs: 7000,
    },
    {
      id: 'duree',
      text: 'Entre M₁ et M₃, il y a deux intervalles : la durée est **2τ**.',
      say: 'Entre aime un et aime trois, il y a deux intervalles : la durée est deux tau.',
      state: framed,
      minMs: 4500,
    },
    {
      id: 'formule',
      text: 'Distance divisée par durée : **v₂ = M₁M₃ / 2τ**.',
      say: 'Distance divisée par durée : vé deux égale aime un aime trois, divisé par deux tau.',
      state: { ...framed, card: 'v2' },
      minMs: 5500,
    },
    {
      id: 'general',
      text: 'Et pour n’importe quel point Mᵢ : la distance entre le point d’avant et le point d’après, divisée par 2τ.',
      say: 'Et pour n’importe quel point : la distance entre le point d’avant et le point d’après, divisée par deux tau.',
      state: { ...framed, card: 'vi' },
      minMs: 6000,
    },
    {
      id: 'q-formule',
      text: 'Sur une chronophotographie d’intervalle τ, quelle formule donne la vitesse instantanée au point M₄ ?',
      state: { ...framed, card: 'vi' },
      quiz: {
        kind: 'mcq',
        options: ['v₄ = M₄M₅ / τ', 'v₄ = M₃M₅ / 2τ', 'v₄ = M₃M₅ × 2τ', 'v₄ = M₀M₄ / 4τ'],
        answer: 1,
        explain: 'On encadre M₄ par le point d’avant (M₃) et le point d’après (M₅) : deux intervalles, donc v₄ = M₃M₅ / 2τ.',
        details: [
          'Le point **d’avant** M₄ est M₃, le point **d’après** est M₅.',
          'De M₃ à M₅, il y a **deux** intervalles : la durée est **2τ**.',
          'Donc **v₄ = M₃M₅ / 2τ**. Le piège M₀M₄ / 4τ : c’est une moyenne sur un trajet trop long, pas la vitesse en M₄.',
        ],
      },
    },
    {
      id: 'pas-trop-large',
      text: 'Pourquoi pas de M₀ à M₆ ? C’est **tout le trajet** : on obtiendrait la vitesse moyenne, pas celle en M₂.',
      say: 'Pourquoi pas de aime zéro à aime six ? C’est tout le trajet : on obtiendrait la vitesse moyenne, pas celle en aime deux.',
      state: { ...sheet, bracket: 'compare' },
      minMs: 6500,
    },
    {
      id: 'pas-apres',
      text: 'Et de M₂ à M₃ ? On ne regarde qu’**après** M₂. M₁ → M₃ encadre M₂ des deux côtés : c’est le plus juste.',
      say: 'Et de aime deux à aime trois ? On ne regarde qu’après aime deux. De aime un à aime trois, on encadre aime deux des deux côtés : c’est le plus juste.',
      state: { ...sheet, bracket: 'compare' },
      minMs: 7000,
    },
    {
      id: 'mesure',
      text: 'Passons au calcul. On mesure à la règle : **M₁M₃ = 6,4 cm**. L’enregistrement est à l’échelle 1 : c’est aussi la vraie distance.',
      say: 'Passons au calcul. On mesure à la règle : aime un aime trois, six virgule quatre centimètres. L’enregistrement est à l’échelle un : c’est aussi la vraie distance.',
      state: { ...framed, ruler: true },
      minMs: 7500,
    },
    {
      id: 'convertir',
      text: 'D’abord les unités SI : 6,4 cm = **0,064 m**. Et 2τ = 2 × 40 ms = 80 ms = **0,080 s**.',
      say: 'D’abord les unités du système international : six virgule quatre centimètres, c’est zéro virgule zéro soixante-quatre mètre. Et deux tau, deux fois quarante millisecondes, quatre-vingts millisecondes, soit zéro virgule zéro quatre-vingts seconde.',
      state: { ...framed, ruler: true, card: 'convert' },
      minMs: 8000,
    },
    {
      id: 'calcul',
      text: 'Puis on divise : v₂ = 0,064 / 0,080 = **0,80 m/s**.',
      say: 'Puis on divise : vé deux égale zéro virgule zéro soixante-quatre, divisé par zéro virgule zéro quatre-vingts : zéro virgule quatre-vingts mètre par seconde.',
      state: { ...framed, ruler: true, card: 'calc' },
      minMs: 6500,
    },
    {
      id: 'echelle',
      text: 'Attention à l’échelle ! Si la photo est réduite à l’échelle 1/2, 1 cm mesuré = **2 cm** en vrai : on multiplie d’abord par 2.',
      say: 'Attention à l’échelle ! Si la photo est réduite à l’échelle un demi, un centimètre mesuré, c’est deux centimètres en vrai : on multiplie d’abord par deux.',
      state: { ...framed, ruler: true, card: 'scale' },
      minMs: 7000,
    },
    {
      id: 'q-calcul',
      text: 'Sur un enregistrement à l’échelle 1, avec τ = 50 ms, on mesure M₂M₄ = 9,0 cm. Quelle est la vitesse instantanée au point M₃ ?',
      state: { ...framed, ruler: true },
      quiz: {
        kind: 'mcq',
        options: ['1,8 m/s', '90 m/s', '0,90 m/s', '0,45 m/s'],
        answer: 2,
        explain: 'v₃ = M₂M₄ / 2τ = 0,090 m / 0,100 s = 0,90 m/s.',
        details: [
          'Convertir : M₂M₄ = 9,0 cm = **0,090 m** ; 2τ = 2 × 50 ms = 100 ms = **0,100 s**.',
          'Diviser : v₃ = 0,090 / 0,100 = **0,90 m/s**.',
          'Les pièges : 1,8 m/s, c’est diviser par τ au lieu de 2τ ; 90 m/s, c’est garder des centimètres ; 0,45 m/s, c’est diviser par 4τ.',
        ],
      },
    },
    {
      id: 'chaque-point',
      text: 'On peut faire ce calcul à chaque point. Regarde : 0,70… 0,80… 0,90… La vitesse **grandit** : la balle accélère.',
      say: 'On peut faire ce calcul à chaque point. Regarde : zéro virgule soixante-dix, zéro virgule quatre-vingts, zéro virgule quatre-vingt-dix… La vitesse grandit : la balle accélère.',
      state: { ...sheet, values: true },
      minMs: 7000,
    },
    {
      id: 'q-vrai-faux',
      text: 'Vrai ou faux : pour trouver la vitesse instantanée au point M₃, on divise la distance M₂M₄ par τ.',
      state: { ...sheet, values: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. De M₂ à M₄, il y a deux intervalles : on divise par 2τ, pas par τ.',
        details: [
          'Compte les intervalles entre M₂ et M₄ : M₂ → M₃, puis M₃ → M₄. Il y en a **deux**.',
          'La durée est donc **2τ**, et **v₃ = M₂M₄ / 2τ**.',
          'Diviser par τ donnerait une vitesse **deux fois trop grande**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis un point, et regarde sa vitesse se calculer.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons. La vitesse instantanée, c’est la vitesse à un instant précis. En Mᵢ : vᵢ = Mᵢ₋₁Mᵢ₊₁ / 2τ, avec la distance en mètres et 2τ en secondes.',
      say: 'Retenons. La vitesse instantanée, c’est la vitesse à un instant précis. En un point : la distance entre le point d’avant et le point d’après, divisée par deux tau, avec la distance en mètres et deux tau en secondes.',
      state: { ...sheet, overlay: 'recap' },
      minMs: 10000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { ...sheet, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['v₂', 'M₁M₃ / 2τ'],
          ['la durée de M₁ à M₃', '2τ'],
          ['6,4 cm', '0,064 m'],
          ['40 ms', '0,040 s'],
        ],
        explain: 'v₂ = M₁M₃ / 2τ ; de M₁ à M₃, deux intervalles : 2τ ; 6,4 cm = 0,064 m ; 40 ms = 0,040 s.',
        details: [
          '**v₂ → M₁M₃ / 2τ** : le point d’avant et le point d’après.',
          '**La durée de M₁ à M₃ → 2τ** : deux intervalles.',
          '**6,4 cm → 0,064 m** : on divise par 100.',
          '**40 ms → 0,040 s** : on divise par 1 000.',
        ],
      },
    },
  ],
};
