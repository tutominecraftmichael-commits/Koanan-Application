/**
 * Scénario : le vecteur-vitesse (2nde C, leçon 1 « Le mouvement », mini-leçon 9).
 * Fil : trois voitures à 15 m/s au carrefour, l'une à droite, l'autre à gauche, la troisième vers le haut : le nombre
 * seul ne dit pas où va le mobile → une flèche, le vecteur-vitesse, 4 caractéristiques → construction en M₂ sur la
 * chronophotographie d'une balle lancée : origine M₂, direction = tangente (parallèle à M₁M₃), sens du mouvement,
 * norme = la valeur → tracé à l'échelle : 1 cm ↔ 0,5 m/s, v₂ = 2,5 m/s → 5,0 cm → tous les vecteurs : toujours
 * tangents, plus courts au sommet → l'élève choisit le point → à retenir → relier.
 * Voix : « vé deux », « aime deux », « aime un aime trois ».
 */
import type { ExplainerDef } from '../types';
import { VelocityStage, type VelocityState } from '../stages/VelocityStage';

const built: VelocityState = { mode: 'curve', step: 'norm' };

export const velocityVectorExplainer: ExplainerDef<VelocityState> = {
  id: 'seconde_c_physique_ch1_p9_vecteur_vitesse',
  title: 'Le vecteur-vitesse',
  question: 'La vitesse, est-ce seulement un nombre ?',
  Stage: VelocityStage,
  scenes: [
    {
      id: 'intro',
      text: 'Au carrefour, deux voitures roulent à **15 m/s**. Même vitesse ? Le nombre est le même… mais l’une va à droite, l’autre à gauche !',
      say: 'Au carrefour, deux voitures roulent à quinze mètres par seconde. Même vitesse ? Le nombre est le même… mais l’une va à droite, l’autre à gauche !',
      state: { mode: 'cross', cars: ['a', 'b'], card: 'question' },
      minMs: 7000,
    },
    {
      id: 'troisieme',
      text: 'Et une troisième monte vers le haut, elle aussi à 15 m/s. Le nombre seul ne dit pas **où va** le mobile.',
      say: 'Et une troisième monte vers le haut, elle aussi à quinze mètres par seconde. Le nombre seul ne dit pas où va le mobile.',
      state: { mode: 'cross', cars: ['a', 'b', 'c'] },
      minMs: 6000,
    },
    {
      id: 'fleche',
      text: 'Pour tout dire d’un coup, on dessine une **flèche** : c’est le **vecteur-vitesse**. Même longueur pour les trois, mais pas la même direction, ni le même sens.',
      state: { mode: 'cross', cars: ['a', 'b', 'c'], arrows: true },
      minMs: 7000,
    },
    {
      id: 'direction-sens',
      text: 'Attention aux mots : la voiture jaune et la bleue ont la **même direction** (la même route), mais des **sens opposés**.',
      state: { mode: 'cross', cars: ['a', 'b', 'c'], arrows: true },
      minMs: 6500,
    },
    {
      id: 'balle',
      text: 'Construisons un vecteur-vitesse. Voici la chronophotographie d’une balle lancée : elle monte, puis redescend.',
      state: { mode: 'curve', step: 'none', card: 'four' },
      minMs: 5000,
    },
    {
      id: 'origine',
      text: 'On le veut au point M₂. Caractéristique **1** : son **origine**, c’est le point M₂ lui-même.',
      say: 'On le veut au point aime deux. Caractéristique un : son origine, c’est le point aime deux lui-même.',
      state: { mode: 'curve', step: 'origin' },
      minMs: 5500,
    },
    {
      id: 'corde',
      text: 'Caractéristique **2** : sa **direction**. On trace d’abord la droite qui relie le point d’avant et le point d’après : M₁M₃.',
      say: 'Caractéristique deux : sa direction. On trace d’abord la droite qui relie le point d’avant et le point d’après : aime un aime trois.',
      state: { mode: 'curve', step: 'chord' },
      minMs: 6500,
    },
    {
      id: 'tangente',
      text: 'Puis on la fait passer par M₂, parallèle à M₁M₃ : c’est la **tangente** à la trajectoire. Elle frôle la courbe en M₂.',
      say: 'Puis on la fait passer par aime deux, parallèle à aime un aime trois : c’est la tangente à la trajectoire. Elle frôle la courbe en aime deux.',
      state: { mode: 'curve', step: 'tangent' },
      minMs: 6500,
    },
    {
      id: 'sens',
      text: 'Caractéristique **3** : son **sens**. La balle va de M₁ vers M₃ : la flèche pointe **vers l’avant**, dans le sens du mouvement.',
      say: 'Caractéristique trois : son sens. La balle va de aime un vers aime trois : la flèche pointe vers l’avant, dans le sens du mouvement.',
      state: { mode: 'curve', step: 'sense' },
      minMs: 6500,
    },
    {
      id: 'norme',
      text: 'Caractéristique **4** : sa **norme**, la valeur v₂ en m/s. Elle donne la **longueur** de la flèche.',
      say: 'Caractéristique quatre : sa norme, la valeur vé deux en mètres par seconde. Elle donne la longueur de la flèche.',
      state: built,
      minMs: 5500,
    },
    {
      id: 'q-direction',
      text: 'Sur une trajectoire courbe, quelle est la direction du vecteur-vitesse d’un mobile au point M₅ ?',
      state: built,
      quiz: {
        kind: 'mcq',
        options: ['La droite qui va de M₀ à M₅', 'La tangente à la trajectoire en M₅', 'La verticale passant par M₅', 'La droite qui va de M₅ au centre de la courbe'],
        answer: 1,
        explain: 'Le vecteur-vitesse est toujours tangent à la trajectoire : en M₅, on le trace parallèle à la droite M₄M₆.',
        details: [
          'La direction du vecteur-vitesse, c’est toujours la **tangente** à la trajectoire au point considéré.',
          'En pratique, en M₅, on la trace **parallèle à M₄M₆** (le point d’avant et le point d’après).',
          'Le piège : « vers le centre de la courbe ». Une flèche vers le centre serait perpendiculaire au mouvement, pas dans le sens où la balle avance.',
        ],
      },
    },
    {
      id: 'echelle',
      text: 'Comment choisir la longueur ? Avec une **échelle**. Ici : **1 cm** sur la feuille représente **0,5 m/s**.',
      say: 'Comment choisir la longueur ? Avec une échelle. Ici : un centimètre sur la feuille représente zéro virgule cinq mètre par seconde.',
      state: { mode: 'scale', card: 'scale' },
      minMs: 6000,
    },
    {
      id: 'longueur',
      text: 'On a trouvé v₂ = 2,5 m/s. Longueur de la flèche : L = 2,5 ÷ 0,5 = **5,0 cm**.',
      say: 'On a trouvé vé deux égale deux virgule cinq mètres par seconde. Longueur de la flèche : deux virgule cinq divisé par zéro virgule cinq, cinq centimètres.',
      state: { mode: 'scale', grow: true, card: 'length' },
      minMs: 7000,
    },
    {
      id: 'tracer',
      text: 'On trace donc une flèche de **5,0 cm** depuis M₂, et on écrit **v₂** avec une petite flèche au-dessus : c’est un vecteur.',
      say: 'On trace donc une flèche de cinq centimètres depuis aime deux, et on écrit vé deux avec une petite flèche au-dessus : c’est un vecteur.',
      state: { mode: 'scale', grow: true, card: 'draw' },
      minMs: 6000,
    },
    {
      id: 'q-echelle',
      text: 'L’échelle des vitesses est 1 cm ↔ 2 m/s. Un mobile a une vitesse de 7 m/s. Quelle longueur doit avoir la flèche de son vecteur-vitesse ?',
      state: { mode: 'scale', grow: true },
      quiz: {
        kind: 'mcq',
        options: ['14 cm', '9 cm', '3,5 cm', '0,29 cm'],
        answer: 2,
        explain: 'Chaque centimètre vaut 2 m/s : L = 7 ÷ 2 = 3,5 cm.',
        details: [
          'L’échelle dit : **1 cm pour 2 m/s**. Pour savoir combien de centimètres, on divise la valeur par 2.',
          'L = 7 ÷ 2 = **3,5 cm**. Vérifie : 3,5 cm × 2 m/s par cm = 7 m/s.',
          'Les pièges : 14 cm, c’est 7 × 2 (on a multiplié) ; 0,29 cm, c’est 2 ÷ 7 (on a divisé à l’envers).',
        ],
      },
    },
    {
      id: 'tous',
      text: 'Traçons le vecteur à chaque point : toujours **tangent**, toujours **vers l’avant**. Il raccourcit en montant (la balle ralentit), puis s’allonge en descendant.',
      state: { mode: 'curve', all: true },
      minMs: 7500,
    },
    {
      id: 'q-centre',
      text: 'Vrai ou faux : sur une trajectoire courbe, le vecteur-vitesse pointe vers l’intérieur de la courbe.',
      state: { mode: 'curve', all: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Le vecteur-vitesse est tangent à la trajectoire et orienté dans le sens du mouvement : il « suit » la courbe, il ne pointe pas vers l’intérieur.',
        details: [
          'Le vecteur-vitesse est toujours **tangent** à la trajectoire : il frôle la courbe au point considéré.',
          'Il pointe **dans le sens du mouvement**, là où le mobile va.',
          'Une flèche vers l’intérieur ne serait pas tangente : ce n’est pas un vecteur-vitesse.',
        ],
      },
    },
    {
      id: 'q-mot',
      text: 'Complète la phrase.',
      state: { mode: 'curve', all: true },
      quiz: {
        kind: 'fill',
        sentence: 'Le vecteur-vitesse d’un mobile est toujours ___ à sa trajectoire, et orienté dans le sens du mouvement.',
        bank: ['tangent', 'perpendiculaire', 'opposé', 'extérieur'],
        answer: 0,
        explain: 'Le vecteur-vitesse est toujours tangent à la trajectoire.',
        details: [
          'Sa direction est la **tangente** à la trajectoire au point considéré.',
          '« Perpendiculaire » ferait un angle droit avec la trajectoire : la flèche ne suivrait plus le mouvement.',
          '« Opposé » contredit la fin de la phrase : la flèche va **dans** le sens du mouvement.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis un point de la trajectoire, et regarde son vecteur-vitesse.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons les 4 caractéristiques du vecteur-vitesse en Mᵢ : origine Mᵢ, direction la tangente, sens du mouvement, norme la valeur en m/s, tracée à l’échelle.',
      say: 'Retenons les quatre caractéristiques du vecteur-vitesse en un point : son origine, le point lui-même ; sa direction, la tangente ; son sens, celui du mouvement ; sa norme, la valeur en mètres par seconde, tracée à l’échelle.',
      state: { ...built, overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque caractéristique du vecteur-vitesse en Mᵢ à ce qu’elle est.',
      state: { ...built, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['l’origine', 'le point Mᵢ'],
          ['la direction', 'la tangente à la trajectoire'],
          ['le sens', 'celui du mouvement'],
          ['la norme', 'la valeur v en m/s'],
        ],
        explain: 'Origine : le point Mᵢ ; direction : la tangente ; sens : celui du mouvement ; norme : la valeur de la vitesse.',
        details: [
          '**L’origine → le point Mᵢ** : la flèche part de la position du mobile.',
          '**La direction → la tangente à la trajectoire** : parallèle à Mᵢ₋₁Mᵢ₊₁.',
          '**Le sens → celui du mouvement** : vers l’avant.',
          '**La norme → la valeur v en m/s** : elle donne la longueur, avec l’échelle.',
        ],
      },
    },
  ],
};
