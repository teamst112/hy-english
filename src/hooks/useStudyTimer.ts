import { useCallback, useEffect, useRef, useState } from 'react';
import { DAILY_SCHEDULE } from '../data/curriculum';

export type TimerPresetId = 'full' | string;

export interface TimerPreset {
  id: TimerPresetId;
  label: string;
  shortLabel: string;
  minutes: number;
}

export const TIMER_PRESETS: TimerPreset[] = [
  { id: 'full', label: 'Full Session', shortLabel: 'Full 60m', minutes: 60 },
  ...DAILY_SCHEDULE.map((block) => ({
    id: block.id,
    label: block.activity,
    shortLabel: `${block.minutes}m`,
    minutes: block.minutes,
  })),
];

function playCompletionChime() {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      return;
    }
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 soft triad
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.5);
    });
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function formatTimerClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useStudyTimer() {
  const [presetId, setPresetId] = useState<TimerPresetId>('full');
  const [durationSeconds, setDurationSeconds] = useState<number>(60 * 60);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(60 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeDay, setActiveDay] = useState<number | null>(null);

  const endTimestampRef = useRef<number | null>(null);

  const activePreset =
    TIMER_PRESETS.find((p) => p.id === presetId) ?? TIMER_PRESETS[0];

  useEffect(() => {
    if (!isRunning) {
      endTimestampRef.current = null;
      return;
    }

    endTimestampRef.current = Date.now() + remainingSeconds * 1000;

    const interval = window.setInterval(() => {
      if (endTimestampRef.current === null) {
        return;
      }
      const diffSec = Math.ceil((endTimestampRef.current - Date.now()) / 1000);
      if (diffSec <= 0) {
        setRemainingSeconds(0);
        setIsRunning(false);
        setIsFinished(true);
        endTimestampRef.current = null;
        if (soundEnabled) {
          playCompletionChime();
        }
      } else {
        setRemainingSeconds(diffSec);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning, soundEnabled]); // remainingSeconds intentionally captured on start/resume

  const selectPreset = useCallback(
    (nextId: TimerPresetId, day?: number, autoStart = false) => {
      const target =
        TIMER_PRESETS.find((p) => p.id === nextId) ?? TIMER_PRESETS[0];
      const total = target.minutes * 60;
      setPresetId(target.id);
      setDurationSeconds(total);
      setRemainingSeconds(total);
      setIsFinished(false);
      if (typeof day === 'number') {
        setActiveDay(day);
      }
      setIsRunning(autoStart);
    },
    []
  );

  const start = useCallback((day?: number) => {
    if (typeof day === 'number') {
      setActiveDay(day);
    }
    setIsFinished(false);
    setRemainingSeconds((prev) => {
      if (prev <= 0) {
        return durationSeconds;
      }
      return prev;
    });
    setIsRunning(true);
  }, [durationSeconds]);

  const pause = useCallback(() => {
    if (endTimestampRef.current !== null) {
      const diffSec = Math.max(
        0,
        Math.ceil((endTimestampRef.current - Date.now()) / 1000)
      );
      setRemainingSeconds(diffSec);
    }
    setIsRunning(false);
  }, []);

  const toggle = useCallback(
    (day?: number) => {
      if (isRunning) {
        pause();
      } else {
        start(day);
      }
    },
    [isRunning, pause, start]
  );

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsFinished(false);
    setRemainingSeconds(durationSeconds);
  }, [durationSeconds]);

  const addMinute = useCallback(() => {
    setIsFinished(false);
    setDurationSeconds((d) => d + 60);
    setRemainingSeconds((r) => {
      const next = r + 60;
      if (endTimestampRef.current !== null) {
        endTimestampRef.current += 60 * 1000;
      }
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const elapsedPercent =
    durationSeconds > 0
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(
              ((durationSeconds - remainingSeconds) / durationSeconds) * 100
            )
          )
        )
      : 0;

  return {
    presetId,
    activePreset,
    durationSeconds,
    remainingSeconds,
    elapsedPercent,
    isRunning,
    isFinished,
    soundEnabled,
    activeDay,
    selectPreset,
    start,
    pause,
    toggle,
    reset,
    addMinute,
    toggleSound,
  };
}

export type StudyTimerController = ReturnType<typeof useStudyTimer>;
