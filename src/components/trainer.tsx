"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, HelpCircle, RefreshCw, RotateCcw, X } from "lucide-react";
import type { Formula } from "@/data/formulas";
import { KatexFormula } from "@/components/katex-formula";
import { MemoryPanel } from "@/components/memory-panel";
import { StudyPicker } from "@/components/study-picker";
import { Button } from "@/components/ui/button";
import {
  advanceExam,
  buildChoices,
  createExamState,
  defaultStudyPrefs,
  filterFormulas,
  loadExamState,
  loadMemory,
  loadStats,
  loadStudyPrefs,
  pickNextExam,
  saveExamState,
  saveMemory,
  saveStats,
  saveStudyPrefs,
  syncExamState,
  type ExamState,
  type FilterMode,
  type Stats,
  type StudyPrefs,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";

type Feedback = "idle" | "correct" | "wrong";

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "integral", label: "Интегралы" },
  { id: "differential", label: "Дифференциалы" },
  { id: "derivative", label: "Производные" },
  { id: "memory", label: "Только список" },
];

function promptLabel(kind: Formula["kind"]): string {
  switch (kind) {
    case "integral":
      return "Чему равен интеграл?";
    case "differential":
      return "Чему равен дифференциал?";
    case "derivative":
      return "Чему равна производная?";
  }
}

