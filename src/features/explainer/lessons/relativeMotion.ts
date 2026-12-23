/**
 * Scénario : caractère relatif du mouvement et solide de référence (2nde C, leçon 1 « Le mouvement », mini-leçon 1).
 * Fil : « est-ce que tu bouges ? ça dépend » → le bus, Awa, Yao → vu par Yao (Awa bouge, la distance change) →
 * vu par le voisin (Awa ne bouge pas, la distance ne change pas) → l'élève change de point de vue → donc le
 * mouvement est relatif → solide de référence → « par rapport à » → Yao vu du bus → questions → à retenir → relier.
 */
import type { ExplainerDef } from '../types';
import { StreetStage, type StreetState } from '../stages/StreetStage';

const street: StreetState = { view: 'ground' };

export const relativeMotionExplainer: ExplainerDef<StreetState> = {
  id: 'seconde_c_physique_ch1_p1_relativite',
  title: 'Le mouvement est relatif',
  question: 'Awa bouge-t-elle, ou pas ?',
  Stage: StreetStage,
  scenes: [
    {
      id: 'intro',
      text: 'Bon, question bête : là, maintenant, est-ce que tu bouges ? Tu vas voir que la réponse, c’est… ça dépend !',
      state: { ...street },
      minMs: 4000,
    },
    {
      id: 'decor',
      text: 'Regarde ce bus. Dedans, **Awa** est assise à côté de son voisin, elle lit un livre. Et sur le trottoir, **Yao** attend.',
      state: { ...street, names: ['awa', 'yao', 'voisin'] },
      minMs: 4500,
    },
    {
      id: 'vu-par-yao',
      text: 'Pour Yao, sur le trottoir, Awa passe devant lui. Regarde la distance entre eux : elle change tout le temps. Donc Awa est **en mouvement**.',
      state: { ...street, names: ['awa', 'yao'], focus: 'awa', measure: ['awa-yao'], verdict: true },
      minMs: 5000,
    },
    {
      id: 'vu-du-bus',
      text: 'Maintenant, on regarde depuis le bus, comme son voisin. La distance entre Awa et lui ne change jamais. Donc, pour lui, Awa est **au repos**.',
      state: { view: 'bus', names: ['awa', 'voisin'], focus: 'awa', measure: ['awa-voisin'], verdict: true },
      minMs: 5500,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Change de point de vue avec les deux boutons, et regarde bien Awa à chaque fois.',
      state: { ...street, names: ['awa'], focus: 'awa', verdict: true },
      interactive: true,
    },
    {
      id: 'relatif',
      text: 'Tu as vu ? Awa est en mouvement ET au repos, en même temps ! Tout dépend de ce qu’on prend comme repère. On dit que le mouvement est **relatif**.',
      state: { ...street, names: ['awa'], focus: 'awa' },
      minMs: 5000,
    },
    {
      id: 'q-depend',
      text: 'Alors, Awa est-elle en mouvement ?',
      state: { ...street, names: ['awa'], focus: 'awa' },
      quiz: {
        kind: 'mcq',
        options: ['Oui, toujours', 'Non, jamais', 'Ça dépend de l’objet qu’on prend comme repère'],
        answer: 2,
        explain: 'Par rapport à la route, Awa est en mouvement. Par rapport au bus, elle est au repos. Ça dépend du repère.',
        details: [
          'Pour savoir si quelque chose bouge, on regarde si sa **distance** à un repère change.',
          'Repère = la route (ou Yao) : la distance entre Awa et Yao change sans arrêt. Awa est **en mouvement**.',
          'Repère = le bus (ou son voisin) : la distance entre Awa et son voisin reste la même. Awa est **au repos**.',
          'Le piège : répondre « oui » ou « non » sans dire **par rapport à quoi**. En physique, les deux réponses seules sont incomplètes.',
        ],
      },
    },
    {
      id: 'solide-reference',
      text: 'Cet objet qu’on prend comme repère, les profs l’appellent le **solide de référence**. Ici, ça peut être la route, ou bien le bus.',
      state: { ...street, focus: 'bus' },
      minMs: 4500,
    },
    {
      id: 'par-rapport',
      text: 'Donc retiens bien : on ne dit jamais « il bouge » tout seul. On dit toujours « il bouge **par rapport à** quelque chose ».',
      state: { ...street, focus: 'bus' },
      minMs: 4500,
    },
    {
      id: 'yao-recule',
      text: 'Et Yao ? Par rapport à la route, il est au repos. Mais regarde depuis le bus : il recule ! Par rapport au bus, Yao est **en mouvement**.',
      state: { view: 'bus', names: ['yao'], focus: 'yao', verdict: true },
      minMs: 5500,
    },
    {
      id: 'q-livre',
      text: 'Complète :',
      state: { view: 'bus', names: ['awa'], focus: 'awa' },
      quiz: {
        kind: 'fill',
        sentence: 'Le livre d’Awa est au repos par rapport ___ .',
        bank: ['à la route', 'au bus', 'à Yao', 'aux arbres'],
        answer: 1,
        explain: 'Le livre reste à la même place dans le bus : sa distance au bus ne change pas. Il est au repos par rapport au bus.',
        details: [
          'Le livre est dans les mains d’Awa, assise dans le bus. Quand le bus avance, le livre avance avec lui : sa distance aux sièges du bus **ne change pas**.',
          'Donc le livre est **au repos par rapport au bus**.',
          'Par rapport à la route, à Yao ou aux arbres, la distance change sans arrêt : là, le livre est **en mouvement**.',
        ],
      },
    },
    {
      id: 'q-arbre',
      text: 'Un arbre, au bord de la route. Par rapport à quoi est-il en mouvement ?',
      state: { view: 'bus', focus: 'tree' },
      quiz: {
        kind: 'mcq',
        options: ['Par rapport à la route', 'Par rapport au trottoir', 'Par rapport au bus', 'Par rapport à Yao'],
        answer: 2,
        explain: 'L’arbre ne bouge pas par rapport au sol. Mais vu depuis le bus, il recule : par rapport au bus, il est en mouvement.',
        details: [
          'L’arbre est planté dans le sol. Sa distance à la route, au trottoir et à Yao (qui attend) **ne change pas** : par rapport à eux, il est **au repos**.',
          'Le bus, lui, avance. Donc la distance entre l’arbre et le bus **change** : par rapport au bus, l’arbre est **en mouvement**. Depuis le bus, on le voit reculer.',
          'Retiens : même un arbre peut être « en mouvement », si on choisit le bon solide de référence.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Bon, retenons tout ça. Par rapport au bus, Awa est au repos. Par rapport à la route, elle est en mouvement. Le mouvement est relatif : on précise toujours le **solide de référence**.',
      state: { ...street, overlay: 'recap' },
      minMs: 7000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque phrase à ce qui va avec.',
      state: { ...street, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Le bus, par rapport à la route', 'en mouvement'],
          ['Awa, par rapport au bus', 'au repos'],
          ['L’objet pris comme repère', 'le solide de référence'],
          ['« Ça dépend du repère »', 'le mouvement est relatif'],
        ],
        explain: 'Le bus bouge par rapport à la route, Awa est au repos par rapport au bus, le repère s’appelle le solide de référence, et le mouvement est relatif.',
        details: [
          '**Le bus, par rapport à la route → en mouvement** : sa distance à la route change.',
          '**Awa, par rapport au bus → au repos** : sa distance au bus ne change pas.',
          '**L’objet pris comme repère → le solide de référence**.',
          '**« Ça dépend du repère » → le mouvement est relatif**.',
        ],
      },
    },
  ],
};
