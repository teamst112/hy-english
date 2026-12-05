import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { Lesson, LessonStatus } from '../types/curriculum';

interface LessonCardProps {
  lesson: Lesson;
  status: LessonStatus;
  onSelect: (day: number) => void;
}

export function LessonCard({ lesson, status, onSelect }: LessonCardProps) {
  const typeLabel =
    lesson.lessonType === 'weekly_review'
      ? 'Weekly Review'
      : lesson.lessonType === 'monthly_assessment'
      ? 'Monthly Assessment'
      : lesson.lessonType === 'final_assessment'
      ? 'Final Assessment'
      : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(lesson.day)}
      className="group flex h-full w-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-400 hover:bg-slate-50/50"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-mono-tabular font-semibold text-slate-900">
              Day {lesson.day}
            </span>
            {typeLabel && (
              <span className="font-medium text-blue-700">· {typeLabel}</span>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium whitespace-nowrap">
            {status === 'completed' ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700">Completed</span>
              </>
            ) : status === 'in_progress' ? (
              <>
                <Clock className="h-4 w-4 text-amber-600" />
                <span className="text-amber-700">In Progress</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 text-slate-300" />
                <span className="text-slate-500">Not Started</span>
              </>
            )}
          </span>
        </div>

        <h4 className="mt-2.5 text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-700">
          {lesson.title}
        </h4>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-500">
          {lesson.topic}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-sm text-slate-500 tabular-nums">
        <span>{lesson.duration} min</span>
        <span>{lesson.level}</span>
      </div>
    </button>
  );
}
