/**
 * Scénario : les interférences lumineuses, les deux trous d'Young (Tle C/D, leçon 16 « Modèle ondulatoire de la
 * lumière », mini-leçon 3). Explication « ciblée » n° 8 (fondateur, 2026-12-26).
 * Fil : le montage → la lumière de S arrive aux trous → un seul trou : une tache (diffraction) → deux trous : des
 * franges → condition (même nature, même fréquence) → S₁ et S₂ synchrones → sans diffraction, pas de recouvrement →
 * la diffraction fait se recouvrir les ondes → en phase / en opposition → les franges alternées → piège : deux
 * lampes → lumière + lumière = obscurité : la lumière est une onde → l'élève manipule → à retenir → relier.
 * Voix : « esse » (S), « esse un », « esse deux » (S₁, S₂) ; le nom « Young » n'est pas lu.
 */
import type { ExplainerDef } from '../types';
import { YoungStage, type YoungState } from '../stages/YoungStage';

export const youngExplainer: ExplainerDef<YoungState> = {
  id: 'terminale_c_physique_l16_p03_young',
  title: 'Deux trous, des franges : les interférences',
  question: 'Lumière plus lumière peut-elle donner du noir ?',
  Stage: YoungStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici une expérience célèbre, vue de dessus. Une source de lumière **S** éclaire une plaque percée de **deux petits trous** très proches, **S₁** et **S₂**. Derrière, un **écran**. À droite, on voit l’écran **de face**.',
      say: 'Voici une expérience célèbre, vue de dessus. Une source de lumière, esse, éclaire une plaque percée de deux petits trous très proches, esse un et esse deux. Derrière, un écran. À droite, on voit l’écran de face.',
      state: { mode: 'banc', names: true },
      minMs: 13000,
    },
    {
      id: 'source',
      text: 'La lumière est une **onde** : ses crêtes partent de S, comme des ronds dans l’eau, et arrivent en même temps sur les deux trous.',
      say: 'La lumière est une onde : ses crêtes partent de esse, comme des ronds dans l’eau, et arrivent en même temps sur les deux trous.',
      state: { mode: 'banc', waves: 'source', card: 'source' },
      minMs: 10000,
    },
    {
      id: 'un-trou',
      text: 'On **bouche S₂**. La lumière passe par S₁ et repart **dans toutes les directions** : c’est la **diffraction**. Sur l’écran : une large **tache** de lumière, sans franges.',
      say: 'On bouche esse deux. La lumière passe par esse un et repart dans toutes les directions : c’est la diffraction. Sur l’écran : une large tache de lumière, sans franges.',
      state: { mode: 'banc', s2: false, card: 'diffraction' },
      minMs: 13000,
    },
    {
      id: 'deux-trous',
      text: 'On **ouvre aussi S₂**. Surprise : l’écran se couvre de **franges**, brillantes et **sombres**, alternées ! Des endroits sont devenus **noirs**, alors qu’on a ajouté de la lumière.',
      say: 'On ouvre aussi esse deux. Surprise : l’écran se couvre de franges, brillantes et sombres, alternées ! Des endroits sont devenus noirs, alors qu’on a ajouté de la lumière.',
      state: { mode: 'banc', card: 'deux' },
      minMs: 13000,
    },
    {
      id: 'q-condition',
      text: 'Il y a interférence lorsque se superposent deux ondes :',
      state: { mode: 'banc' },
      quiz: {
        kind: 'mcq',
        options: ['De fréquences très différentes', 'De même nature et de fréquence identique', 'L’une sonore et l’autre lumineuse', 'Se déplaçant en sens inverse à des instants différents'],
        answer: 1,
        explain: 'Pour interférer, deux ondes doivent être de même nature (deux ondes lumineuses, par exemple) et avoir la même fréquence.',
        details: [
          '**Même nature** : deux ondes lumineuses, pas une onde sonore et une onde lumineuse.',
          '**Même fréquence** : sinon, pas de figure stable.',
          'Dans l’expérience, les deux ondes viennent de la **même source** : c’est garanti.',
        ],
      },
    },
    {
      id: 'synchrones',
      text: 'Pourquoi ça marche ? S₁ et S₂ reçoivent la lumière de la **même source**, à la même distance. Ils la renvoient **au même rythme** : ce sont deux sources **synchrones**. Regarde, ils « clignotent » ensemble.',
      say: 'Pourquoi ça marche ? Esse un et esse deux reçoivent la lumière de la même source, à la même distance. Ils la renvoient au même rythme : ce sont deux sources synchrones. Regarde, ils clignotent ensemble.',
      state: { mode: 'banc', sync: true, card: 'sync' },
      minMs: 13000,
    },
    {
      id: 'q-synchrones',
      text: 'Vrai ou faux : dans le dispositif des deux trous d’Young, S₁ et S₂, éclairés par la même source, se comportent comme deux sources synchrones.',
      state: { mode: 'banc', sync: true },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : éclairés par la même source, les deux trous renvoient la lumière au même rythme. C’est ce qui rend les interférences observables.',
        details: [
          'Une **seule source** éclaire les deux trous.',
          'Les trous renvoient la lumière **au même rythme** : sources **synchrones**.',
          'D’où une figure d’interférences **stable**.',
        ],
      },
    },
    {
      id: 'tout-droit',
      text: 'Et si la lumière allait **tout droit** après les trous ? On aurait deux petites taches **séparées** : les deux faisceaux ne se croiseraient nulle part. Pas de recouvrement, pas de franges.',
      state: { mode: 'banc', light: 'droit', card: 'droit' },
      minMs: 12000,
    },
    {
      id: 'recouvrement',
      text: 'Mais grâce à la **diffraction**, chaque trou envoie de la lumière dans toutes les directions : les deux ondes **se recouvrent** devant l’écran, et elles **interfèrent**.',
      state: { mode: 'banc', card: 'recouvre' },
      minMs: 11000,
    },
    {
      id: 'q-diffraction',
      text: 'Dans l’expérience des deux trous d’Young, pour que les ondes issues de S₁ et S₂ puissent se superposer sur l’écran, il faut que chaque trou :',
      state: { mode: 'banc' },
      quiz: {
        kind: 'mcq',
        options: ['Réfléchisse l’onde', 'Absorbe l’onde', 'Arrête l’onde', 'Diffracte l’onde dans toutes les directions'],
        answer: 3,
        explain: 'La diffraction par chaque trou étale les deux ondes, qui peuvent alors se recouvrir et interférer.',
        details: [
          'Sans diffraction, deux faisceaux **séparés** : aucun recouvrement.',
          'Avec la diffraction, chaque trou éclaire **dans toutes les directions**.',
          'Les deux ondes **se recouvrent** : elles interfèrent.',
        ],
      },
    },
    {
      id: 'phase',
      text: 'Brillant ou sombre ? Ça dépend de la façon dont les deux ondes arrivent. **En phase**, crête sur crête : elles s’ajoutent, frange **brillante**. **En opposition de phase**, crête sur creux : elles s’annulent, frange **sombre**.',
      state: { mode: 'phase', card: 'phase' },
      minMs: 15000,
    },
    {
      id: 'franges',
      text: 'Sur l’écran, les deux cas **alternent** : brillant, sombre, brillant… Les franges sont **régulières**. C’est la **figure d’interférences**.',
      state: { mode: 'banc', marks: true, rays: true },
      minMs: 11000,
    },
    {
      id: 'q-franges',
      text: 'Complète la phrase.',
      state: { mode: 'banc' },
      quiz: {
        kind: 'fill',
        sentence: 'La figure d’interférences des deux trous d’Young est faite de franges brillantes et ___ alternées.',
        bank: ['sombres', 'rouges', 'circulaires', 'floues'],
        answer: 0,
        explain: 'Les franges brillantes (ondes en phase) alternent avec des franges sombres (ondes en opposition de phase), régulièrement.',
        details: [
          '**Brillante** : les deux ondes arrivent **en phase**.',
          '**Sombre** : elles arrivent **en opposition de phase**.',
          'Les deux alternent, à intervalles **réguliers**.',
        ],
      },
    },
    {
      id: 'lampes',
      text: 'Piège : et avec **deux lampes** indépendantes, une derrière chaque trou ? Elles ne sont pas synchrones : les franges **sautent** dans tous les sens, bien trop vite pour l’œil. On ne voit qu’un **éclairage uniforme**. Il faut une seule source, partagée par les deux trous : des sources **cohérentes**.',
      state: { mode: 'banc', light: 'lampes', card: 'lampes' },
      minMs: 17000,
    },
    {
      id: 'q-coherentes',
      text: 'Complète la phrase.',
      state: { mode: 'banc', light: 'lampes' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour observer des interférences stables, les deux sources doivent être ___.',
        bank: ['éloignées', 'puissantes', 'cohérentes', 'colorées'],
        answer: 2,
        explain: 'Des sources cohérentes ont la même fréquence et un décalage constant entre elles : c’est le cas de deux trous éclairés par la même source.',
        details: [
          '**Cohérentes** : même fréquence, décalage **constant**.',
          'Deux lampes indépendantes ne le sont pas : **pas de franges** visibles.',
          'La solution : **une seule source** pour les deux trous.',
        ],
      },
    },
    {
      id: 'preuve',
      text: 'Lumière plus lumière peut donner de l’**obscurité** ! Seules des **ondes** peuvent faire ça. Comme la diffraction, les interférences prouvent que la lumière se comporte comme une **onde**.',
      state: { mode: 'banc', marks: true, card: 'preuve' },
      minMs: 12000,
    },
    {
      id: 'q-modele',
      text: 'Les interférences lumineuses confirment, comme la diffraction :',
      state: { mode: 'banc' },
      quiz: {
        kind: 'mcq',
        options: ['Le modèle corpusculaire seul', 'Le modèle ondulatoire de la lumière', 'La propagation rectiligne stricte', 'L’existence de rayons matériels'],
        answer: 1,
        explain: 'Diffraction et interférences sont deux comportements d’onde : elles confirment le modèle ondulatoire de la lumière.',
        details: [
          'Des franges **sombres** là où deux lumières se rencontrent : seules des ondes peuvent s’annuler.',
          'La lumière ne va pas **strictement** tout droit : elle se diffracte.',
          'Conclusion : le **modèle ondulatoire**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Bouche un trou, puis l’autre, essaie deux lampes, change la couleur… et regarde l’écran.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-boucher',
      text: 'Dans l’expérience des deux trous d’Young, éclairés par une même source, on bouche l’un des deux trous. Qu’observe-t-on sur l’écran ?',
      state: { mode: 'banc', s1: false },
      quiz: {
        kind: 'mcq',
        options: ['Des franges deux fois plus serrées', 'Plus aucune lumière', 'Les mêmes franges, moins lumineuses', 'Une tache de lumière, sans franges'],
        answer: 3,
        explain: 'Avec un seul trou, il n’y a plus qu’une onde : pas d’interférences. Il reste la tache de diffraction de ce trou.',
        details: [
          'Il faut **deux ondes** pour interférer.',
          'Un seul trou : une seule onde, **diffractée**.',
          'Sur l’écran : une **tache** de lumière, sans franges.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : deux ondes de même nature et de même fréquence, issues d’une même source, interfèrent. La diffraction les fait se recouvrir, et on voit des franges brillantes et sombres. C’est une preuve que la lumière est une onde.',
      state: { mode: 'banc', overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'banc', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Condition d’interférence', 'deux ondes de même fréquence, cohérentes'],
          ['Rôle de la diffraction', 'faire se recouvrir les deux faisceaux'],
          ['Figure observée', 'franges brillantes et sombres alternées'],
          ['Deux lampes indépendantes', 'aucune frange visible'],
        ],
        explain: 'Deux ondes de même nature et de même fréquence, issues de sources cohérentes, interfèrent ; la diffraction par chaque trou leur permet de se recouvrir et on observe des franges alternées. Deux lampes indépendantes n’ont pas de décalage stable : pas de franges.',
        details: [
          '**Condition** : même fréquence, sources **cohérentes**.',
          '**Diffraction** : elle fait se **recouvrir** les deux ondes.',
          '**Figure** : franges **brillantes et sombres** alternées.',
          '**Deux lampes** : **aucune** frange visible.',
        ],
      },
    },
  ],
};
