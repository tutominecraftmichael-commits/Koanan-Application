/**
 * Scénario : actions réparties, poussée d'Archimède, actions réciproques (2nde C, leçon 2 « Actions mécaniques ou
 * forces », mini-leçon 2).
 * Fil : la mangue attirée à distance, en chaque morceau → le poids P en G, P = m·g (300 g → 3,0 N) → le livre sur la
 * table, action répartie en surface → R⃗ → le caillou au dynamomètre : 1,1 N dans l'air, 0,7 N dans l'alcool → Pₐ =
 * P − P′ = 0,4 N → Pₐ = ρ·V·g, V = 50 cm³ → bois qui flotte, caillou qui coule → Awa et Koffi en rollers : forces
 * réciproques (même droite, même valeur, sens opposés, deux corps) → la fusée → deux forces perpendiculaires 3 N et
 * 4 N → 5 N → l'élève choisit le liquide et le volume → à retenir → relier.
 * Voix : « pé », « pé prime », « pé a », « ro », « vé », « gé », « ère », « effe de a sur bé ».
 */
import type { ExplainerDef } from '../types';
import { BuoyancyStage, type BuoyancyState } from '../stages/BuoyancyStage';

const pushForces: BuoyancyState = { mode: 'push', forces: true };

export const buoyancyExplainer: ExplainerDef<BuoyancyState> = {
  id: 'seconde_c_physique_ch2_p2_archimede_reciproques',
  title: 'Poids, poussée d’Archimède, actions réciproques',
  question: 'Pourquoi un caillou semble plus léger dans l’eau ?',
  Stage: BuoyancyStage,
  scenes: [
    {
      id: 'intro',
      text: 'Une mangue pend à sa branche. La Terre l’attire, sans même la toucher : c’est une force **à distance**.',
      state: { mode: 'weight' },
      minMs: 7000,
    },
    {
      id: 'volume',
      text: 'Et la Terre attire **chaque morceau** de la mangue : la force est **répartie dans tout son volume**.',
      state: { mode: 'weight' },
      minMs: 7000,
    },
    {
      id: 'poids',
      text: 'On la remplace par une seule force : le **poids P**, appliqué au centre de gravité G, vertical, vers le bas. P = m × g : pour 300 g, 3,0 N.',
      say: 'On la remplace par une seule force : le poids pé, appliqué au centre de gravité gé, vertical, vers le bas. Pé égale aime fois gé : pour trois cents grammes, trois newtons.',
      state: { mode: 'weight', one: true, card: 'p' },
      minMs: 11000,
    },
    {
      id: 'table',
      text: 'Le livre posé sur la table : la table le touche sur **toute une surface**. C’est une action **répartie en surface**.',
      state: { mode: 'table' },
      minMs: 7500,
    },
    {
      id: 'reaction',
      text: 'On la modélise par une seule force : la **réaction R** de la table, vers le haut. Elle équilibre le poids P du livre.',
      say: 'On la modélise par une seule force : la réaction ère de la table, vers le haut. Elle équilibre le poids pé du livre.',
      state: { mode: 'table', one: true, card: 'surface' },
      minMs: 8500,
    },
    {
      id: 'q-distance',
      text: 'Laquelle de ces forces agit à distance, répartie dans tout le volume du corps ?',
      state: { mode: 'weight', one: true },
      quiz: {
        kind: 'mcq',
        options: ['Le poids', 'La réaction d’une table', 'La tension d’un fil', 'La poussée d’une main'],
        answer: 0,
        explain: 'Le poids : la Terre attire chaque morceau du corps, sans le toucher. Les trois autres sont des actions de contact.',
        details: [
          'Une force **à distance** agit sans contact : c’est le cas du **poids**, l’attraction de la Terre.',
          'Elle est **répartie en volume** : chaque morceau de matière est attiré.',
          'La table, le fil et la main doivent **toucher** l’objet : ce sont des actions de contact.',
        ],
      },
    },
    {
      id: 'air',
      text: 'Au labo, un caillou pend à un dynamomètre. Dans l’air, il indique **1,1 N** : c’est son poids P.',
      say: 'Au labo, un caillou pend à un dynamomètre. Dans l’air, il indique un virgule un newton : c’est son poids pé.',
      state: { mode: 'archi', step: 'air' },
      minMs: 7500,
    },
    {
      id: 'plonge',
      text: 'On le plonge dans l’alcool… le dynamomètre descend à **0,7 N** ! Le caillou semble plus léger : c’est son **poids apparent P′**.',
      say: 'On le plonge dans l’alcool… le dynamomètre descend à zéro virgule sept newton ! Le caillou semble plus léger : c’est son poids apparent, pé prime.',
      state: { mode: 'archi', step: 'dip', card: 'drop' },
      minMs: 9500,
    },
    {
      id: 'poussee',
      text: 'Le liquide le pousse vers le haut : c’est la **poussée d’Archimède Pₐ**. Pₐ = P − P′ = 1,1 − 0,7 = **0,4 N**.',
      say: 'Le liquide le pousse vers le haut : c’est la poussée d’Archimède, pé a. Pé a égale pé moins pé prime : un virgule un moins zéro virgule sept, zéro virgule quatre newton.',
      state: { mode: 'archi', step: 'pa', card: 'pa' },
      minMs: 10500,
    },
    {
      id: 'volume-deplace',
      text: 'Cette poussée vaut le poids du liquide déplacé : **Pₐ = ρ × V × g**. Avec l’alcool (ρ = 800 kg/m³) : V = 0,4 ÷ (800 × 10) = **50 cm³**.',
      say: 'Cette poussée vaut le poids du liquide déplacé : pé a égale ro fois vé fois gé. Avec l’alcool, ro égale huit cents kilogrammes par mètre cube : vé égale zéro virgule quatre divisé par huit cents fois dix, cinquante centimètres cubes.',
      state: { mode: 'archi', step: 'volume', card: 'v' },
      minMs: 13000,
    },
    {
      id: 'q-pa',
      text: 'Un objet pèse 3,0 N dans l’air. Plongé dans l’eau, le dynamomètre indique 2,2 N. Quelle est la poussée d’Archimède ?',
      state: { mode: 'archi', step: 'pa' },
      quiz: {
        kind: 'mcq',
        options: ['0,8 N', '5,2 N', '2,2 N', '3,0 N'],
        answer: 0,
        explain: 'Pₐ = P − P′ = 3,0 − 2,2 = 0,8 N : c’est ce que le liquide « enlève » au poids.',
        details: [
          'Dans l’air, le dynamomètre donne le **poids P** = 3,0 N.',
          'Dans l’eau, il donne le **poids apparent P′** = 2,2 N.',
          'La différence est la poussée : **Pₐ = P − P′ = 0,8 N**. Le piège : additionner (5,2 N) ou prendre P′ (2,2 N).',
        ],
      },
    },
    {
      id: 'flotte',
      text: 'Le bois flotte, le caillou coule. Pour le bois, la **poussée gagne** sur le poids ; pour le caillou, c’est le **poids qui gagne**.',
      state: { mode: 'float', card: 'float' },
      minMs: 9000,
    },
    {
      id: 'q-flotte',
      text: 'Vrai ou faux : un objet entièrement plongé remonte et flotte si la poussée d’Archimède est plus grande que son poids.',
      state: { mode: 'float', card: 'float' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai. Si Pₐ est plus grande que P, la force vers le haut gagne : l’objet remonte jusqu’à flotter.',
        details: [
          'Sur l’objet plongé : le **poids P** tire vers le bas, la **poussée Pₐ** pousse vers le haut.',
          'Si **Pₐ > P**, c’est vers le haut que ça gagne : il **remonte** et flotte.',
          'Si **Pₐ < P**, il **coule**, comme le caillou.',
        ],
      },
    },
    {
      id: 'rollers',
      text: 'Awa et Koffi sont en rollers, face à face. Awa pousse Koffi… et **les deux** reculent !',
      state: { mode: 'push' },
      minMs: 7000,
    },
    {
      id: 'deux-forces',
      text: 'Awa pousse Koffi (force de A sur B) et, en même temps, Koffi pousse Awa (force de B sur A) : **même droite**, **même valeur**, **sens opposés**.',
      say: 'Awa pousse Koffi, force de a sur bé, et, en même temps, Koffi pousse Awa, force de bé sur a : même droite, même valeur, sens opposés.',
      state: { ...pushForces, card: 'equal' },
      minMs: 10500,
    },
    {
      id: 'principe',
      text: 'C’est le **principe des actions réciproques** : F(A/B) = − F(B/A). Attention : elles agissent sur **deux corps différents**, elles ne s’annulent pas.',
      say: 'C’est le principe des actions réciproques : effe de a sur bé égale moins effe de bé sur a. Attention : elles agissent sur deux corps différents, elles ne s’annulent pas.',
      state: { ...pushForces, card: 'equal' },
      minMs: 10000,
    },
    {
      id: 'fusee',
      text: 'Une fusée, dans l’espace sans air : elle pousse les gaz vers le bas, et les gaz la poussent vers le haut. Elle monte !',
      state: { mode: 'rocket', card: 'rocket' },
      minMs: 8500,
    },
    {
      id: 'q-sol',
      text: 'Un garçon de 60 kg est debout, immobile (g = 10 N/kg). Quelle force le sol exerce-t-il sur lui ?',
      state: pushForces,
      quiz: {
        kind: 'mcq',
        options: ['600 N vers le haut', '600 N vers le bas', 'Aucune, il est immobile', '60 N vers le haut'],
        answer: 0,
        explain: 'Il appuie sur le sol avec P = 60 × 10 = 600 N vers le bas ; le sol le repousse avec 600 N vers le haut.',
        details: [
          'Le garçon appuie sur le sol avec son poids : **P = m × g = 600 N**, vers le bas.',
          'Actions réciproques : le sol exerce sur lui une force de **même valeur**, **sens opposé** : **600 N vers le haut**.',
          'Les pièges : oublier g (60 N), ou se tromper de sens.',
        ],
      },
    },
    {
      id: 'somme',
      text: 'Dernière chose : deux forces sur un même point, F₁ = 3 N vers le haut et F₂ = 4 N vers la droite. Ensemble, que font-elles ?',
      say: 'Dernière chose : deux forces sur un même point, effe un égale trois newtons vers le haut, et effe deux égale quatre newtons vers la droite. Ensemble, que font-elles ?',
      state: { mode: 'sum' },
      minMs: 9000,
    },
    {
      id: 'pythagore',
      text: 'Leur somme est la diagonale du rectangle. Par Pythagore : F = √(3² + 4²) = √25 = **5 N**, et non 7 N !',
      say: 'Leur somme est la diagonale du rectangle. Par Pythagore : effe égale racine de trois au carré plus quatre au carré, racine de vingt-cinq : cinq newtons, et non sept !',
      state: { mode: 'sum', card: 'sum' },
      minMs: 9500,
    },
    {
      id: 'q-somme',
      text: 'Complète la phrase.',
      state: { mode: 'sum', card: 'sum' },
      quiz: {
        kind: 'fill',
        sentence: 'Deux forces perpendiculaires de 6 N et 8 N agissent sur un même point. Leur résultante vaut ___ N.',
        bank: ['10', '14', '2', '48'],
        answer: 0,
        explain: 'F = √(6² + 8²) = √(36 + 64) = √100 = 10 N.',
        details: [
          'Perpendiculaires : la résultante est la **diagonale du rectangle**, on utilise **Pythagore**.',
          'F = √(36 + 64) = √100 = **10 N**.',
          'Les pièges : 14 (on a additionné), 2 (soustrait), 48 (multiplié).',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis le liquide et le volume du caillou, et lis le dynamomètre.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : le poids agit à distance, en volume, P = m × g. La poussée d’Archimède pousse vers le haut : Pₐ = P − P′ = ρ × V × g. Et deux corps exercent l’un sur l’autre des forces opposées de même valeur.',
      say: 'Retenons : le poids agit à distance, en volume, pé égale aime fois gé. La poussée d’Archimède pousse vers le haut : pé a égale pé moins pé prime, égale ro fois vé fois gé. Et deux corps exercent l’un sur l’autre des forces opposées de même valeur.',
      state: { ...pushForces, overlay: 'recap' },
      minMs: 14000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque force à ce qui la décrit.',
      state: { ...pushForces, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Le poids', 'à distance, réparti dans le volume'],
          ['La réaction de la table', 'répartie sur une surface de contact'],
          ['Pₐ = P − P′', 'la poussée d’Archimède'],
          ['F(A/B) = − F(B/A)', 'les actions réciproques'],
        ],
        explain: 'Le poids agit à distance en volume ; la table agit sur une surface ; Pₐ = P − P′ est la poussée d’Archimède ; F(A/B) = − F(B/A), les actions réciproques.',
        details: [
          '**Le poids → à distance, en volume** : la Terre attire chaque morceau.',
          '**La réaction de la table → répartie en surface** : elle touche tout le dessous de l’objet.',
          '**Pₐ = P − P′ → la poussée d’Archimède** : ce que le liquide enlève au poids.',
          '**F(A/B) = − F(B/A) → les actions réciproques** : même valeur, sens opposés, deux corps.',
        ],
      },
    },
  ],
};
