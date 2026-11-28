"use client";

import { useState } from "react";
import { BookOpen, PenLine } from "lucide-react";
import { FunctionsTheory } from "@/components/functions-theory";
import { FunctionsPractice } from "@/components/functions-practice";
import { cn } from "@/lib/utils";

type Pane = "theory" | "practice";

export function FunctionsPanel() {
  const [pane, setPane] = useState<Pane>("theory");

  return (
    <div className="methods-panel">
      <div className="methods-panel__intro">
        <h2 className="font-display text-2xl tracking-tight m-0">
          Теория функций
        </h2>
        <p>
          Виды функций, план и полное исследование (область определения,
          асимптоты, монотонность, экстремумы, выпуклость, график). Практика —
          задачи из вузовских сборников (Демидович, Кузнецов, Берман, Пискунов),
          не менее 40 на каждый уровень.
        </p>
      </div>

      <div className="methods-pane-switch" role="tablist" aria-label="Режим раздела">
        <button
          type="button"
          role="tab"
          aria-selected={pane === "theory"}
          className={cn("methods-pane-btn", pane === "theory" && "is-active")}
          onClick={() => setPane("theory")}
        >
          <BookOpen className="size-4" />
          Теория
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={pane === "practice"}
          className={cn("methods-pane-btn", pane === "practice" && "is-active")}
          onClick={() => setPane("practice")}
        >
          <PenLine className="size-4" />
          Практика
        </button>
      </div>

      {pane === "theory" ? <FunctionsTheory /> : <FunctionsPractice />}
    </div>
  );
}
