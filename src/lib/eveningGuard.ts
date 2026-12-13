/**
 * Avant d'ouvrir une mini-leçon depuis les cartes : une NOUVELLE leçon (jamais faite) est-elle refusée ce soir ?
 * (règle dans eveningProgramme.ts ; chargé à la demande par App pour ne pas alourdir le premier écran.)
 */
import type { BurnoutPlan } from '../types';
import type { SubjectCardModel } from './curriculum/mastery';
import { questProgress, savedDailyQuests, tonightWorkMinutes } from './dailyQuests';
import { blockedNewLesson, eveningPhase, type EveningRequest } from './eveningProgramme';
import { getStudyMinutes } from './studyChrono';

export function checkNewLessonTonight(uid: string, rhythm: BurnoutPlan | null | undefined, card: SubjectCardModel, pointId: string): EveningRequest | null {
  // Mini-leçon déjà faite : toujours ouverte (réviser n'est jamais bloqué)
  const status = card.tracks.flatMap((t) => t.chapters).flatMap((c) => c.points).find((p) => p.id === pointId)?.status;
  if (status === 'done') return null;
  const goal = tonightWorkMinutes(uid, rhythm);
  const day = goal ? savedDailyQuests(uid) : null;
  if (!goal || !day) return null;
  const progress = questProgress(uid, day);
  const minutes = getStudyMinutes(uid).today;
  return blockedNewLesson(progress, eveningPhase(progress, goal, minutes), card.key, Math.max(0, goal - minutes));
}
