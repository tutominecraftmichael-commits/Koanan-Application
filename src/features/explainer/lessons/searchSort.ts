/**
 * Scénario : recherche séquentielle, dichotomie et tris (LMD, ENTD L1, algorithmique, chapitre 4, mini-leçon 3).
 * Explication « ciblée » n° 33 (fondateur, 2026-12-28).
 * Fil : chercher une case à la fois → couper en deux → le gain quand le tableau grandit → trier par sélection, à bulles,
 * par insertion → le coût d'un tri simple → l'élève mène la dichotomie → à retenir → relier.
 * Tableau de recherche : 15 cases triées, on cherche 63 (13 tests, puis 4). Tableau à trier : 29, 10, 37, 14, 22.
 */
import type { ExplainerDef } from '../types';
import { SearchSortStage, type SearchSortState } from '../stages/SearchSortStage';

export const searchSortExplainer: ExplainerDef<SearchSortState> = {
  id: 'lmd_entd_l1_algo_ch4_p3_recherche_tris',
  title: 'Chercher et trier',
  question: 'Comment retrouver une valeur parmi un million, en 20 essais ?',
  Stage: SearchSortStage,
  scenes: [
    {
      id: 'seq',
      text: 'On cherche 63 dans ce tableau. Première idée : regarder les cases **une par une**, depuis le début. C’est la **recherche séquentielle**. Simple, mais ici il faut 13 tests. Et si la valeur est absente, on regarde tout.',
      say: 'On cherche soixante-trois dans ce tableau. Première idée : regarder les cases une par une, depuis le début. C’est la recherche séquentielle. Simple, mais ici il faut treize tests. Et si la valeur est absente, on regarde tout.',
      state: { mode: 'seq', card: 'seq' },
      minMs: 13000,
    },
    {
      id: 'q-seq',
      text: 'Un tableau non trié contient 350 numéros. Celui qu’on cherche n’y est pas.',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'La recherche séquentielle fait ___ tests avant de conclure.',
        bank: ['1', '175', '9', '350'],
        answer: 3,
        explain: 'Pour être sûr que le numéro est absent, il faut avoir regardé toutes les cases : 350 tests. C’est le pire des cas.',
        details: ['Le tableau n’est **pas trié** : aucun raccourci.', 'Absent : il faut **tout** regarder.', 'Donc **350** tests.'],
      },
    },
    {
      id: 'dicho',
      text: 'Mais ce tableau est **trié** ! On ouvre la case du **milieu**. 34, trop petit : toute la moitié gauche est inutile, on l’oublie. On recommence avec la moitié droite. C’est la **dichotomie** : 4 tests au lieu de 13.',
      say: 'Mais ce tableau est trié ! On ouvre la case du milieu. Trente-quatre, trop petit : toute la moitié gauche est inutile, on l’oublie. On recommence avec la moitié droite. C’est la dichotomie : quatre tests au lieu de treize.',
      state: { mode: 'dicho', card: 'dicho' },
      minMs: 17000,
    },
    {
      id: 'q-dicho',
      text: 'On cherche 9 dans le tableau trié 4, 9, 15, 22, 31, 40, 56. Le premier test ouvre la case du milieu, qui contient 22. Que garde-t-on ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['31, 40, 56', '4, 9, 15', '4, 9, 15, 22', '9 seulement'],
        answer: 1,
        explain: '9 est plus petit que 22 : il ne peut être qu’à gauche. La case du milieu vient d’être testée, on l’enlève aussi. Il reste 4, 9, 15.',
        details: ['9 < 22 : on va à **gauche**.', '22 est déjà testé : on l’**exclut** (d = m − 1).', 'Il reste **4, 9, 15**.'],
      },
    },
    {
      id: 'growth',
      text: 'Le gain devient énorme quand le tableau grandit. Pour un million de cases : un million de tests d’un côté, **20** de l’autre. À chaque fois qu’on **double** la taille, la dichotomie fait **un seul test de plus**.',
      say: 'Le gain devient énorme quand le tableau grandit. Pour un million de cases : un million de tests d’un côté, vingt de l’autre. À chaque fois qu’on double la taille, la dichotomie fait un seul test de plus.',
      state: { mode: 'growth', card: 'growth' },
      minMs: 12000,
    },
    {
      id: 'q-double',
      text: 'Dans un tableau trié de 1 000 cases, la dichotomie fait au plus 10 tests. On passe à 4 000 cases.',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'Elle fera au plus ___ tests.',
        bank: ['12', '40', '20', '4 000'],
        answer: 0,
        explain: 'De 1 000 à 4 000, on double deux fois : 1 000, 2 000, 4 000. Chaque doublement ajoute un test : 10 + 2 = 12.',
        details: ['1 000 → 2 000 : **+ 1** test.', '2 000 → 4 000 : **+ 1** test.', 'Total : **12**.'],
      },
    },
    {
      id: 'q-trie',
      text: 'Vrai ou faux : la dichotomie marche aussi sur un tableau en désordre, elle est juste un peu plus lente.',
      state: { mode: 'dicho' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : dans le désordre, la valeur cherchée peut être dans la moitié qu’on jette. On risque de conclure « absente » alors qu’elle est là. Il faut trier avant.',
        details: ['Jeter une moitié n’a de sens que si c’est **trié**.', 'Sinon, on peut jeter **la bonne case**.', 'Donc : **trier d’abord**, puis chercher.'],
      },
    },
    {
      id: 'selection',
      text: 'Alors, trions ! **Tri par sélection** : on parcourt tout pour trouver le **plus petit**, on l’échange avec la première case. Puis le plus petit de ce qui reste, en deuxième case. Et ainsi de suite.',
      say: 'Alors, trions ! Tri par sélection : on parcourt tout pour trouver le plus petit, on l’échange avec la première case. Puis le plus petit de ce qui reste, en deuxième case. Et ainsi de suite.',
      state: { mode: 'selection', card: 'selection' },
      minMs: 18500,
    },
    {
      id: 'q-selection',
      text: 'On trie 31, 12, 45, 7, 20 par sélection, dans l’ordre croissant. Que devient le tableau après le premier tour ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['7, 31, 12, 45, 20', '12, 31, 45, 7, 20', '7, 12, 45, 31, 20', '7, 12, 20, 31, 45'],
        answer: 2,
        explain: 'Le plus petit est 7, en quatrième case. On l’échange avec la première case, 31. Les autres ne bougent pas : 7, 12, 45, 31, 20.',
        details: ['Le plus petit : **7**.', 'C’est un **échange** : 31 prend la place du 7.', 'Rien d’autre ne bouge.'],
      },
    },
    {
      id: 'bulles',
      text: '**Tri à bulles** : on compare seulement les **voisins**, et on les échange s’ils sont mal rangés. Le plus grand remonte jusqu’au bout, comme une bulle. Et si un passage ne fait **aucun échange**, c’est fini.',
      say: 'Tri à bulles : on compare seulement les voisins, et on les échange s’ils sont mal rangés. Le plus grand remonte jusqu’au bout, comme une bulle. Et si un passage ne fait aucun échange, c’est fini.',
      state: { mode: 'bulles', card: 'bulles' },
      minMs: 21000,
    },
    {
      id: 'q-bulles',
      text: 'On fait un seul passage de tri à bulles, de gauche à droite, sur 6, 2, 8, 3.',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'On obtient ___.',
        bank: ['2, 3, 6, 8', '2, 6, 3, 8', '3, 6, 2, 8'],
        answer: 1,
        explain: '6 et 2 : on échange. 6 et 8 : c’est bon. 8 et 3 : on échange. Résultat : 2, 6, 3, 8. Le plus grand est au bout, mais le tableau n’est pas encore trié.',
        details: ['6 et 2 : échange, **2, 6**, 8, 3.', '6 et 8 : dans l’ordre.', '8 et 3 : échange, 2, 6, **3, 8**.'],
      },
    },
    {
      id: 'insertion',
      text: '**Tri par insertion** : comme quand tu ranges des cartes dans ta main. Tu prends la carte suivante, tu **décales** les plus grandes, et tu la glisses à sa place. À gauche, tout est toujours rangé.',
      say: 'Tri par insertion : comme quand tu ranges des cartes dans ta main. Tu prends la carte suivante, tu décales les plus grandes, et tu la glisses à sa place. À gauche, tout est toujours rangé.',
      state: { mode: 'insertion', card: 'insertion' },
      minMs: 20000,
    },
    {
      id: 'q-insertion',
      text: 'Une liste de 5 000 clients est déjà triée. On ajoute un seul nouveau client à la fin, puis on relance un tri par insertion. Pourquoi est-ce très rapide ?',
      state: { mode: 'insertion' },
      quiz: {
        kind: 'mcq',
        options: ['Il coupe la liste en deux', 'Il ne fait aucune comparaison', 'Il recopie la liste triée', 'Presque aucun décalage à faire : chacun est déjà à sa place'],
        answer: 3,
        explain: 'Pour les 5 000 premiers, une seule comparaison suffit : rien à décaler. Seul le nouveau client doit être glissé à sa place.',
        details: ['Déjà triés : **1 comparaison** chacun, 0 décalage.', 'Le nouveau : quelques **décalages**.', 'Presque trié = le cas **idéal** de ce tri.'],
      },
    },
    {
      id: 'orders',
      text: 'Attention au coût. Ces trois tris ont deux boucles l’une dans l’autre : au pire, environ **N × N** opérations. Taille multipliée par 10, temps multiplié par **100**. Pour les gros volumes, on utilise des tris plus malins, comme le tri fusion.',
      say: 'Attention au coût. Ces trois tris ont deux boucles l’une dans l’autre : au pire, il faut environ ène fois ène opérations. Si la taille est multipliée par dix, le temps est multiplié par cent. Pour les gros volumes, on utilise des tris plus malins, comme le tri fusion.',
      state: { mode: 'orders', card: 'orders' },
      minMs: 14000,
    },
    {
      id: 'q-orders',
      text: 'Un tri par sélection met 3 secondes pour un tableau. Combien mettra-t-il environ pour un tableau 3 fois plus grand ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['27 secondes', '9 secondes', '6 secondes', '3 secondes'],
        answer: 0,
        explain: 'Le temps suit N × N : taille × 3, temps × 9. Donc 3 × 9 = 27 secondes.',
        details: ['Taille **× 3**.', 'Temps × (3 × 3) = **× 9**.', '3 s × 9 = **27 s**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Les cases sont cachées, mais le tableau est trié. On ouvre la case du milieu : à toi de choisir **quelle moitié garder**, jusqu’à trouver 18.',
      say: 'À toi ! Les cases sont cachées, mais le tableau est trié. On ouvre la case du milieu : à toi de choisir quelle moitié garder, jusqu’à trouver dix-huit.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un tableau trié contient un milliard de cases, soit mille fois un million. Pour un million, la dichotomie fait 20 tests au plus. (Mille, c’est environ 10 doublements.)',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour un milliard, elle en fait environ ___.',
        bank: ['20 000', '30', '200'],
        answer: 1,
        explain: 'Multiplier par mille, c’est doubler environ 10 fois. Chaque doublement ajoute un test : 20 + 10 = 30.',
        details: ['Un doublement : **+ 1 test**.', '× 1 000 : environ **10 doublements**.', '20 + 10 = **30**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la **dichotomie** est très rapide, mais demande un tableau **trié**. **Sélection** : le plus petit d’abord. **Bulles** : les voisins. **Insertion** : comme des cartes.',
      say: 'Retenons : la dichotomie est très rapide, mais demande un tableau trié. Sélection : le plus petit d’abord. Bulles : les voisins. Insertion : comme des cartes.',
      state: { mode: 'dicho', overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque algorithme à son idée.',
      state: { mode: 'dicho', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Dichotomie', 'Ouvrir la case du milieu'],
          ['Sélection', 'Mettre le plus petit restant devant'],
          ['Bulles', 'Échanger deux voisins mal rangés'],
          ['Insertion', 'Décaler, puis glisser à sa place'],
        ],
        explain: 'La dichotomie cherche, les trois autres trient. Pour savoir quel tri tu regardes, demande-toi quel geste il répète.',
        details: ['Dichotomie : **le milieu**.', 'Sélection : **le minimum**.', 'Bulles : **les voisins**.', 'Insertion : **décaler et glisser**.'],
      },
    },
  ],
};
