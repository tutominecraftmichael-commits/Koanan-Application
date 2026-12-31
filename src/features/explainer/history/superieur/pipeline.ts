import { lesson, q, say, type TableSpec, type Tone } from '../types';

const STAGES: [string, Tone][] = [['IF', 'bleu'], ['ID', 'violet'], ['EX', 'orange'], ['MEM', 'turquoise'], ['WB', 'vert']];
/** Emploi du temps : une ligne par instruction, une colonne par cycle ; starts = cycle d'entrée de chacune. */
function plan(id: string, starts: number[], cycles: number, names = starts.map((_, i) => `I${i + 1}`), stages = STAGES, wait?: [row: number, at: number]): TableSpec {
  const mark: Record<string, Tone> = {};
  const rows = starts.map((s, r) => {
    const row = [names[r], ...Array.from({ length: cycles }, () => '')];
    stages.forEach(([name, tone], k) => {
      const late = wait && wait[0] === r && k >= wait[1] ? 1 : 0;
      row[s + k + late] = name;
      mark[`${r},${s + k + late}`] = tone;
    });
    if (wait && wait[0] === r) { row[s + wait[1]] = '…'; mark[`${r},${s + wait[1]}`] = 'rouge'; }
    return row;
  });
  return { id, head: ['', ...Array.from({ length: cycles }, (_, i) => String(i + 1))], rows, mark, even: true, by: 'col', tone: 'nuit' };
}
const LAUNDRY: [string, Tone][] = [['lave', 'bleu'], ['sèche', 'orange'], ['plie', 'vert']];

