"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Eye, RefreshCw, X } from "lucide-react";
import {
  DIFFICULTY_LABELS,
  functionProblemsByDifficulty,
  type Difficulty,
  type FunctionPracticeProblem,
} from "@/data/functions-practice";
import { KatexFormula } from "@/components/katex-formula";
import { Button } from "@/components/ui/button";
import { shuffle } from "@/lib/quiz";
import { cn } from "@/lib/utils";

type Feedback = "idle" | "correct" | "wrong" | "revealed";

function pickProblem(
  level: Difficulty,
  excludeId?: string,
): FunctionPracticeProblem | null {
  const pool = functionProblemsByDifficulty(level).filter(
    (p) => p.id !== excludeId,
  );
  if (pool.length === 0) {
    const all = functionProblemsByDifficulty(level);
    return all[Math.floor(Math.random() * all.length)] ?? null;
  }
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
}

export function FunctionsPractice() {
  const [level, setLevel] = useState<Difficulty>("easy");
  const [problem, setProblem] = useState<FunctionPracticeProblem | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [solved, setSolved] = useState(0);
  const [missed, setMissed] = useState(0);
  const [ready, setReady] = useState(false);

  const count = useMemo(
    () => functionProblemsByDifficulty(level).length,
    [level],
  );

  function load(nextLevel: Difficulty = level, exclude?: string) {
    const next = pickProblem(nextLevel, exclude);
    setProblem(next);
    setChoices(next ? shuffle([next.answer, ...next.distractors]) : []);
    setSelected(null);
    setFeedback("idle");
  }

  useEffect(() => {
    load("easy");
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount once
  }, []);

  function handleLevel(next: Difficulty) {
    setLevel(next);
    load(next);
  }

  function handleAnswer(choice: string) {
    if (!problem || feedback !== "idle") return;
    setSelected(choice);
    if (choice === problem.answer) {
      setFeedback("correct");
      setSolved((n) => n + 1);
    } else {
      setFeedback("wrong");
      setMissed((n) => n + 1);
    }
  }

  function handleReveal() {
    if (!problem || feedback !== "idle") return;
    setFeedback("revealed");
    setMissed((n) => n + 1);
  }

  if (!ready) {
    return (
      <div className="trainer-loading" role="status">
        Готовим задачи…
      </div>
    );
  }

  return (
    <div className="methods-practice">
      <div className="practice-toolbar">
        <div className="filter-bar" role="tablist" aria-label="Сложность">
          {(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={level === d}
              className={cn("filter-chip", level === d && "is-active")}
              onClick={() => handleLevel(d)}
            >
              {DIFFICULTY_LABELS[d]}
            </button>
          ))}
        </div>
        <p className="practice-meta">
          В уровне: <strong>{count}</strong> · Верно: <strong>{solved}</strong> ·
          Ошибки: <strong>{missed}</strong>
        </p>
      </div>

      {!problem ? (
        <p className="quiz-empty">Нет задач этого уровня.</p>
      ) : (
        <section className="quiz-stage practice-stage">
          <p className="quiz-label">
            Исследование функций
            <span className="quiz-topic">{problem.methodHint}</span>
          </p>
          <p className="practice-source">{problem.source}</p>

          <div
            className={cn(
              "quiz-prompt",
              feedback === "correct" && "is-correct",
              (feedback === "wrong" || feedback === "revealed") && "is-wrong",
            )}
          >
            <KatexFormula latex={problem.prompt} display />
          </div>

          {problem.note && <p className="practice-note">{problem.note}</p>}

          <div className="quiz-choices" role="group" aria-label="Варианты ответа">
            {choices.map((choice) => {
              const isSelected = selected === choice;
              const isAnswer = choice === problem.answer;
              const show = feedback !== "idle";
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={feedback !== "idle"}
                  className={cn(
                    "choice-btn",
                    show && isAnswer && "is-right",
                    show && isSelected && !isAnswer && "is-miss",
                  )}
                  onClick={() => handleAnswer(choice)}
                >
                  <KatexFormula latex={choice} />
                </button>
              );
            })}
          </div>

          {feedback === "idle" ? (
            <div className="quiz-actions">
              <Button type="button" variant="outline" onClick={handleReveal}>
                <Eye className="size-4" />
                Показать ответ
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => load(level, problem.id)}
              >
                <RefreshCw className="size-4" />
                Другая задача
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
                ) : feedback === "revealed" ? (
                  <p className="feedback-answer">
                    Ответ: <KatexFormula latex={problem.answer} />
                  </p>
                ) : (
                  <>
                    <p>Неверно.</p>
                    <p className="feedback-answer">
                      Правильно: <KatexFormula latex={problem.answer} />
                    </p>
                  </>
                )}
              </div>
              <div className="feedback-banner__actions">
                <Button type="button" onClick={() => load(level, problem.id)}>
                  <RefreshCw className="size-4" />
                  Дальше
                </Button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
