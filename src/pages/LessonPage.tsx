import { LessonDetail } from '../components/LessonDetail';
import { getLessonByDay } from '../data/curriculum';
import type { StudyTimerController } from '../hooks/useStudyTimer';
import type { LessonStatus } from '../types/curriculum';

interface LessonPageProps {
  day: number;
  getLessonStatus: (day: number) => LessonStatus;
  completedChecklistIds: string[];
  timer: StudyTimerController;
  onToggleChecklistBlock: (day: number, blockId: string) => void;
  onMarkCompleted: (day: number) => void;
  onMarkInProgress: (day: number) => void;
  onMarkNotStarted: (day: number) => void;
  onSelectDay: (day: number) => void;
  onBackToRoadmap: () => void;
}

export function LessonPage({
  day,
  getLessonStatus,
  completedChecklistIds,
  timer,
  onToggleChecklistBlock,
  onMarkCompleted,
  onMarkInProgress,
  onMarkNotStarted,
  onSelectDay,
  onBackToRoadmap,
}: LessonPageProps) {
  const lesson = getLessonByDay(day) ?? getLessonByDay(1)!;

  return (
    <LessonDetail
      lesson={lesson}
      status={getLessonStatus(lesson.day)}
      completedChecklistIds={completedChecklistIds}
      timer={timer}
      onToggleChecklistBlock={onToggleChecklistBlock}
      onMarkCompleted={onMarkCompleted}
      onMarkInProgress={onMarkInProgress}
      onMarkNotStarted={onMarkNotStarted}
      onSelectDay={onSelectDay}
      onBackToRoadmap={onBackToRoadmap}
    />
  );
}
