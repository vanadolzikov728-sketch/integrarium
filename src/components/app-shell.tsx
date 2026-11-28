"use client";

import { useState } from "react";
import { Brain, MoveHorizontal, Sigma, Spline } from "lucide-react";
import { Trainer } from "@/components/trainer";
import { MethodsPanel } from "@/components/methods-panel";
import { LimitsPanel } from "@/components/limits-panel";
import { FunctionsPanel } from "@/components/functions-panel";
import { cn } from "@/lib/utils";

type AppTab = "formulas" | "methods" | "limits" | "functions";

export function AppShell() {
  const [tab, setTab] = useState<AppTab>("formulas");

  return (
    <div className="app-shell">
      <nav className="app-tabs" aria-label="Разделы сайта">
        <button
          type="button"
          className={cn("app-tab", tab === "formulas" && "is-active")}
          onClick={() => setTab("formulas")}
        >
          <Brain className="size-4" />
          Формулы
        </button>
        <button
          type="button"
          className={cn("app-tab", tab === "methods" && "is-active")}
          onClick={() => setTab("methods")}
        >
          <Sigma className="size-4" />
          Методы вычисления интегралов
        </button>
        <button
          type="button"
          className={cn("app-tab", tab === "limits" && "is-active")}
          onClick={() => setTab("limits")}
        >
          <MoveHorizontal className="size-4" />
          Пределы
        </button>
        <button
          type="button"
          className={cn("app-tab", tab === "functions" && "is-active")}
          onClick={() => setTab("functions")}
        >
          <Spline className="size-4" />
          Теория функций
        </button>
      </nav>

      {tab === "formulas" ? (
        <>
          <Trainer />
          <footer className="page-footer">
            Список сохраняется в браузере. Можно тренировать только промахи.
          </footer>
        </>
      ) : tab === "methods" ? (
        <>
          <MethodsPanel />
          <footer className="page-footer">
            Теория — виды интегралов и методы 1–8; практика — задачи из вузовских
            сборников.
          </footer>
        </>
      ) : tab === "limits" ? (
        <>
          <LimitsPanel />
          <footer className="page-footer">
            Теория — виды пределов и темы 1–8; практика — задачи из вузовских
            сборников.
          </footer>
        </>
      ) : (
        <>
          <FunctionsPanel />
          <footer className="page-footer">
            Теория — полное исследование функции; практика — задачи из вузовских
            сборников.
          </footer>
        </>
      )}
    </div>
  );
}
