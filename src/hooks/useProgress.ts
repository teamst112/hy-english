import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_LESSONS, PHASES, getPhaseForDay } from '../data/curriculum';
import { LessonStatus, PhaseInfo, ProgressState } from '../types/curriculum';
import {
  clearProgress,
  hasAnyProgress,
  loadProgress,
  sanitizeProgressState,
  saveProgress,
} from '../utils/storage';

export interface PhaseProgressStat {
  phase: PhaseInfo;
  total: number;
  completed: number;
  inProgress: number;
  percentage: number;
}

export type CloudSyncStatus =
  | 'syncing'
  | 'synced'
  | 'unconfigured'
  | 'error';

interface ApiProgressResponse {
  configured?: boolean;
  progress?: unknown;
  error?: string;
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('syncing');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const latestProgressRef = useRef<ProgressState>(progress);
  const syncConfiguredRef = useRef<boolean | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const isHydratedRef = useRef<boolean>(false);
  const lastLocalMutationAtRef = useRef<number>(0);

  useEffect(() => {
    latestProgressRef.current = progress;
    saveProgress(progress);
  }, [progress]);

  const pushToCloud = useCallback(
    async (stateToSave: ProgressState, isUnloading = false) => {
      if (syncConfiguredRef.current === false) {
        return;
      }
      if (!isUnloading) {
        setSyncStatus('syncing');
        setSyncError(null);
      }
      try {
        const res = await fetch('/api/progress', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(stateToSave),
          keepalive: true,
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.status === 404 || !contentType.includes('application/json')) {
          syncConfiguredRef.current = false;
          if (!isUnloading) {
            setSyncStatus('error');
            setSyncError(
              'Backend API (/api/progress) is not running on this server. Start with "npm run dev" (port 3000) instead of standalone Vite.'
            );
          }
          return;
        }
        const data = (await res.json()) as ApiProgressResponse;
        if (res.status === 503 || data.configured === false) {
          syncConfiguredRef.current = false;
          if (!isUnloading) {
            setSyncStatus('unconfigured');
          }
          return;
        }
        if (!res.ok) {
          throw new Error(data.error || 'Failed to save progress to Firebase');
        }
        syncConfiguredRef.current = true;
        if (!isUnloading) {
          setSyncStatus('synced');
          setLastSyncedAt(new Date().toISOString());
        }
      } catch (err) {
        if (!isUnloading) {
          setSyncStatus('error');
          setSyncError(
            err instanceof Error ? err.message : 'Unable to sync with Firebase.'
          );
        }
      }
    },
    []
  );

