import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'La TVA et les grands impôts',
  question: 'Quand tu achètes un sac, qui paie la TVA ?',
  beats: [
    say('Tu achètes un sac affiché **11 800 francs**. Dans ce prix, **1 800 francs** n’appartiennent pas à la vendeuse. Où vont-ils ?', {
      top: 'À la boutique',
      scene: { decor: 'boutique', props: [['table', 262]], actors: [
        { id: 'v', who: 'commercante', x: 300, y: -6, pose: 'parle', mood: 'content', face: -1, say: 'Ça fait 11 800 francs.' },
        { id: 'e', who: 'eleve_fille', x: 150, from: 20, pose: 'reflechit', mood: 'neutre', face: 1 },
      ] },
    }),
    say('C’est la **TVA**, la taxe sur la valeur ajoutée. Au taux normal, elle vaut **18 %** du prix hors taxe. Suivons le sac depuis l’atelier.', {
      top: 'Le trajet du sac',
      flow: { clear: true, nodes: [{ id: 'at', x: 0, y: 100, icon: 'usine', label: 'Atelier', tone: 'orange' }, { id: 'bo', x: 50, y: 100, icon: 'boutique', label: 'Boutique', tone: 'violet' }, { id: 'toi', x: 100, y: 100, icon: 'toi', label: 'Toi' }], links: [{ from: 'at', to: 'bo', tone: 'orange', by: 'sac', n: 1 }, { from: 'bo', to: 'toi', tone: 'violet', by: 'sac', n: 1 }] },
    }),
    say('L’atelier vend le sac **6 000 francs** hors taxe. Il ajoute 18 %, soit **1 080 francs**. Pour simplifier, il n’a rien à déduire : il les reverse à l’État.', {
      top: '1. L’atelier vend à la boutique',
      flow: { nodes: [{ id: 'et', x: 50, y: 0, icon: 'etat', label: 'État', tone: 'vert', k: 1.2 }], links: [{ from: 'at', to: 'et', tone: 'vert', pay: '1 080', by: 'piece' }], calc: ['TVA de l’atelier : 18 % × 6 000 = 1 080'] },
    }),
    say('La boutique te vend le sac **10 000 francs** hors taxe. Elle encaisse **1 800 francs** de TVA en plus : c’est la TVA **collectée**.', {
      top: '2. La boutique te vend le sac',
      flow: { links: [{ from: 'toi', to: 'bo', tone: 'bleu', pay: '1 800', by: 'piece' }, { from: 'bo', to: 'toi', tone: 'violet', by: 'sac', n: 1 }], calc: ['Collectée : 18 % × 10 000 = 1 800'] },
    }),
    say('Mais elle a déjà payé **1 080 francs** de TVA à l’atelier en achetant le sac. Elle a le droit de les enlever : c’est la TVA **déductible**.', {
      top: '3. Ce qu’elle a déjà payé',
      flow: { links: [{ from: 'bo', to: 'at', tone: 'orange', pay: '1 080', by: 'piece' }, { from: 'at', to: 'bo', tone: 'orange', by: 'sac', n: 1 }], calc: ['Collectée : 18 % × 10 000 = 1 800', 'Déductible : 18 % × 6 000 = 1 080'] },
    }),
    say('Elle ne reverse donc à l’État que la **différence** : 1 800 moins 1 080, soit **720 francs**.', {
      top: '4. Ce qu’elle reverse',
      flow: { links: [{ from: 'bo', to: 'et', tone: 'vert', pay: '720', by: 'piece' }], calc: ['Collectée : 18 % × 10 000 = 1 800', 'Déductible : 18 % × 6 000 = 1 080', 'À reverser : 1 800 − 1 080 = 720'] },
    }),
    q(1),
    say('Regarde ce que l’État a reçu : 1 080 de l’atelier et 720 de la boutique. En tout, **1 800 francs**. C’est exactement ce que **toi**, tu as payé.', {
      top: 'Le compte est bon',
      flow: { nodes: [{ id: 'et', val: '1 800', k: 1.35 }], unlink: ['bo>at', 'at>bo', 'bo>toi'], calc: ['1 080 + 720 = 1 800'] },
    }),
    pick('Alors, touche celui qui **supporte** vraiment la TVA.', 'toi', ['at', 'bo', 'et'], {
      top: 'Qui paie au bout du compte ?',
      flow: { nodes: [{ id: 'et', val: '', k: 1.1 }], unlink: ['*'], calc: [] },
    }),
    say('Les entreprises ne font que **collecter** la taxe et la reverser. Celui qui la supporte, c’est le **consommateur final**.', {
      top: 'Qui paie au bout du compte ?',
      flow: { nodes: [{ id: 'toi', hot: true, k: 1.4 }], links: [{ from: 'toi', to: 'bo', tone: 'bleu', by: 'piece' }, { from: 'bo', to: 'et', tone: 'vert', by: 'piece' }, { from: 'bo', to: 'at', tone: 'orange', by: 'piece' }, { from: 'at', to: 'et', tone: 'vert', by: 'piece' }] },
    }),
    q(2),
    say('Une entreprise **informelle**, elle, ne déclare rien. L’État perd cette recette, et l’entreprise ne peut pas déduire la TVA de ses achats.', {
      top: 'Et l’entreprise informelle ?',
      flow: { clear: true, nodes: [{ id: 'f', x: 0, y: 100, icon: 'usine', label: 'Fournisseur', tone: 'orange' }, { id: 'i', x: 50, y: 100, icon: 'boutique', label: 'Vendeur non déclaré', tone: 'gris' }, { id: 'c', x: 100, y: 100, icon: 'toi', label: 'Client' }, { id: 'e', x: 50, y: 0, icon: 'etat', label: 'État', tone: 'vert', k: 1.2 }], links: [{ from: 'i', to: 'f', tone: 'orange', by: 'piece', label: 'TVA perdue' }, { from: 'c', to: 'i', by: 'piece' }, { from: 'i', to: 'e', cut: true, by: 'piece', n: 1 }] },
    }),
    say('Deuxième impôt : l’**impôt sur les sociétés**. Il ne porte pas sur les ventes, mais sur le **bénéfice**, ce qui reste quand les charges sont payées.', {
      top: 'L’impôt sur les sociétés',
      chart: { kind: 'barres', title: 'Une société, en millions de francs', data: [['Ventes', 100, 'bleu'], ['Charges', 60, 'gris'], ['Bénéfice', 40, 'vert']] },
    }),
    say('Le taux de droit commun est de **25 %**. Pour un bénéfice de **40 millions**, la société verse un quart, soit **10 millions** de francs.', {
      top: 'Un quart du bénéfice',
      chart: { kind: 'parts', title: 'Bénéfice de 40 millions de francs', data: [['Impôt', 25, 'rouge'], ['Reste à la société', 75, 'vert']] },
    }),
    q(0),
    say('Sur un **salaire**, l’impôt est retenu avant même le virement. C’est l’**employeur** qui le prélève chaque mois et le verse à l’administration.', {
      top: 'L’impôt sur les salaires',
      flow: { clear: true, nodes: [{ id: 'e', x: 0, y: 50, icon: 'societe', label: 'L’employeur', tone: 'orange', k: 1.2 }, { id: 's', x: 100, y: 100, icon: 'salarie', label: 'Le salarié', sub: 'reçoit le reste' }, { id: 'a', x: 100, y: 0, icon: 'etat', label: 'L’administration', tone: 'vert' }], links: [{ from: 'e', to: 'a', tone: 'vert', by: 'piece', label: 'impôt retenu' }, { from: 'e', to: 's', by: 'argent', label: 'salaire net' }] },
    }),
    say('Et plus le salaire est élevé, plus le taux monte, **tranche par tranche** : le barème est **progressif**.', {
      top: 'Un barème progressif',
      boxes: { rows: [[['Première tranche', 'taux faible', 'vert'], ['Deuxième tranche', 'taux moyen', 'orange'], ['Troisième tranche', 'taux élevé', 'rouge']]], links: [[0, 1], [1, 2]] },
    }),
    q(3),
    say('À la frontière, une marchandise importée paie des **droits de douane** : de **0 à 35 %** de sa valeur, selon le tarif commun de l’**UEMOA**.', {
      top: 'Les droits de douane',
      scene: { decor: 'port', props: [['caisses', 268, 1.1]], actors: [
        { id: 'd', who: 'femme_politique', x: 190, pose: 'ecrit', mood: 'neutre', face: 1, say: 'Valeur en douane ?' },
        { id: 'i', who: 'homme_politique', x: 344, from: 400, pose: 'parle', mood: 'neutre', face: -1 },
      ] },
    }),
    say('Et une **plateforme étrangère**, qui vend en ligne sans aucun bureau dans le pays ? Dès **50 millions** de francs de ventes par an, elle est imposée.', {
      top: 'Les plateformes en ligne',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 0, icon: 'gens', label: 'Clients du pays' }, { id: 'p', x: 100, y: 50, icon: 'nuage', label: 'Plateforme étrangère', sub: 'aucun bureau ici', tone: 'violet', k: 1.3 }, { id: 'e', x: 0, y: 100, icon: 'etat', label: 'État', tone: 'vert' }], links: [{ from: 'c', to: 'p', by: 'argent', label: 'achats' }, { from: 'p', to: 'e', tone: 'vert', by: 'piece', label: 'impôt' }] },
    }),
    say('L’État suppose un bénéfice de **10 %** des ventes, et en prend **30 %**. Pour 200 millions de ventes, cela fait **6 millions** d’impôt.', {
      top: 'Un bénéfice supposé',
      flow: { calc: ['10 % × 200 millions = 20 millions', '30 % × 20 millions = 6 millions'] },
    }),
    say('Le raccourci : **3 %** des ventes. Mais attention, **sous le seuil** de 50 millions, ce régime ne s’applique pas du tout.', {
      top: 'Le raccourci et le seuil',
      flow: { calc: ['3 % × 200 millions = 6 millions', 'Sous 50 millions de ventes : rien'] },
    }),
    q(4),
    q(5),
  ],
  keep: [
    ['TVA', '18 % ; collectée moins déductible', 'vert'],
    ['Qui la supporte', 'le consommateur final', 'bleu'],
    ['Sociétés', '25 % du bénéfice', 'rouge'],
    ['Salaires', 'retenus par l’employeur, barème progressif', 'orange'],
    ['Plateformes', '3 % des ventes, à partir de 50 millions', 'violet'],
  ],
});
