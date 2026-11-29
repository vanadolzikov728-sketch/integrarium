"use client";

import { BookMarked, X } from "lucide-react";
import { getFormulaById, kindLabelSingular } from "@/data/formulas";
import { KatexFormula } from "@/components/katex-formula";
import { Button } from "@/components/ui/button";
import {
  MEMORY_CLEAR_STREAK,
  type MemoryStreaks,
} from "@/lib/quiz";

type MemoryPanelProps = {
  ids: string[];
  streaks?: MemoryStreaks;
  onRemove: (id: string) => void;
  onClear: () => void;
  onPractice: () => void;
};

export function MemoryPanel({
  ids,
  streaks = {},
  onRemove,
  onClear,
  onPractice,
}: MemoryPanelProps) {
  const items = ids
    .map((id) => getFormulaById(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <section className="memory-panel" aria-labelledby="memory-heading">
      <div className="memory-panel__head">
        <div className="memory-panel__title-row">
          <BookMarked className="size-5 text-[var(--ink-accent)]" aria-hidden />
          <h2 id="memory-heading" className="font-display text-2xl tracking-tight">
            Для запоминания
          </h2>
          {items.length > 0 && (
            <span className="memory-count">{items.length}</span>
          )}
        </div>
        <p className="memory-panel__hint">
          Сюда попадают формулы, которые вы не угадали. Вопросы идут вперемешку:
          два верных ответа подряд по одной формуле — и она уходит из списка.
        </p>
        {items.length > 0 && (
          <div className="memory-panel__actions">
            <Button type="button" onClick={onPractice}>
              Тренировать этот список
            </Button>
            <Button type="button" variant="ghost" onClick={onClear}>
              Очистить
            </Button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <p className="memory-empty">
          Пока пусто — отвечайте на вопросы, и ошибки появятся здесь.
        </p>
      ) : (
        <ul className="memory-list">
          {items.map((formula) => (
            <li key={formula.id} className="memory-item">
              <div className="memory-item__formulas">
                <KatexFormula latex={formula.prompt} display />
                <span className="memory-eq" aria-hidden>
                  =
                </span>
                <span className="memory-answer">
                  <KatexFormula latex={formula.answer} display />
                  {formula.kind === "integral" && (
                    <span className="memory-c"> + C</span>
                  )}
                </span>
              </div>
              <div className="memory-item__meta">
                <span className="memory-tag">
                  {kindLabelSingular(formula.kind)}
                  {" · "}
                  {formula.topic}
                </span>
                <span className="memory-streak" title="Верных подряд">
                  {(streaks[formula.id] ?? 0)}/{MEMORY_CLEAR_STREAK}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Убрать из списка"
                  onClick={() => onRemove(formula.id)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
