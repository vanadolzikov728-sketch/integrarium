"use client";

import { SlidersHorizontal } from "lucide-react";
import {
  FORMULAS,
  KIND_LABELS,
  KIND_ORDER,
  listTopics,
  type FormulaKind,
} from "@/data/formulas";
import { Button } from "@/components/ui/button";
import { countEnabled, type StudyPrefs } from "@/lib/quiz";
import { cn } from "@/lib/utils";

type StudyPickerProps = {
  prefs: StudyPrefs;
  onChange: (prefs: StudyPrefs) => void;
};

function formulasInKind(kind: FormulaKind, prefs: StudyPrefs): number {
  return FORMULAS.filter(
    (f) => f.kind === kind && prefs.kinds[kind] && prefs.topics[f.topic],
  ).length;
}

function formulasInTopic(topic: string, prefs: StudyPrefs): number {
  return FORMULAS.filter(
    (f) => f.topic === topic && prefs.kinds[f.kind] && prefs.topics[topic],
  ).length;
}

export function StudyPicker({ prefs, onChange }: StudyPickerProps) {
  const counts = countEnabled(prefs);
  const topics = listTopics();

  function toggleKind(kind: FormulaKind) {
    onChange({
      ...prefs,
      kinds: { ...prefs.kinds, [kind]: !prefs.kinds[kind] },
    });
  }

  function toggleTopic(topic: string) {
    onChange({
      ...prefs,
      topics: { ...prefs.topics, [topic]: !prefs.topics[topic] },
    });
  }

  function enableAll() {
    onChange({
      kinds: { integral: true, differential: true, derivative: true },
      topics: Object.fromEntries(topics.map((t) => [t, true])),
    });
  }

  function onlyKind(kind: FormulaKind) {
    onChange({
      ...prefs,
      kinds: {
        integral: kind === "integral",
        differential: kind === "differential",
        derivative: kind === "derivative",
      },
    });
  }

  return (
    <section className="study-picker" aria-labelledby="study-heading">
      <div className="study-picker__head">
        <div className="study-picker__title-row">
          <SlidersHorizontal
            className="size-5 text-[var(--ink-accent)]"
            aria-hidden
          />
          <h2 id="study-heading" className="font-display text-2xl tracking-tight">
            Что изучать
          </h2>
        </div>
        <p className="study-picker__hint">
          Включайте и выключайте разделы и темы — колода вопросов меняется сразу.
          По выбранным разделам и темам доступно{" "}
          <strong>{counts.formulas}</strong> формул (вкладка ниже может сузить
          колоду ещё сильнее).
        </p>
        <div className="study-picker__actions">
          <Button type="button" variant="outline" size="sm" onClick={enableAll}>
            Включить всё
          </Button>
        </div>
      </div>

      <div className="study-block">
        <p className="study-block__label">Разделы</p>
        <div className="study-toggles" role="group" aria-label="Разделы">
          {KIND_ORDER.map((kind) => {
            const on = prefs.kinds[kind];
            return (
              <button
                key={kind}
                type="button"
                aria-pressed={on}
                className={cn("study-toggle", on && "is-on")}
                onClick={() => toggleKind(kind)}
                onDoubleClick={(e) => {
                  e.preventDefault();
                  onlyKind(kind);
                }}
                title="Двойной клик — только этот раздел"
              >
                <span className="study-toggle__name">{KIND_LABELS[kind]}</span>
                <span className="study-toggle__count">
                  {formulasInKind(kind, prefs)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="study-block">
        <p className="study-block__label">Темы</p>
        <div className="study-toggles study-toggles--topics" role="group" aria-label="Темы">
          {topics.map((topic) => {
            const on = prefs.topics[topic];
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={on}
                className={cn("study-toggle", on && "is-on")}
                onClick={() => toggleTopic(topic)}
              >
                <span className="study-toggle__name">{topic}</span>
                <span className="study-toggle__count">
                  {formulasInTopic(topic, prefs)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
