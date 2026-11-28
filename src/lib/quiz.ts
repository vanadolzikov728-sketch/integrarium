import { FORMULAS, type Formula, type FormulaKind } from "@/data/formulas";

export type FilterMode = "all" | FormulaKind | "memory";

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

export function filterFormulas(
  mode: FilterMode,
  memoryIds: string[],
): Formula[] {
  if (mode === "memory") {
    return FORMULAS.filter((f) => memoryIds.includes(f.id));
  }
  if (mode === "all") return FORMULAS;
  return FORMULAS.filter((f) => f.kind === mode);
}

export const MEMORY_KEY = "integrarium-memory-v1";
export const STATS_KEY = "integrarium-stats-v1";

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
