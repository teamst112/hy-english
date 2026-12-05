import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  MessageSquare,
  Mic,
  PenTool,
  Play,
  Repeat,
  Square,
} from 'lucide-react';
import { useState } from 'react';
import { DAILY_SCHEDULE, getPhaseForDay } from '../data/curriculum';
import type { StudyTimerController } from '../hooks/useStudyTimer';
import type { Lesson, LessonStatus } from '../types/curriculum';
import { StudyTimer } from './StudyTimer';

interface LessonDetailProps {
  lesson: Lesson;
  status: LessonStatus;
  completedChecklistIds: string[];
  timer: StudyTimerController;
  onToggleChecklistBlock: (day: number, blockId: string) => void;
  onMarkCompleted: (day: number) => void;
  onMarkInProgress: (day: number) => void;
  onMarkNotStarted: (day: number) => void;
  onSelectDay: (day: number) => void;
  onBackToRoadmap: () => void;
}

export function LessonDetail({
  lesson,
  status,
  completedChecklistIds,
  timer,
  onToggleChecklistBlock,
  onMarkCompleted,
  onMarkInProgress,
  onMarkNotStarted,
  onSelectDay,
  onBackToRoadmap,
}: LessonDetailProps) {
  const [showDictationAnswers, setShowDictationAnswers] = useState(false);

  const phase = getPhaseForDay(lesson.day);
  const completedMinutes = DAILY_SCHEDULE.reduce(
    (sum, block) =>
      completedChecklistIds.includes(block.id) ? sum + block.minutes : sum,
    0
  );

  const lessonTypeLabel =
    lesson.lessonType === 'weekly_review'
      ? 'Weekly Review & Speaking Test'
      : lesson.lessonType === 'monthly_assessment'
      ? 'Monthly Phase Assessment'
      : lesson.lessonType === 'final_assessment'
      ? 'Final 180-Day Capstone Assessment'
      : 'Daily Core Lesson';

  const isTimedBlockChecked =
    timer.presetId !== 'full' && completedChecklistIds.includes(timer.presetId);

  return (
    <div className="space-y-6">
      {/* Top Action & Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToRoadmap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>180-Day Roadmap</span>
          </button>
          <span className="hidden text-sm text-slate-400 sm:inline">/</span>
          <span className="hidden text-sm font-medium text-slate-600 sm:inline">
            {phase.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={lesson.day <= 1}
            onClick={() => {
              setShowDictationAnswers(false);
              onSelectDay(lesson.day - 1);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Day {Math.max(1, lesson.day - 1)}</span>
          </button>

          <button
            type="button"
            disabled={lesson.day >= 180}
            onClick={() => {
              setShowDictationAnswers(false);
              onSelectDay(lesson.day + 1);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Day {Math.min(180, lesson.day + 1)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {status !== 'in_progress' && status !== 'completed' && (
            <button
              type="button"
              onClick={() => onMarkInProgress(lesson.day)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-semibold text-amber-800 whitespace-nowrap transition-colors hover:bg-amber-100"
            >
              <Clock className="h-4 w-4" />
              <span>Mark In Progress</span>
            </button>
          )}

          {status === 'completed' ? (
            <button
              type="button"
              onClick={() => onMarkNotStarted(lesson.day)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 whitespace-nowrap transition-colors hover:bg-emerald-100"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Completed (Click to Undo)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onMarkCompleted(lesson.day)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Mark Completed</span>
            </button>
          )}
        </div>
      </div>

      {/* Lesson Hero & Objectives */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex flex-wrap items-center gap-2 font-medium text-slate-600">
            <span className="font-mono-tabular font-semibold text-blue-700">
              DAY {lesson.day} OF 180
            </span>
            <span>·</span>
            <span>{lessonTypeLabel}</span>
            <span>·</span>
            <span className="tabular-nums">{lesson.duration} minutes</span>
            <span>·</span>
            <span>{lesson.level}</span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 font-semibold ${
              status === 'completed'
                ? 'text-emerald-700'
                : status === 'in_progress'
                ? 'text-amber-700'
                : 'text-slate-500'
            }`}
          >
            {status === 'completed' ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Completed</span>
              </>
            ) : status === 'in_progress' ? (
              <>
                <Clock className="h-4 w-4 text-amber-600" />
                <span>In Progress</span>
              </>
            ) : (
              <span>Not Started</span>
            )}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[32px]">
          {lesson.title}
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Main Topic:{' '}
          <span className="font-medium text-slate-800">{lesson.topic}</span>
        </p>

        <div className="mt-5 border-t border-slate-100 pt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Learning Objectives
          </h2>
          <ul className="mt-3 space-y-2.5">
            {lesson.objectives.map((objective, idx) => (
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
      </section>

      {/* Study Timer */}
      <StudyTimer
        lessonDay={lesson.day}
        timer={timer}
        isCurrentBlockChecked={isTimedBlockChecked}
        onMarkCurrentBlockChecked={() => {
          if (timer.presetId !== 'full') {
            onToggleChecklistBlock(lesson.day, timer.presetId);
          }
        }}
      />

      {/* Interactive 60-Minute Daily Study Schedule */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              60-Minute Daily Study Checklist
            </h2>
            <p className="text-sm text-slate-500">
              Check off each activity block or start its block timer directly.
            </p>
          </div>
          <span className="font-mono-tabular text-base font-semibold text-blue-700">
            {completedMinutes} / 60 min completed
          </span>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {DAILY_SCHEDULE.map((block, index) => {
            const checked = completedChecklistIds.includes(block.id);
            const isTimingThis =
              timer.presetId === block.id && timer.isRunning;
            return (
              <div
                key={block.id}
                className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => onToggleChecklistBlock(lesson.day, block.id)}
                  className="flex flex-1 items-start gap-3 text-left transition-colors hover:opacity-85"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  )}
                  <div>
                    <p
                      className={`text-[15px] font-semibold ${
                        checked
                          ? 'text-slate-400 line-through'
                          : 'text-slate-900'
                      }`}
                    >
                      {index + 1}. {block.activity}{' '}
                      <span className="font-normal text-slate-500">
                        ({block.vietnameseLabel})
                      </span>
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {block.description}
                    </p>
                  </div>
                </button>

                <div className="flex shrink-0 items-center gap-3 pl-8 sm:pl-0">
                  <span className="font-mono-tabular text-sm font-semibold text-slate-700">
                    {block.minutes} min
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      timer.selectPreset(block.id, lesson.day, true)
                    }
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isTimingThis
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Play className="h-3 w-3" />
                    <span>{isTimingThis ? 'Running' : `Time ${block.minutes}m`}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vocabulary & Useful Expressions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Vocabulary */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4.5 w-4.5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Key Vocabulary ({lesson.vocabulary.length} items)
              </h2>
            </div>
            <span className="text-sm text-slate-500">American IPA</span>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {lesson.vocabulary.map((item, idx) => (
              <div key={idx} className="py-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="text-base font-semibold text-slate-900">
                      {item.word}
                    </span>
                    <span className="font-mono-tabular text-sm text-slate-500">
                      {item.pronunciation}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-blue-700">
                    {item.meaning}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  “{item.example}”
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Useful Expressions */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Useful Workplace Expressions ({lesson.expressions.length})
              </h2>
            </div>
            <span className="text-sm text-slate-500">Ready to use</span>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {lesson.expressions.map((expr, idx) => (
              <div key={idx} className="py-4">
                <p className="text-base font-semibold text-slate-900">
                  “{expr.sentence}”
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-700">
                  {expr.translation}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Usage: {expr.usage}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Grammar Focus */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-lg font-bold text-slate-900">
            Grammar Focus: {lesson.grammar.topic}
          </h2>
          <span className="font-mono-tabular text-sm font-medium text-slate-500">
            10 min study block
          </span>
        </div>
        <p className="mt-3.5 text-[15px] leading-relaxed text-slate-700">
          {lesson.grammar.explanation}
        </p>
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workplace Examples
          </p>
          {lesson.grammar.examples.map((ex, idx) => (
            <p key={idx} className="text-[15px] text-slate-800">
              • {ex}
            </p>
          ))}
        </div>
      </section>

      {/* Listening + Dictation + Shadowing */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Listening */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Headphones className="h-4.5 w-4.5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              Listening Practice
            </h2>
          </div>
          <div className="mt-3.5 space-y-1.5 text-sm text-slate-600">
            <p>
              <span className="font-semibold text-slate-800">Allocation:</span>{' '}
              {lesson.listening.duration}
            </p>
            <p>
              <span className="font-semibold text-slate-800">Audio length:</span>{' '}
              {lesson.listening.audioLength}
            </p>
            <p>
              <span className="font-semibold text-slate-800">Pace:</span>{' '}
              {lesson.listening.speed}
            </p>
          </div>
          <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {lesson.listening.instructions.map((step, idx) => (
              <li key={idx}>
                <span className="font-mono-tabular font-semibold text-slate-900">
                  {idx + 1}.
                </span>{' '}
                {step}
              </li>
            ))}
          </ol>
        </section>

        {/* Dictation */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <PenTool className="h-4.5 w-4.5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Dictation Practice
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {lesson.dictation.target}
            </span>
          </div>
          <ol className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {lesson.dictation.instructions.map((step, idx) => (
              <li key={idx}>
                <span className="font-mono-tabular font-semibold text-slate-900">
                  {idx + 1}.
                </span>{' '}
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setShowDictationAnswers((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-100"
            >
              {showDictationAnswers ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>Hide Target Sentences</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>
                    Show {lesson.dictation.sentences.length} Target Sentences
                  </span>
                </>
              )}
            </button>

            {showDictationAnswers && (
              <ol className="mt-3.5 space-y-2 text-sm text-slate-800">
                {lesson.dictation.sentences.map((line, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="font-mono-tabular font-semibold text-blue-700">
                      {idx + 1}.
                    </span>{' '}
                    {line}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        {/* Shadowing */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Repeat className="h-4.5 w-4.5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Shadowing (15 min)
              </h2>
            </div>
            <span className="text-xs text-slate-500">American English</span>
          </div>
          <p className="mt-3.5 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Target:</span>{' '}
            {lesson.shadowing.target}
          </p>
          <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {lesson.shadowing.instructions.map((step, idx) => (
              <li key={idx}>
                <span className="font-mono-tabular font-semibold text-slate-900">
                  {idx + 1}.
                </span>{' '}
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-4 border-t border-slate-100 pt-3.5">
            <p className="text-sm font-semibold text-blue-700">
              Connected Speech Tip
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {lesson.shadowing.connectedSpeechTip}
            </p>
          </div>
        </section>
      </div>

      {/* Speaking Practice & Parroto Guide */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Speaking Practice */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Mic className="h-4.5 w-4.5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Speaking &amp; Reflex Practice (15 min)
              </h2>
            </div>
            <span className="text-sm text-slate-500">Full sentences</span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Reflex Questions
              </p>
              <ol className="mt-2.5 space-y-2.5 text-[15px] text-slate-800">
                {lesson.speaking.questions.map((q, idx) => (
                  <li key={idx}>
                    <span className="font-mono-tabular font-semibold text-blue-700">
                      Q{idx + 1}.
                    </span>{' '}
                    {q}
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-slate-100 pt-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Workplace Speaking Tasks
              </p>
              <ul className="mt-2.5 space-y-2.5 text-[15px] text-slate-700">
                {lesson.speaking.tasks.map((task, idx) => (
                  <li key={idx}>• {task}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Parroto App Practice Recommendation */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">
              Parroto App Practice Guide
            </h2>
            <span className="text-sm font-medium text-blue-700">
              4-Module Workflow
            </span>
          </div>

          <div className="mt-3 divide-y divide-slate-100 text-sm">
            <div className="py-3.5">
              <p className="font-semibold text-slate-900">1. Grammar Module</p>
              <p className="mt-1 leading-relaxed text-slate-600">
                {lesson.parroto.grammar}
              </p>
            </div>
            <div className="py-3.5">
              <p className="font-semibold text-slate-900">2. Dictation Module</p>
              <p className="mt-1 leading-relaxed text-slate-600">
                {lesson.parroto.dictation}
              </p>
            </div>
            <div className="py-3.5">
              <p className="font-semibold text-slate-900">3. Shadowing Module</p>
              <p className="mt-1 leading-relaxed text-slate-600">
                {lesson.parroto.shadowing}
              </p>
            </div>
            <div className="py-3.5">
              <p className="font-semibold text-slate-900">4. Speaking Module</p>
              <p className="mt-1 leading-relaxed text-slate-600">
                {lesson.parroto.speaking}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Assessment Section (Weekly / Monthly / Final) */}
      {lesson.assessment && (
        <section className="rounded-xl border border-blue-200 bg-blue-50/40 p-6">
          <div className="flex items-center gap-2 border-b border-blue-200/70 pb-3">
            <Award className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              {lesson.assessment.type === 'final'
                ? 'Final 180-Day Workplace Evaluation Rubric'
                : lesson.assessment.type === 'monthly'
                ? 'Monthly Phase Assessment Rubric'
                : 'Weekly Review & Self-Test Rubric'}
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-900">Listening Benchmark</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {lesson.assessment.listeningTest}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Dictation Benchmark</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {lesson.assessment.dictationTest}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Shadowing Check</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {lesson.assessment.shadowingCheck}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Speaking Exam</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {lesson.assessment.speakingTest}
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-blue-200/70 pt-4">
            <p className="text-sm font-semibold text-slate-900">
              Vocabulary &amp; Grammar Check
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {lesson.assessment.vocabularyGrammarReview}
            </p>

            <p className="mt-3.5 text-sm font-semibold text-slate-900">
              Self-Evaluation Checklist
            </p>
            <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700">
              {lesson.assessment.selfEvaluation.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>

            {lesson.assessment.nextPhaseRecommendation && (
              <div className="mt-4 border-t border-blue-200/70 pt-3.5">
                <p className="text-sm font-semibold text-blue-800">
                  Next Step Recommendation
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {lesson.assessment.nextPhaseRecommendation}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Expected Outcome & Bottom Navigation */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Expected Learning Outcome
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900">
            {lesson.outcome}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {lesson.day < 180 && (
            <button
              type="button"
              onClick={() => {
                if (status !== 'completed') {
                  onMarkCompleted(lesson.day);
                }
                setShowDictationAnswers(false);
                onSelectDay(lesson.day + 1);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800"
            >
              <span>
                {status === 'completed'
                  ? `Next: Day ${lesson.day + 1}`
                  : `Complete & Go to Day ${lesson.day + 1}`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
