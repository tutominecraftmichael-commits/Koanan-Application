/**
 * Scénario : construction de l'image d'un objet par une lentille mince (1re C/D, leçon 5 « Lentilles minces »,
 * mini-leçon 4). Explication « ciblée » n° 12 (fondateur, 2026-12-26).
 * Fil : la lentille, O, F, F′, l'objet AB → tous les rayons issus de B se recoupent en B′ → deux rayons particuliers
 * suffisent (par O ; parallèle à l'axe → par F′), le troisième (par F → parallèle) le confirme → A′B′ renversée →
 * image réelle : sur un écran, nette à une seule place → l'appareil photo → la loupe : les prolongements se coupent,
 * image virtuelle, droite, agrandie → piège : jamais sur un écran → la lunette de myope (divergente) → l'élève
 * manipule → à retenir → relier.
 * Voix : les lettres sont évitées (« le centre optique », « le foyer image », « bé », « bé prime ») ; nombres en
 * toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { LensStage, type LensState } from '../stages/LensStage';

export const lensExplainer: ExplainerDef<LensState> = {
  id: 'premiere_c_physique_l05_p04_image_lentille',
  title: 'Où se forme l’image ?',
  question: 'Comment construire l’image d’un objet à travers une lentille ?',
  Stage: LensStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici une **lentille convergente**, son **centre optique O** et ses deux **foyers F** et **F′**. Devant elle, un **objet AB**. Où se forme son image ?',
      say: 'Voici une lentille convergente, son centre optique et ses deux foyers, le foyer objet et le foyer image. Devant elle, un objet. Où se forme son image ?',
      state: { mode: 'bench', a: -1.8, card: 'lentille' },
      minMs: 11000,
    },
    {
      id: 'faisceau',
      text: 'Du point **B** partent des rayons dans **toutes les directions**. Après la lentille, ils se recoupent **tous** en un même point **B′** : c’est l’**image de B**.',
      say: 'Du point bé partent des rayons dans toutes les directions. Après la lentille, ils se recoupent tous en un même point, bé prime : c’est l’image de bé.',
      state: { mode: 'bench', a: -1.8, fan: true, image: 'point', card: 'point' },
      minMs: 13000,
    },
    {
      id: 'q-point',
      text: 'L’image d’un point objet à travers une lentille est :',
      state: { mode: 'bench', a: -1.8, fan: true, image: 'point' },
      quiz: {
        kind: 'mcq',
        options: ['Toujours le centre optique O', 'Le point où se coupent les rayons émergents, ou leurs prolongements', 'Le foyer image F′, dans tous les cas', 'Le milieu de la lentille'],
        answer: 1,
        explain: 'L’image d’un point objet est le point d’intersection des rayons émergents (image réelle) ou de leurs prolongements (image virtuelle).',
        details: [
          'Tous les rayons issus d’un point **B** passent par la lentille…',
          '… et se recoupent en un **même point B′** : son **image**.',
          'Si ce sont seulement leurs **prolongements** qui se coupent, l’image est **virtuelle**.',
        ],
      },
    },
    {
      id: 'deux',
      text: 'Inutile de tout tracer : **deux rayons particuliers** suffisent. Celui qui passe par **O** n’est **pas dévié**. Celui qui arrive **parallèle à l’axe** ressort en passant par **F′**.',
      say: 'Inutile de tout tracer : deux rayons particuliers suffisent. Celui qui passe par le centre optique n’est pas dévié. Celui qui arrive parallèle à l’axe ressort en passant par le foyer image.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par'], image: 'point', card: 'deux' },
      minMs: 15000,
    },
    {
      id: 'trois',
      text: 'Un troisième pour vérifier : le rayon qui passe par le foyer objet **F** ressort **parallèle à l’axe**. Les trois se coupent bien au **même point B′**.',
      say: 'Un troisième pour vérifier : le rayon qui passe par le foyer objet ressort parallèle à l’axe. Les trois se coupent bien au même point, bé prime.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par', 'F'], image: 'point', card: 'trois' },
      minMs: 15000,
    },
    {
      id: 'q-deux',
      text: 'Complète la phrase.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par', 'F'], image: 'point' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour construire l’image d’un objet, il suffit de tracer ___ rayons particuliers issus du même point objet.',
        bank: ['un seul', 'deux', 'cinq', 'dix'],
        answer: 1,
        explain: 'Deux rayons suffisent : l’image du point est là où ils se coupent (ou leurs prolongements). Un troisième sert seulement à vérifier.',
        details: [
          'Rayon par **O** : **pas dévié**.',
          'Rayon **parallèle à l’axe** : ressort par **F′**.',
          'Leur intersection donne **B′** : **deux** rayons suffisent.',
        ],
      },
    },
    {
      id: 'renversee',
      text: 'On projette B′ sur l’axe : c’est **A′**. L’image **A′B′** se forme de l’autre côté de la lentille, et elle est **renversée**.',
      say: 'On ramène bé prime sur l’axe : c’est a prime. L’image se forme de l’autre côté de la lentille, et elle est renversée.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par'], image: true, nature: true, card: 'renversee' },
      minMs: 13000,
    },
    {
      id: 'ecran',
      text: 'Ici, les rayons se coupent **vraiment** : l’image est **réelle**. On peut la recueillir sur un **écran**… mais elle n’est **nette** qu’à une seule place.',
      say: 'Ici, les rayons se coupent vraiment : l’image est réelle. On peut la recueillir sur un écran… mais elle n’est nette qu’à une seule place.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par'], image: true, screen: 'sweep', card: 'reelle' },
      minMs: 19000,
    },
    {
      id: 'photo',
      text: 'C’est le principe de l’**appareil photo** : l’objectif, une lentille convergente, forme sur la **pellicule** une image **réelle** et **renversée** de l’objet.',
      state: { mode: 'bench', a: -2.8, rays: ['O', 'par'], image: true, screen: 'fixed', camera: true, card: 'photo' },
      minMs: 13000,
    },
    {
      id: 'q-photo',
      text: 'Complète la phrase.',
      state: { mode: 'bench', a: -2.8, rays: ['O', 'par'], image: true, screen: 'fixed', camera: true },
      quiz: {
        kind: 'fill',
        sentence: 'Dans un appareil photo, l’image formée sur la pellicule est réelle et ___.',
        bank: ['droite', 'renversée', 'virtuelle', 'floue'],
        answer: 1,
        explain: 'L’objet est au-delà du foyer objet : les rayons se coupent vraiment derrière la lentille. L’image est réelle (sur la pellicule) et renversée.',
        details: [
          'Objet **au-delà de F** : les rayons émergents **se coupent**.',
          'L’image est **réelle** : elle se forme sur la **pellicule**.',
          'Elle est **renversée** par rapport à l’objet.',
        ],
      },
    },
    {
      id: 'loupe',
      text: 'Rapprochons l’objet, **entre F et la lentille**. Les rayons émergents **s’écartent** : ils ne se coupent plus ! Ce sont leurs **prolongements**, vers l’arrière, qui se coupent en B′.',
      say: 'Rapprochons l’objet, entre le foyer objet et la lentille. Les rayons émergents s’écartent : ils ne se coupent plus ! Ce sont leurs prolongements, vers l’arrière, qui se coupent en bé prime.',
      state: { mode: 'bench', a: -0.55, rays: ['O', 'par'], image: true, card: 'loupe' },
      minMs: 15000,
    },
    {
      id: 'virtuelle',
      text: 'L’image est **virtuelle**, **droite** et **plus grande** que l’objet : c’est la **loupe**. On la voit en regardant **à travers** la lentille.',
      state: { mode: 'bench', a: -0.55, rays: ['O', 'par'], image: true, nature: true, eye: true, card: 'virtuelle' },
      minMs: 12000,
    },
    {
      id: 'piege',
      text: 'Piège : impossible de projeter une image virtuelle. **Où que l’on place l’écran**, on n’obtient qu’une grande tache **floue**.',
      state: { mode: 'bench', a: -0.55, rays: ['O', 'par'], image: true, screen: 'sweep', card: 'jamais' },
      minMs: 15000,
    },
    {
      id: 'q-virtuelle',
      text: 'Vrai ou faux : une image virtuelle peut être recueillie sur un écran.',
      state: { mode: 'bench', a: -0.55, rays: ['O', 'par'], image: true, screen: 'sweep' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : seuls les prolongements des rayons se coupent, la lumière ne passe pas vraiment par l’image. Où que l’on place l’écran, on n’obtient qu’une tache floue. Seule une image réelle se projette.',
        details: [
          'Image **virtuelle** : seuls les **prolongements** se coupent.',
          'Aucune position de l’écran ne donne d’image **nette**.',
          'On la voit seulement **à travers** la lentille, comme avec une loupe.',
        ],
      },
    },
    {
      id: 'myope',
      text: 'Avec une lentille **divergente**, comme le verre d’une **lunette de myope**, le rayon parallèle ressort **comme s’il venait de F′**. L’image est **virtuelle**, droite et plus petite.',
      say: 'Avec une lentille divergente, comme le verre d’une lunette de myope, le rayon parallèle ressort comme s’il venait du foyer image. L’image est virtuelle, droite et plus petite.',
      state: { mode: 'bench', lens: 'div', a: -1.8, rays: ['O', 'par'], image: true, nature: true, card: 'myope' },
      minMs: 15000,
    },
    {
      id: 'q-loupe',
      text: 'Avec une loupe (objet placé entre le foyer objet et une lentille convergente), l’image est :',
      state: { mode: 'bench', a: -0.55, rays: ['O', 'par'], image: true, eye: true },
      quiz: {
        kind: 'mcq',
        options: ['Réelle et renversée', 'Virtuelle et renversée', 'Virtuelle et droite (non renversée)', 'Réelle et droite'],
        answer: 2,
        explain: 'Avec une loupe, seuls les prolongements des rayons se coupent : l’image est virtuelle. L’œil voit l’objet droit et agrandi.',
        details: [
          'Objet **entre F et la lentille** : les émergents **s’écartent**.',
          'Leurs **prolongements** se coupent : image **virtuelle**.',
          'Elle est **droite** et **plus grande** : c’est la loupe.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Déplace l’objet et l’écran. Trouve une image nette sur l’écran, puis fais une loupe, puis essaie la lentille divergente.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un objet est placé à 30 cm devant une lentille convergente de distance focale 10 cm. Son image est :',
      say: 'Un objet est placé à trente centimètres devant une lentille convergente de distance focale dix centimètres. Son image est :',
      state: { mode: 'bench', a: -3, rays: ['O', 'par'], image: true, nature: true },
      quiz: {
        kind: 'mcq',
        options: ['Virtuelle et droite', 'Il n’y a pas d’image', 'Réelle et droite', 'Réelle et renversée'],
        answer: 3,
        explain: 'À 30 cm, l’objet est au-delà du foyer objet (10 cm) : les rayons émergents se coupent derrière la lentille. L’image est réelle et renversée (à 15 cm de la lentille, deux fois plus petite).',
        details: [
          'Distance focale **10 cm** : l’objet à **30 cm** est **au-delà de F**.',
          'Les rayons émergents **se coupent** : image **réelle**.',
          'Comme pour l’appareil photo, elle est **renversée**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : deux rayons particuliers suffisent. Si les rayons émergents se coupent, l’image est réelle et se projette sur un écran, comme dans l’appareil photo. Si seuls leurs prolongements se coupent, elle est virtuelle, comme avec la loupe.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par'], image: true, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', a: -1.8, rays: ['O', 'par'], image: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Image réelle', 'Les rayons émergents se coupent'],
          ['Image virtuelle', 'Leurs prolongements se coupent'],
          ['Appareil photo', 'Image réelle et renversée'],
          ['Loupe', 'Image virtuelle et droite'],
        ],
        explain: 'Deux rayons particuliers issus d’un même point suffisent pour construire l’image. Si les rayons émergents se coupent, l’image est réelle et se recueille sur un écran (appareil photo : renversée). Si seuls leurs prolongements se coupent, elle est virtuelle (loupe : droite).',
        details: [
          '**Réelle** : les rayons émergents se coupent, elle se projette.',
          '**Virtuelle** : seuls les prolongements se coupent.',
          '**Appareil photo** : réelle et renversée.',
          '**Loupe** : virtuelle et droite.',
        ],
      },
    },
  ],
};
