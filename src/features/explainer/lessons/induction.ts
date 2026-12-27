/**
 * Scénario : mise en évidence de l'induction électromagnétique (Tle C/D, leçon 9 « Induction électromagnétique »,
 * mini-leçon 2). Explication « ciblée » n° 5 (fondateur, 2026-12-26).
 * Fil : aimant, bobine, galvanomètre → on approche : l'aiguille dévie → l'aimant s'arrête : zéro → on l'éloigne :
 * autre sens → pôle S devant : autre sens → plus vite : plus intense → inducteur / induit → le flux Φ qui varie (jauge)
 * → la spire qui tourne (θ) → la tige sur des rails (S) → deux bobines : fermer K, K fermé, ouvrir K → conclusion :
 * courant induit ⟺ Φ varie → l'élève manipule → à retenir → relier.
 * Voix : « phi » (Φ), « bé » (B), « esse » (S), « téta » (θ), « ka » (K), « i » (I).
 */
import type { ExplainerDef } from '../types';
import { InductionStage, type InductionState } from '../stages/InductionStage';

export const inductionExplainer: ExplainerDef<InductionState> = {
  id: 'terminale_c_physique_l09_p02_induction',
  title: 'L’induction : un courant sans pile',
  question: 'Un aimant qui bouge peut-il créer un courant ?',
  Stage: InductionStage,
  scenes: [
    {
      id: 'intro',
      text: 'Sur la table : un **aimant droit**, et une **bobine** de fil de cuivre reliée à un **galvanomètre**, un appareil qui détecte le courant. Son zéro est au milieu. Il n’y a **aucune pile** dans ce circuit.',
      state: { mode: 'bobine', motion: 'loin', names: true },
      minMs: 12000,
    },
    {
      id: 'approche',
      text: 'On **approche** le pôle nord de l’aimant… l’aiguille **dévie** ! Un courant passe dans la bobine, sans pile. C’est un **courant induit**.',
      state: { mode: 'bobine', motion: 'approche', card: 'approche' },
      minMs: 11000,
    },
    {
      id: 'q-approche',
      text: 'On approche le pôle nord d’un aimant d’une bobine reliée à un galvanomètre. Qu’observe-t-on ?',
      state: { mode: 'bobine', motion: 'loin' },
      quiz: {
        kind: 'mcq',
        options: [
          'La bobine devient un aimant permanent',
          'L’aiguille du galvanomètre dévie : un courant passe',
          'Rien, tant que l’aimant ne touche pas la bobine',
          'La bobine chauffe très fort',
        ],
        answer: 1,
        explain: 'L’aiguille dévie : un courant apparaît dans la bobine, sans pile et sans contact. C’est le courant induit.',
        details: [
          'Le galvanomètre détecte le **courant** : son aiguille quitte le zéro.',
          'Pas besoin de **toucher** la bobine : il suffit d’approcher l’aimant.',
          'Ce courant, créé par l’aimant qui bouge, s’appelle le **courant induit**.',
        ],
      },
    },
    {
      id: 'stop',
      text: 'Maintenant, l’aimant **reste immobile** dans la bobine. Regarde l’aiguille : elle revient à **zéro**. Plus de courant, alors que l’aimant est là !',
      state: { mode: 'bobine', motion: 'dedans', card: 'stop' },
      minMs: 10000,
    },
    {
      id: 'eloigne',
      text: 'On **éloigne** l’aimant : l’aiguille dévie encore… mais **de l’autre côté**. Le courant induit change de sens.',
      state: { mode: 'bobine', motion: 'eloigne', card: 'eloigne' },
      minMs: 10000,
    },
    {
      id: 'pole',
      text: 'On retourne l’aimant : c’est le **pôle sud** qui approche. L’aiguille dévie **de l’autre côté** qu’avec le pôle nord.',
      state: { mode: 'bobine', motion: 'approche', pole: 'S', card: 'pole' },
      minMs: 10000,
    },
    {
      id: 'vite',
      text: 'D’abord, on approche **lentement**, puis **vite**. Plus l’aimant va vite, plus l’aiguille dévie : le courant induit est **plus intense**.',
      state: { mode: 'bobine', motion: 'vitesse', card: 'vite' },
      minMs: 14000,
    },
    {
      id: 'q-vite',
      text: 'Complète la phrase.',
      state: { mode: 'bobine', motion: 'loin' },
      quiz: {
        kind: 'fill',
        sentence: 'Le courant induit dans la bobine est plus intense quand la ___ de déplacement de l’aimant augmente.',
        bank: ['masse', 'couleur', 'vitesse', 'longueur'],
        answer: 2,
        explain: 'Plus l’aimant va vite, plus le flux change vite : le courant induit est plus intense.',
        details: [
          'Lentement : l’aiguille dévie **un peu**.',
          'Vite : elle dévie **beaucoup plus**.',
          'Ce qui compte, c’est la **vitesse** du changement, pas la masse ou la couleur de l’aimant.',
        ],
      },
    },
    {
      id: 'roles',
      text: 'Deux mots à connaître. L’aimant, qui crée le champ magnétique, est l’**inducteur**. La bobine, où naît le courant, est l’**induit**.',
      state: { mode: 'bobine', motion: 'loin', roles: true, card: 'roles' },
      minMs: 10000,
    },
    {
      id: 'q-roles',
      text: 'Complète la phrase.',
      state: { mode: 'bobine', motion: 'loin', roles: true },
      quiz: {
        kind: 'fill',
        sentence: 'Dans un phénomène d’induction, l’inducteur est la source du champ ___.',
        bank: ['électrique', 'magnétique', 'de pesanteur', 'lumineux'],
        answer: 1,
        explain: 'L’inducteur crée le champ magnétique (ici, l’aimant). Le circuit où apparaît le courant est l’induit.',
        details: [
          '**Inducteur** : la source du **champ magnétique** (l’aimant, ou une bobine parcourue par un courant).',
          '**Induit** : le circuit où apparaît le **courant induit** (la bobine).',
        ],
      },
    },
    {
      id: 'flux',
      text: 'Pourquoi ? Souviens-toi du **flux Φ** : la quantité de champ qui traverse la bobine. Quand l’aimant approche, Φ **monte** ; dedans, il ne bouge plus ; quand il s’en va, Φ **baisse**. L’aiguille ne dévie que pendant que Φ **change**.',
      say: 'Pourquoi ? Souviens-toi du flux, phi : la quantité de champ qui traverse la bobine. Quand l’aimant approche, phi monte ; dedans, il ne bouge plus ; quand il s’en va, phi baisse. L’aiguille ne dévie que pendant que phi change.',
      state: { mode: 'bobine', motion: 'aller-retour', showFlux: true, card: 'flux' },
      minMs: 16000,
    },
    {
      id: 'q-immobile',
      text: 'Vrai ou faux : un aimant immobile à l’intérieur d’une bobine crée un courant induit maximal si son champ est intense.',
      state: { mode: 'bobine', motion: 'dedans', showFlux: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : l’aimant est immobile, le flux ne change plus, donc le courant induit est nul, même avec un champ très intense.',
        details: [
          'Aimant **immobile** : le flux Φ reste **constant**.',
          'Pas de variation de Φ : **aucun courant induit**.',
          'Le piège : un champ **intense** ne suffit pas, il faut qu’il **change**.',
        ],
      },
    },
    {
      id: 'rotation',
      text: 'Autre façon : une **spire** fermée **tourne** entre les pôles d’un aimant en U. L’angle **θ** entre B et sa normale n change, donc le flux change : l’aiguille va et vient. C’est le principe de l’**alternateur**.',
      say: 'Autre façon : une spire fermée tourne entre les pôles d’un aimant en U. L’angle, téta, entre bé et sa normale, ène, change, donc le flux change : l’aiguille va et vient. C’est le principe de l’alternateur.',
      state: { mode: 'rotation', card: 'rotation' },
      minMs: 14000,
    },
    {
      id: 'rails',
      text: 'Encore une : une tige posée sur deux **rails**, dans un champ **constant**. On la **pousse** : la surface **S** du circuit grandit, le flux aussi, et un courant apparaît. On la tire : S diminue, courant dans l’autre sens. Elle s’arrête : plus rien.',
      say: 'Encore une : une tige posée sur deux rails, dans un champ constant. On la pousse : la surface, esse, du circuit grandit, le flux aussi, et un courant apparaît. On la tire : esse diminue, courant dans l’autre sens. Elle s’arrête : plus rien.',
      state: { mode: 'rails', card: 'surface' },
      minMs: 16000,
    },
    {
      id: 'q-rails',
      text: 'Une tige glisse sur deux rails reliés à un galvanomètre, dans un champ magnétique constant. Pourquoi un courant induit apparaît-il ?',
      state: { mode: 'rails' },
      quiz: {
        kind: 'mcq',
        options: [
          'Parce que le champ magnétique devient plus fort',
          'Parce que les rails chauffent',
          'Parce que la tige est en cuivre',
          'Parce que la surface du circuit change, donc le flux varie',
        ],
        answer: 3,
        explain: 'Le champ ne change pas, mais la surface du circuit, si : le flux Φ = B·S·cos θ varie, donc un courant induit apparaît.',
        details: [
          'Le champ **B** est **constant** : ce n’est pas lui qui change.',
          'La tige avance : la **surface S** du circuit change.',
          'Φ = B·S·cos θ change avec S : **courant induit**.',
        ],
      },
    },
    {
      id: 'fermer',
      text: 'Dernière expérience : une **bobine inductrice**, avec un générateur et un interrupteur K, devant la bobine induite. On **ferme K** : pendant que le courant I **s’installe**, l’aiguille fait un **bond**, puis revient à zéro.',
      say: 'Dernière expérience : une bobine inductrice, avec un générateur et un interrupteur, ka, devant la bobine induite. On ferme ka : pendant que le courant, i, s’installe, l’aiguille fait un bond, puis revient à zéro.',
      state: { mode: 'deux', phase: 'fermer', showFlux: true, card: 'fermer' },
      minMs: 13000,
    },
    {
      id: 'constant',
      text: 'K reste fermé : I est **constant**, le champ aussi, le flux aussi. L’aiguille reste à **zéro**.',
      say: 'Ka reste fermé : i est constant, le champ aussi, le flux aussi. L’aiguille reste à zéro.',
      state: { mode: 'deux', phase: 'constant', showFlux: true, card: 'constant' },
      minMs: 9000,
    },
    {
      id: 'ouvrir',
      text: 'On **ouvre K** : I disparaît, le flux **baisse**… et l’aiguille bondit **de l’autre côté**, puis revient à zéro.',
      say: 'On ouvre ka : i disparaît, le flux baisse… et l’aiguille bondit de l’autre côté, puis revient à zéro.',
      state: { mode: 'deux', phase: 'ouvrir', showFlux: true, card: 'ouvrir' },
      minMs: 10000,
    },
    {
      id: 'q-variable',
      text: 'Une tension induite apparaît aux bornes d’un circuit fixe plongé dans un champ magnétique :',
      state: { mode: 'deux', phase: 'constant', showFlux: true },
      quiz: {
        kind: 'mcq',
        options: ['D’intensité variable', 'De faible intensité constante', 'De forte intensité constante', 'Uniquement s’il est créé par un aimant permanent'],
        answer: 0,
        explain: 'C’est la variation du champ, donc du flux, qui crée l’induction. Un champ constant, faible ou fort, n’induit rien.',
        details: [
          'K fermé, I constant : champ **constant**, aiguille à **zéro**.',
          'Fermer ou ouvrir K : le champ **varie**, l’aiguille **bondit**.',
          'Le champ peut venir d’un aimant **ou** d’une bobine : ce qui compte, c’est qu’il **varie**.',
        ],
      },
    },
    {
      id: 'conditions',
      text: 'Conclusion : un courant induit apparaît dans un circuit **fermé** chaque fois que le **flux Φ varie** (B, S ou θ change), et il ne dure que **le temps de la variation**.',
      say: 'Conclusion : un courant induit apparaît dans un circuit fermé chaque fois que le flux, phi, varie, parce que bé, esse ou téta change. Et il ne dure que le temps de la variation.',
      state: { mode: 'bobine', motion: 'aller-retour', showFlux: true, card: 'cond' },
      minMs: 14000,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Déplace l’aimant avec le curseur, vite ou lentement, retourne-le… et regarde l’aiguille.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-panne',
      text: 'On plonge un aimant dans une bobine, mais l’aiguille du galvanomètre ne bouge pas du tout. Le galvanomètre fonctionne. Quelle est la cause la plus probable ?',
      state: { mode: 'bobine', motion: 'dedans' },
      quiz: {
        kind: 'mcq',
        options: ['L’aimant est trop puissant', 'Un fil est débranché : le circuit de la bobine est ouvert', 'L’aimant va trop vite', 'La bobine a trop de spires'],
        answer: 1,
        explain: 'Le flux varie bien, mais le courant induit ne peut circuler que dans un circuit fermé : un fil débranché suffit à tout bloquer.',
        details: [
          'Plonger l’aimant fait **varier le flux** : il devrait y avoir un courant.',
          'Mais un courant ne passe que dans un circuit **fermé**.',
          'Les pièges : un aimant plus puissant ou plus rapide donnerait un courant **plus intense**, pas nul.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : un courant induit naît dans un circuit fermé quand le flux varie, et seulement pendant la variation. Plus la variation est rapide, plus il est intense ; s’il n’y a pas de variation, il n’y a rien, même avec un champ fort.',
      state: { mode: 'bobine', motion: 'dedans', overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque situation à ce qu’on observe.',
      state: { mode: 'bobine', motion: 'dedans', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Source du champ magnétique', 'l’inducteur'],
          ['Circuit où naît le courant', 'l’induit'],
          ['Aimant déplacé plus vite', 'courant induit plus intense'],
          ['Champ intense mais constant, bobine fixe', 'aucun courant induit'],
        ],
        explain: 'L’inducteur crée le champ, l’induit est le siège du courant induit. Le courant n’existe que si le flux varie : plus vite il varie, plus il est intense.',
        details: [
          '**Inducteur** : il crée le champ (l’aimant).',
          '**Induit** : le courant y naît (la bobine).',
          '**Plus vite** → flux qui change plus vite → **courant plus intense**.',
          '**Rien ne change** → **pas de courant**, même avec un champ fort.',
        ],
      },
    },
  ],
};
