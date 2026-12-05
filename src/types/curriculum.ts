export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface VocabularyItem {
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
}

export interface ExpressionItem {
  sentence: string;
  translation: string;
  usage: string;
}

export interface GrammarFocus {
  topic: string;
  explanation: string;
  examples: string[];
}

export interface ListeningSection {
  duration: string;
  audioLength: string;
  speed: string;
  instructions: string[];
}

export interface DictationSection {
  instructions: string[];
  target: string;
  sentences: string[];
}

export interface ShadowingSection {
  instructions: string[];
  target: string;
  connectedSpeechTip: string;
}

export interface SpeakingSection {
  questions: string[];
  tasks: string[];
}

export interface ParrotoGuide {
  grammar: string;
  dictation: string;
  shadowing: string;
  speaking: string;
}

export interface AssessmentSection {
  type: 'weekly' | 'monthly' | 'final';
  listeningTest: string;
  dictationTest: string;
  shadowingCheck: string;
  speakingTest: string;
  vocabularyGrammarReview: string;
  selfEvaluation: string[];
  nextPhaseRecommendation?: string;
}

export interface Lesson {
  day: number;
  phase: number;
  title: string;
  topic: string;
  level: string;
  duration: number;
  lessonType: 'core' | 'weekly_review' | 'monthly_assessment' | 'final_assessment';
  objectives: string[];
  vocabulary: VocabularyItem[];
  expressions: ExpressionItem[];
  grammar: GrammarFocus;
  listening: ListeningSection;
  dictation: DictationSection;
  shadowing: ShadowingSection;
  speaking: SpeakingSection;
  parroto: ParrotoGuide;
  assessment?: AssessmentSection;
  outcome: string;
}

export interface PhaseInfo {
  id: number;
  title: string;
  dayStart: number;
  dayEnd: number;
  levelRange: string;
  goal: string;
  description: string;
  objectives: string[];
  sentenceProfile: string;
  dialogueLength: string;
}

export interface DailyScheduleBlock {
  id: string;
  activity: string;
  vietnameseLabel: string;
  minutes: number;
  description: string;
}

export interface ProgressState {
  completedDays: number[];
  inProgressDays: number[];
  lastVisitedDay: number | null;
  dailyChecklists: Record<number, string[]>;
  updatedAt: string;
}
