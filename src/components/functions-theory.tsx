"use client";

import { useState } from "react";
import { FUNCTION_TOPICS, type ExampleStep } from "@/data/functions";
import { GRAPH_PRESETS, type GraphPresetId } from "@/data/function-graphs";
import { FunctionGraph } from "@/components/function-graph";
import { KatexFormula } from "@/components/katex-formula";
import { cn } from "@/lib/utils";

function ExampleSteps({ steps }: { steps: ExampleStep[] }) {
  return (
    <ol className="methods-example__steps">
      {steps.map((step, index) => (
        <li key={`${step.kind}-${index}`}>
          {step.kind === "text" ? (
            <span className="methods-example__text">{step.content}</span>
          ) : (
            <KatexFormula latex={step.content} display />
          )}
        </li>
      ))}
    </ol>
  );
}

function BlockGraphs({
  graph,
  graphs,
}: {
  graph?: GraphPresetId;
  graphs?: GraphPresetId[];
}) {
  const ids = graphs?.length ? graphs : graph ? [graph] : [];
  if (!ids.length) return null;

  return (
    <div className={cn("fn-graph-grid", ids.length > 1 && "fn-graph-grid--multi")}>
      {ids.map((id) => {
        const preset = GRAPH_PRESETS[id];
        return <FunctionGraph key={id} {...preset} />;
      })}
    </div>
  );
}

export function FunctionsTheory() {
  const [activeId, setActiveId] = useState(FUNCTION_TOPICS[0]?.id ?? "");
  const topic =
    FUNCTION_TOPICS.find((t) => t.id === activeId) ?? FUNCTION_TOPICS[0];

  if (!topic) return null;

  return (
    <div className="methods-theory">
      <aside className="methods-nav" aria-label="Темы теории функций">
        {FUNCTION_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={cn("methods-nav__item", t.id === topic.id && "is-active")}
            onClick={() => setActiveId(t.id)}
          >
            <span className="methods-nav__num">
              {t.number === 0 ? "◎" : t.number}
            </span>
            <span className="methods-nav__title">{t.title}</span>
          </button>
        ))}
      </aside>

      <article className="methods-article">
        <header className="methods-article__head">
          <p className="methods-article__eyebrow">
            {topic.number === 0 ? "Обзор" : `Тема №${topic.number}`}
          </p>
          <h3 className="font-display text-2xl tracking-tight m-0">
            {topic.title}
          </h3>
          <p className="methods-article__summary">{topic.summary}</p>
        </header>

        {topic.blocks.map((block, i) => (
          <section key={`${topic.id}-${i}`} className="methods-block">
            <h4 className="methods-block__title">{block.title}</h4>
            {block.body && <p className="methods-block__body">{block.body}</p>}
            {block.latex && (
              <div className="methods-latex-list">
                {block.latex.map((line) => (
                  <div key={line} className="methods-latex-line">
                    <KatexFormula latex={line} display />
                  </div>
                ))}
              </div>
            )}
            <BlockGraphs graph={block.graph} graphs={block.graphs} />
            {block.steps && (
              <ol className="methods-steps">
                {block.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {block.example && (
              <div className="methods-example">
                <p className="methods-example__label">Пример</p>
                <div className="methods-example__prompt">
                  <KatexFormula latex={block.example.prompt} display />
                </div>
                <ExampleSteps steps={block.example.steps} />
                <p className="methods-example__answer">
                  Ответ: <KatexFormula latex={block.example.answer} />
                </p>
              </div>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
