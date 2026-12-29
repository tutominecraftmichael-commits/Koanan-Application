/**
 * Scénario : formation de la jonction PN, zone de charge d'espace et barrière de potentiel (LMD, SRIT L1, physique des
 * dispositifs électroniques, chapitre 3, mini-leçon 1).
 * Explication « ciblée » n° 27, la première du LMD (fondateur, 2026-12-28).
 * Fil : deux régions neutres → on ouvre la paroi : diffusion et recombinaison → la zone de charge d'espace → piège des
 * signes → le champ interne → l'équilibre → la barrière V0 → calcul → piège du voltmètre → les bandes et Fermi →
 * neutralité → champ en triangle → l'élève dose les deux régions → à retenir → relier.
 * Voix : P = « pé », N = « ène », V0 = « vé zéro », NA = « ène a », ND = « ène dé », xp = « ixe pé », xn = « ixe ène ».
 */
import type { ExplainerDef } from '../types';
import { JunctionStage, type JunctionState } from '../stages/JunctionStage';

export const junctionExplainer: ExplainerDef<JunctionState> = {
  id: 'lmd_srit_l1_pde_c3_p1_jonction',
  title: 'La jonction PN',
  question: 'Que se passe-t-il quand une région P touche une région N ?',
  Stage: JunctionStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici un cristal de silicium, dopé de deux façons. À gauche, la **région P** : beaucoup de **trous**. À droite, la **région N** : beaucoup d’**électrons** libres. Pour l’instant, imaginons une paroi entre les deux.',
      say: 'Voici un cristal de silicium, dopé de deux façons. À gauche, la région pé : beaucoup de trous. À droite, la région ène : beaucoup d’électrons libres. Pour l’instant, imaginons une paroi entre les deux.',
      state: { mode: 'xtal', run: 'wall', card: 'regions' },
      minMs: 11000,
    },
    {
      id: 'ions',
      text: 'Regarde bien les **carrés** : ce sont les atomes dopants, devenus des **ions fixes**. Chaque trou de P a son ion négatif, chaque électron de N a son ion positif. Les ronds bougent, les carrés **jamais**. Et chaque région, seule, est **neutre**.',
      say: 'Regarde bien les carrés : ce sont les atomes dopants, devenus des ions fixes. Chaque trou de la région pé a son ion négatif, chaque électron de la région ène a son ion positif. Les ronds bougent, les carrés jamais. Et chaque région, seule, est neutre.',
      state: { mode: 'xtal', run: 'wall', focus: 'ions', card: 'neutre' },
      minMs: 14000,
    },
    {
      id: 'q-neutre',
      text: 'Vrai ou faux : prise seule, avant tout contact, une région P est chargée positivement, car elle contient beaucoup de trous.',
      state: { mode: 'xtal', run: 'wall', focus: 'ions' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : chaque trou est compensé par un ion accepteur négatif. Beaucoup de trous, oui, mais autant d’ions négatifs : la région est neutre.',
        details: ['Un trou compte pour **+**.', 'Son ion accepteur compte pour **−**.', 'La somme fait **zéro** : région neutre.'],
      },
    },
    {
      id: 'diffusion',
      text: 'On ouvre la paroi. Les trous vont là où il y en a peu, de P vers N ; les électrons, de N vers P : c’est la **diffusion**. Près de la frontière, un électron rencontre un trou et tous les deux disparaissent : c’est la **recombinaison**.',
      say: 'On ouvre la paroi. Les trous vont là où il y en a peu, de pé vers ène ; les électrons, de ène vers pé : c’est la diffusion. Près de la frontière, un électron rencontre un trou et tous les deux disparaissent : c’est la recombinaison.',
      state: { mode: 'xtal', run: 'diffuse', card: 'diffusion' },
      minMs: 15000,
    },
    {
      id: 'zce',
      text: 'Au milieu, les porteurs mobiles sont partis. Il ne reste que les ions fixes, « découverts ». Cette zone vide de porteurs s’appelle la **zone de charge d’espace**, ou ZCE. On dit aussi zone de déplétion.',
      say: 'Au milieu, les porteurs mobiles sont partis. Il ne reste que les ions fixes, découverts. Cette zone vide de porteurs s’appelle la zone de charge d’espace. On dit aussi zone de déplétion.',
      state: { mode: 'xtal', run: 'done', focus: 'zce', card: 'zce' },
      minMs: 11000,
    },
    {
      id: 'q-charges',
      text: 'Dans la zone de charge d’espace d’une jonction PN, d’où vient la charge électrique ?',
      state: { mode: 'xtal', run: 'done', focus: 'zce' },
      quiz: {
        kind: 'mcq',
        options: ['Des trous qui s’y accumulent', 'Des électrons libres qui y tournent', 'Des ions fixes, restés sans leur porteur', 'D’aucune charge : elle est neutre en tout point'],
        answer: 2,
        explain: 'Les porteurs mobiles se sont recombinés. Les ions dopants, eux, ne peuvent pas bouger : ils restent, et leur charge n’est plus compensée.',
        details: ['Trous et électrons : **partis**.', 'Ions dopants : **fixes**, ils restent.', 'Leur charge n’est **plus compensée**.'],
      },
    },
    {
      id: 'piege-signes',
      text: 'Piège classique : on croit que le côté P est positif. Non ! Les trous sont partis, il reste les ions **accepteurs négatifs**. Donc, dans la zone, le côté P est **négatif** et le côté N est **positif**.',
      say: 'Piège classique : on croit que le côté pé est positif. Non ! Les trous sont partis, il reste les ions accepteurs négatifs. Donc, dans la zone, le côté pé est négatif et le côté ène est positif.',
      state: { mode: 'xtal', run: 'done', focus: 'signs', card: 'signes' },
      minMs: 12000,
    },
    {
      id: 'champ',
      text: 'Des charges plus d’un côté, moins de l’autre : cela crée un **champ électrique interne**. Il va des plus vers les moins, donc **de N vers P**. Il repousse les trous vers P et les électrons vers N : il **freine la diffusion**.',
      say: 'Des charges plus d’un côté, moins de l’autre : cela crée un champ électrique interne. Il va des plus vers les moins, donc de ène vers pé. Il repousse les trous vers pé et les électrons vers ène : il freine la diffusion.',
      state: { mode: 'xtal', run: 'done', focus: 'force', card: 'champ' },
      minMs: 13000,
    },
    {
      id: 'q-champ',
      text: 'Vrai ou faux : dans la zone de charge d’espace, le champ électrique interne pousse les électrons vers la région N.',
      state: { mode: 'xtal', run: 'done', focus: 'signs' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : le champ va de N vers P. Un électron, négatif, est poussé en sens inverse du champ : vers N. Il retourne donc d’où il vient.',
        details: ['Le champ va des **+** (côté N) vers les **−** (côté P).', 'Une charge négative part **contre** le champ.', 'L’électron est donc poussé vers **N**.'],
      },
    },
    {
      id: 'equilibre',
      text: 'Plus la zone grandit, plus le champ est fort. À un moment, il ramène autant de porteurs que la diffusion en envoie. Les deux courants **se compensent** : la zone ne grandit plus. C’est l’**équilibre**.',
      say: 'Plus la zone grandit, plus le champ est fort. À un moment, il ramène autant de porteurs que la diffusion en envoie. Les deux courants se compensent : la zone ne grandit plus. C’est l’équilibre.',
      state: { mode: 'xtal', run: 'diffuse', focus: 'equil', card: 'equilibre' },
      minMs: 14000,
    },
    {
      id: 'q-equilibre',
      text: 'Pourquoi la zone de charge d’espace s’arrête-t-elle de grandir ?',
      state: { mode: 'xtal', run: 'done', focus: 'zce' },
      quiz: {
        kind: 'mcq',
        options: ['Il n’y a plus aucun trou dans la région P', 'Le courant dû au champ interne compense celui de la diffusion', 'Les ions fixes se déplacent et bouchent la frontière', 'Le cristal est devenu un isolant'],
        answer: 1,
        explain: 'À l’équilibre, pour les trous comme pour les électrons, le courant de conduction dû au champ interne compense exactement le courant de diffusion.',
        details: ['La diffusion **agrandit** la zone.', 'Le champ **ramène** les porteurs.', 'Quand ils se valent : **équilibre**.'],
      },
    },
    {
      id: 'barriere',
      text: 'Traçons le potentiel. Il est **plus haut côté N** que côté P. Pour un trou, passer de P vers N, c’est grimper une côte : la plupart n’ont pas assez d’énergie et redescendent. La hauteur de cette côte est la **barrière de potentiel V₀**.',
      say: 'Traçons le potentiel. Il est plus haut côté ène que côté pé. Pour un trou, passer de pé vers ène, c’est grimper une côte : la plupart n’ont pas assez d’énergie et redescendent. La hauteur de cette côte est la barrière de potentiel, vé zéro.',
      state: { mode: 'barrier', card: 'barriere' },
      minMs: 14000,
    },
    {
      id: 'calcul',
      text: 'La barrière dépend des dopages NA et ND, et de la concentration intrinsèque ni du matériau. Prenons du silicium à 300 K, avec UT = 26 mV. Le rapport vaut 10¹², son logarithme 27,6. Donc **V₀ ≈ 0,72 V**.',
      say: 'La barrière dépend des dopages de chaque côté, et de la concentration intrinsèque du matériau. Prenons du silicium à trois cents kelvins, où la tension thermique vaut vingt-six millivolts. Le rapport vaut dix puissance douze, son logarithme vingt-sept virgule six. Donc la barrière vaut environ zéro virgule soixante-douze volt.',
      state: { mode: 'calc', card: 'calcul' },
      minMs: 17000,
    },
    {
      id: 'q-calcul',
      text: 'Pour une autre jonction, UT = 26 mV et ln(NA × ND / ni²) = 25.',
      state: { mode: 'barrier' },
      quiz: {
        kind: 'fill',
        sentence: 'Sa barrière de potentiel vaut environ ___.',
        bank: ['0,65 V', '0,96 V', '6,5 V', '25 V'],
        answer: 0,
        explain: 'V₀ = UT × ln(NA × ND / ni²) = 0,026 × 25 = 0,65 V. On n’oublie pas de passer les millivolts en volts.',
        details: ['26 mV = **0,026 V**.', 'On multiplie : 0,026 × 25.', 'V₀ = **0,65 V**.'],
      },
    },
    {
      id: 'piege-voltmetre',
      text: 'Piège : peut-on mesurer V₀ en branchant un voltmètre aux bornes ? Non, il lit **zéro** ! Aux contacts entre le métal et le silicium naissent d’autres potentiels, qui compensent exactement V₀.',
      say: 'Piège : peut-on mesurer cette barrière en branchant un voltmètre aux bornes ? Non, il lit zéro ! Aux contacts entre le métal et le silicium naissent d’autres potentiels, qui la compensent exactement.',
      state: { mode: 'volt', card: 'voltmetre' },
      minMs: 11000,
    },
    {
      id: 'bandes',
      text: 'Même histoire, vue en énergie. Avant le contact, le niveau de Fermi est bas dans P et haut dans N. À l’équilibre, il doit être **le même partout**. Alors les bandes se courbent : celles de P montent de **q × V₀** par rapport à celles de N.',
      say: 'Même histoire, vue en énergie. Avant le contact, le niveau de Fermi est bas dans la région pé et haut dans la région ène. À l’équilibre, il doit être le même partout. Alors les bandes se courbent : celles de la région pé montent, par rapport à celles de la région ène, d’une hauteur ku fois vé zéro.',
      state: { mode: 'bands', bands: 'join', card: 'fermi' },
      minMs: 16000,
    },
    {
      id: 'q-bandes',
      text: 'À l’équilibre d’une jonction PN, que peut-on dire du niveau de Fermi ?',
      state: { mode: 'bands', bands: 'before' },
      quiz: {
        kind: 'mcq',
        options: ['Il reste plus haut côté N', 'Il est plus haut côté P', 'Il disparaît dans la zone de charge d’espace', 'Il est horizontal, le même d’un bout à l’autre'],
        answer: 3,
        explain: 'Sans courant, le niveau de Fermi est constant dans tout le cristal. Ce sont les bandes qui se décalent pour cela, d’une hauteur q × V₀.',
        details: ['Équilibre : **aucun courant**.', 'Donc le niveau de Fermi est **constant**.', 'Ce sont les **bandes** qui se courbent.'],
      },
    },
    {
      id: 'neutralite',
      text: 'Chaque recombinaison découvre un ion moins **et** un ion plus : les deux charges sont égales. Ici, P est quatre fois plus dopée que N : il lui suffit d’une épaisseur quatre fois plus petite. On écrit **NA × xp = ND × xn**.',
      say: 'Chaque recombinaison découvre un ion moins et un ion plus : les deux charges sont égales. Ici, la région pé est quatre fois plus dopée que la région ène : il lui suffit d’une épaisseur quatre fois plus petite. On écrit : ène a fois ixe pé, égale ène dé fois ixe ène.',
      state: { mode: 'profile', na: 4, nd: 1, card: 'neutralite' },
      minMs: 14000,
    },
    {
      id: 'q-extension',
      text: 'Une jonction PN a NA = 5 × ND. On connaît xp, son extension côté P.',
      state: { mode: 'profile', na: 3, nd: 3 },
      quiz: {
        kind: 'fill',
        sentence: 'L’extension côté N vaut xn = ___.',
        bank: ['xp / 5', 'xp', '5 × xp', '25 × xp'],
        answer: 2,
        explain: 'La neutralité donne NA × xp = ND × xn. Avec NA = 5 × ND, on trouve xn = 5 × xp : la zone s’étend du côté le moins dopé.',
        details: ['On écrit **NA × xp = ND × xn**.', 'On remplace NA par 5 × ND, puis on simplifie par ND.', 'Il reste **xn = 5 × xp**.'],
      },
    },
    {
      id: 'triangle',
      text: 'Et le champ ? Nul aux bords de la zone, il est **maximal à la jonction** : son profil est un triangle. L’aire de ce triangle, c’est V₀. Avec W la largeur totale de la zone : **Emax = 2 × V₀ / W**.',
      say: 'Et le champ ? Nul aux bords de la zone, il est maximal à la jonction : son profil est un triangle. L’aire de ce triangle, c’est la barrière. Le champ maximal vaut donc deux fois la barrière, divisé par la largeur totale de la zone.',
      state: { mode: 'profile', na: 3, nd: 3, showE: true, card: 'triangle' },
      minMs: 13000,
    },
    {
      id: 'q-emax',
      text: 'Une jonction à l’équilibre a V₀ = 0,70 V et une zone de largeur W = 5 × 10⁻⁵ cm. Son champ maximal vaut :',
      state: { mode: 'profile', na: 3, nd: 3, showE: true },
      quiz: {
        kind: 'mcq',
        options: ['1,4 × 10⁴ V/cm', '2,8 × 10⁴ V/cm', '3,5 × 10⁴ V/cm', '2,8 × 10⁵ V/cm'],
        answer: 1,
        explain: 'Emax = 2 × V₀ / W = 1,40 / (5 × 10⁻⁵) = 2,8 × 10⁴ V/cm. Oublier le 2 donne la moitié : l’aire d’un triangle, c’est base × hauteur / 2.',
        details: ['Aire du triangle : W × Emax / 2 = **V₀**.', 'Donc Emax = **2 × V₀ / W**.', '1,40 / 0,00005 = **28 000 V/cm**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Change les dopages NA et ND, et regarde la zone. Fais-la s’étendre surtout du **côté N**, puis surtout du **côté P**. Surveille les deux rectangles de charge : leurs aires restent égales.',
      say: 'À toi ! Change les dopages des deux régions, et regarde la zone. Fais-la s’étendre surtout du côté ène, puis surtout du côté pé. Surveille les deux rectangles de charge : leurs aires restent égales.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'On veut que la zone de charge d’espace d’une jonction PN s’étende presque entièrement dans la région N. Il faut :',
      state: { mode: 'profile', na: 3, nd: 3 },
      quiz: {
        kind: 'mcq',
        options: ['Doper beaucoup plus la région P que la région N', 'Doper beaucoup plus la région N que la région P', 'Doper les deux régions exactement pareil', 'Retirer tous les dopants de la région P'],
        answer: 0,
        explain: 'La zone s’étend du côté le moins dopé. Pour la mettre dans N, on dope fortement P : c’est la jonction « P⁺N ».',
        details: ['La zone va du côté le **moins** dopé.', 'On veut la mettre dans **N** : N peu dopée.', 'Donc **P fortement dopée**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : en diffusant, les porteurs découvrent des ions fixes, **négatifs côté P**, **positifs côté N**. Le champ interne, de N vers P, bloque la diffusion : c’est la barrière V₀. Et la zone s’étend du côté le moins dopé.',
      say: 'Retenons : en diffusant, les porteurs découvrent des ions fixes, négatifs côté pé, positifs côté ène. Le champ interne, de ène vers pé, bloque la diffusion : c’est la barrière de potentiel. Et la zone s’étend du côté le moins dopé.',
      state: { mode: 'xtal', run: 'done', overlay: 'recap' },
      minMs: 14000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément de la jonction à ce qui lui correspond.',
      state: { mode: 'xtal', run: 'done', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Zone, côté P', 'Ions fixes négatifs'],
          ['Zone, côté N', 'Ions fixes positifs'],
          ['Champ interne', 'Ramène les porteurs chez eux'],
          ['Côté le moins dopé', 'La zone s’y étend le plus'],
        ],
        explain: 'Les porteurs partis, il reste les ions : accepteurs négatifs côté P, donneurs positifs côté N. Le champ qu’ils créent ramène les porteurs et arrête la diffusion. À charge égale, le côté le moins dopé doit fournir une plus grande épaisseur.',
        details: ['Côté P : ions **négatifs**.', 'Côté N : ions **positifs**.', 'Champ interne : il **freine** la diffusion.', 'La zone s’étend du côté le **moins dopé**.'],
      },
    },
  ],
};
