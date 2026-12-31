import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'Le blanchiment',
  question: 'Comment de l’argent sale peut-il sembler propre ?',
  beats: [
    say('Une **escroquerie** vient de rapporter 30 millions de francs. Mais cet argent est gênant : comment expliquer **d’où il vient** ?', {
      top: 'Un argent difficile à expliquer',
      flow: { clear: true, nodes: [{ id: 'v', x: 0, y: 50, icon: 'gens', label: 'Les victimes' }, { id: 'e', x: 58, y: 50, icon: 'inconnu', label: 'L’escroc', tone: 'rouge', k: 1.3 }, { id: 'q', x: 100, y: 50, icon: 'question', label: 'D’où vient cet argent ?', tone: 'violet' }], links: [{ from: 'v', to: 'e', tone: 'rouge', by: 'argent', n: 3, label: 'escroquerie' }, { from: 'e', to: 'q', tone: 'violet', dash: true }] },
    }),
    say('Cacher l’origine de cet argent, c’est du **blanchiment**. L’escroquerie qui l’a produit s’appelle l’**infraction d’origine**.', {
      top: 'Deux infractions différentes',
      boxes: { rows: [[['Infraction d’origine', 'escroquerie, corruption…', 'rouge'], ['Argent sale', 'le produit de l’infraction', 'nuit'], ['Blanchiment', 'on cache d’où il vient', 'violet']]], links: [[0, 1], [1, 2]] },
    }),
    say('On décrit souvent **trois phases**. D’abord le **placement** : l’argent entre dans un circuit, par exemple une banque.', {
      top: 'Phase 1 : le placement',
      flow: { clear: true, nodes: [{ id: 'e', x: 12, y: 50, k: 1.2, icon: 'inconnu', label: 'L’escroc', tone: 'rouge' }, { id: 'b', x: 88, y: 50, k: 1.2, icon: 'banque', label: 'Un compte', tone: 'orange', hot: true }], links: [{ from: 'e', to: 'b', tone: 'orange', by: 'argent', n: 1 }] },
    }),
    say('Ensuite l’**empilement** : on multiplie les opérations, de société en société, pour **brouiller la piste**.', {
      top: 'Phase 2 : l’empilement',
      flow: { nodes: [{ id: 'e', x: 0, y: 0, k: 1 }, { id: 'b', x: 34, y: 0, k: 1, hot: false }, { id: 's1', x: 67, y: 0, icon: 'societe', label: 'Société 1', tone: 'violet' }, { id: 's2', x: 100, y: 0, icon: 'societe', label: 'Société 2', tone: 'violet' }, { id: 's3', x: 100, y: 100, icon: 'societe', label: 'Société 3', tone: 'violet' }, { id: 's4', x: 62, y: 100, icon: 'societe', label: 'Société 4', tone: 'violet' }], links: [{ from: 'b', to: 's1', tone: 'violet', by: 'argent', n: 1 }, { from: 's1', to: 's2', tone: 'violet', by: 'facture', n: 1 }, { from: 's2', to: 's3', tone: 'violet', by: 'argent', n: 1 }, { from: 's3', to: 's4', tone: 'violet', by: 'facture', n: 1 }] },
    }),
    say('Enfin l’**intégration** : l’argent revient avec une apparence **normale**, par exemple une villa achetée au grand jour.', {
      top: 'Phase 3 : l’intégration',
      flow: { nodes: [{ id: 'v', x: 10, y: 100, icon: 'villa', label: 'Une villa', tone: 'vert', hot: true, k: 1.25 }], links: [{ from: 's4', to: 'v', tone: 'vert', by: 'argent' }] },
    }),
    pick('Touche l’endroit où l’argent **entre** dans le circuit : le placement.', 'b', ['s2', 's3', 'v'], { top: 'Retrouve le placement', flow: { nodes: [{ id: 'v', hot: false }] } }),
    q(3),
    say('Ces trois phases aident à **comprendre**. Mais au tribunal, il n’est pas obligatoire de les prouver toutes : la loi vise des **actes** précis.', {
      top: 'Un modèle, pas la loi',
      scene: { decor: 'salle', props: [['tribune', 292]], actors: [
        { id: 'j', who: 'juge', x: 292, y: -8, pose: 'parle', mood: 'determine', face: -1, say: 'Quels actes, exactement ?' },
        { id: 'a', who: 'juge', x: 120, from: 10, pose: 'montre', mood: 'neutre', face: 1 },
      ] },
    }),
    say('Quels actes ? **Transférer** l’argent, **cacher** son origine, ou encore **acheter**, garder, utiliser un bien en sachant qu’il vient d’une infraction.', {
      top: 'Les actes visés par la loi',
      boxes: { rows: [[['Convertir, transférer', 'pour cacher ou aider l’auteur', 'bleu']], [['Dissimuler, déguiser', 'l’origine, le propriétaire…', 'violet']], [['Acquérir, garder, utiliser', 'en sachant d’où vient le bien', 'orange']]] },
    }),
    q(0),
    say('Faut-il que l’escroc soit d’abord **condamné** ? Non. Mais les faits doivent établir que l’argent vient bien d’une **infraction**.', {
      top: 'Pas besoin d’attendre',
      flow: { clear: true, nodes: [{ id: 'i', x: 0, y: 50, icon: 'inconnu', label: 'Escroquerie', tone: 'rouge' }, { id: 'c', x: 50, y: 0, icon: 'marteau', label: 'Condamnation', sub: 'pas exigée', tone: 'gris', dim: true }, { id: 'p', x: 50, y: 100, icon: 'facture', label: 'Origine établie', sub: 'par les faits', tone: 'vert', hot: true }, { id: 'b', x: 100, y: 50, icon: 'juge', label: 'Poursuite pour blanchiment', tone: 'violet', k: 1.2 }], links: [{ from: 'i', to: 'p', tone: 'vert' }, { from: 'p', to: 'b', tone: 'vert', by: 'papier' }, { from: 'i', to: 'c', tone: 'gris', dash: true }] },
    }),
    say('On peut même blanchir l’argent de **sa propre** infraction. Cela s’appelle l’**autoblanchiment**.', {
      top: 'L’autoblanchiment',
      flow: { clear: true, nodes: [{ id: 'e', x: 0, y: 50, icon: 'inconnu', label: 'La même personne', tone: 'rouge', k: 1.4 }, { id: 'a', x: 100, y: 0, icon: 'argent', label: 'commet l’escroquerie', tone: 'rouge' }, { id: 'b', x: 100, y: 100, icon: 'banque', label: 'blanchit l’argent', tone: 'violet' }], links: [{ from: 'e', to: 'a', tone: 'rouge' }, { from: 'e', to: 'b', tone: 'violet' }, { from: 'a', to: 'b', tone: 'gris', by: 'argent' }] },
    }),
    q(1),
    say('Attention aux **apparences**. Un gros montant, un virement à l’étranger, une opération bizarre : ce sont des **indices**, pas des preuves.', {
      top: 'Indice ou preuve ?',
      versus: { a: { title: 'De simples indices', tone: 'orange', rows: ['Un montant élevé', 'Un virement international', 'Aucune raison économique'] }, b: { title: 'Ce qu’il faut prouver', tone: 'vert', rows: ['L’argent vient d’une infraction', 'Un acte de blanchiment', 'La personne savait'] } },
    }),
    q(2),
    say('Comment prouver que la personne **savait** ? Par des circonstances **objectives**, que tout le monde peut constater. On ne lit pas dans les pensées.', {
      top: 'Prouver la connaissance',
      boxes: { title: 'Des faits que l’on peut constater', rows: [[['Elle avait été informée', 'de l’origine de l’argent', 'bleu'], ['Facture sans rien derrière', 'aucun travail réalisé', 'orange']], [['Circuit artificiel', 'sans raison d’être', 'violet'], ['Explications contraires', 'elles changent chaque fois', 'rouge']]] },
    }),
    q(4),
    say('Dernier cas. Au guichet, une employée exécute un virement **ordinaire**. L’argent était sale, mais **rien** ne le montrait.', {
      top: 'Au guichet de la banque',
      scene: { decor: 'banque', props: [['table', 262]], actors: [
        { id: 'g', who: 'femme_politique', x: 302, y: -6, pose: 'ecrit', mood: 'content', face: -1, say: 'Voilà, c’est envoyé.' },
        { id: 'c', who: 'homme_politique', x: 156, from: 10, pose: 'parle', mood: 'neutre', face: 1 },
      ] },
    }),
    say('Est-elle **complice** ? Pas automatiquement. On juge **chaque personne** séparément : ce qu’elle a fait, et ce qu’elle savait ou aurait dû savoir.', {
      top: 'Chacun est jugé à part',
      flow: { clear: true, nodes: [{ id: 'j', x: 50, y: 0, icon: 'juge', label: 'Le tribunal', tone: 'violet', k: 1.2 }, { id: 'e', x: 0, y: 100, icon: 'inconnu', label: 'L’escroc', sub: 'il savait', tone: 'rouge' }, { id: 's', x: 50, y: 100, icon: 'toi', label: 'Le patron de la société', sub: 'fausses factures', tone: 'orange' }, { id: 'g', x: 100, y: 100, icon: 'femme', label: 'L’employée', sub: 'rien de suspect', tone: 'vert' }], links: [{ from: 'j', to: 'e', tone: 'rouge' }, { from: 'j', to: 's', tone: 'orange' }, { from: 'j', to: 'g', tone: 'vert' }] },
    }),
    q(5),
  ],
  keep: [
    ['Placement', 'l’argent entre dans un circuit', 'orange'],
    ['Empilement', 'on multiplie les opérations', 'violet'],
    ['Intégration', 'il prend une apparence normale', 'vert'],
    ['Infraction d’origine', 'à établir, sans condamnation préalable', 'rouge'],
    ['La connaissance', 'se prouve par des faits objectifs', 'bleu'],
  ],
});