export default lesson({
  title: 'Le pipeline',
  question: 'Comment aller plus vite sans accélérer l’horloge ?',
  beats: [
    say('Tu as **trois lessives** : laver, sécher, plier. Vas-tu attendre que la première soit pliée avant de laver la deuxième ? Bien sûr que **non**.', {
      top: 'Une par une : 9 heures',
      table: { tables: [[plan('l1', [1, 4, 7], 9, ['Noir', 'Blanc', 'Draps'], LAUNDRY)]] },
    }),
    say('Dès que la machine est **libre**, tu lances la suivante. Tu finis en **5 heures** au lieu de 9. C’est exactement l’idée du **pipeline**.', {
      top: 'À la chaîne : 5 heures',
      table: { tables: [[plan('l2', [1, 2, 3], 5, ['Noir', 'Blanc', 'Draps'], LAUNDRY)]] },
    }),
    say('Dans un processeur, chaque instruction passe par **cinq étages** : lire, décoder, exécuter, accéder à la mémoire, écrire le résultat.', {
      top: 'Les cinq étages',
      table: { tables: [[{ id: 'e', head: ['Étage', 'Ce qu’il fait'], rows: [['IF', 'lire l’instruction'], ['ID', 'décoder'], ['EX', 'exécuter (UAL)'], ['MEM', 'accéder à la mémoire'], ['WB', 'écrire le résultat']], tone: 'nuit', mark: { '0,0': 'bleu', '1,0': 'violet', '2,0': 'orange', '3,0': 'turquoise', '4,0': 'vert' } }]] },
    }),
    say('**Sans** pipeline, on attend la fin de chaque instruction. Deux instructions prennent donc **10 cycles**.', {
      top: 'Sans pipeline',
      table: { tables: [[plan('s', [1, 6], 10)]], note: '2 instructions × 5 étages = 10 cycles' },
    }),
    say('**Avec** un pipeline, la deuxième entre dès le cycle suivant. Les deux sont finies en **6 cycles**.', {
      top: 'Avec un pipeline',
      table: { tables: [[plan('a', [1, 2], 6)]], note: '5 cycles, puis 1 de plus = 6 cycles' },
    }),
    q(2),
    say('La première instruction met **5 cycles**. Ensuite, il en sort **une à chaque cycle**. Pour 20 instructions : 5 plus 19, soit **24 cycles**.', {
      top: 'Une sortie à chaque cycle',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, txt: '1re', label: 'Première instruction', sub: '5 cycles', tone: 'orange', k: 1.2 }, { id: 'b', x: 50, y: 50, txt: '+19', label: 'Les 19 suivantes', sub: '1 cycle chacune', tone: 'violet', k: 1.2 }, { id: 'c', x: 100, y: 50, txt: '24', label: 'Au total', sub: 'au lieu de 100', tone: 'vert', k: 1.35 }], links: [{ from: 'a', to: 'b', tone: 'violet' }, { from: 'b', to: 'c', tone: 'vert' }], calc: ['étages + instructions − 1', '5 + 20 − 1 = 24 cycles'] },
    }),
    q(3),
    say('Attention : une instruction **seule** ne va pas plus vite. Elle traverse toujours ses cinq étages. C’est le **débit** qui augmente.', {
      top: 'Le piège',
      table: { tables: [[plan('d', [1, 2, 3, 4], 8)]], note: 'Chaque ligne fait toujours 5 cycles' },
    }),
    q(5),
    say('Et si une instruction a besoin du résultat de la précédente ? Elle doit **attendre**. Ces cycles perdus s’appellent des **aléas**.', {
      top: 'Un aléa : on attend',
      table: { tables: [[plan('h', [1, 2], 7, undefined, undefined, [1, 2])]], note: 'I2 perd un cycle' },
    }),
    say('Pour comparer deux processeurs, on regarde le **CPI** : le nombre moyen de **cycles par instruction**. Plus il est petit, mieux c’est.', {
      top: 'Le CPI',
      chart: { kind: 'barres', title: 'Cycles par instruction (exemple)', decimals: 1, data: [['Sans pipeline', 5, 'rouge'], ['Avec pipeline', 1.2, 'vert']] },
    }),
    say('Le **temps** d’un programme, c’est le nombre d’instructions, fois le CPI, divisé par la **fréquence** de l’horloge.', {
      top: 'Le temps d’un programme',
      flow: { clear: true, nodes: [{ id: 'n', x: 0, y: 50, icon: 'papier', label: 'Instructions', sub: 'N', k: 1.2 }, { id: 'c', x: 50, y: 50, icon: 'puce', label: 'Cycles', sub: 'N × CPI', tone: 'vert', k: 1.2 }, { id: 't', x: 100, y: 50, icon: 'horloge', label: 'Temps', sub: 'cycles ÷ f', tone: 'orange', k: 1.2 }], links: [{ from: 'n', to: 'c', tone: 'vert', label: '× CPI' }, { from: 'c', to: 't', tone: 'orange', label: '÷ f' }], calc: ['T = N × CPI ÷ f'] },
    }),
    say('Exemple : **3 milliards** d’instructions, un CPI de **2**, une horloge à **3 gigahertz**. Il faut 6 milliards de cycles, donc **2 secondes**.', {
      top: 'Un exemple',
      flow: { nodes: [{ id: 'n', val: '3 milliards' }, { id: 'c', val: '6 milliards' }, { id: 't', val: '2 s' }], calc: ['T = N × CPI ÷ f', 'T = 6 milliards ÷ 3 milliards = 2 s'] },
    }),
    q(1),
    say('Autre mesure : les **MIPS**, des millions d’instructions par seconde. À 3 gigahertz, donc 3 000 mégahertz, avec un CPI de 2 : **1 500 MIPS**.', {
      top: 'Les MIPS',
      flow: { clear: true, nodes: [{ id: 'f', x: 0, y: 50, icon: 'horloge', label: 'Fréquence', val: '3 000 MHz', tone: 'orange', k: 1.25 }, { id: 'm', x: 100, y: 50, icon: 'vitesse', label: 'Instructions par seconde', val: '1 500 MIPS', tone: 'vert', k: 1.25 }], links: [{ from: 'f', to: 'm', tone: 'vert', label: '÷ CPI (2)' }], calc: ['MIPS = f (en MHz) ÷ CPI', '3 000 ÷ 2 = 1 500 MIPS'] },
    }),
    q(0),
    say('Un processeur **RISC**, comme dans ton téléphone, a des instructions **simples** et de même taille : idéal pour le pipeline. Un **CISC** en a de très variées.', {
      top: 'Deux familles',
      versus: { a: { title: 'RISC', tone: 'vert', rows: ['Peu d’instructions', 'Simples, même taille', 'Pipeline facile', 'Téléphones'] }, b: { title: 'CISC', tone: 'orange', rows: ['Beaucoup d’instructions', 'Tailles variées', 'Longues à décoder', 'Beaucoup de PC'] } },
    }),
    q(4),
  ],
  keep: [
    ['Pipeline', 'plusieurs instructions avancent ensemble', 'bleu'],
    ['Le compte', 'étages + instructions − 1 cycles', 'violet'],
    ['Seule', 'une instruction ne va pas plus vite', 'rouge'],
    ['Temps', 'N × CPI ÷ f', 'orange'],
    ['MIPS', 'f (en MHz) ÷ CPI', 'vert'],
    ['RISC', 'instructions simples, même taille', 'turquoise'],
  ],
});
