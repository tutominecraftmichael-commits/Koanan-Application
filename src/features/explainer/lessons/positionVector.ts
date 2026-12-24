/**
 * Scénario : repérage dans l'espace, le vecteur-position (2nde C, leçon 1 « Le mouvement », mini-leçon 3).
 * Fil : Awa a oublié son ballon dans la cour → au téléphone, « près du drapeau, un peu à droite » : trop flou →
 * on garde le drapeau mais on mesure : origine O au pied du mât, deux axes, carreaux de 1 m, vecteurs i et j
 * (repère orthonormé) → 3 m à droite puis 4 m vers le haut : M(3 ; 4) → la flèche de O au ballon : vecteur-position
 * OM = 3 i + 4 j, en général x i + y j → la distance au mât : Pythagore (9 + 16 = 25), le mètre-ruban dit 5 m →
 * le ballon roule : x(t), y(t) → l'élève déplace le ballon → sur l'axe seul, x négatif, distance toujours positive →
 * le déplacement M₁M₂ → à retenir → relier.
 */
import type { ExplainerDef } from '../types';
import { CourtyardStage, type CourtyardState } from '../stages/CourtyardStage';

const repere: CourtyardState = { ball: [3, 4], origin: true, axes: true, units: true };

export const positionVectorExplainer: ExplainerDef<CourtyardState> = {
  id: 'seconde_c_physique_ch1_p3_vecteur_position',
  title: 'Le vecteur-position',
  question: 'Comment dire exactement où se trouve un objet ?',
  Stage: CourtyardStage,
  scenes: [
    {
      id: 'intro',
      text: 'Awa a oublié son ballon dans la cour du lycée. Elle appelle Yao pour qu’il aille le chercher. Mais comment lui dire **où** il est ?',
      state: { ball: [3, 4], focus: 'ball' },
      minMs: 5000,
    },
    {
      id: 'flou',
      text: '« À côté du drapeau… un peu à droite… non, plus loin ! » Yao tourne en rond : c’est beaucoup trop flou.',
      state: { ball: [3, 4], vague: true },
      minMs: 5500,
    },
    {
      id: 'origine',
      text: 'Garde l’idée du drapeau, mais **mesure**. On choisit un point fixe, le pied du mât : c’est l’**origine O** du repère.',
      state: { ball: [3, 4], origin: true, focus: 'origin' },
      minMs: 5000,
    },
    {
      id: 'axes',
      text: 'Depuis O, on trace deux axes **perpendiculaires** : l’axe des x vers la droite, l’axe des y vers le haut.',
      say: 'Depuis o, on trace deux axes perpendiculaires : l’axe des x vers la droite, l’axe des i grec vers le haut.',
      state: { ball: [3, 4], origin: true, axes: true },
      minMs: 5000,
    },
    {
      id: 'unites',
      text: 'Sur chaque axe, une petite flèche de **1 mètre** : **i** sur l’axe des x, **j** sur l’axe des y. Même longueur, perpendiculaires : le repère (O, i, j) est **orthonormé**.',
      say: 'Sur chaque axe, une petite flèche de un mètre : i sur l’axe des x, ji sur l’axe des i grec. Même longueur, perpendiculaires : le repère o, i, ji, est orthonormé.',
      state: { ...repere },
      minMs: 6000,
    },
    {
      id: 'chemin',
      text: 'Maintenant, c’est facile. Depuis O : **3 mètres** vers la droite, puis **4 mètres** vers le haut. Et voilà le ballon !',
      state: { ...repere, walk: true },
      minMs: 5500,
    },
    {
      id: 'coordonnees',
      text: 'Ces deux nombres, ce sont les **coordonnées** du ballon : x = 3 m et y = 4 m. On écrit **M(3 ; 4)**. Le ballon, c’est notre mobile **M**.',
      say: 'Ces deux nombres, ce sont les coordonnées du ballon : x égale trois mètres et i grec égale quatre mètres. On écrit aime, trois, quatre. Le ballon, c’est notre mobile aime.',
      state: { ...repere, coords: true },
      minMs: 6000,
    },
    {
      id: 'q-coord',
      text: 'Le ballon a roulé : il est maintenant **5 m** à droite de O, et **2 m** vers le haut. Quelles sont ses coordonnées ?',
      state: { ...repere, ball: [5, 2] },
      quiz: {
        kind: 'mcq',
        options: ['M(5 ; 2)', 'M(2 ; 5)', 'M(7 ; 0)', 'M(5 ; 0)'],
        answer: 0,
        explain: 'On donne toujours x en premier (vers la droite), puis y (vers le haut) : M(5 ; 2).',
        details: [
          'Les coordonnées s’écrivent toujours dans le même ordre : **d’abord x**, **puis y**, séparés par un point-virgule.',
          '5 m vers la droite : **x = 5 m**. 2 m vers le haut : **y = 2 m**. Donc **M(5 ; 2)**.',
          'Le piège : M(2 ; 5). Avec l’ordre inversé, c’est un autre point, 2 m à droite et 5 m vers le haut.',
        ],
      },
    },
    {
      id: 'vecteur',
      text: 'Maintenant, trace une flèche qui **part de O** et **arrive sur le ballon**. Cette flèche, c’est le **vecteur-position** du ballon : on le note OM.',
      say: 'Maintenant, trace une flèche qui part de o et arrive sur le ballon. Cette flèche, c’est le vecteur-position du ballon : on le note vecteur o aime.',
      state: { ...repere, vector: true },
      minMs: 6000,
    },
    {
      id: 'decompose',
      text: 'Cette flèche, on la construit avec nos petites flèches : 3 fois **i**, puis 4 fois **j**. Donc OM = 3 i + 4 j.',
      say: 'Cette flèche, on la construit avec nos petites flèches : trois fois i, puis quatre fois ji. Donc vecteur o aime égale trois fois i, plus quatre fois ji.',
      state: { ...repere, vector: true, decompose: true, card: 'om34' },
      minMs: 6000,
    },
    {
      id: 'formule-om',
      text: 'En général, pour un mobile M(x ; y) : **OM = x i + y j**. Les nombres devant i et j, ce sont tout simplement les coordonnées.',
      say: 'En général, pour un mobile aime de coordonnées x et i grec : vecteur o aime égale x fois i, plus i grec fois ji. Les nombres devant i et devant ji, ce sont tout simplement les coordonnées.',
      state: { ...repere, vector: true, card: 'om' },
      minMs: 6000,
    },
    {
      id: 'q-om',
      text: 'Un mobile est au point M(2 ; 6), en mètres. Complète :',
      state: { ...repere, ball: [2, 6], vector: true },
      quiz: {
        kind: 'fill',
        sentence: 'Son vecteur-position s’écrit OM = ___ .',
        bank: ['2 i + 6 j', '6 i + 2 j', '2 + 6', '8 i'],
        answer: 0,
        explain: 'Le nombre devant i est x = 2, le nombre devant j est y = 6 : OM = 2 i + 6 j.',
        details: [
          'La règle : **OM = x i + y j**. Le nombre devant **i** est l’abscisse x, le nombre devant **j** est l’ordonnée y.',
          'Ici x = 2 et y = 6, donc **OM = 2 i + 6 j**.',
          'Le piège : 6 i + 2 j, qui inverse x et y. Et « 2 + 6 » ou « 8 i » ne sont pas des vecteurs : on ne peut pas additionner un pas vers la droite et un pas vers le haut comme de simples nombres.',
        ],
      },
    },
    {
      id: 'distance',
      text: 'Dernière question de Yao : le ballon est à **quelle distance** du mât ? C’est la longueur de la flèche OM. On l’appelle la **norme** de OM.',
      say: 'Dernière question de Yao : le ballon est à quelle distance du mât ? C’est la longueur de la flèche o aime. On l’appelle la norme du vecteur o aime.',
      state: { ...repere, vector: true, focus: 'ball' },
      minMs: 6000,
    },
    {
      id: 'pythagore',
      text: 'Regarde : le chemin 3 m puis 4 m, et la flèche, forment un **triangle rectangle**. Pythagore ! 3² + 4² = 9 + 16 = 25 carreaux, et √25 = **5 m**.',
      say: 'Regarde : le chemin trois mètres puis quatre mètres, et la flèche, forment un triangle rectangle. Pythagore ! Trois au carré plus quatre au carré, ça fait neuf plus seize, vingt-cinq carreaux. Et racine de vingt-cinq, cinq mètres.',
      state: { ...repere, vector: true, pythagore: true, card: 'norm34' },
      minMs: 8000,
    },
    {
      id: 'ruban',
      text: 'Vérifions avec un mètre-ruban, du mât jusqu’au ballon : **5 mètres** pile ! Le calcul avait raison.',
      say: 'Vérifions avec un mètre-ruban, du mât jusqu’au ballon : cinq mètres pile ! Le calcul avait raison.',
      state: { ...repere, vector: true, tape: true },
      minMs: 5500,
    },
    {
      id: 'formule-norme',
      text: 'En général : **‖OM‖ = √(x² + y²)**, en mètres. C’est la distance entre le mobile et l’origine O.',
      say: 'En général : la norme de o aime égale racine de x carré plus i grec carré, en mètres. C’est la distance entre le mobile et l’origine o.',
      state: { ...repere, vector: true, card: 'norm' },
      minMs: 6000,
    },
    {
      id: 'roule',
      text: 'Et si le ballon roule ? M bouge, donc x et y changent à chaque instant t : on note **x(t)** et **y(t)**. La flèche OM suit le ballon.',
      say: 'Et si le ballon roule ? Le point aime bouge, donc x et i grec changent à chaque instant t : on note x de t et i grec de t. La flèche o aime suit le ballon.',
      state: { ...repere, roll: true, card: 'roll' },
      minMs: 7000,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Déplace le ballon avec les curseurs, et regarde ses coordonnées, sa flèche OM et sa distance changer.',
      say: 'À toi ! Déplace le ballon avec les curseurs, et regarde ses coordonnées, sa flèche o aime et sa distance changer.',
      state: { ...repere, card: 'live' },
      interactive: true,
    },
    {
      id: 'q-norme',
      text: 'Un ballon est au point M(6 ; 8), en mètres. À quelle distance de l’origine O se trouve-t-il ?',
      state: { ...repere, ball: null },
      quiz: {
        kind: 'mcq',
        options: ['10 m', '14 m', '48 m', '2 m'],
        answer: 0,
        explain: '‖OM‖ = √(6² + 8²) = √(36 + 64) = √100 = 10 m.',
        details: [
          'On utilise **‖OM‖ = √(x² + y²)** avec x = 6 et y = 8.',
          'Les carrés : 6² = **36** et 8² = **64**. On additionne : 36 + 64 = **100**.',
          'La racine : √100 = **10 m**.',
          'Le piège : 14 m, c’est 6 + 8. On ne marche pas 6 m puis 8 m : la flèche va tout droit, c’est plus court.',
        ],
      },
    },
    {
      id: 'axe-seul',
      text: 'Si le ballon reste sur l’axe des x, y = 0. Alors **OM = x i** tout court. Ici, x = 5 m : OM = 5 i, et le ballon est à 5 m de O.',
      say: 'Si le ballon reste sur l’axe des x, i grec égale zéro. Alors vecteur o aime égale x fois i, tout court. Ici, x égale cinq mètres : o aime égale cinq fois i, et le ballon est à cinq mètres du mât.',
      state: { ...repere, ball: [5, 0], vector: true, coords: true },
      minMs: 6500,
    },
    {
      id: 'negatif',
      text: 'Et s’il roule de l’autre côté du mât ? x devient **négatif** : M(−3 ; 0), OM = −3 i. Mais une distance, c’est toujours **positif** : le ballon est à 3 m de O.',
      say: 'Et s’il roule de l’autre côté du mât ? x devient négatif : le point aime, moins trois, zéro. o aime égale moins trois fois i. Mais une distance, c’est toujours positif : le ballon est à trois mètres du mât.',
      state: { ...repere, ball: [-3, 0], vector: true, coords: true },
      minMs: 7000,
    },
    {
      id: 'q-negatif',
      text: 'Vrai ou faux : si OM = −4 i, alors le mobile est à −4 m de l’origine O.',
      say: 'Vrai ou faux : si vecteur o aime égale moins quatre fois i, alors le mobile est à moins quatre mètres de l’origine o.',
      state: { ...repere, ball: [-4, 0], vector: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Le signe moins dit seulement que le mobile est du côté gauche de O. La distance, c’est la norme : ‖OM‖ = 4 m, toujours positive.',
        details: [
          'OM = −4 i veut dire : x = **−4 m** et y = 0. Le signe moins indique le **côté** : le mobile est à gauche de O.',
          'La distance à O, c’est la **norme** : ‖OM‖ = √((−4)² + 0²) = √16 = **4 m**.',
          'Une distance ne peut **jamais** être négative. Une coordonnée, si.',
        ],
      },
    },
    {
      id: 'deplacement',
      text: 'Dernier truc. Le ballon roule de **M₁(1 ; 1)** à **M₂(5 ; 4)**. La flèche de M₁ à M₂, c’est son **déplacement**.',
      say: 'Dernier truc. Le ballon roule de aime un, de coordonnées un et un, à aime deux, de coordonnées cinq et quatre. La flèche de aime un à aime deux, c’est son déplacement.',
      state: { ...repere, displacement: true },
      minMs: 6000,
    },
    {
      id: 'deplacement-calc',
      text: 'Ses coordonnées : on fait **arrivée moins départ**. (5 − 1 ; 4 − 1) = **(4 ; 3)** : 4 m vers la droite, 3 m vers le haut.',
      say: 'Ses coordonnées : on fait arrivée moins départ. Cinq moins un, et quatre moins un : quatre et trois. Quatre mètres vers la droite, trois mètres vers le haut.',
      state: { ...repere, displacement: true, card: 'disp' },
      minMs: 7000,
    },
    {
      id: 'q-deplacement',
      text: 'Un mobile passe de M₁(2 ; 1) à M₂(8 ; 9), en mètres. Quelles sont les coordonnées du vecteur déplacement M₁M₂ ?',
      say: 'Un mobile passe de aime un, de coordonnées deux et un, à aime deux, de coordonnées huit et neuf, en mètres. Quelles sont les coordonnées du vecteur déplacement aime un, aime deux ?',
      state: { ...repere, ball: null },
      quiz: {
        kind: 'mcq',
        options: ['(6 ; 8)', '(10 ; 10)', '(−6 ; −8)', '(8 ; 9)'],
        answer: 0,
        explain: 'Arrivée moins départ : (8 − 2 ; 9 − 1) = (6 ; 8).',
        details: [
          'Pour un déplacement, on fait toujours **arrivée moins départ** : (x₂ − x₁ ; y₂ − y₁).',
          'En x : 8 − 2 = **6**. En y : 9 − 1 = **8**. Donc M₁M₂ a pour coordonnées **(6 ; 8)**.',
          'Le piège : (−6 ; −8), c’est départ moins arrivée, la flèche à l’envers. Et (10 ; 10), c’est une addition.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons. Un repère (O, i, j). Une position M(x ; y). Le vecteur-position **OM = x i + y j**. Et la distance à O : **√(x² + y²)**.',
      say: 'Retenons. Un repère o, i, ji. Une position aime, de coordonnées x et i grec. Le vecteur-position o aime égale x fois i, plus i grec fois ji. Et la distance à o : racine de x carré plus i grec carré.',
      state: { ...repere, overlay: 'recap' },
      minMs: 8000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qu’il représente.',
      state: { ...repere, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['O', 'le point fixe d’où l’on mesure'],
          ['M(x ; y)', 'les coordonnées du mobile'],
          ['OM = x i + y j', 'le vecteur-position'],
          ['√(x² + y²)', 'la distance du mobile à O'],
        ],
        explain: 'O : l’origine fixe. M(x ; y) : les coordonnées. OM = x i + y j : le vecteur-position, de O vers M. √(x² + y²) : sa norme, la distance à O.',
        details: [
          '**O → le point fixe d’où l’on mesure** : l’origine du repère (ici, le pied du mât).',
          '**M(x ; y) → les coordonnées du mobile** : x d’abord, y ensuite, en mètres.',
          '**OM = x i + y j → le vecteur-position** : la flèche qui part de O et pointe vers M.',
          '**√(x² + y²) → la distance du mobile à O** : la norme de OM, toujours positive.',
        ],
      },
    },
  ],
};