  const scheduleCloudSave = useCallback(
    (_nextState: ProgressState) => {
      if (!isHydratedRef.current || syncConfiguredRef.current === false) {
        return;
      }
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        void pushToCloud(latestProgressRef.current, false);
      }, 150);
    },
    [pushToCloud]
  );

  const syncWithCloud = useCallback(async () => {
    const fetchStartedAt = Date.now();
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const res = await fetch('/api/progress', {
        method: 'GET',
        cache: 'no-store',
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.status === 404 || !contentType.includes('application/json')) {
        syncConfiguredRef.current = false;
        isHydratedRef.current = true;
        setSyncStatus('error');
        setSyncError(
          'Backend API (/api/progress) is not running on this server. Start with "npm run dev" (port 3000) instead of standalone Vite.'
        );
        return;
      }

      const data = (await res.json()) as ApiProgressResponse;

      if (!res.ok) {
        throw new Error(data.error || 'Failed to read progress from Firebase');
      }

      if (data.configured === false) {
        syncConfiguredRef.current = false;
        isHydratedRef.current = true;
        setSyncStatus('unconfigured');
        return;
      }

      syncConfiguredRef.current = true;
      const localState = latestProgressRef.current;

      // If user clicked something while GET was in-flight, keep local state & push it.
      if (lastLocalMutationAtRef.current > fetchStartedAt) {
        isHydratedRef.current = true;
        await pushToCloud(localState);
        return;
      }

      if (data.progress === null || data.progress === undefined) {
        isHydratedRef.current = true;
        if (hasAnyProgress(localState)) {
          await pushToCloud(localState);
        } else {
          setSyncStatus('synced');
          setLastSyncedAt(new Date().toISOString());
        }
        return;
      }

      const remoteState = sanitizeProgressState(data.progress);
      const localTime = Date.parse(localState.updatedAt) || 0;
      const remoteTime = Date.parse(remoteState.updatedAt) || 0;

      if (!hasAnyProgress(localState) || remoteTime >= localTime) {
        latestProgressRef.current = remoteState;
        setProgress(remoteState);
        saveProgress(remoteState);
        isHydratedRef.current = true;
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toISOString());
      } else {
        isHydratedRef.current = true;
        await pushToCloud(localState);
      }
    } catch (err) {
      isHydratedRef.current = true;
      setSyncStatus('error');
      setSyncError(
        err instanceof Error ? err.message : 'Unable to reach Firebase sync.'
      );
    }
  }, [pushToCloud]);

  useEffect(() => {
    void syncWithCloud();

    const flushPendingSave = () => {
      if (saveTimerRef.current !== null && syncConfiguredRef.current !== false) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
        void pushToCloud(latestProgressRef.current, true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushPendingSave();
      }
    };

    window.addEventListener('pagehide', flushPendingSave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('pagehide', flushPendingSave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, [syncWithCloud, pushToCloud]);

  const updateProgress = useCallback(
    (updater: (prev: ProgressState) => ProgressState) => {
      lastLocalMutationAtRef.current = Date.now();
      setProgress((prev) => {
        const next = updater(prev);
        latestProgressRef.current = next;
        saveProgress(next);
        scheduleCloudSave(next);
        return next;
      });
    },
    [scheduleCloudSave]
  );

  const completedSet = useMemo(
    () => new Set(progress.completedDays),
    [progress.completedDays]
  );

  const inProgressSet = useMemo(
    () => new Set(progress.inProgressDays),
    [progress.inProgressDays]
  );

  const getLessonStatus = useCallback(
    (day: number): LessonStatus => {
      if (completedSet.has(day)) {
        return 'completed';
      }
      if (inProgressSet.has(day)) {
        return 'in_progress';
      }
      return 'not_started';
    },
    [completedSet, inProgressSet]
  );

  const markCompleted = useCallback(
    (day: number) => {
      updateProgress((prev) => {
        const completed = Array.from(new Set([...prev.completedDays, day])).sort(
          (a, b) => a - b
        );
        const inProgress = prev.inProgressDays.filter((d) => d !== day);
        return {
          ...prev,
          completedDays: completed,
          inProgressDays: inProgress,
          lastVisitedDay: day,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [updateProgress]
  );

  const markInProgress = useCallback(
    (day: number) => {
      updateProgress((prev) => {
        const completed = prev.completedDays.filter((d) => d !== day);
        const inProgress = Array.from(new Set([...prev.inProgressDays, day])).sort(
          (a, b) => a - b
        );
        return {
          ...prev,
          completedDays: completed,
          inProgressDays: inProgress,
          lastVisitedDay: day,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [updateProgress]
  );

  const markNotStarted = useCallback(
    (day: number) => {
      updateProgress((prev) => {
        const nextChecklists = { ...prev.dailyChecklists };
        delete nextChecklists[day];
        return {
          ...prev,
          completedDays: prev.completedDays.filter((d) => d !== day),
          inProgressDays: prev.inProgressDays.filter((d) => d !== day),
          dailyChecklists: nextChecklists,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [updateProgress]
  );

  const toggleChecklistBlock = useCallback(
    (day: number, blockId: string) => {
      updateProgress((prev) => {
        const existing = prev.dailyChecklists[day] ?? [];
        const hasBlock = existing.includes(blockId);
        const nextBlocks = hasBlock
          ? existing.filter((id) => id !== blockId)
          : [...existing, blockId];

        const isCompleted = prev.completedDays.includes(day);
        const nextInProgress =
          !isCompleted && nextBlocks.length > 0
            ? Array.from(new Set([...prev.inProgressDays, day])).sort((a, b) => a - b)
            : prev.inProgressDays;

        const nextChecklists = { ...prev.dailyChecklists };
        if (nextBlocks.length > 0) {
          nextChecklists[day] = nextBlocks;
        } else {
          delete nextChecklists[day];
        }

        return {
          ...prev,
          inProgressDays: nextInProgress,
          lastVisitedDay: day,
          dailyChecklists: nextChecklists,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [updateProgress]
  );

  const setLastVisitedDay = useCallback(
    (day: number) => {
      updateProgress((prev) => {
        if (prev.lastVisitedDay === day) {
          return prev;
        }
        return {
          ...prev,
          lastVisitedDay: day,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [updateProgress]
  );

  const resetProgress = useCallback(() => {
    const fresh = clearProgress();
    latestProgressRef.current = fresh;
    setProgress(fresh);
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    void pushToCloud(fresh);
  }, [pushToCloud]);

  const stats = useMemo(() => {
    const totalLessons = ALL_LESSONS.length;
    const completedCount = progress.completedDays.length;
    const inProgressCount = progress.inProgressDays.length;
    const remainingCount = totalLessons - completedCount;
    const percentage = Math.round((completedCount / totalLessons) * 100);

    const firstInProgress = progress.inProgressDays[0];
    let firstNotCompleted = 180;
    for (let d = 1; d <= totalLessons; d++) {
      if (!completedSet.has(d)) {
        firstNotCompleted = d;
        break;
      }
    }
    const currentDay = firstInProgress ?? firstNotCompleted;
    const currentPhase = getPhaseForDay(currentDay);

    const phaseStats: PhaseProgressStat[] = PHASES.map((phase) => {
      const total = phase.dayEnd - phase.dayStart + 1;
      const completed = progress.completedDays.filter(
        (d) => d >= phase.dayStart && d <= phase.dayEnd
      ).length;
      const inProgress = progress.inProgressDays.filter(
        (d) => d >= phase.dayStart && d <= phase.dayEnd
      ).length;
      return {
        phase,
        total,
        completed,
        inProgress,
        percentage: Math.round((completed / total) * 100),
      };
    });

    return {
      totalLessons,
      completedCount,
      inProgressCount,
      remainingCount,
      percentage,
      currentDay,
      currentPhase,
      totalMinutesCompleted: completedCount * 60,
      phaseStats,
    };
  }, [progress.completedDays, progress.inProgressDays, completedSet]);

  return {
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
  };
}
