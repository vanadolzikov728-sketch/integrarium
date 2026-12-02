export type FormulaKind = "integral" | "differential" | "derivative";

export type Formula = {
  id: string;
  kind: FormulaKind;
  /** What the student sees (left side / prompt). */
  prompt: string;
  /** Correct answer in LaTeX (without trailing +C for integrals — we show +C in UI). */
  answer: string;
  /** Wrong options for multiple choice. */
  distractors: string[];
  /** Short topic label. */
  topic: string;
};

export const KIND_LABELS: Record<FormulaKind, string> = {
  integral: "Интегралы",
  differential: "Дифференциалы",
  derivative: "Производные",
};

export const KIND_ORDER: FormulaKind[] = [
  "integral",
  "differential",
  "derivative",
];

export function kindLabelSingular(kind: FormulaKind): string {
  switch (kind) {
    case "integral":
      return "Интеграл";
    case "differential":
      return "Дифференциал";
    case "derivative":
      return "Производная";
  }
}

export const FORMULAS: Formula[] = [
  // ——— Интегралы (таблица) ———
  {
    id: "int-table-du",
    kind: "integral",
    prompt: "\\int du",
    answer: "u",
    distractors: ["du", "\\dfrac{u^{2}}{2}", "1"],
    topic: "Таблица",
  },
  {
    id: "int-table-u-du",
    kind: "integral",
    prompt: "\\int u\\,du",
    answer: "\\dfrac{u^{2}}{2}",
    distractors: ["u^{2}", "\\dfrac{u^{2}}{3}", "2u"],
    topic: "Таблица",
  },
  {
    id: "int-table-un",
    kind: "integral",
    prompt: "\\int u^{n}\\,du\\ (n\\neq -1)",
    answer: "\\dfrac{u^{n+1}}{n+1}",
    distractors: [
      "\\dfrac{u^{n}}{n}",
      "n u^{n-1}",
      "\\dfrac{u^{n-1}}{n-1}",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-au",
    kind: "integral",
    prompt: "\\int a^{u}\\,du\\ (a>0,\\ a\\neq 1)",
    answer: "\\dfrac{a^{u}}{\\ln a}",
    distractors: ["a^{u}\\ln a", "\\dfrac{\\ln a}{a^{u}}", "u a^{u}"],
    topic: "Таблица",
  },
  {
    id: "int-table-eu",
    kind: "integral",
    prompt: "\\int e^{u}\\,du",
    answer: "e^{u}",
    distractors: ["u e^{u}", "\\ln|u|", "e^{u^{2}}"],
    topic: "Таблица",
  },
  {
    id: "int-table-1u",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{u}",
    answer: "\\ln|u|",
    distractors: ["\\dfrac{1}{u^{2}}", "u\\ln|u|", "e^{u}"],
    topic: "Таблица",
  },
  {
    id: "int-table-1sqrtu",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{\\sqrt{u}}",
    answer: "2\\sqrt{u}",
    distractors: ["\\sqrt{u}", "\\dfrac{1}{2\\sqrt{u}}", "\\dfrac{2}{\\sqrt{u}}"],
    topic: "Таблица",
  },
  {
    id: "int-table-sin",
    kind: "integral",
    prompt: "\\int \\sin u\\,du",
    answer: "-\\cos u",
    distractors: ["\\cos u", "-\\sin u", "\\sin u"],
    topic: "Таблица",
  },
  {
    id: "int-table-cos",
    kind: "integral",
    prompt: "\\int \\cos u\\,du",
    answer: "\\sin u",
    distractors: ["-\\sin u", "\\cos u", "-\\cos u"],
    topic: "Таблица",
  },
  {
    id: "int-table-tg",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{\\cos^{2} u}",
    answer: "\\operatorname{tg} u",
    distractors: [
      "\\operatorname{ctg} u",
      "-\\operatorname{tg} u",
      "\\sin u",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-ctg",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{\\sin^{2} u}",
    answer: "-\\operatorname{ctg} u",
    distractors: [
      "\\operatorname{ctg} u",
      "\\operatorname{tg} u",
      "-\\operatorname{tg} u",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-u2a2",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{u^{2}+a^{2}}\\ (a>0)",
    answer: "\\dfrac{1}{a}\\operatorname{arctg}\\dfrac{u}{a}",
    distractors: [
      "\\operatorname{arctg}\\dfrac{u}{a}",
      "\\dfrac{1}{2a}\\ln\\left|\\dfrac{u-a}{u+a}\\right|",
      "\\arcsin\\dfrac{u}{a}",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-sqrta2u2",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{\\sqrt{a^{2}-u^{2}}}\\ (a>0)",
    answer: "\\arcsin\\dfrac{u}{a}",
    distractors: [
      "\\operatorname{arctg}\\dfrac{u}{a}",
      "\\ln\\left|u+\\sqrt{a^{2}-u^{2}}\\right|",
      "\\dfrac{1}{a}\\arcsin\\dfrac{u}{a}",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-u2minusa2",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{u^{2}-a^{2}}\\ (a>0)",
    answer: "\\dfrac{1}{2a}\\ln\\left|\\dfrac{u-a}{u+a}\\right|",
    distractors: [
      "\\dfrac{1}{a}\\operatorname{arctg}\\dfrac{u}{a}",
      "\\dfrac{1}{2a}\\ln\\left|\\dfrac{u+a}{u-a}\\right|",
      "\\ln|u^{2}-a^{2}|",
    ],
    topic: "Таблица",
  },
  {
    id: "int-table-sqrtu2a2",
    kind: "integral",
    prompt: "\\int \\dfrac{du}{\\sqrt{u^{2}\\pm a^{2}}}",
    answer: "\\ln\\left|u+\\sqrt{u^{2}\\pm a^{2}}\\right|",
    distractors: [
      "\\arcsin\\dfrac{u}{a}",
      "\\ln\\left|\\sqrt{u^{2}\\pm a^{2}}\\right|",
      "\\dfrac{1}{a}\\operatorname{arctg}\\dfrac{u}{a}",
    ],
    topic: "Таблица",
  },

  // ——— Дифференциалы ———
  {
    id: "diff-power",
    kind: "differential",
    prompt: "d\\bigl(x^{n}\\bigr)",
    answer: "n x^{n-1}\\,dx",
    distractors: [
      "\\dfrac{x^{n+1}}{n+1}\\,dx",
      "n x^{n}\\,dx",
      "x^{n-1}\\,dx",
    ],
    topic: "Степенные",
  },
  {
    id: "diff-ln",
    kind: "differential",
    prompt: "d\\bigl(\\ln|x|\\bigr)",
    answer: "\\dfrac{dx}{x}",
    distractors: ["x\\,dx", "\\dfrac{dx}{x^{2}}", "e^{x}\\,dx"],
    topic: "Логарифм",
  },
  {
    id: "diff-e",
    kind: "differential",
    prompt: "d\\bigl(e^{x}\\bigr)",
    answer: "e^{x}\\,dx",
    distractors: ["x e^{x}\\,dx", "e^{x^{2}}\\,dx", "\\dfrac{dx}{e^{x}}"],
    topic: "Показательные",
  },
  {
    id: "diff-ax",
    kind: "differential",
    prompt: "d\\bigl(a^{x}\\bigr)\\ (a>0)",
    answer: "a^{x}\\ln a\\,dx",
    distractors: [
      "\\dfrac{a^{x}}{\\ln a}\\,dx",
      "x a^{x-1}\\,dx",
      "a^{x}\\,dx",
    ],
    topic: "Показательные",
  },
  {
    id: "diff-sin",
    kind: "differential",
    prompt: "d(\\sin x)",
    answer: "\\cos x\\,dx",
    distractors: ["-\\cos x\\,dx", "\\sin x\\,dx", "-\\sin x\\,dx"],
    topic: "Тригонометрия",
  },
  {
    id: "diff-cos",
    kind: "differential",
    prompt: "d(\\cos x)",
    answer: "-\\sin x\\,dx",
    distractors: ["\\sin x\\,dx", "\\cos x\\,dx", "-\\cos x\\,dx"],
    topic: "Тригонометрия",
  },
  {
    id: "diff-tg",
    kind: "differential",
    prompt: "d(\\operatorname{tg} x)",
    answer: "\\dfrac{dx}{\\cos^{2} x}",
    distractors: [
      "-\\dfrac{dx}{\\sin^{2} x}",
      "\\dfrac{dx}{\\sin^{2} x}",
      "\\cos^{2} x\\,dx",
    ],
    topic: "Тригонометрия",
  },
  {
    id: "diff-ctg",
    kind: "differential",
    prompt: "d(\\operatorname{ctg} x)",
    answer: "-\\dfrac{dx}{\\sin^{2} x}",
    distractors: [
      "\\dfrac{dx}{\\cos^{2} x}",
      "\\dfrac{dx}{\\sin^{2} x}",
      "-\\dfrac{dx}{\\cos^{2} x}",
    ],
    topic: "Тригонометрия",
  },
  {
    id: "diff-arcsin",
    kind: "differential",
    prompt: "d(\\arcsin x)",
    answer: "\\dfrac{dx}{\\sqrt{1-x^{2}}}",
    distractors: [
      "\\dfrac{dx}{1+x^{2}}",
      "-\\dfrac{dx}{\\sqrt{1-x^{2}}}",
      "\\dfrac{dx}{\\sqrt{1+x^{2}}}",
    ],
    topic: "Обратные триг.",
  },
  {
    id: "diff-arctg",
    kind: "differential",
    prompt: "d(\\operatorname{arctg} x)",
    answer: "\\dfrac{dx}{1+x^{2}}",
    distractors: [
      "\\dfrac{dx}{\\sqrt{1-x^{2}}}",
      "\\dfrac{dx}{1-x^{2}}",
      "-\\dfrac{dx}{1+x^{2}}",
    ],
    topic: "Обратные триг.",
  },
  {
    id: "diff-uv",
    kind: "differential",
    prompt: "d(uv)",
    answer: "u\\,dv + v\\,du",
    distractors: ["u\\,dv - v\\,du", "\\dfrac{u}{v}\\,dv", "du\\,dv"],
    topic: "Правила",
  },
  {
    id: "diff-uoverv",
    kind: "differential",
    prompt: "d\\!\\left(\\dfrac{u}{v}\\right)",
    answer: "\\dfrac{v\\,du - u\\,dv}{v^{2}}",
    distractors: [
      "\\dfrac{u\\,dv - v\\,du}{v^{2}}",
      "\\dfrac{du}{dv}",
      "\\dfrac{v\\,du + u\\,dv}{v^{2}}",
    ],
    topic: "Правила",
  },
  {
    id: "diff-sqrt",
    kind: "differential",
    prompt: "d\\bigl(\\sqrt{x}\\bigr)",
    answer: "\\dfrac{dx}{2\\sqrt{x}}",
    distractors: [
      "2\\sqrt{x}\\,dx",
      "\\dfrac{dx}{\\sqrt{x}}",
      "-\\dfrac{dx}{2\\sqrt{x}}",
    ],
    topic: "Степенные",
  },
  {
    id: "diff-sh",
    kind: "differential",
    prompt: "d(\\operatorname{sh} x)",
    answer: "\\operatorname{ch} x\\,dx",
    distractors: [
      "-\\operatorname{ch} x\\,dx",
      "\\operatorname{sh} x\\,dx",
      "\\operatorname{th} x\\,dx",
    ],
    topic: "Гиперболические",
  },
  {
    id: "diff-ch",
    kind: "differential",
    prompt: "d(\\operatorname{ch} x)",
    answer: "\\operatorname{sh} x\\,dx",
    distractors: [
      "-\\operatorname{sh} x\\,dx",
      "\\operatorname{ch} x\\,dx",
      "\\operatorname{th} x\\,dx",
    ],
    topic: "Гиперболические",
  },
  {
    id: "diff-fxgx",
    kind: "differential",
    prompt: "d\\bigl(f(g(x))\\bigr)",
    answer: "f'(g(x))\\,g'(x)\\,dx",
    distractors: [
      "f'(x)\\,g'(x)\\,dx",
      "f(g'(x))\\,dx",
      "f'(g(x))\\,dx",
    ],
    topic: "Правила",
  },

  // ——— Производные ———
  {
    id: "der-power",
    kind: "derivative",
    prompt: "\\bigl(x^{n}\\bigr)'",
    answer: "n x^{n-1}",
    distractors: [
      "\\dfrac{x^{n+1}}{n+1}",
      "n x^{n}",
      "x^{n-1}",
    ],
    topic: "Степенные",
  },
  {
    id: "der-sqrt",
    kind: "derivative",
    prompt: "\\bigl(\\sqrt{x}\\bigr)'",
    answer: "\\dfrac{1}{2\\sqrt{x}}",
    distractors: ["2\\sqrt{x}", "\\dfrac{1}{\\sqrt{x}}", "-\\dfrac{1}{2\\sqrt{x}}"],
    topic: "Степенные",
  },
  {
    id: "der-ln",
    kind: "derivative",
    prompt: "(\\ln|x|)'",
    answer: "\\dfrac{1}{x}",
    distractors: ["x", "\\dfrac{1}{x^{2}}", "e^{x}"],
    topic: "Логарифм",
  },
  {
    id: "der-log",
    kind: "derivative",
    prompt: "(\\log_{a} x)'\\ (a>0,\\ a\\neq 1)",
    answer: "\\dfrac{1}{x\\ln a}",
    distractors: [
      "\\dfrac{\\ln a}{x}",
      "\\dfrac{1}{x}",
      "a^{x}\\ln a",
    ],
    topic: "Логарифм",
  },
  {
    id: "der-e",
    kind: "derivative",
    prompt: "(e^{x})'",
    answer: "e^{x}",
    distractors: ["x e^{x}", "e^{x^{2}}", "\\dfrac{1}{e^{x}}"],
    topic: "Показательные",
  },
  {
    id: "der-ax",
    kind: "derivative",
    prompt: "(a^{x})'\\ (a>0)",
    answer: "a^{x}\\ln a",
    distractors: [
      "\\dfrac{a^{x}}{\\ln a}",
      "x a^{x-1}",
      "a^{x}",
    ],
    topic: "Показательные",
  },
  {
    id: "der-sin",
    kind: "derivative",
    prompt: "(\\sin x)'",
    answer: "\\cos x",
    distractors: ["-\\cos x", "\\sin x", "-\\sin x"],
    topic: "Тригонометрия",
  },
  {
    id: "der-cos",
    kind: "derivative",
    prompt: "(\\cos x)'",
    answer: "-\\sin x",
    distractors: ["\\sin x", "\\cos x", "-\\cos x"],
    topic: "Тригонометрия",
  },
  {
    id: "der-tg",
    kind: "derivative",
    prompt: "(\\operatorname{tg} x)'",
    answer: "\\dfrac{1}{\\cos^{2} x}",
    distractors: [
      "-\\dfrac{1}{\\sin^{2} x}",
      "\\dfrac{1}{\\sin^{2} x}",
      "\\cos^{2} x",
    ],
    topic: "Тригонометрия",
  },
  {
    id: "der-ctg",
    kind: "derivative",
    prompt: "(\\operatorname{ctg} x)'",
    answer: "-\\dfrac{1}{\\sin^{2} x}",
    distractors: [
      "\\dfrac{1}{\\cos^{2} x}",
      "\\dfrac{1}{\\sin^{2} x}",
      "-\\dfrac{1}{\\cos^{2} x}",
    ],
    topic: "Тригонометрия",
  },
  {
    id: "der-arcsin",
    kind: "derivative",
    prompt: "(\\arcsin x)'",
    answer: "\\dfrac{1}{\\sqrt{1-x^{2}}}",
    distractors: [
      "\\dfrac{1}{1+x^{2}}",
      "-\\dfrac{1}{\\sqrt{1-x^{2}}}",
      "\\dfrac{1}{\\sqrt{1+x^{2}}}",
    ],
    topic: "Обратные триг.",
  },
  {
    id: "der-arccos",
    kind: "derivative",
    prompt: "(\\arccos x)'",
    answer: "-\\dfrac{1}{\\sqrt{1-x^{2}}}",
    distractors: [
      "\\dfrac{1}{\\sqrt{1-x^{2}}}",
      "\\dfrac{1}{1+x^{2}}",
      "-\\dfrac{1}{1+x^{2}}",
    ],
    topic: "Обратные триг.",
  },
  {
    id: "der-arctg",
    kind: "derivative",
    prompt: "(\\operatorname{arctg} x)'",
    answer: "\\dfrac{1}{1+x^{2}}",
    distractors: [
      "\\dfrac{1}{\\sqrt{1-x^{2}}}",
      "\\dfrac{1}{1-x^{2}}",
      "-\\dfrac{1}{1+x^{2}}",
    ],
    topic: "Обратные триг.",
  },
  {
    id: "der-uv",
    kind: "derivative",
    prompt: "(uv)'",
    answer: "u'v + uv'",
    distractors: ["u'v - uv'", "\\dfrac{u'}{v'}", "u'v'"],
    topic: "Правила",
  },
  {
    id: "der-uoverv",
    kind: "derivative",
    prompt: "\\left(\\dfrac{u}{v}\\right)'",
    answer: "\\dfrac{u'v - uv'}{v^{2}}",
    distractors: [
      "\\dfrac{uv' - u'v}{v^{2}}",
      "\\dfrac{u'}{v'}",
      "\\dfrac{u'v + uv'}{v^{2}}",
    ],
    topic: "Правила",
  },
  {
    id: "der-chain",
    kind: "derivative",
    prompt: "\\bigl(f(g(x))\\bigr)'",
    answer: "f'(g(x))\\,g'(x)",
    distractors: [
      "f'(x)\\,g'(x)",
      "f(g'(x))",
      "f'(g(x))",
    ],
    topic: "Правила",
  },
  {
    id: "der-sh",
    kind: "derivative",
    prompt: "(\\operatorname{sh} x)'",
    answer: "\\operatorname{ch} x",
    distractors: [
      "-\\operatorname{ch} x",
      "\\operatorname{sh} x",
      "\\operatorname{th} x",
    ],
    topic: "Гиперболические",
  },
  {
    id: "der-ch",
    kind: "derivative",
    prompt: "(\\operatorname{ch} x)'",
    answer: "\\operatorname{sh} x",
    distractors: [
      "-\\operatorname{sh} x",
      "\\operatorname{ch} x",
      "\\operatorname{th} x",
    ],
    topic: "Гиперболические",
  },
  {
    id: "der-comp-y",
    kind: "derivative",
    prompt: "y=f(u),\\ u=u(x)\\ \\Rightarrow\\ y'_x",
    answer: "f'(u)\\cdot u'_x",
    distractors: [
      "f'(x)\\cdot u'_x",
      "f'(u)",
      "f(u)\\cdot u'_x",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-un",
    kind: "derivative",
    prompt: "y=u^{n}\\ \\Rightarrow\\ y'",
    answer: "n u^{n-1}\\cdot u'",
    distractors: [
      "\\dfrac{u^{n+1}}{n+1}",
      "n u^{n-1}",
      "u^{n}\\cdot u'",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-eu",
    kind: "derivative",
    prompt: "y=e^{u}\\ \\Rightarrow\\ y'",
    answer: "e^{u}\\cdot u'",
    distractors: ["e^{u}", "u e^{u}", "e^{u'}"],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-au",
    kind: "derivative",
    prompt: "y=a^{u}\\ (a>0)\\ \\Rightarrow\\ y'",
    answer: "a^{u}\\ln a\\cdot u'",
    distractors: [
      "a^{u}\\cdot u'",
      "\\dfrac{a^{u}}{\\ln a}\\cdot u'",
      "a^{u}\\ln a",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-ln",
    kind: "derivative",
    prompt: "y=\\ln|u|\\ \\Rightarrow\\ y'",
    answer: "\\dfrac{u'}{u}",
    distractors: ["\\dfrac{1}{u}", "u'\\ln|u|", "\\dfrac{u}{u'}"],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-sin",
    kind: "derivative",
    prompt: "y=\\sin u\\ \\Rightarrow\\ y'",
    answer: "\\cos u\\cdot u'",
    distractors: ["\\cos u", "-\\sin u\\cdot u'", "\\sin u\\cdot u'"],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-cos",
    kind: "derivative",
    prompt: "y=\\cos u\\ \\Rightarrow\\ y'",
    answer: "-\\sin u\\cdot u'",
    distractors: ["\\sin u\\cdot u'", "-\\sin u", "\\cos u\\cdot u'"],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-tg",
    kind: "derivative",
    prompt: "y=\\operatorname{tg} u\\ \\Rightarrow\\ y'",
    answer: "\\dfrac{u'}{\\cos^{2} u}",
    distractors: [
      "\\dfrac{1}{\\cos^{2} u}",
      "-\\dfrac{u'}{\\sin^{2} u}",
      "\\dfrac{u'}{\\sin^{2} u}",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-sqrt",
    kind: "derivative",
    prompt: "y=\\sqrt{u}\\ \\Rightarrow\\ y'",
    answer: "\\dfrac{u'}{2\\sqrt{u}}",
    distractors: [
      "\\dfrac{1}{2\\sqrt{u}}",
      "2\\sqrt{u}\\cdot u'",
      "\\dfrac{u'}{\\sqrt{u}}",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-arcsin",
    kind: "derivative",
    prompt: "y=\\arcsin u\\ \\Rightarrow\\ y'",
    answer: "\\dfrac{u'}{\\sqrt{1-u^{2}}}",
    distractors: [
      "\\dfrac{1}{\\sqrt{1-u^{2}}}",
      "\\dfrac{u'}{1+u^{2}}",
      "-\\dfrac{u'}{\\sqrt{1-u^{2}}}",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-arctg",
    kind: "derivative",
    prompt: "y=\\operatorname{arctg} u\\ \\Rightarrow\\ y'",
    answer: "\\dfrac{u'}{1+u^{2}}",
    distractors: [
      "\\dfrac{1}{1+u^{2}}",
      "\\dfrac{u'}{\\sqrt{1-u^{2}}}",
      "-\\dfrac{u'}{1+u^{2}}",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-ctg",
    kind: "derivative",
    prompt: "y=\\operatorname{ctg} u\\ \\Rightarrow\\ y'",
    answer: "-\\dfrac{u'}{\\sin^{2} u}",
    distractors: [
      "\\dfrac{u'}{\\sin^{2} u}",
      "-\\dfrac{1}{\\sin^{2} u}",
      "\\dfrac{u'}{\\cos^{2} u}",
    ],
    topic: "Сложная функция (u)",
  },
  {
    id: "der-comp-1u",
    kind: "derivative",
    prompt: "y=\\dfrac{1}{u}\\ \\Rightarrow\\ y'",
    answer: "-\\dfrac{u'}{u^{2}}",
    distractors: [
      "\\dfrac{u'}{u^{2}}",
      "-\\dfrac{1}{u^{2}}",
      "\\dfrac{1}{u'}",
    ],
    topic: "Сложная функция (u)",
  },
];

export function getFormulaById(id: string): Formula | undefined {
  return FORMULAS.find((f) => f.id === id);
}

export function listTopics(): string[] {
  return [...new Set(FORMULAS.map((f) => f.topic))];
}

export function topicsForKind(kind: FormulaKind): string[] {
  return [...new Set(FORMULAS.filter((f) => f.kind === kind).map((f) => f.topic))];
}
