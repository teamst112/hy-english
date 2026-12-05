import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cloud,
  CloudOff,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { ALL_LESSONS } from '../data/curriculum';
import { CloudSyncStatus, PhaseProgressStat } from '../hooks/useProgress';
import { LessonStatus } from '../types/curriculum';

interface ProgressOverviewProps {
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

export function ProgressOverview({
  completedDays,
  inProgressDays,
  currentDay,
  percentage,
  phaseStats,
  syncStatus,
  syncError,
  lastSyncedAt,
  onSyncNow,
  getLessonStatus,
  onOpenLesson,
  onOpenPhase,
  onResetProgress,
}: ProgressOverviewProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const weeklyCheckpoints = ALL_LESSONS.filter(
    (l) => l.lessonType === 'weekly_review'
  );
  const monthlyMilestones = ALL_LESSONS.filter(
    (l) =>
      l.lessonType === 'monthly_assessment' ||
      l.lessonType === 'final_assessment'
  );

  const recentCompleted = [...completedDays]
    .sort((a, b) => b - a)
    .slice(0, 8)
    .map((day) => ALL_LESSONS.find((l) => l.day === day))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            180-Day Study Tracker
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Learning Progress &amp; Milestones
          </h1>
          <p className="mt-1.5 text-[15px] text-slate-600">
            Track completed lessons, daily checklists, and phase milestones synced across devices.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Progress</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenLesson(currentDay)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800"
          >
            <span>Continue Day {currentDay}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Firebase Cloud Sync Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            {syncStatus === 'unconfigured' || syncStatus === 'error' ? (
              <CloudOff className="h-5 w-5 text-amber-600" />
            ) : (
              <Cloud className="h-5 w-5 text-blue-700" />
            )}
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">
              {syncStatus === 'synced'
                ? 'Firebase Cloud Sync Active'
                : syncStatus === 'syncing'
                ? 'Syncing Progress with Firebase...'
                : syncStatus === 'error'
                ? 'Cloud Sync Interrupted (Saved Locally)'
                : 'Cloud Sync Waiting for Server Secrets'}
            </p>
            <p className="mt-0.5 text-sm text-slate-600">
              {syncStatus === 'synced'
                ? `Completed days, lesson statuses, and daily checklists are backed up automatically${
                    lastSyncedAt
                      ? ` · Last synced ${new Date(lastSyncedAt).toLocaleTimeString()}`
                      : ''
                  }.`
                : syncStatus === 'syncing'
                ? 'Fetching latest roadmap state from your Firebase Realtime Database...'
                : syncStatus === 'error'
                ? syncError || 'Could not reach Firebase right now. Your progress remains saved locally.'
                : 'Chưa thấy biến FIREBASE_RTDB_URL và FIREBASE_RTDB_PATH trên server. Hãy thêm vào AI Studio Settings → Secrets (hoặc file .env nếu chạy ở máy cá nhân), rồi bấm Sync Now.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSyncNow}
          disabled={syncStatus === 'syncing'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
          />
          <span>Sync Now</span>
        </button>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Completion Rate</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
            {percentage}%
          </p>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Completed Days</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-emerald-700">
            {completedDays.length}{' '}
            <span className="text-base font-normal text-slate-500">/ 180</span>
          </p>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {180 - completedDays.length} lessons remaining
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">In Progress</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-amber-700">
            {inProgressDays.length}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {inProgressDays.length > 0
              ? `Next active: Day ${inProgressDays[0]}`
              : `Next recommended: Day ${currentDay}`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Study Hours Logged</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-slate-900">
            {completedDays.length} hrs
          </p>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            Target total: 180 hours (60 min/day)
          </p>
        </div>
      </section>

      {/* Phase Breakdown */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Progress by Phase (6 Phases · 30 Days Each)
        </h2>
        <div className="mt-4 divide-y divide-slate-100">
          {phaseStats.map(({ phase, total, completed, inProgress, percentage: pct }) => (
            <div
              key={phase.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPhase(phase.id)}
                    className="text-base font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {phase.title}
                  </button>
                  <span className="font-mono-tabular text-sm text-slate-500">
                    Days {phase.dayStart}–{phase.dayEnd}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-slate-500">
                  {phase.levelRange} · {phase.goal}
                </p>
              </div>

              <div className="flex w-full items-center gap-4 sm:w-80">
                <div className="flex-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-700 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="w-28 shrink-0 text-right font-mono-tabular text-sm">
                  <span className="font-semibold text-slate-900">
                    {completed}/{total}
                  </span>{' '}
                  <span className="text-slate-500">({pct}%)</span>
                  {inProgress > 0 && (
                    <p className="text-xs text-amber-700">
                      {inProgress} active
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly Milestones & Weekly Checkpoints */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Monthly Milestones */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Award className="h-4.5 w-4.5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              30-Day Phase Assessment Milestones
            </h2>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {monthlyMilestones.map((lesson) => {
              const status = getLessonStatus(lesson.day);
              return (
                <button
                  key={lesson.day}
                  type="button"
                  onClick={() => onOpenLesson(lesson.day)}
                  className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:bg-slate-50"
                >
                  <div>
                    <p className="text-[15px] font-semibold text-slate-900">
                      <span className="font-mono-tabular text-blue-700">
                        Day {lesson.day}:
                      </span>{' '}
                      {lesson.title}
                    </p>
                    <p className="text-sm text-slate-500">{lesson.level}</p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium whitespace-nowrap">
                    {status === 'completed' ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-emerald-700">Passed</span>
                      </>
                    ) : status === 'in_progress' ? (
                      <>
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span className="text-amber-700">In Progress</span>
                      </>
                    ) : (
                      <span className="text-slate-400">Pending</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Weekly Reviews + Recent Completed */}
        <section className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Weekly Review Checkpoints (Every 7th Day)
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Click any weekly checkpoint day to open its listening &amp; speaking test.
            </p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {weeklyCheckpoints.map((lesson) => {
                const status = getLessonStatus(lesson.day);
                return (
                  <button
                    key={lesson.day}
                    type="button"
                    onClick={() => onOpenLesson(lesson.day)}
                    className={`rounded-lg border px-2 py-2 text-center font-mono-tabular text-sm font-semibold transition-colors ${
                      status === 'completed'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : status === 'in_progress'
                        ? 'border-amber-300 bg-amber-50 text-amber-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                    }`}
                  >
                    D{lesson.day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Recently Completed Lessons
            </h2>
            {recentCompleted.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">
                No lessons completed yet. Start with Day 1 to log your first 60-minute session.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-slate-100">
                {recentCompleted.map((lesson) => (
                  <button
                    key={lesson.day}
                    type="button"
                    onClick={() => onOpenLesson(lesson.day)}
                    className="flex w-full items-center justify-between gap-2 py-3 text-left text-sm hover:text-blue-700"
                  >
                    <span className="truncate font-medium text-slate-800">
                      <span className="font-mono-tabular font-semibold text-slate-900">
                        Day {lesson.day}:
                      </span>{' '}
                      {lesson.title}
                    </span>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* In-App Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">
              Reset All Study Progress?
            </h3>
            <p className="mt-2 text-[15px] text-slate-600">
              This will clear all completed days, in-progress markers, and daily 60-minute checklists stored in your browser.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
