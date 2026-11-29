import {
  FORMULAS,
  KIND_ORDER,
  listTopics,
  type Formula,
  type FormulaKind,
} from "@/data/formulas";

export type FilterMode = "all" | FormulaKind | "memory";

export type StudyPrefs = {
  kinds: Record<FormulaKind, boolean>;
  topics: Record<string, boolean>;
};

export function defaultStudyPrefs(): StudyPrefs {
  const topics: Record<string, boolean> = {};
  for (const topic of listTopics()) {
    topics[topic] = true;
  }
  return {
    kinds: {
      integral: true,
      differential: true,
      derivative: true,
    },
    topics,
  };
}

/** Merge stored prefs with current catalog so new topics/kinds appear enabled. */
export function normalizeStudyPrefs(raw: Partial<StudyPrefs> | null): StudyPrefs {
  const base = defaultStudyPrefs();
  if (!raw) return base;

  const kinds = { ...base.kinds };
  for (const kind of KIND_ORDER) {
    if (typeof raw.kinds?.[kind] === "boolean") {
      kinds[kind] = raw.kinds[kind];
    }
  }

  const topics = { ...base.topics };
  if (raw.topics) {
    for (const [topic, enabled] of Object.entries(raw.topics)) {
      if (topic in topics && typeof enabled === "boolean") {
        topics[topic] = enabled;
      }
    }
  }

  return { kinds, topics };
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildChoices(formula: Formula): string[] {
  return shuffle([formula.answer, ...formula.distractors]);
}

export type ExamPhase = "first-pass" | "mix";

/** Exam flow: first all formulas once, then mix mistakes with the rest. */
export type ExamState = {
  phase: ExamPhase;
  /** Remaining formula ids for the first pass (no repeats). */
  queue: string[];
  /** Total size of the first-pass deck when it was built. */
  total: number;
  /** Fingerprint of the active pool; rebuild when filters change. */
  poolKey: string;
};

export function poolKeyOf(pool: Formula[], mode: FilterMode): string {
  return `${mode}:${pool
    .map((f) => f.id)
    .sort()
    .join(",")}`;
}

export function createExamState(pool: Formula[], mode: FilterMode): ExamState {
  const queue = shuffle(pool.map((f) => f.id));
  return {
    phase: queue.length > 0 ? "first-pass" : "mix",
    queue,
    total: queue.length,
    poolKey: poolKeyOf(pool, mode),
  };
}

export function syncExamState(
  exam: ExamState,
  pool: Formula[],
  mode: FilterMode,
): ExamState {
  const key = poolKeyOf(pool, mode);
  if (exam.poolKey !== key) {
    return createExamState(pool, mode);
  }
  // Drop ids that left the pool (prefs/filter narrowed).
  const allowed = new Set(pool.map((f) => f.id));
  const queue = exam.queue.filter((id) => allowed.has(id));
  if (exam.phase === "first-pass" && queue.length === 0 && pool.length > 0) {
    return { ...exam, queue, phase: "mix", total: exam.total };
  }
  return { ...exam, queue };
}

function pickMixed(
  pool: Formula[],
  memoryIds: string[],
  excludeId?: string,
): Formula | null {
  if (pool.length === 0) return null;

  const memorySet = new Set(memoryIds);
  const preferred = pool.filter(
    (f) => f.id !== excludeId && memorySet.has(f.id),
  );
  const others = pool.filter(
    (f) => f.id !== excludeId && !memorySet.has(f.id),
  );

  // After the exam pass: bias toward mistakes (~65%), else regular formulas.
  const useMemory =
    preferred.length > 0 && (others.length === 0 || Math.random() < 0.65);
  const source = useMemory
    ? preferred
    : others.length > 0
      ? others
      : pool.filter((f) => f.id !== excludeId);

  if (source.length === 0) return pool[0] ?? null;
  return source[Math.floor(Math.random() * source.length)] ?? null;
}

/**
 * Pick the next formula for exam mode.
 * First pass drains `exam.queue` without repeats; then mixes memory + regular.
 */
export function pickNextExam(
  pool: Formula[],
  exam: ExamState,
  memoryIds: string[],
  excludeId?: string,
): { formula: Formula | null; exam: ExamState } {
  if (pool.length === 0) {
    return { formula: null, exam };
  }

  const byId = new Map(pool.map((f) => [f.id, f]));

  if (exam.phase === "first-pass") {
    let queue = exam.queue;
    // Skip exclude / missing ids at the front.
    while (queue.length > 0) {
      const head = queue[0]!;
      if (head === excludeId || !byId.has(head)) {
        queue = queue.slice(1);
        continue;
      }
      break;
    }

    if (queue.length === 0) {
      const nextExam: ExamState = { ...exam, queue: [], phase: "mix" };
      return {
        formula: pickMixed(pool, memoryIds, excludeId),
        exam: nextExam,
      };
    }

    const id = queue[0]!;
    return {
      formula: byId.get(id) ?? null,
      exam: { ...exam, queue },
    };
  }

  return {
    formula: pickMixed(pool, memoryIds, excludeId),
    exam,
  };
}

/** Advance past the current first-pass card (call after answering / skipping). */
export function advanceExam(exam: ExamState, answeredId: string): ExamState {
  if (exam.phase !== "first-pass") return exam;
  const queue = exam.queue.filter((id) => id !== answeredId);
  if (queue.length === 0) {
    return { ...exam, queue, phase: "mix" };
  }
  return { ...exam, queue };
}

/** @deprecated Prefer pickNextExam — kept for any external callers. */
export function pickNext(
  pool: Formula[],
  memoryIds: string[],
  excludeId?: string,
): Formula | null {
  return pickMixed(pool, memoryIds, excludeId);
}

function matchesPrefs(formula: Formula, prefs: StudyPrefs): boolean {
  const safe = normalizeStudyPrefs(prefs);
  return Boolean(safe.kinds[formula.kind] && safe.topics[formula.topic]);
}

export function filterFormulas(
  mode: FilterMode,
  memoryIds: string[],
  prefs: StudyPrefs,
): Formula[] {
  if (mode === "memory") {
    return FORMULAS.filter(
      (f) => memoryIds.includes(f.id) && matchesPrefs(f, prefs),
    );
  }

  const byMode =
    mode === "all" ? FORMULAS : FORMULAS.filter((f) => f.kind === mode);

  return byMode.filter((f) => matchesPrefs(f, prefs));
}

export const MEMORY_KEY = "integrarium-memory-v1";
export const MEMORY_STREAK_KEY = "integrarium-memory-streak-v1";
export const STATS_KEY = "integrarium-stats-v1";
export const STUDY_KEY = "integrarium-study-v1";
export const EXAM_KEY = "integrarium-exam-v1";

/** Consecutive correct answers needed to leave the memory list. */
export const MEMORY_CLEAR_STREAK = 2;

export type Stats = {
  correct: number;
  wrong: number;
};

export function loadMemory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

export function saveMemory(ids: string[]) {
  localStorage.setItem(MEMORY_KEY, JSON.stringify(ids));
}

export type MemoryStreaks = Record<string, number>;

export function loadMemoryStreaks(): MemoryStreaks {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(MEMORY_STREAK_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: MemoryStreaks = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      const n = Number(value);
      if (Number.isFinite(n) && n > 0) out[id] = Math.floor(n);
    }
    return out;
  } catch {
    return {};
  }
}

