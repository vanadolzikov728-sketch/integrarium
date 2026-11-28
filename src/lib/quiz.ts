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

export function pickNext(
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

  // Bias toward formulas that need memorization (~60%).
  const useMemory =
    preferred.length > 0 && (others.length === 0 || Math.random() < 0.6);
  const source = useMemory
    ? preferred
    : others.length > 0
      ? others
      : pool.filter((f) => f.id !== excludeId);

  if (source.length === 0) return pool[0] ?? null;
  return source[Math.floor(Math.random() * source.length)] ?? null;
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
export const STATS_KEY = "integrarium-stats-v1";
export const STUDY_KEY = "integrarium-study-v1";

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
