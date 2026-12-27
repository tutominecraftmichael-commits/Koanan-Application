/**
 * Scénario : les caractéristiques des ondes sismiques P, S et L (1re C, SVT, leçon 1, mini-leçon 2 ; même sujet en
 * 1re D, leçon 6, mini-leçon 3). Explication « ciblée » n° 20 (fondateur, 2026-12-26).
 * Fil : foyer, épicentre, station → le séisme, les fronts d'ondes et le sismogramme → l'ordre P, S, L et leurs
 * amplitudes → comment bougent les particules (P compression, S cisaillement, L torsion en surface) → piège : S ne
 * traverse pas les liquides → les dégâts (S et L) → l'hodographe → l'élève place la station → à retenir → relier.
 * Voix : nombres en lettres ; les lettres P, S, L sont lues telles quelles.
 */
import type { ExplainerDef } from '../types';
import { SeismicStage, type SeismicState } from '../stages/SeismicStage';

export const seismicExplainer: ExplainerDef<SeismicState> = {
  id: 'premiere_c_svt_l01_p02_ondes_sismiques',
  title: 'Trois ondes, trois façons de bouger',
  question: 'Comment les ondes d’un séisme traversent-elles le sol ?',
  Stage: SeismicStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un séisme naît en profondeur, au **foyer** (ou hypocentre), là où les roches cèdent brutalement. À la surface, juste au-dessus : l’**épicentre**, où on le ressent le plus fort. Plus loin, une **station** enregistre les ondes avec un **sismographe**.',
      state: { mode: 'section', marks: true, card: 'seisme' },
      minMs: 15000,
    },
    {
      id: 'ondes',
      text: 'Le séisme se produit : des **ondes** partent du foyer dans toutes les directions. Le sismographe trace un **sismogramme** : on y voit arriver trois ondes, **P**, **S** et **L**.',
      say: 'Le séisme se produit : des ondes partent du foyer dans toutes les directions. Le sismographe trace un sismogramme : on y voit arriver trois ondes, pé, esse et èl.',
      state: { mode: 'section', run: true, card: 'ondes' },
      minMs: 14000,
    },
    {
      id: 'q-foyer',
      text: 'Le lieu en surface, juste à la verticale du foyer d’un séisme, s’appelle :',
      state: { mode: 'section', marks: true },
      quiz: {
        kind: 'mcq',
        options: ['L’épicentre', 'L’hypocentre', 'Le sismogramme', 'La station'],
        answer: 0,
        explain: 'Le foyer (ou hypocentre) est en profondeur ; l’épicentre est le point de la surface juste au-dessus, là où l’intensité est la plus forte.',
        details: ['Foyer = hypocentre : **en profondeur**.', 'Épicentre : **en surface**, juste au-dessus.', 'Ne confonds pas les deux.'],
      },
    },
    {
      id: 'sismo',
      text: 'Sur le sismogramme : l’onde **P** arrive la **première**, avec une **petite** amplitude ; puis l’onde **S**, d’amplitude **moyenne** ; enfin l’onde **L**, la **dernière**, de **grande** amplitude.',
      say: 'Sur le sismogramme : l’onde pé arrive la première, avec une petite amplitude ; puis l’onde esse, d’amplitude moyenne ; enfin l’onde èl, la dernière, de grande amplitude.',
      state: { mode: 'sismo', card: 'sismo' },
      minMs: 15000,
    },
    {
      id: 'q-ordre',
      text: 'Sur un sismogramme, les ondes arrivent dans l’ordre :',
      state: { mode: 'sismo' },
      quiz: {
        kind: 'mcq',
        options: ['L, puis S, puis P', 'S, puis P, puis L', 'P, puis L, puis S', 'P, puis S, puis L'],
        answer: 3,
        explain: 'L’onde P est la plus rapide, elle arrive la première ; puis l’onde S ; l’onde L, la plus lente, arrive en dernier.',
        details: ['**P** : la première (primaire).', '**S** : la deuxième (secondaire).', '**L** : la dernière, la plus lente.'],
      },
    },
    {
      id: 'onde-p',
      text: 'L’onde **P** (primaire), la plus **rapide**, est une onde de **compression** : les particules du sol vont et viennent **dans le même sens** que la propagation. Elle traverse les **solides** et les **liquides**, et donne le **grondement sourd** du début.',
      say: 'L’onde pé, l’onde primaire, est la plus rapide. C’est une onde de compression : les particules du sol vont et viennent dans le même sens que la propagation. Elle traverse les solides et les liquides, et donne le grondement sourd du début.',
      state: { mode: 'motion', wave: 'P', card: 'P' },
      minMs: 16000,
    },
    {
      id: 'q-p',
      text: 'L’onde qui déplace les particules dans le même sens que sa propagation est :',
      state: { mode: 'motion', wave: 'P' },
      quiz: {
        kind: 'mcq',
        options: ['L’onde S', 'L’onde P', 'L’onde L', 'Aucune onde sismique'],
        answer: 1,
        explain: 'L’onde P est une onde de compression : les particules avancent et reculent dans la direction où l’onde se propage.',
        details: ['Onde **P** : compression.', 'Les particules vont et viennent **dans le sens** de la propagation.', 'Elle passe dans les solides **et** les liquides.'],
      },
    },
    {
      id: 'onde-s',
      text: 'L’onde **S** (secondaire), moins rapide, est une onde de **cisaillement** : les particules bougent **perpendiculairement** à la propagation, comme une corde qu’on secoue.',
      say: 'L’onde esse, l’onde secondaire, est moins rapide. C’est une onde de cisaillement : les particules bougent perpendiculairement à la propagation, comme une corde qu’on secoue.',
      state: { mode: 'motion', wave: 'S', card: 'S' },
      minMs: 12000,
    },
    {
      id: 'q-s',
      text: 'Complète la phrase.',
      state: { mode: 'motion', wave: 'S' },
      quiz: {
        kind: 'fill',
        sentence: 'L’onde S est une onde de ___ : elle déplace les particules perpendiculairement à sa propagation.',
        bank: ['compression', 'torsion', 'cisaillement'],
        answer: 2,
        explain: 'L’onde S cisaille le sol : les particules bougent de côté, perpendiculairement à la direction de propagation.',
        details: ['Onde **S** : cisaillement.', 'Les particules bougent **perpendiculairement**.', 'Compression : c’est l’onde **P**.'],
      },
    },
    {
      id: 'liquide',
      text: 'Piège : l’onde S **ne traverse pas les liquides**, car un liquide n’offre aucune résistance au cisaillement. Elle ne se propage que dans les **solides**. L’onde P, elle, passe partout.',
      state: { mode: 'liquid', card: 'liquide' },
      minMs: 13000,
    },
    {
      id: 'q-liquide',
      text: 'Vrai ou faux : les ondes S se propagent dans les solides et dans les liquides.',
      state: { mode: 'liquid' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : les ondes S ne se propagent que dans les solides. Ce sont les ondes P qui traversent les solides et les liquides.',
        details: ['Onde S : **solides seulement**.', 'Un liquide ne résiste pas au **cisaillement**.', 'Onde P : solides **et** liquides.'],
      },
    },
    {
      id: 'onde-l',
      text: 'L’onde **L** (longue), la plus **lente**, reste dans les **couches superficielles** : c’est une onde de **torsion** (compression et cisaillement mêlés). Le sol tourne sur place, surtout près de la surface.',
      state: { mode: 'motion', wave: 'L', card: 'L' },
      minMs: 14000,
    },
    {
      id: 'trois',
      text: 'Les trois ondes côte à côte : P **pousse et tire**, S **secoue de côté**, L fait **tourner** le sol en surface.',
      say: 'Les trois ondes côte à côte : l’onde pé pousse et tire, l’onde esse secoue de côté, l’onde èl fait tourner le sol en surface.',
      state: { mode: 'motion', wave: 'all', card: 'trois' },
      minMs: 11000,
    },
    {
      id: 'degats',
      text: 'À la station : l’onde P fait à peine trembler la maison (un grondement sourd). Les ondes **S** et surtout **L**, de grande amplitude, la secouent fort : ce sont les plus **destructrices**.',
      state: { mode: 'section', run: true, house: true, card: 'degats' },
      minMs: 15000,
    },
    {
      id: 'q-degats',
      text: 'Quelles ondes sismiques sont les plus destructrices ?',
      state: { mode: 'section', run: true, house: true },
      quiz: {
        kind: 'mcq',
        options: ['Les ondes P seules', 'Aucune, elles restent en profondeur', 'Les ondes S et L', 'Seulement les ondes P et S'],
        answer: 2,
        explain: 'Les ondes S et L, de plus grande amplitude, secouent le plus le sol et les constructions : ce sont les plus destructrices.',
        details: ['P : petite amplitude, un **grondement**.', 'S et L : **grande** amplitude.', 'S et L : les plus **destructrices**.'],
      },
    },
    {
      id: 'hodo',
      text: 'L’**hodographe** donne le temps d’arrivée de chaque onde selon la **distance à l’épicentre**. Pour une station à 700 km (vitesses typiques) : P d’abord, puis S, puis L. Plus la station est loin, plus les ondes s’**écartent**.',
      say: 'L’hodographe donne le temps d’arrivée de chaque onde selon la distance à l’épicentre. Pour une station à sept cents kilomètres, avec des vitesses typiques : l’onde pé d’abord, puis l’onde esse, puis l’onde èl. Plus la station est loin, plus les ondes s’écartent.',
      state: { mode: 'hodo', card: 'hodo' },
      minMs: 16000,
    },
    {
      id: 'q-hodo',
      text: 'Pour une station très éloignée de l’épicentre, quelle onde arrive en premier ?',
      state: { mode: 'hodo' },
      quiz: {
        kind: 'mcq',
        options: ['L’onde L', 'L’onde S', 'Les trois en même temps', 'L’onde P'],
        answer: 3,
        explain: 'Quelle que soit la distance, l’onde P, la plus rapide, arrive toujours la première ; puis S, puis L.',
        details: ['L’onde **P** est la plus rapide.', 'Elle arrive **toujours** la première.', 'Puis **S**, puis **L**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Place la station à différentes distances de l’épicentre. Attends que le sismogramme enregistre les trois ondes : leurs temps s’ajoutent sur l’hodographe.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Une station B est deux fois plus loin de l’épicentre qu’une station A. L’écart de temps entre l’arrivée des ondes P et S y est :',
      state: { mode: 'hodo' },
      quiz: {
        kind: 'mcq',
        options: ['Le même qu’en A', 'Deux fois plus petit', 'Deux fois plus grand', 'Nul'],
        answer: 2,
        explain: 'Sur l’hodographe, les temps d’arrivée suivent des droites qui partent de zéro : quand la distance double, chaque temps double, et l’écart entre P et S aussi.',
        details: ['Les temps d’arrivée : des **droites** depuis zéro.', 'Distance × 2 → temps × 2.', 'L’écart S − P est **deux fois plus grand**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : l’onde P, la plus rapide, de compression, traverse solides et liquides. L’onde S, de cisaillement, ne traverse que les solides. L’onde L, la plus lente, reste en surface. Les ondes S et L sont les plus destructrices.',
      say: 'Retenons : l’onde pé, la plus rapide, de compression, traverse solides et liquides. L’onde esse, de cisaillement, ne traverse que les solides. L’onde èl, la plus lente, reste en surface. Les ondes esse et èl sont les plus destructrices.',
      state: { mode: 'motion', wave: 'all', overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mot à ce qui lui correspond.',
      state: { mode: 'motion', wave: 'all', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Onde P', 'Compression, la plus rapide'],
          ['Onde S', 'Cisaillement, solides seulement'],
          ['Onde L', 'En surface, la plus lente'],
          ['Épicentre', 'En surface, au-dessus du foyer'],
        ],
        explain: 'Les ondes partent du foyer ; l’épicentre est juste au-dessus, en surface. L’onde P (compression) est la plus rapide et traverse solides et liquides ; l’onde S (cisaillement) ne traverse que les solides ; l’onde L, la plus lente, se propage en surface. S et L sont les plus destructrices.',
        details: [
          'P : **compression**, la plus rapide.',
          'S : **cisaillement**, solides seulement.',
          'L : **surface**, la plus lente.',
          'Épicentre : en **surface**, au-dessus du foyer.',
        ],
      },
    },
  ],
};