export function saveMemoryStreaks(streaks: MemoryStreaks) {
  localStorage.setItem(MEMORY_STREAK_KEY, JSON.stringify(streaks));
}

/**
 * Update consecutive-correct streak for a memory-list formula.
 * Returns whether the formula should leave the list (2 correct in a row).
 */
export function registerMemoryAnswer(
  streaks: MemoryStreaks,
  formulaId: string,
  correct: boolean,
): { streaks: MemoryStreaks; cleared: boolean; streak: number } {
  if (!correct) {
    const next = { ...streaks };
    delete next[formulaId];
    return { streaks: next, cleared: false, streak: 0 };
  }
  const streak = (streaks[formulaId] ?? 0) + 1;
  if (streak >= MEMORY_CLEAR_STREAK) {
    const next = { ...streaks };
    delete next[formulaId];
    return { streaks: next, cleared: true, streak };
  }
  return {
    streaks: { ...streaks, [formulaId]: streak },
    cleared: false,
    streak,
  };
}

export function loadStats(): Stats {
  if (typeof window === "undefined") return { correct: 0, wrong: 0 };
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { correct: 0, wrong: 0 };
    const parsed = JSON.parse(raw) as Partial<Stats>;
    return {
      correct: Number(parsed.correct) || 0,
      wrong: Number(parsed.wrong) || 0,
    };
  } catch {
    return { correct: 0, wrong: 0 };
  }
}

export function saveStats(stats: Stats) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function loadStudyPrefs(): StudyPrefs {
  if (typeof window === "undefined") return defaultStudyPrefs();
  try {
    const raw = localStorage.getItem(STUDY_KEY);
    if (!raw) return defaultStudyPrefs();
    return normalizeStudyPrefs(JSON.parse(raw) as Partial<StudyPrefs>);
  } catch {
    return defaultStudyPrefs();
  }
}

export function saveStudyPrefs(prefs: StudyPrefs) {
  localStorage.setItem(STUDY_KEY, JSON.stringify(prefs));
}

export function loadExamState(): ExamState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(EXAM_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ExamState>;
    if (
      (parsed.phase !== "first-pass" && parsed.phase !== "mix") ||
      !Array.isArray(parsed.queue) ||
      typeof parsed.poolKey !== "string"
    ) {
      return null;
    }
    return {
      phase: parsed.phase,
      queue: parsed.queue.filter((id): id is string => typeof id === "string"),
      total: Number(parsed.total) || parsed.queue.length,
      poolKey: parsed.poolKey,
    };
  } catch {
    return null;
  }
}

export function saveExamState(exam: ExamState) {
  localStorage.setItem(EXAM_KEY, JSON.stringify(exam));
}

export function countEnabled(prefs: StudyPrefs): {
  kinds: number;
  topics: number;
  formulas: number;
} {
  const kinds = KIND_ORDER.filter((k) => prefs.kinds[k]).length;
  const topics = Object.values(prefs.topics).filter(Boolean).length;
  const formulas = FORMULAS.filter((f) => matchesPrefs(f, prefs)).length;
  return { kinds, topics, formulas };
}
