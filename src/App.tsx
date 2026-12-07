import { useCallback, useEffect, useState } from 'react';
import { AppView, Sidebar } from './components/Sidebar';
import { useProgress } from './hooks/useProgress';
import { useStudyTimer } from './hooks/useStudyTimer';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { ProgressPage } from './pages/ProgressPage';
import { RoadmapPage } from './pages/RoadmapPage';

function parseHashRoute(fallbackDay: number): { view: AppView; day: number } {
  if (typeof window === 'undefined') {
    return { view: 'dashboard', day: fallbackDay };
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'roadmap') {
    return { view: 'roadmap', day: fallbackDay };
  }
  if (hash === 'progress') {
    return { view: 'progress', day: fallbackDay };
  }
  const lessonMatch = /^lesson\/(\d+)$/.exec(hash);
  if (lessonMatch) {
    const parsedDay = Number(lessonMatch[1]);
    if (Number.isInteger(parsedDay) && parsedDay >= 1 && parsedDay <= 180) {
      return { view: 'lesson', day: parsedDay };
    }
  }
  return { view: 'dashboard', day: fallbackDay };
}

export default function App() {
  const {
    progress,
    stats,
    syncStatus,
    syncError,
    lastSyncedAt,
    syncWithCloud,
    getLessonStatus,
    markCompleted,
    markInProgress,
    markNotStarted,
    toggleChecklistBlock,
    setLastVisitedDay,
    resetProgress,
  } = useProgress();

  const timer = useStudyTimer();

  const [initialRoute] = useState(() => parseHashRoute(stats.currentDay));
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedDay, setSelectedDay] = useState<number>(initialRoute.day);
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<
    number | 'all'
  >('all');

  useEffect(() => {
    const nextHash =
      currentView === 'lesson' ? `#lesson/${selectedDay}` : `#${currentView}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentView, selectedDay]);

  const handleOpenLesson = useCallback(
    (day: number) => {
      const clamped = Math.min(180, Math.max(1, day));
      setSelectedDay(clamped);
      setLastVisitedDay(clamped);
      setCurrentView('lesson');
    },
    [setLastVisitedDay]
  );

  const handleOpenPhase = useCallback((phaseId: number) => {
    setSelectedPhaseFilter(phaseId);
    setCurrentView('roadmap');
  }, []);

  const handleOpenRoadmap = useCallback(() => {
    setSelectedPhaseFilter('all');
    setCurrentView('roadmap');
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <Sidebar
        currentView={currentView}
        onNavigate={setCurrentView}
        onOpenCurrentLesson={() =>
          handleOpenLesson(timer.activeDay ?? stats.currentDay)
        }
        currentDay={stats.currentDay}
        currentPhase={stats.currentPhase}
        completedCount={stats.completedCount}
        percentage={stats.percentage}
        syncStatus={syncStatus}
        onSyncNow={() => {
          void syncWithCloud();
        }}
        timer={timer}
        onOpenTimedDay={handleOpenLesson}
      />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {currentView === 'dashboard' && (
            <HomePage
              currentDay={stats.currentDay}
              currentPhase={stats.currentPhase}
              completedCount={stats.completedCount}
              remainingCount={stats.remainingCount}
              percentage={stats.percentage}
              phaseStats={stats.phaseStats}
              getLessonStatus={getLessonStatus}
              onOpenLesson={handleOpenLesson}
              onOpenPhase={handleOpenPhase}
              onOpenRoadmap={handleOpenRoadmap}
              onMarkCompleted={markCompleted}
            />
          )}

          {currentView === 'roadmap' && (
            <RoadmapPage
              selectedPhaseFilter={selectedPhaseFilter}
              onChangePhaseFilter={setSelectedPhaseFilter}
              phaseStats={stats.phaseStats}
              getLessonStatus={getLessonStatus}
              onOpenLesson={handleOpenLesson}
            />
          )}

          {currentView === 'lesson' && (
            <LessonPage
              day={selectedDay}
              getLessonStatus={getLessonStatus}
              completedChecklistIds={progress.dailyChecklists[selectedDay] ?? []}
              timer={timer}
              onToggleChecklistBlock={toggleChecklistBlock}
              onMarkCompleted={markCompleted}
              onMarkInProgress={markInProgress}
              onMarkNotStarted={markNotStarted}
              onSelectDay={handleOpenLesson}
              onBackToRoadmap={() => setCurrentView('roadmap')}
            />
          )}

          {currentView === 'progress' && (
            <ProgressPage
              completedDays={progress.completedDays}
              inProgressDays={progress.inProgressDays}
              currentDay={stats.currentDay}
              percentage={stats.percentage}
              phaseStats={stats.phaseStats}
              syncStatus={syncStatus}
              syncError={syncError}
              lastSyncedAt={lastSyncedAt}
              onSyncNow={() => {
                void syncWithCloud();
              }}
              getLessonStatus={getLessonStatus}
              onOpenLesson={handleOpenLesson}
              onOpenPhase={handleOpenPhase}
              onResetProgress={resetProgress}
            />
          )}
        </div>
      </main>
    </div>
  );
}
