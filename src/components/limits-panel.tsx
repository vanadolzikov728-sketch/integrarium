"use client";

import { useState } from "react";
import { BookOpen, PenLine } from "lucide-react";
import { LimitsTheory } from "@/components/limits-theory";
import { LimitsPractice } from "@/components/limits-practice";
import { cn } from "@/lib/utils";

type Pane = "theory" | "practice";

export function LimitsPanel() {
  const [pane, setPane] = useState<Pane>("theory");

  return (
    <div className="methods-panel">
      <div className="methods-panel__intro">
        <h2 className="font-display text-2xl tracking-tight m-0">Пределы</h2>
        <p>
          Сначала — виды пределов и как их различать, затем темы 1–8
          (определение, рациональные выражения, замечательные пределы,
          эквивалентности, Лопиталь…). Практика — задачи из вузовских сборников
          (Демидович, Кузнецов, Берман, Пискунов), не менее 40 пределов на
          уровень.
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

      {pane === "theory" ? <LimitsTheory /> : <LimitsPractice />}
    </div>
  );
}
