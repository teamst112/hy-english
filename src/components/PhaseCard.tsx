import { ArrowRight } from 'lucide-react';
import type { PhaseProgressStat } from '../hooks/useProgress';

interface PhaseCardProps {
  stat: PhaseProgressStat;
  onSelectPhase: (phaseId: number) => void;
}

export function PhaseCard({ stat, onSelectPhase }: PhaseCardProps) {
  const { phase, total, completed, inProgress, percentage } = stat;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono-tabular text-sm font-medium text-blue-700">
            Days {phase.dayStart}–{phase.dayEnd}
          </span>
          <span className="text-sm font-medium text-slate-500">
            {phase.levelRange}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
          {phase.title}
        </h3>
        <p className="mt-1 text-[15px] font-medium text-slate-700">
          {phase.goal}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          {phase.description}
        </p>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 tabular-nums">
            {completed}/{total} completed
            {inProgress > 0 ? ` · ${inProgress} in progress` : ''}
          </span>
          <span className="font-mono-tabular font-semibold text-slate-900">
            {percentage}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <button
          type="button"
          onClick={() => onSelectPhase(phase.id)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 whitespace-nowrap transition-colors hover:text-blue-800"
        >
          <span>View {total} Lessons</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
