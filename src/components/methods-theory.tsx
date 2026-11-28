"use client";

import { useState } from "react";
import { INTEGRATION_METHODS, type ExampleStep } from "@/data/methods";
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

export function MethodsTheory() {
  const [activeId, setActiveId] = useState(INTEGRATION_METHODS[0]?.id ?? "");
  const method =
    INTEGRATION_METHODS.find((m) => m.id === activeId) ??
    INTEGRATION_METHODS[0];

  if (!method) return null;

  return (
    <div className="methods-theory">
      <aside className="methods-nav" aria-label="Список методов">
        {INTEGRATION_METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={cn("methods-nav__item", m.id === method.id && "is-active")}
            onClick={() => setActiveId(m.id)}
          >
            <span className="methods-nav__num">
              {m.number === 0 ? "◎" : m.number}
            </span>
            <span className="methods-nav__title">{m.title}</span>
          </button>
        ))}
      </aside>

      <article className="methods-article">
        <header className="methods-article__head">
          <p className="methods-article__eyebrow">
            {method.number === 0 ? "Обзор" : `Метод №${method.number}`}
          </p>
          <h3 className="font-display text-2xl tracking-tight m-0">
            {method.title}
          </h3>
          <p className="methods-article__summary">{method.summary}</p>
        </header>

        {method.blocks.map((block, i) => (
          <section key={`${method.id}-${i}`} className="methods-block">
            <h4 className="methods-block__title">{block.title}</h4>
            {block.body && <p className="methods-block__body">{block.body}</p>}
            {block.steps && (
              <ol className="methods-steps">
                {block.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {block.latex && (
              <div className="methods-latex-list">
                {block.latex.map((line) => (
                  <div key={line} className="methods-latex-line">
                    <KatexFormula latex={line} display />
                  </div>
                ))}
              </div>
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
