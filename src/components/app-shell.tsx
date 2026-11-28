"use client";

import { useState } from "react";
import { Brain, Sigma } from "lucide-react";
import { Trainer } from "@/components/trainer";
import { MethodsPanel } from "@/components/methods-panel";
import { cn } from "@/lib/utils";

type AppTab = "formulas" | "methods";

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
      </nav>

      {tab === "formulas" ? (
        <>
          <Trainer />
          <footer className="page-footer">
            Список сохраняется в браузере. Можно тренировать только промахи.
          </footer>
        </>
      ) : (
        <>
          <MethodsPanel />
          <footer className="page-footer">
            Теория — виды интегралов и методы 1–8; практика — задачи из вузовских сборников.
          </footer>
        </>
      )}
    </div>
  );
}
