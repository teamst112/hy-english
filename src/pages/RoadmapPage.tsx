import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LessonCard } from '../components/LessonCard';
import { ALL_LESSONS } from '../data/curriculum';
import type { PhaseProgressStat } from '../hooks/useProgress';
import type { LessonStatus } from '../types/curriculum';

interface RoadmapPageProps {
  selectedPhaseFilter: number | 'all';
  onChangePhaseFilter: (phaseId: number | 'all') => void;
  phaseStats: PhaseProgressStat[];
  getLessonStatus: (day: number) => LessonStatus;
  onOpenLesson: (day: number) => void;
}

type StatusFilter = 'all' | LessonStatus;

export function RoadmapPage({
  selectedPhaseFilter,
  onChangePhaseFilter,
  phaseStats,
  getLessonStatus,
  onOpenLesson,
}: RoadmapPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [collapsedPhases, setCollapsedPhases] = useState<Record<number, boolean>>(
    {}
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredLessons = useMemo(() => {
    return ALL_LESSONS.filter((lesson) => {
      if (
        selectedPhaseFilter !== 'all' &&
        lesson.phase !== selectedPhaseFilter
      ) {
        return false;
      }

      if (statusFilter !== 'all' && getLessonStatus(lesson.day) !== statusFilter) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const dayMatch =
        `day ${lesson.day}` === normalizedQuery ||
        String(lesson.day) === normalizedQuery;
      const titleMatch = lesson.title.toLowerCase().includes(normalizedQuery);
      const topicMatch = lesson.topic.toLowerCase().includes(normalizedQuery);
      const grammarMatch = lesson.grammar.topic
        .toLowerCase()
        .includes(normalizedQuery);
      const vocabMatch = lesson.vocabulary.some(
        (v) =>
          v.word.toLowerCase().includes(normalizedQuery) ||
          v.meaning.toLowerCase().includes(normalizedQuery)
      );

      return dayMatch || titleMatch || topicMatch || grammarMatch || vocabMatch;
    });
  }, [selectedPhaseFilter, statusFilter, normalizedQuery, getLessonStatus]);

  const togglePhaseCollapse = (phaseId: number) => {
    setCollapsedPhases((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId],
    }));
  };

  const visiblePhaseStats = useMemo(() => {
    return phaseStats.filter(
      ({ phase }) =>
        selectedPhaseFilter === 'all' || phase.id === selectedPhaseFilter
    );
  }, [phaseStats, selectedPhaseFilter]);

  const hasActiveFilters =
    selectedPhaseFilter !== 'all' ||
    statusFilter !== 'all' ||
    normalizedQuery.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Complete Curriculum
        </p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            180-Day English Learning Roadmap
          </h1>
          <span className="font-mono-tabular text-sm font-medium text-slate-600">
            Showing {filteredLessons.length} of 180 lessons
          </span>
        </div>
        <p className="mt-1.5 text-[15px] text-slate-600">
          6 progressive phases · 60 minutes daily · Every 7th day includes a weekly review and every 30th day includes a phase assessment.
        </p>
      </section>

      {/* Filter & Search Bar */}
      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by day number, lesson title, IT topic, grammar, or vocabulary..."
              aria-label="Search lessons"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-9 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Status Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by status"
          >
            {(
              [
                { id: 'all', label: 'All Status' },
                { id: 'not_started', label: 'Not Started' },
                { id: 'in_progress', label: 'In Progress' },
                { id: 'completed', label: 'Completed' },
              ] as { id: StatusFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  statusFilter === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phase Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3"
          role="group"
          aria-label="Filter by phase"
        >
          <button
            type="button"
            onClick={() => onChangePhaseFilter('all')}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              selectedPhaseFilter === 'all'
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            All 6 Phases
          </button>
          {phaseStats.map(({ phase }) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => onChangePhaseFilter(phase.id)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                selectedPhaseFilter === phase.id
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Phase {phase.id} ({phase.dayStart}–{phase.dayEnd})
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                onChangePhaseFilter('all');
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="ml-auto text-sm font-semibold text-blue-700 whitespace-nowrap hover:text-blue-800"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>

      {/* Grouped Phase Sections */}
      {filteredLessons.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No lessons match your current filters.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing the search query or switching back to all statuses.
          </p>
          <button
            type="button"
            onClick={() => {
              onChangePhaseFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Show All 180 Lessons
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visiblePhaseStats.map(({ phase, completed, total, percentage }) => {
            const phaseLessons = filteredLessons.filter(
              (lesson) => lesson.phase === phase.id
            );
            if (phaseLessons.length === 0) {
              return null;
            }
            const isCollapsed =
              selectedPhaseFilter === 'all' &&
              !normalizedQuery &&
              Boolean(collapsedPhases[phase.id]);

            return (
              <section
                key={phase.id}
                className="rounded-xl border border-slate-200 bg-white"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => togglePhaseCollapse(phase.id)}
                    className="flex items-start gap-2.5 text-left"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
                    ) : (
                      <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-500" />
                    )}
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2 text-sm">
                        <span className="font-mono-tabular font-semibold text-blue-700">
                          DAYS {phase.dayStart}–{phase.dayEnd}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-medium text-slate-600">
                          {phase.levelRange}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500">
                          {phase.dialogueLength}
                        </span>
                      </div>
                      <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                        {phase.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {phase.goal}
                      </p>
                    </div>
                  </button>

                  <div className="w-full shrink-0 sm:w-56">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 tabular-nums">
                        {completed}/{total} completed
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
                  </div>
                </div>

                {!isCollapsed && (
                  <div className="grid grid-cols-1 gap-3.5 p-5 sm:grid-cols-2 lg:grid-cols-3">
                    {phaseLessons.map((lesson) => (
                      <LessonCard
                        key={lesson.day}
                        lesson={lesson}
                        status={getLessonStatus(lesson.day)}
                        onSelect={onOpenLesson}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
