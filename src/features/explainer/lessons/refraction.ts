/**
 * Scénario : les lois de Snell-Descartes pour la réfraction (1re C/D, leçon 13 « Réflexion et réfraction »,
 * mini-leçon 3). Explication « ciblée » n° 13 (fondateur, 2026-12-26).
 * Fil : un laser passe de l'air dans l'eau, le rayon se brise → la normale, i₁ et i₂ → 1re loi : le plan
 * d'incidence → on tourne le laser : n₁ sin i₁ reste égal à n₂ sin i₂ → 2e loi → plus réfringent : plus près de
 * la normale (eau, puis verre) → piège : 30° avec la surface = 60° avec la normale → le calcul (40,6°) → piège :
 * la réflexion, r = i₁ → le verre sous 30° (19,5°) → l'élève tourne le laser → à retenir → relier.
 * Voix : « i un », « i deux », « ène un », « ène deux », « sinus » ; nombres en toutes lettres ; le point I n'est
 * pas nommé à voix haute.
 */
import type { ExplainerDef } from '../types';
import { RefractionStage, type RefractionState } from '../stages/RefractionStage';

export const refractionExplainer: ExplainerDef<RefractionState> = {
  id: 'premiere_c_physique_l13_p03_snell_descartes',
  title: 'Le rayon se brise : Snell-Descartes',
  question: 'Comment prévoir l’angle du rayon réfracté ?',
  Stage: RefractionStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un faisceau **laser** passe de l’**air** dans l’**eau**. Au point d’arrivée **I**, il change brusquement de direction : il se **brise**. C’est la **réfraction**.',
      say: 'Un faisceau laser passe de l’air dans l’eau. Au point d’arrivée, il change brusquement de direction : il se brise. C’est la réfraction.',
      state: { mode: 'bench', i1: 50, card: 'brise' },
      minMs: 11000,
    },
    {
      id: 'normale',
      text: 'On trace la **normale** : la droite perpendiculaire à la surface en I. Les angles se mesurent **depuis la normale** : **i₁**, l’angle d’incidence, et **i₂**, l’angle de réfraction.',
      say: 'On trace la normale : la droite perpendiculaire à la surface, au point d’arrivée. Les angles se mesurent depuis la normale : i un, l’angle d’incidence, et i deux, l’angle de réfraction.',
      state: { mode: 'bench', i1: 50, angles: true, card: 'normale' },
      minMs: 14000,
    },
    {
      id: 'plan',
      text: '**Première loi** : le rayon incident, la normale et le rayon réfracté sont dans un **même plan**, le **plan d’incidence**.',
      state: { mode: 'plane', card: 'plan' },
      minMs: 11000,
    },
    {
      id: 'q-plan',
      text: 'La première loi de Snell-Descartes pour la réfraction affirme que :',
      state: { mode: 'plane' },
      quiz: {
        kind: 'mcq',
        options: ['Les angles i₁ et i₂ sont toujours égaux', 'Le rayon réfracté est perpendiculaire au rayon incident', 'Le rayon incident et le rayon réfracté sont dans un même plan, le plan d’incidence', 'L’indice du premier milieu est toujours le plus grand'],
        answer: 2,
        explain: 'Première loi : le rayon incident, la normale et le rayon réfracté sont dans un même plan, le plan d’incidence. Elle a la même forme que la première loi de la réflexion.',
        details: [
          'Le rayon incident et la normale définissent un **plan**.',
          'Le rayon réfracté reste **dans ce plan** : il ne part pas « de côté ».',
          'C’est le **plan d’incidence**.',
        ],
      },
    },
    {
      id: 'toujours',
      text: 'Tournons le laser. Quand i₁ change, i₂ change aussi… mais **n₁·sin i₁** reste toujours **égal** à **n₂·sin i₂**.',
      say: 'Tournons le laser. Quand l’angle d’incidence change, l’angle de réfraction change aussi… mais ène un fois sinus de i un reste toujours égal à ène deux fois sinus de i deux.',
      state: { mode: 'bench', sweep: true, angles: true, calc: true, card: 'toujours' },
      minMs: 18000,
    },
    {
      id: 'loi',
      text: 'C’est la **deuxième loi** de Snell-Descartes : **n₁·sin i₁ = n₂·sin i₂**, où n₁ et n₂ sont les **indices** des deux milieux : 1,00 pour l’air, 1,33 pour l’eau.',
      say: 'C’est la deuxième loi de Snell-Descartes : ène un fois sinus de i un égale ène deux fois sinus de i deux, où ène un et ène deux sont les indices des deux milieux : un pour l’air, et un virgule trois trois pour l’eau.',
      state: { mode: 'bench', i1: 60, angles: true, calc: true, card: 'loi' },
      minMs: 15000,
    },
    {
      id: 'q-loi',
      text: 'Complète la loi.',
      state: { mode: 'bench', i1: 60, angles: true, calc: true },
      quiz: {
        kind: 'fill',
        sentence: 'La deuxième loi de Snell-Descartes pour la réfraction s’écrit n₁ × sin i₁ = n₂ × ___.',
        bank: ['i₂', 'sin i₂', 'sin i₁', 'cos i₂'],
        answer: 1,
        explain: 'n₁ sin i₁ = n₂ sin i₂ : ce sont les sinus des angles qui interviennent, pas les angles eux-mêmes.',
        details: [
          'Chaque milieu a son **indice** : n₁ et n₂.',
          'On multiplie chaque indice par le **sinus** de l’angle de son côté.',
          'Donc **n₁ sin i₁ = n₂ sin i₂**.',
        ],
      },
    },
    {
      id: 'refringent',
      text: 'L’eau (1,33) a un indice plus grand que l’air : elle est **plus réfringente**, et i₂ < i₁ : le rayon **se rapproche de la normale**. Le verre (1,5) le rapproche **encore plus**.',
      say: 'L’eau, un virgule trente-trois, a un indice plus grand que l’air : elle est plus réfringente, et l’angle de réfraction est plus petit : le rayon se rapproche de la normale. Le verre, un virgule cinq, le rapproche encore plus.',
      state: { mode: 'bench', i1: 50, angles: true, compare: true, card: 'refringent' },
      minMs: 16000,
    },
    {
      id: 'q-refringent',
      text: 'Vrai ou faux : quand la lumière passe de l’air (n = 1,00) dans l’eau (n = 1,33), le rayon réfracté s’écarte de la normale.',
      say: 'Vrai ou faux : quand la lumière passe de l’air, d’indice un, dans l’eau, d’indice un virgule trente-trois, le rayon réfracté s’écarte de la normale.',
      state: { mode: 'bench', i1: 50, angles: true, compare: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : l’eau est plus réfringente que l’air (1,33 > 1,00), donc i₂ < i₁ : le rayon se rapproche de la normale.',
        details: [
          'Le milieu le **plus réfringent** a le **plus grand indice** : ici l’eau.',
          'n₁ < n₂ donne **i₂ < i₁**.',
          'Le rayon se **rapproche** de la normale.',
        ],
      },
    },
    {
      id: 'surface',
      text: 'Piège : un rayon arrive en faisant **30° avec la surface** de l’eau. L’angle d’incidence se compte depuis la **normale** : i₁ = 90° − 30° = **60°**.',
      say: 'Piège : un rayon arrive en faisant trente degrés avec la surface de l’eau. L’angle d’incidence se compte depuis la normale : quatre-vingt-dix moins trente, soit soixante degrés.',
      state: { mode: 'bench', i1: 60, angles: true, surface: true, card: 'surface' },
      minMs: 14000,
    },
    {
      id: 'calcul',
      text: 'On isole **sin i₂ = n₁·sin i₁ / n₂** = sin 60° / 1,33 ≈ 0,651, puis on prend l’arcsinus : **i₂ ≈ 40,6°**.',
      say: 'On isole sinus de i deux, égale ène un fois sinus de i un, divisé par ène deux : sinus de soixante degrés divisé par un virgule trente-trois, environ zéro virgule six cent cinquante et un. Puis on prend l’arcsinus : environ quarante virgule six degrés.',
      state: { mode: 'bench', i1: 60, angles: true, calc: true, card: 'calcul' },
      minMs: 16000,
    },
    {
      id: 'q-calcul',
      text: 'Un rayon passe de l’air (n₁ = 1,00) dans l’eau (n₂ = 1,33) sous une incidence de 45°. L’angle de réfraction vaut environ :',
      say: 'Un rayon passe de l’air, d’indice un, dans l’eau, d’indice un virgule trente-trois, sous une incidence de quarante-cinq degrés. L’angle de réfraction vaut environ :',
      state: { mode: 'bench', i1: 45, angles: true },
      quiz: {
        kind: 'mcq',
        options: ['58,9°', '45°', '19,5°', '32,1°'],
        answer: 3,
        explain: 'sin i₂ = sin 45° / 1,33 ≈ 0,532, d’où i₂ ≈ 32,1°. C’est plus petit que 45° : le rayon se rapproche de la normale.',
        details: [
          'On isole **sin i₂ = n₁ sin i₁ / n₂**.',
          'sin i₂ = 0,707 / 1,33 ≈ **0,532**.',
          'Arcsinus : **i₂ ≈ 32,1°**, plus petit que i₁.',
        ],
      },
    },
    {
      id: 'reflexion',
      text: 'Une partie de la lumière **rebondit** sur la surface : c’est la **réflexion**. Sa loi est différente : l’angle de réflexion **r est égal à i₁**. Les indices n’y interviennent pas !',
      say: 'Une partie de la lumière rebondit sur la surface : c’est la réflexion. Sa loi est différente : l’angle de réflexion est égal à l’angle d’incidence. Les indices n’y interviennent pas !',
      state: { mode: 'bench', i1: 50, angles: true, reflect: true, card: 'reflexion' },
      minMs: 14000,
    },
    {
      id: 'q-reflexion',
      text: 'La deuxième loi de la réflexion s’énonce correctement :',
      state: { mode: 'bench', i1: 50, angles: true, reflect: true },
      quiz: {
        kind: 'mcq',
        options: ['L’angle de réflexion égale l’angle d’incidence', 'n₁ sin i₁ = n₂ sin i₂', 'L’angle de réflexion égale l’angle de réfraction', 'Le rayon réfléchi change de milieu'],
        answer: 0,
        explain: 'Réflexion : r = i₁. La relation n₁ sin i₁ = n₂ sin i₂ est celle de la réfraction, quand la lumière change de milieu.',
        details: [
          'Le rayon **réfléchi** reste dans le **même milieu**.',
          'Sa loi : **r = i₁**, sans les indices.',
          '**n₁ sin i₁ = n₂ sin i₂** : c’est la **réfraction**.',
        ],
      },
    },
    {
      id: 'verre',
      text: 'Avec du **verre** (n₂ = 1,5) sous 30° : sin i₂ = sin 30° / 1,5 ≈ 0,333, donc **i₂ ≈ 19,5°**. L’expérience donne bien 19,5° !',
      say: 'Avec du verre, d’indice un virgule cinq, sous trente degrés : sinus de i deux égale sinus de trente degrés divisé par un virgule cinq, environ zéro virgule trois cent trente-trois, donc environ dix-neuf virgule cinq degrés. L’expérience donne bien dix-neuf virgule cinq degrés !',
      state: { mode: 'bench', medium: 'verre', i1: 30, angles: true, calc: true, card: 'verre' },
      minMs: 17000,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Tourne le laser : un petit angle, un moyen, un grand. Puis change de milieu.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-verre',
      text: 'Complète la phrase.',
      state: { mode: 'bench', medium: 'verre', i1: 45, angles: true },
      quiz: {
        kind: 'fill',
        sentence: 'Un rayon passe de l’air dans un verre d’indice 1,5 sous une incidence de 45° : l’angle de réfraction vaut environ ___°.',
        bank: ['45', '28', '62', '19,5'],
        answer: 1,
        explain: 'sin i₂ = sin 45° / 1,5 ≈ 0,471, d’où i₂ ≈ 28°.',
        details: [
          '**sin i₂ = n₁ sin i₁ / n₂** = 0,707 / 1,5.',
          'sin i₂ ≈ **0,471**.',
          'Arcsinus : **i₂ ≈ 28°** (19,5° correspondrait à une incidence de 30°).',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : les angles se comptent depuis la normale, tout se passe dans le plan d’incidence, et n₁·sin i₁ = n₂·sin i₂. Dans un milieu plus réfringent, le rayon se rapproche de la normale. Et pour la réflexion : r = i₁.',
      say: 'Retenons : les angles se comptent depuis la normale, tout se passe dans le plan d’incidence, et ène un fois sinus de i un égale ène deux fois sinus de i deux. Dans un milieu plus réfringent, le rayon se rapproche de la normale. Et pour la réflexion, l’angle de réflexion égale l’angle d’incidence.',
      state: { mode: 'bench', i1: 50, angles: true, overlay: 'recap' },
      minMs: 18000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', i1: 50, angles: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Deuxième loi de la réfraction', 'n₁ sin i₁ = n₂ sin i₂'],
          ['Milieu le plus réfringent', 'Celui qui a le plus grand indice'],
          ['sin i₂', 'n₁ sin i₁ / n₂'],
          ['Première loi', 'Incident et réfracté dans un même plan'],
        ],
        explain: 'Première loi : le rayon incident et le rayon réfracté sont dans le plan d’incidence. Deuxième loi : n₁ sin i₁ = n₂ sin i₂, d’où sin i₂ = n₁ sin i₁ / n₂, puis l’arcsinus. Le milieu le plus réfringent a le plus grand indice. Ne pas confondre avec r = i₁ de la réflexion.',
        details: [
          '**n₁ sin i₁ = n₂ sin i₂** : la deuxième loi.',
          'Plus **réfringent** = plus grand **indice**.',
          '**sin i₂ = n₁ sin i₁ / n₂**, puis l’arcsinus.',
          'Première loi : tout dans le **plan d’incidence**.',
        ],
      },
    },
  ],
};
