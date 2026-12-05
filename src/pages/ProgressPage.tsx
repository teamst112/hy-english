import { ProgressOverview } from '../components/ProgressOverview';
import type { CloudSyncStatus, PhaseProgressStat } from '../hooks/useProgress';
import type { LessonStatus } from '../types/curriculum';

interface ProgressPageProps {
  completedDays: number[];
  inProgressDays: number[];
  currentDay: number;
  percentage: number;
  phaseStats: PhaseProgressStat[];
  syncStatus: CloudSyncStatus;
  syncError: string | null;
  lastSyncedAt: string | null;
  onSyncNow: () => void;
  getLessonStatus: (day: number) => LessonStatus;
  onOpenLesson: (day: number) => void;
  onOpenPhase: (phaseId: number) => void;
  onResetProgress: () => void;
}

export function ProgressPage(props: ProgressPageProps) {
  return <ProgressOverview {...props} />;
}