export function Trainer() {
  const [ready, setReady] = useState(false);
  const [memoryIds, setMemoryIds] = useState<string[]>([]);
  const [stats, setStats] = useState<Stats>({ correct: 0, wrong: 0 });
  const [prefs, setPrefs] = useState<StudyPrefs>(() => defaultStudyPrefs());
  const [mode, setMode] = useState<FilterMode>("all");
  const [exam, setExam] = useState<ExamState>(() =>
    createExamState([], "all"),
  );
  const [current, setCurrent] = useState<Formula | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [streak, setStreak] = useState(0);

  const pool = useMemo(
    () => filterFormulas(mode, memoryIds, prefs),
    [mode, memoryIds, prefs],
  );

  const examProgress = useMemo(() => {
    if (exam.phase !== "first-pass" || exam.total <= 0) return null;
    const done = Math.max(0, exam.total - exam.queue.length);
    // Current card still counts as remaining in queue until advanced.
    return { done, total: exam.total, left: exam.queue.length };
  }, [exam]);

  useEffect(() => {
    const mem = loadMemory();
    const st = loadStats();
    const study = loadStudyPrefs();
    setMemoryIds(mem);
    setStats(st);
    setPrefs(study);

    const initialPool = filterFormulas("all", mem, study);
    const stored = loadExamState();
    const synced = stored
      ? syncExamState(stored, initialPool, "all")
      : createExamState(initialPool, "all");
    const { formula, exam: nextExam } = pickNextExam(
      initialPool,
      synced,
      mem,
    );
    setExam(nextExam);
    saveExamState(nextExam);
    setCurrent(formula);
    setChoices(formula ? buildChoices(formula) : []);
    setReady(true);
  }, []);

  function persistMemory(ids: string[]) {
    setMemoryIds(ids);
    saveMemory(ids);
  }

  function persistStats(next: Stats) {
    setStats(next);
    saveStats(next);
  }

  function persistExam(next: ExamState) {
    setExam(next);
    saveExamState(next);
  }

  function loadQuestion(
    nextMode: FilterMode = mode,
    mem = memoryIds,
    nextPrefs = prefs,
    examState = exam,
    exclude?: string,
    advanceId?: string,
  ) {
    const nextPool = filterFormulas(nextMode, mem, nextPrefs);
    let nextExam = syncExamState(examState, nextPool, nextMode);
    if (advanceId) {
      nextExam = advanceExam(nextExam, advanceId);
    }
    const picked = pickNextExam(nextPool, nextExam, mem, exclude);
    persistExam(picked.exam);
    setCurrent(picked.formula);
    setChoices(picked.formula ? buildChoices(picked.formula) : []);
    setSelected(null);
    setFeedback("idle");
  }

  function handleFilter(nextMode: FilterMode) {
    setMode(nextMode);
    const nextPool = filterFormulas(nextMode, memoryIds, prefs);
    // Changing the section starts a fresh exam deck for that pool.
    const fresh = createExamState(nextPool, nextMode);
    loadQuestion(nextMode, memoryIds, prefs, fresh, current?.id);
  }

  function handlePrefsChange(nextPrefs: StudyPrefs) {
    setPrefs(nextPrefs);
    saveStudyPrefs(nextPrefs);
    const nextPool = filterFormulas(mode, memoryIds, nextPrefs);
    const synced = syncExamState(exam, nextPool, mode);
    // If pool membership changed a lot, rebuild; syncExamState already rebuilds on key change.
    if (!current || !nextPool.some((f) => f.id === current.id)) {
      loadQuestion(mode, memoryIds, nextPrefs, synced, current?.id);
    } else {
      persistExam(synced);
    }
  }

  function handleRestartExam() {
    const fresh = createExamState(pool, mode);
    loadQuestion(mode, memoryIds, prefs, fresh);
  }

  function handleAnswer(choice: string) {
    if (!current || feedback !== "idle") return;

    setSelected(choice);
    const isCorrect = choice === current.answer;

    if (isCorrect) {
      setFeedback("correct");
      setStreak((s) => s + 1);
      persistStats({ ...stats, correct: stats.correct + 1 });
    } else {
      setFeedback("wrong");
      setStreak(0);
      persistStats({ ...stats, wrong: stats.wrong + 1 });
      if (!memoryIds.includes(current.id)) {
        persistMemory([...memoryIds, current.id]);
      }
    }
  }

  function handleDontKnow() {
    if (!current || feedback !== "idle") return;
    setFeedback("wrong");
    setSelected(null);
    setStreak(0);
    persistStats({ ...stats, wrong: stats.wrong + 1 });
    if (!memoryIds.includes(current.id)) {
      persistMemory([...memoryIds, current.id]);
    }
  }

  function handleMarkKnown() {
    if (!current) return;
    const nextMem = memoryIds.filter((id) => id !== current.id);
    persistMemory(nextMem);
    loadQuestion(mode, nextMem, prefs, exam, current.id, current.id);
  }

  function handleNext() {
    loadQuestion(mode, memoryIds, prefs, exam, current?.id, current?.id);
  }

  if (!ready) {
    return (
      <div className="trainer-loading" role="status">
        Загружаем формулы…
      </div>
    );
  }

  return (
    <div className="trainer">
      <StudyPicker prefs={prefs} onChange={handlePrefsChange} />

      <div className="filter-bar" role="tablist" aria-label="Режим">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={mode === f.id}
            className={cn("filter-chip", mode === f.id && "is-active")}
            onClick={() => handleFilter(f.id)}
          >
            {f.label}
            {f.id === "memory" && memoryIds.length > 0
              ? ` (${memoryIds.length})`
              : ""}
          </button>
        ))}
      </div>

      <div className="stats-row" aria-live="polite">
        <span>
          Верно: <strong>{stats.correct}</strong>
        </span>
        <span>
          Ошибки: <strong>{stats.wrong}</strong>
        </span>
        <span>
          Серия: <strong>{streak}</strong>
        </span>
        <span>
          В колоде: <strong>{pool.length}</strong>
        </span>
      </div>

      <div className="exam-bar">
        {exam.phase === "first-pass" && examProgress ? (
          <p className="exam-bar__text">
            Экзамен: вопрос{" "}
            <strong>
              {Math.min(examProgress.done + (current ? 1 : 0), examProgress.total)}
            </strong>{" "}
            из <strong>{examProgress.total}</strong>
            <span className="exam-bar__hint"> — без повторов</span>
          </p>
        ) : (
          <p className="exam-bar__text">
            Повторение: ошибки и обычные формулы вперемешку
            {memoryIds.length > 0 ? (
              <>
                {" "}
                · в списке ошибок: <strong>{memoryIds.length}</strong>
              </>
            ) : null}
          </p>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleRestartExam}
          disabled={pool.length === 0}
        >
          <RotateCcw className="size-3.5" />
          Сначала
        </Button>
      </div>

      <section className="quiz-stage" aria-labelledby="quiz-prompt-label">
        {!current ? (
          <div className="quiz-empty">
            <p>
              {mode === "memory"
                ? "В выбранных темах список «для запоминания» пуст. Ошибитесь в общем режиме — формулы появятся здесь."
                : "Нет формул при текущем выборе. Включите разделы и темы выше."}
            </p>
            {mode === "memory" && (
              <Button type="button" onClick={() => handleFilter("all")}>
                Вернуться ко всем
              </Button>
            )}
          </div>
        ) : (
          <>
            <p id="quiz-prompt-label" className="quiz-label">
              {promptLabel(current.kind)}
              <span className="quiz-topic">{current.topic}</span>
            </p>

            <div
              className={cn(
                "quiz-prompt",
                feedback === "correct" && "is-correct",
                feedback === "wrong" && "is-wrong",
              )}
            >
              <KatexFormula latex={current.prompt} display />
              <span className="quiz-eq" aria-hidden>
                =
              </span>
              <span className="quiz-qmark">?</span>
            </div>

            <div className="quiz-choices" role="group" aria-label="Варианты ответа">
              {choices.map((choice) => {
                const isSelected = selected === choice;
                const isAnswer = choice === current.answer;
                const showState = feedback !== "idle";

                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={feedback !== "idle"}
                    className={cn(
                      "choice-btn",
                      showState && isAnswer && "is-right",
                      showState && isSelected && !isAnswer && "is-miss",
                    )}
                    onClick={() => handleAnswer(choice)}
                  >
                    <KatexFormula latex={choice} />
                    {current.kind === "integral" && (
                      <span className="choice-c"> + C</span>
                    )}
                  </button>
                );
              })}
            </div>

            {feedback === "idle" ? (
              <div className="quiz-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDontKnow}
                >
                  <HelpCircle className="size-4" />
                  Не знаю
                </Button>
              </div>
            ) : (
              <div
                className={cn(
                  "feedback-banner",
                  feedback === "correct" ? "ok" : "bad",
                )}
                role="status"
              >
                <div className="feedback-banner__icon">
                  {feedback === "correct" ? (
                    <Check className="size-5" />
                  ) : (
                    <X className="size-5" />
                  )}
                </div>
                <div className="feedback-banner__text">
                  {feedback === "correct" ? (
                    <p>
                      {exam.phase === "first-pass" && exam.queue.length <= 1
                        ? "Верно! Экзамен пройден — дальше повторение."
                        : "Верно!"}
                    </p>
                  ) : (
                    <>
                      <p>
                        {selected === null
                          ? "Формула добавлена в «для запоминания»."
                          : "Неверно — формула добавлена в «для запоминания»."}
                      </p>
                      <p className="feedback-answer">
                        Правильный ответ:{" "}
                        <KatexFormula latex={current.answer} />
                        {current.kind === "integral" && " + C"}
                      </p>
                    </>
                  )}
                </div>
                <div className="feedback-banner__actions">
                  {feedback === "wrong" && memoryIds.includes(current.id) && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleMarkKnown}
                    >
                      Уже знаю — убрать
                    </Button>
                  )}
                  <Button type="button" onClick={handleNext}>
                    <RefreshCw className="size-4" />
                    Дальше
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <MemoryPanel
        ids={memoryIds}
        onRemove={(id) => persistMemory(memoryIds.filter((x) => x !== id))}
        onClear={() => persistMemory([])}
        onPractice={() => handleFilter("memory")}
      />
    </div>
  );
}
