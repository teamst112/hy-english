import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  Mic,
  Target,
} from 'lucide-react';
import { DAILY_SCHEDULE, getLessonByDay } from '../data/curriculum';
import type { PhaseProgressStat } from '../hooks/useProgress';
import type { LessonStatus, PhaseInfo } from '../types/curriculum';
import { PhaseCard } from './PhaseCard';

interface DashboardProps {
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

export function Dashboard({
  currentDay,
  currentPhase,
  completedCount,
  remainingCount,
  percentage,
  phaseStats,
  getLessonStatus,
  onOpenLesson,
  onOpenPhase,
  onOpenRoadmap,
  onMarkCompleted,
}: DashboardProps) {
  const todayLesson = getLessonByDay(currentDay)!;
  const todayStatus = getLessonStatus(currentDay);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            American English · Listening First · Parroto + Daily Reflex
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[32px]">
            180-Day English Listening &amp; Speaking Roadmap
          </h1>
          <p className="mt-1.5 max-w-2xl text-[15px] text-slate-600">
            Practical workplace curriculum for a Vietnamese IT Manager advancing from A1+ to strong A2 / B1 in 60 minutes a day.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenRoadmap}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            Browse All 180 Days
          </button>
          <button
            type="button"
            onClick={() => onOpenLesson(currentDay)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800"
          >
            <span>
              {todayStatus === 'in_progress'
                ? `Continue Day ${currentDay}`
                : `Start Day ${currentDay}`}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* KPI Strip */}
      <section
        aria-label="Study metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span>Current Phase</span>
            <Layers className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">
            Phase {currentPhase.id} of 6
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {currentPhase.title.replace(/^Phase \d+:\s*/, '')} · {currentPhase.levelRange}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span>Current Day</span>
            <Target className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-slate-900">
            Day {currentDay} <span className="text-base font-normal text-slate-500">/ 180</span>
          </p>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            60 minutes daily study plan
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span>Total Progress</span>
            <CheckCircle2 className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-slate-900">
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
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span>Lessons Completed</span>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-slate-900">
            {completedCount}{' '}
            <span className="text-base font-normal text-slate-500">
              / {remainingCount} left
            </span>
          </p>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {completedCount} hours of structured practice
          </p>
        </div>
      </section>

      {/* Main Focal Split: Today's Lesson + Daily 60-Min Structure */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Recommended Lesson */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <span className="font-mono-tabular font-semibold text-blue-700">
                  TODAY’S LESSON · DAY {todayLesson.day}
                </span>
                <span>·</span>
                <span>{todayLesson.duration} min</span>
                <span>·</span>
                <span>{todayLesson.level}</span>
              </div>
              <span className="text-sm font-medium text-slate-600">
                {todayStatus === 'completed'
                  ? 'Completed'
                  : todayStatus === 'in_progress'
                  ? 'In Progress'
                  : 'Ready to Start'}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {todayLesson.title}
            </h2>
            <p className="mt-1 text-[15px] text-slate-600">{todayLesson.topic}</p>

            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Today’s Learning Objectives
              </h3>
              <ul className="mt-2.5 space-y-2">
                {todayLesson.objectives.map((objective, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[15px] text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
                  <Headphones className="h-4 w-4 text-blue-700" />
                  <span>Listening &amp; Dictation</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {todayLesson.listening.audioLength} · {todayLesson.dictation.sentences.length} target lines
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
                  <Mic className="h-4 w-4 text-blue-700" />
                  <span>Shadowing &amp; Speaking</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {todayLesson.speaking.questions.length} Qs + {todayLesson.speaking.tasks.length} practical task
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-600">
                  Grammar Focus
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {todayLesson.grammar.topic}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <p className="text-sm text-slate-600">
              Outcome: <span className="font-medium text-slate-800">{todayLesson.outcome}</span>
            </p>
            <div className="flex shrink-0 items-center gap-2.5">
              {todayStatus !== 'completed' && (
                <button
                  type="button"
                  onClick={() => onMarkCompleted(todayLesson.day)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
                >
                  Mark Completed
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenLesson(todayLesson.day)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800"
              >
                <span>Open Full Lesson</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Daily 60-Minute Schedule & Current Phase Objectives */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Daily 60-Minute Schedule
              </h3>
              <span className="font-mono-tabular text-sm font-semibold text-blue-700">
                60 min total
              </span>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {DAILY_SCHEDULE.map((block) => (
                <div
                  key={block.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {block.activity}
                    </p>
                    <p className="text-sm text-slate-500">
                      {block.vietnameseLabel}
                    </p>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-sm font-medium text-slate-700">
                    {block.minutes}m
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Current Phase Goal (Days {currentPhase.dayStart}–{currentPhase.dayEnd})
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {currentPhase.goal}
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {currentPhase.objectives.slice(0, 3).map((obj, idx) => (
                <li key={idx} className="text-sm text-slate-600">
                  • {obj}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6 Phases Overview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              6-Phase Progressive Curriculum
            </h2>
            <p className="text-[15px] text-slate-600">
              30 days per phase · Gradually scales from 3-word office basics to 5-minute executive &amp; international simulations.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRoadmap}
            className="text-sm font-semibold text-blue-700 whitespace-nowrap hover:text-blue-800"
          >
            Open Full Roadmap →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {phaseStats.map((stat) => (
            <PhaseCard
              key={stat.phase.id}
              stat={stat}
              onSelectPhase={onOpenPhase}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
