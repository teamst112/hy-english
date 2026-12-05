import { Dashboard } from '../components/Dashboard';
import type { PhaseProgressStat } from '../hooks/useProgress';
import type { LessonStatus, PhaseInfo } from '../types/curriculum';

interface HomePageProps {
  currentDay: number;
  currentPhase: PhaseInfo;
  completedCount: number;
  remainingCount: number;
  percentage: number;
  phaseStats: PhaseProgressStat[];
  getLessonStatus: (day: number) => LessonStatus;
  onOpenLesson: (day: number) => void;
  onOpenPhase: (phaseId: number) => void;
  onOpenRoadmap: () => void;
  onMarkCompleted: (day: number) => void;
}

export function HomePage(props: HomePageProps) {
  return <Dashboard {...props} />;
}
