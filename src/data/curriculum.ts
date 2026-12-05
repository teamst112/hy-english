import type { Lesson, PhaseInfo } from '../types/curriculum';
import { DAILY_SCHEDULE, PHASES } from './phases';
import { PHASE_1_LESSONS } from './phase1';
import { PHASE_2_LESSONS } from './phase2';
import { PHASE_3_LESSONS } from './phase3';
import { PHASE_4_LESSONS } from './phase4';
import { PHASE_5_LESSONS } from './phase5';
import { PHASE_6_LESSONS } from './phase6';

export { DAILY_SCHEDULE, PHASES };

export const ALL_LESSONS: Lesson[] = [
  ...PHASE_1_LESSONS,
  ...PHASE_2_LESSONS,
  ...PHASE_3_LESSONS,
  ...PHASE_4_LESSONS,
  ...PHASE_5_LESSONS,
  ...PHASE_6_LESSONS,
].sort((a, b) => a.day - b.day);

const LESSON_MAP = new Map<number, Lesson>(
  ALL_LESSONS.map((lesson) => [lesson.day, lesson])
);

export function getLessonByDay(day: number): Lesson | undefined {
  return LESSON_MAP.get(day);
}

export function getLessonsByPhase(phaseId: number): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.phase === phaseId);
}

export function getPhaseById(phaseId: number): PhaseInfo | undefined {
  return PHASES.find((phase) => phase.id === phaseId);
}

export function getPhaseForDay(day: number): PhaseInfo {
  return (
    PHASES.find((phase) => day >= phase.dayStart && day <= phase.dayEnd) ??
    PHASES[0]
  );
}
