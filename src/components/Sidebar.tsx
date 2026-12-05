import {
  BarChart3,
  BookOpen,
  Cloud,
  CloudOff,
  Compass,
  LayoutDashboard,
  Menu,
  Pause,
  Play,
  RefreshCw,
  Timer,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { CloudSyncStatus } from '../hooks/useProgress';
import type {
  StudyTimerController
} from '../hooks/useStudyTimer';
import { formatTimerClock} from '../hooks/useStudyTimer';
import type { PhaseInfo } from '../types/curriculum';

export type AppView = 'dashboard' | 'roadmap' | 'lesson' | 'progress';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenCurrentLesson: () => void;
  currentDay: number;
  currentPhase: PhaseInfo;
  completedCount: number;
  percentage: number;
  syncStatus: CloudSyncStatus;
  onSyncNow: () => void;
  timer: StudyTimerController;
  onOpenTimedDay: (day: number) => void;
}

export function Sidebar({
  currentView,
  onNavigate,
  onOpenCurrentLesson,
  currentDay,
  currentPhase,
  completedCount,
  percentage,
  syncStatus,
  onSyncNow,
  timer,
  onOpenTimedDay,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: AppView;
    label: string;
    icon: typeof LayoutDashboard;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'roadmap', label: '180-Day Roadmap', icon: Compass },
    { id: 'progress', label: 'Learning Progress', icon: BarChart3 },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  const hasTimerActivity =
    timer.isRunning ||
    timer.isFinished ||
    timer.remainingSeconds < timer.durationSeconds;

  const timedDay = timer.activeDay ?? currentDay;

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="border-b border-slate-200 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold tracking-tight text-slate-900">
                180-Day Roadmap
              </p>
              <p className="text-sm text-slate-500">IT Manager · A1+ → B1</p>
            </div>
          </div>
        </div>

        <nav className="space-y-1 px-3 py-4" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentView === item.id ||
              (item.id === 'roadmap' && currentView === 'lesson');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mx-3 mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Active Focus
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900 tabular-nums">
            Day {currentDay} of 180
          </p>
          <p className="mt-0.5 text-sm text-slate-600">{currentPhase.title}</p>
          <button
            type="button"
            onClick={() => {
              onOpenCurrentLesson();
              setMobileOpen(false);
            }}
            className="mt-3 w-full rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-blue-800"
          >
            Open Day {currentDay} Lesson
          </button>
        </div>

        {hasTimerActivity && (
          <div className="mx-3 mt-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <Timer className="h-3.5 w-3.5" />
                <span>Study Timer</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  onOpenTimedDay(timedDay);
                  setMobileOpen(false);
                }}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Day {timedDay}
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="font-mono-tabular text-xl font-bold text-slate-900">
                {formatTimerClock(timer.remainingSeconds)}
              </span>
              <button
                type="button"
                onClick={() => timer.toggle(timedDay)}
                aria-label={timer.isRunning ? 'Pause study timer' : 'Resume study timer'}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 border border-slate-200 hover:bg-slate-50"
              >
                {timer.isRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-amber-600" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-blue-700" />
                    <span>Resume</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {timer.activePreset.label}
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 px-5 py-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-medium text-slate-600">Overall Completion</span>
          <span className="font-mono-tabular font-semibold text-slate-900">
            {percentage}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-500 tabular-nums">
          {completedCount} completed · {180 - completedCount} left
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            {syncStatus === 'synced' ? (
              <>
                <Cloud className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Firebase Synced</span>
              </>
            ) : syncStatus === 'syncing' ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-700" />
                <span className="text-blue-700">Syncing...</span>
              </>
            ) : syncStatus === 'error' ? (
              <>
                <CloudOff className="h-3.5 w-3.5 text-amber-600" />
                <span className="text-amber-700">Sync Retry Needed</span>
              </>
            ) : (
              <>
                <CloudOff className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-slate-500">Local Storage Only</span>
              </>
            )}
          </span>

          <button
            type="button"
            onClick={onSyncNow}
            disabled={syncStatus === 'syncing'}
            className="font-semibold text-blue-700 hover:underline disabled:opacity-50"
          >
            Sync
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[15px] font-semibold text-slate-900">
              180-Day Roadmap
            </p>
            <p className="text-sm text-slate-500 tabular-nums">
              Day {currentDay}/180 · {percentage}% done
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasTimerActivity && (
            <button
              type="button"
              onClick={() => onOpenTimedDay(timedDay)}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 font-mono-tabular text-sm font-semibold text-blue-700"
            >
              <Timer className="h-3.5 w-3.5" />
              <span>{formatTimerClock(timer.remainingSeconds)}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>
    </>
  );
}
