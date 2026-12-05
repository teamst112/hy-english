import {
  CheckCircle2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  type StudyTimerController,
  TIMER_PRESETS,
  formatTimerClock,
} from '../hooks/useStudyTimer';

interface StudyTimerProps {
  lessonDay: number;
  timer: StudyTimerController;
  isCurrentBlockChecked: boolean;
  onMarkCurrentBlockChecked: () => void;
}

export function StudyTimer({
  lessonDay,
  timer,
  isCurrentBlockChecked,
  onMarkCurrentBlockChecked,
}: StudyTimerProps) {
  const {
    presetId,
    activePreset,
    remainingSeconds,
    elapsedPercent,
    isRunning,
    isFinished,
    soundEnabled,
    selectPreset,
    toggle,
    reset,
    addMinute,
    toggleSound,
  } = timer;

  const isBlockPreset = presetId !== 'full';

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <Timer className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Study Timer</h2>
            <p className="text-sm text-slate-500">
              Time the full 60-minute session or focus block by block.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute completion sound' : 'Enable completion sound'}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 whitespace-nowrap transition-colors hover:bg-slate-50 sm:self-auto"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-blue-700" />
              <span>Chime On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-slate-400" />
              <span>Muted</span>
            </>
          )}
        </button>
      </div>

      {/* Preset Selector */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {TIMER_PRESETS.map((preset) => {
          const active = preset.id === presetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset.id, lessonDay, false)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {preset.id === 'full'
                ? 'Full 60m'
                : `${preset.label.split(' ')[0]} (${preset.minutes}m)`}
            </button>
          );
        })}
      </div>

      {/* Countdown Readout + Controls */}
      <div className="mt-5 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-600">
            {activePreset.label} · {activePreset.minutes} min target
          </p>
          <p
            aria-live="polite"
            className={`mt-1 font-mono-tabular text-4xl font-bold tracking-tight sm:text-5xl ${
              isFinished
                ? 'text-emerald-700'
                : isRunning
                ? 'text-blue-700'
                : 'text-slate-900'
            }`}
          >
            {formatTimerClock(remainingSeconds)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggle(lessonDay)}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors ${
              isRunning
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-blue-700 hover:bg-blue-800'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>{isFinished ? 'Restart' : 'Start Timer'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={addMinute}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            <Plus className="h-4 w-4" />
            <span>1 min</span>
          </button>

          <button
            type="button"
            onClick={reset}
            aria-label="Reset timer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Elapsed Bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Session progress</span>
          <span className="font-mono-tabular font-semibold text-slate-900">
            {elapsedPercent}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isFinished ? 'bg-emerald-600' : 'bg-blue-700'
            }`}
            style={{ width: `${elapsedPercent}%` }}
          />
        </div>
      </div>

      {/* Completion Prompt */}
      {isFinished && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Time is up for {activePreset.label}! Great focus on Day {lessonDay}.
            </span>
          </div>
          {isBlockPreset && !isCurrentBlockChecked && (
            <button
              type="button"
              onClick={onMarkCurrentBlockChecked}
              className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-800"
            >
              Check Off Block
            </button>
          )}
        </div>
      )}
    </section>
  );
}
