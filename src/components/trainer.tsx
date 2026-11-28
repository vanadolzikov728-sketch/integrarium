"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, HelpCircle, RefreshCw, X } from "lucide-react";
import type { Formula } from "@/data/formulas";
import { KatexFormula } from "@/components/katex-formula";
import { MemoryPanel } from "@/components/memory-panel";
import { Button } from "@/components/ui/button";
import {
  buildChoices,
  filterFormulas,
  loadMemory,
  loadStats,
  pickNext,
  saveMemory,
  saveStats,
  type FilterMode,
  type Stats,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";

type Feedback = "idle" | "correct" | "wrong";

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "integral", label: "Интегралы" },
  { id: "differential", label: "Дифференциалы" },
  { id: "memory", label: "Только список" },
];

export function Trainer() {
  const [ready, setReady] = useState(false);
  const [memoryIds, setMemoryIds] = useState<string[]>([]);
  const [stats, setStats] = useState<Stats>({ correct: 0, wrong: 0 });
  const [mode, setMode] = useState<FilterMode>("all");
  const [current, setCurrent] = useState<Formula | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [streak, setStreak] = useState(0);

  const pool = useMemo(
    () => filterFormulas(mode, memoryIds),
    [mode, memoryIds],
  );

  useEffect(() => {
    const mem = loadMemory();
    const st = loadStats();
    setMemoryIds(mem);
    setStats(st);
    const initialPool = filterFormulas("all", mem);
    const next = pickNext(initialPool, mem);
    setCurrent(next);
    setChoices(next ? buildChoices(next) : []);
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

  function loadQuestion(nextMode: FilterMode = mode, mem = memoryIds, exclude?: string) {
    const nextPool = filterFormulas(nextMode, mem);
    const next = pickNext(nextPool, mem, exclude);
    setCurrent(next);
    setChoices(next ? buildChoices(next) : []);
    setSelected(null);
    setFeedback("idle");
  }

  function handleFilter(nextMode: FilterMode) {
    setMode(nextMode);
    loadQuestion(nextMode, memoryIds, current?.id);
  }

  function handleAnswer(choice: string) {
    if (!current || feedback !== "idle") return;

    setSelected(choice);
    const isCorrect = choice === current.answer;

    if (isCorrect) {
      setFeedback("correct");
      setStreak((s) => s + 1);
      persistStats({ ...stats, correct: stats.correct + 1 });
      // After a correct recall from memory, keep it — remove only via panel or "знаю".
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
    persistMemory(memoryIds.filter((id) => id !== current.id));
    loadQuestion(mode, memoryIds.filter((id) => id !== current.id), current.id);
  }

  function handleNext() {
    loadQuestion(mode, memoryIds, current?.id);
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
      </div>

      <section className="quiz-stage" aria-labelledby="quiz-prompt-label">
        {!current ? (
          <div className="quiz-empty">
            <p>
              {mode === "memory"
                ? "Список «для запоминания» пуст. Ошибитесь в общем режиме — формулы появятся здесь."
                : "Нет формул в этом режиме."}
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
              {current.kind === "integral"
                ? "Чему равен интеграл?"
                : "Чему равен дифференциал?"}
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
                    <p>Верно!</p>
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
