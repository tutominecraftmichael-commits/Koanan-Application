/**
 * Tests du moteur de score de burnout (formule du fondateur, 2026-12-12).
 * Lancer : npx --yes tsx scripts/testBurnout.ts
 */
import {
  clampScore, computeBurnout, decompressionPoints, heavyDaysSchoolHours, latePoints, loadPoints, localCauses,
  pausePoints, schoolDayLoads, sleepPoints, zoneOf, END_TIME_MINUTES, START_DELAY_MINUTES,
  type BurnoutInputs,
} from '../src/lib/burnout/burnoutScore';

let failures = 0;
function eq(label: string, got: unknown, want: unknown) {
  if (got !== want) {
    failures++;
    console.error(`ÉCHEC ${label} : obtenu ${String(got)}, attendu ${String(want)}`);
  }
}

// 1. Sommeil
eq('sommeil 9', sleepPoints(9), 0);
eq('sommeil 8', sleepPoints(8), 0);
eq('sommeil 7,5', sleepPoints(7.5), 8);
eq('sommeil 7', sleepPoints(7), 8);
eq('sommeil 6,5', sleepPoints(6.5), 18);
eq('sommeil 6', sleepPoints(6), 18);
eq('sommeil 5,5', sleepPoints(5.5), 30);
eq('sommeil 4', sleepPoints(4), 30);

// 2. Fin des révisions
eq('fin 21h00', latePoints(21 * 60), 0);
eq('fin 21h30', latePoints(21 * 60 + 30), 0);
eq('fin 21h31', latePoints(21 * 60 + 31), 6);
eq('fin 22h30', latePoints(22 * 60 + 30), 6);
eq('fin 23h00', latePoints(23 * 60), 14);
eq('fin 23h30', latePoints(23 * 60 + 30), 14);
eq('fin 00h00', latePoints(24 * 60), 20);
eq('choix avant 21h30', latePoints(END_TIME_MINUTES.before_2130), 0);
eq('choix 21h30-22h30', latePoints(END_TIME_MINUTES['2130_2230']), 6);
eq('choix 22h30-23h30', latePoints(END_TIME_MINUTES['2230_2330']), 14);
eq('choix après 23h30', latePoints(END_TIME_MINUTES.after_2330), 20);

// 3. Charge cognitive
eq('charge 8', loadPoints(8), 0);
eq('charge 8,0167', loadPoints(8 + 1 / 60), 8);
eq('charge 10', loadPoints(10), 8);
eq('charge 11,5', loadPoints(11.5), 16);
eq('charge 11,6', loadPoints(11.6), 25);

// 4. Pauses
eq('pauses 25/5', pausePoints('pomodoro_25_5'), 0);
eq('pauses 50/10', pausePoints('blocks_50_10'), 0);
eq('pauses quand fatigué', pausePoints('when_tired'), 7);
eq('pauses marathon', pausePoints('marathon'), 15);

// 5. Décompression
eq('décompression 45', decompressionPoints(45), 0);
eq('décompression 44', decompressionPoints(44), 5);
eq('décompression 30', decompressionPoints(30), 5);
eq('décompression 29', decompressionPoints(29), 10);
eq('choix tout de suite', decompressionPoints(START_DELAY_MINUTES.immediate), 10);
eq('choix vraie pause', decompressionPoints(START_DELAY_MINUTES.real_break), 0);
eq('choix plus tard', decompressionPoints(START_DELAY_MINUTES.late_evening), 0);

// Bornes 8–98
eq('borne basse', clampScore(0), 8);
eq('borne haute', clampScore(100), 98);
eq('arrondi', clampScore(41.5), 42);

// Cas complets
const worst: BurnoutInputs = { sleepHours: 5, endMinutes: 24 * 60, revisionHours: 4, schoolHours: 8, pauseStyle: 'marathon', decompressionMinutes: 15 };
const w = computeBurnout(worst);
eq('pire cas brut', w.raw, 100);
eq('pire cas affiché', w.score, 98);
eq('zone rouge', zoneOf(w.score), 'high');

const best: BurnoutInputs = { sleepHours: 8.5, endMinutes: 21 * 60, revisionHours: 1.5, schoolHours: 6, pauseStyle: 'pomodoro_25_5', decompressionMinutes: 60 };
const b = computeBurnout(best);
eq('meilleur cas brut', b.raw, 0);
eq('meilleur cas affiché', b.score, 8);
eq('zone verte', zoneOf(b.score), 'healthy');

// Exemple : 6 h 30 de sommeil, fin 23 h, 8 h de cours + 2 h 30, pauses quand fatigué, tout de suite
const mid = computeBurnout({ sleepHours: 6.5, endMinutes: 23 * 60, revisionHours: 2.5, schoolHours: 8, pauseStyle: 'when_tired', decompressionMinutes: 15 });
eq('exemple brut', mid.raw, 18 + 14 + 16 + 7 + 10);
eq('exemple score', mid.score, 65);
eq('exemple zone', zoneOf(mid.score), 'tension');
eq('zone 35', zoneOf(35), 'healthy');
eq('zone 36', zoneOf(36), 'tension');
eq('zone 65', zoneOf(65), 'tension');
eq('zone 66', zoneOf(66), 'high');

// Emploi du temps : chevauchements comptés une fois, moyenne des 2 jours les plus longs
const loads = schoolDayLoads([
  { dayOfWeek: 1, startTime: '07:00', endTime: '12:00' },
  { dayOfWeek: 1, startTime: '14:00', endTime: '17:00' }, // mardi 8 h
  { dayOfWeek: 3, startTime: '07:00', endTime: '10:00' },
  { dayOfWeek: 3, startTime: '09:00', endTime: '12:00' }, // jeudi 5 h (chevauchement)
  { dayOfWeek: 3, startTime: '15:00', endTime: '18:00' }, // jeudi + 3 h = 8 h
  { dayOfWeek: 0, startTime: '08:00', endTime: '12:00' }, // lundi 4 h
  { dayOfWeek: 4, startTime: 'xx', endTime: '12:00' }, // ignoré
]);
eq('jours avec cours', loads.length, 3);
eq('mardi', loads.find((d) => d.day === 1)?.hours, 8);
eq('jeudi (chevauchement)', loads.find((d) => d.day === 3)?.hours, 8);
eq('jours chargés', heavyDaysSchoolHours(loads), 8);
eq('sans EDT', heavyDaysSchoolHours([]), 0);
eq('fin du mardi', loads.find((d) => d.day === 1)?.endMinutes, 17 * 60);

const causes = localCauses({ sleepHours: 6.5, endMinutes: 23 * 60, revisionHours: 2.5, schoolHours: 8, pauseStyle: 'when_tired', decompressionMinutes: 15 }, mid, loads);
eq('nombre de causes', causes.length, 5);
eq('jours cités', causes.some((c) => c.includes('mardis et jeudis')), true);

if (failures) {
  console.error(`\n${failures} test(s) en échec.`);
  process.exit(1);
}
console.log('Moteur de burnout : tous les tests passent.');
