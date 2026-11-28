"use client";

import { useState } from "react";
import { Brain, MoveHorizontal, Sigma, Spline } from "lucide-react";
import { Trainer } from "@/components/trainer";
import { MethodsPanel } from "@/components/methods-panel";
import { LimitsPanel } from "@/components/limits-panel";
import { FunctionsPanel } from "@/components/functions-panel";
import { cn } from "@/lib/utils";

type AppTab = "formulas" | "methods" | "limits" | "functions";

const FOOTER_NOTE: Record<AppTab, string> = {
  formulas: "Список сохраняется в браузере. Можно тренировать только промахи.",
  methods:
    "Теория — виды интегралов и методы 1–8; практика — задачи из вузовских сборников.",
  limits:
    "Теория — виды пределов и темы 1–8; практика — задачи из вузовских сборников.",
  functions:
    "Теория — полное исследование функции; практика — задачи из вузовских сборников.",
};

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
        <Trainer />
      ) : tab === "methods" ? (
        <MethodsPanel />
      ) : tab === "limits" ? (
        <LimitsPanel />
      ) : (
        <FunctionsPanel />
      )}

      <footer className="page-footer">
        <p className="page-footer__note">{FOOTER_NOTE[tab]}</p>
        <p className="page-footer__contact">
          <a
            href="https://t.me/godisnowhere3"
            target="_blank"
            rel="noopener noreferrer"
          >
            Сообщить об ошибке или предложить идею
          </a>
          <span className="page-footer__tg"> — tg @godisnowhere3</span>
        </p>
      </footer>
    </div>
  );
}
