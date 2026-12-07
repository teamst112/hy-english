import { ProgressState } from '../types/curriculum';

const STORAGE_KEY = 'it_english_roadmap_progress_v1';

export const DEFAULT_PROGRESS_STATE: ProgressState = {
  completedDays: [],
  inProgressDays: [],
  lastVisitedDay: null,
  dailyChecklists: {},
  updatedAt: new Date(0).toISOString(),
};

function sanitizeDayArray(input: unknown): number[] {
  if (!Array.isArray(input)) {
    return [];
  }
  const unique = new Set<number>();
  for (const val of input) {
    if (typeof val === 'number' && Number.isInteger(val) && val >= 1 && val <= 180) {
      unique.add(val);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

function extractChecklistBlocks(value: unknown): string[] {
  const rawItems = Array.isArray(value)
    ? value
    : value && typeof value === 'object'
    ? Object.values(value as Record<string, unknown>)
    : [];
  return Array.from(
    new Set(rawItems.filter((item): item is string => typeof item === 'string'))
  );
}

function sanitizeChecklists(input: unknown): Record<number, string[]> {
  if (!input || typeof input !== 'object') {
    return {};
  }
  const result: Record<number, string[]> = {};

  if (Array.isArray(input)) {
    input.forEach((value, index) => {
      if (index >= 1 && index <= 180) {
        const blocks = extractChecklistBlocks(value);
        if (blocks.length > 0) {
          result[index] = blocks;
        }
      }
    });
    return result;
  }

  for (const [key, value] of Object.entries(input)) {
    const normalizedKey = key.startsWith('day_') ? key.slice(4) : key;
    const day = Number(normalizedKey);
    if (Number.isInteger(day) && day >= 1 && day <= 180) {
      const blocks = extractChecklistBlocks(value);
      if (blocks.length > 0) {
        result[day] = blocks;
      }
    }
  }
  return result;
}

export function sanitizeProgressState(input: unknown): ProgressState {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return DEFAULT_PROGRESS_STATE;
  }
  const parsed = input as Partial<ProgressState>;
  const completedDays = sanitizeDayArray(parsed.completedDays);
  const completedSet = new Set(completedDays);
  const inProgressDays = sanitizeDayArray(parsed.inProgressDays).filter(
    (day) => !completedSet.has(day)
  );
  const lastVisitedDay =
    typeof parsed.lastVisitedDay === 'number' &&
    Number.isInteger(parsed.lastVisitedDay) &&
    parsed.lastVisitedDay >= 1 &&
    parsed.lastVisitedDay <= 180
      ? parsed.lastVisitedDay
      : null;

  return {
    completedDays,
    inProgressDays,
    lastVisitedDay,
    dailyChecklists: sanitizeChecklists(parsed.dailyChecklists),
    updatedAt:
      typeof parsed.updatedAt === 'string' && !Number.isNaN(Date.parse(parsed.updatedAt))
        ? new Date(Date.parse(parsed.updatedAt)).toISOString()
        : new Date().toISOString(),
  };
}

export function hasAnyProgress(state: ProgressState): boolean {
  return (
    state.completedDays.length > 0 ||
    state.inProgressDays.length > 0 ||
    state.lastVisitedDay !== null ||
    Object.keys(state.dailyChecklists).length > 0
  );
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') {
    return DEFAULT_PROGRESS_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS_STATE;
    }
    return sanitizeProgressState(JSON.parse(raw));
  } catch {
    return DEFAULT_PROGRESS_STATE;
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function clearProgress(): ProgressState {
  const fresh: ProgressState = {
    ...DEFAULT_PROGRESS_STATE,
    updatedAt: new Date().toISOString(),
  };
  saveProgress(fresh);
  return fresh;
}
