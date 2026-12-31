import { lesson, q, say } from '../types';

export default lesson({
  title: 'Les interruptions',
  question: 'Comment le microcontrôleur réagit-il sans surveiller ?',
  beats: [
    say('Tu cuisines et tu attends un colis. Tu ouvres la porte toutes les dix secondes ? Non : tu attends que la **sonnette** te prévienne.', {
      top: 'Attendre la sonnette',
      scene: { decor: 'bureau', props: [['marmite', 150]], actors: [
        { id: 'a', who: 'commercante', x: 214, pose: 'montre', mood: 'surpris', face: -1, say: 'Ding dong ! J’arrive.' },
      ] },
    }),
    say('Le microcontrôleur fait pareil. Au lieu de surveiller une broche en boucle, il **travaille**, et un événement vient l’**interrompre**.', {
      top: 'Il travaille, puis ça sonne',
      flow: { clear: true, nodes: [{ id: 'e', x: 0, y: 50, icon: 'sonnette', label: 'Un événement', tone: 'orange', k: 1.2 }, { id: 'p', x: 100, y: 50, icon: 'puce', label: 'Le PIC', sub: 'il exécute son programme', tone: 'vert', k: 1.5 }], links: [{ from: 'e', to: 'p', tone: 'orange', by: 'sonnette', n: 1 }] },
    }),
    say('L’interruption est **asynchrone** : elle arrive à un moment **imprévisible**. Un saut écrit dans le programme, lui, est **synchrone**.', {
      top: 'Prévu ou imprévu ?',
      versus: { a: { title: 'Synchrone', tone: 'bleu', rows: ['Écrit dans le programme', 'goto, call, btfss', 'On sait quand'] }, b: { title: 'Asynchrone', tone: 'orange', rows: ['Provoqué par un événement', 'une interruption', 'On ne sait pas quand'] } },
    }),
    q(0),
    say('Quatre événements peuvent sonner : la broche **RB0**, les broches **RB4 à RB7**, le débordement du **Timer0**, la fin d’une écriture en **EEPROM**.', {
      top: 'Les quatre sources',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, txt: 'RB0', label: 'Front sur RB0', tone: 'bleu' }, { id: 'b', x: 100, y: 0, txt: 'RB4', label: 'Changement RB4 à RB7', tone: 'violet' }, { id: 'c', x: 0, y: 100, icon: 'horloge', label: 'Débordement du Timer0', tone: 'orange' }, { id: 'd', x: 100, y: 100, icon: 'livre', label: 'Fin d’écriture EEPROM', tone: 'turquoise' }, { id: 'p', x: 50, y: 50, icon: 'puce', label: 'Le PIC', tone: 'vert', k: 1.35 }], links: [{ from: 'a', to: 'p', by: 'sonnette', n: 1 }, { from: 'b', to: 'p', tone: 'violet', by: 'sonnette', n: 1 }, { from: 'c', to: 'p', tone: 'orange', by: 'sonnette', n: 1 }, { from: 'd', to: 'p', tone: 'turquoise', by: 'sonnette', n: 1 }] },
    }),
    say('Chaque source a son bouton d’**autorisation** et son **drapeau**. L’événement lève le drapeau ; le bouton dit s’il a le droit d’interrompre.', {
      top: 'Un bouton et un drapeau par source',
      table: { tables: [[{ id: 't', head: ['Source', 'Autorisation', 'Drapeau'], rows: [['RB0', 'INTE', 'INTF'], ['RB4 à RB7', 'RBIE', 'RBIF'], ['Timer0', 'T0IE', 'T0IF'], ['EEPROM', 'EEIE', 'EEIF']] }]] },
    }),
    q(2),
    say('Et un **interrupteur général** commande tout : **GIE**. S’il est coupé, aucune sonnerie ne passe, même autorisée.', {
      top: 'L’interrupteur général : GIE',
      flow: { clear: true, nodes: [{ id: 's', x: 0, y: 50, icon: 'horloge', label: 'Timer0', sub: 'autorisé', tone: 'orange' }, { id: 'g', x: 50, y: 50, txt: 'GIE', label: 'GIE = 0', tone: 'rouge', k: 1.2 }, { id: 'p', x: 100, y: 50, icon: 'puce', label: 'Le PIC', sub: 'n’entend rien', tone: 'gris', k: 1.1 }], links: [{ from: 's', to: 'g', tone: 'orange', by: 'sonnette', n: 1 }, { from: 'g', to: 'p', cut: true, by: 'sonnette', n: 1 }] },
    }),
    say('Tous ces boutons sont les bits du registre **INTCON**. Pour autoriser seulement le **Timer0**, deux bits passent à 1 : son bouton **et** l’interrupteur général.', {
      top: 'Le registre INTCON',
      table: { tables: [[{ id: 'r', head: ['GIE', 'EEIE', 'T0IE', 'INTE', 'RBIE', 'T0IF', 'INTF', 'RBIF'], rows: [['1', '0', '1', '0', '0', '0', '0', '0']], mark: { '0,0': 'vert', '0,2': 'vert' } }]], note: '1010 0000 en binaire = A0h' },
    }),
    q(1),
    say('L’événement arrive. Le PIC **termine** son instruction, coupe l’interrupteur général, **note** où il en était, puis saute à une adresse fixe.', {
      top: 'Ce que fait le PIC, tout seul',
      table: { tables: [[{ id: 'e', head: ['', 'Ce qu’il fait', 'Pourquoi'], rows: [['1', 'finit l’instruction', 'ne rien casser'], ['2', 'met GIE à 0', 'ne pas être dérangé'], ['3', 'range l’adresse (pile)', 'pouvoir revenir'], ['4', 'saute en 0004h', 'la routine est là']], tone: 'nuit', mark: { '0,0': 'bleu', '1,0': 'rouge', '2,0': 'violet', '3,0': 'vert' } }]] },
    }),
    say('Là se trouve la **routine**. Elle traite l’événement, **baisse le drapeau**, puis rend la main avec **retfie**, qui rallume l’interrupteur général.', {
      top: 'Ce que fait la routine',
      flow: { clear: true, nodes: [{ id: 'p', x: 0, y: 50, icon: 'ordinateur', label: 'Programme', k: 1.2 }, { id: 'r', x: 100, y: 50, icon: 'puce', label: 'Routine', tone: 'vert', k: 1.2 }, { id: 'd', x: 100, y: 0, icon: 'drapeau', label: 'Drapeau baissé', tone: 'orange' }], links: [{ from: 'p', to: 'r', tone: 'orange', by: 'sonnette', n: 1, label: 'saut' }, { from: 'r', to: 'p', tone: 'vert', by: 'coche', n: 1, label: 'retfie' }, { from: 'r', to: 'd', tone: 'orange' }] },
    }),
    say('Et si on **oublie** de baisser le drapeau ? Le PIC croit que ça sonne encore. À peine sorti, il repart dans la routine, **sans fin**.', {
      top: 'Le drapeau oublié',
      flow: { nodes: [{ id: 'd', icon: 'drapeau', label: 'Drapeau encore levé', tone: 'rouge', hot: true }, { id: 'p', dim: true, label: 'Programme bloqué' }], links: [{ from: 'p', to: 'r', tone: 'rouge', by: 'sonnette', n: 3 }, { from: 'r', to: 'p', tone: 'rouge', by: 'croix', n: 3 }], unlink: ['r>d'] },
    }),
    q(3),
    say('Un détail vital : le programme se servait peut-être de **W** et de **STATUS**. La routine doit donc les **ranger** en entrant, et les **rendre** en sortant.', {
      top: 'Ranger, puis rendre',
      flow: { clear: true, nodes: [{ id: 'w', x: 0, y: 0, txt: 'W', label: 'Registre W', tone: 'bleu', k: 1.1 }, { id: 's', x: 0, y: 100, txt: 'ST', label: 'Registre STATUS', tone: 'violet', k: 1.1 }, { id: 'm', x: 100, y: 50, icon: 'valise', label: 'La mémoire', sub: 'bien à l’abri', tone: 'orange', k: 1.35 }], links: [{ from: 'w', to: 'm', by: 'papier', n: 1 }, { from: 'm', to: 'w', by: 'coche', n: 1 }, { from: 's', to: 'm', tone: 'violet', by: 'papier', n: 1 }, { from: 'm', to: 's', tone: 'violet', by: 'coche', n: 1 }] },
    }),
    say('Pour rendre W, on évite **movf** : elle modifie STATUS, qu’on vient juste de rendre. On choisit **swapf**, qui ne touche à **aucun** indicateur.', {
      top: 'Quelle instruction choisir ?',
      versus: { a: { title: 'movf', tone: 'rouge', rows: ['Copie la valeur', 'Modifie le bit Z', 'STATUS est abîmé'] }, b: { title: 'swapf', tone: 'vert', rows: ['Copie en échangeant', 'Ne modifie rien d’autre', 'STATUS est intact'] } },
    }),
    q(4),
    say('Mais **swapf** échange les deux moitiés de l’octet : 3C devient C3. On la fait donc **deux fois**, et la valeur d’origine revient.', {
      voix: 'Mais souape-èfe échange les deux moitiés de l’octet : trois cé devient cé trois. On la fait donc deux fois, et la valeur d’origine revient.',
      top: 'Deux échanges, retour au départ',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, txt: '3C', label: 'Au départ', k: 1.2 }, { id: 'b', x: 50, y: 50, txt: 'C3', label: 'Après un échange', tone: 'orange', k: 1.2 }, { id: 'c', x: 100, y: 50, txt: '3C', label: 'Après deux', tone: 'vert', k: 1.2 }], links: [{ from: 'a', to: 'b', tone: 'orange', label: 'swapf' }, { from: 'b', to: 'c', tone: 'vert', label: 'swapf' }] },
    }),
    q(5),
  ],
  keep: [
    ['Interruption', 'événement imprévisible : asynchrone', 'orange'],
    ['GIE', 'l’interrupteur général', 'rouge'],
    ['Autorisation', 'un bouton par source : RBIE, T0IE…', 'bleu'],
    ['Drapeau', 'à baisser dans la routine, sinon elle recommence', 'violet'],
    ['swapf', 'copie sans toucher à STATUS', 'vert'],
  ],
});
