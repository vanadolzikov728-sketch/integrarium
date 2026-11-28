export type Difficulty = "easy" | "medium" | "hard";

export type PracticeProblem = {
  id: string;
  difficulty: Difficulty;
  /** Rough source style (Demidovich / типовые задачи вуза). */
  source: string;
  methodHint: string;
  prompt: string;
  answer: string;
  distractors: string[];
  note?: string;
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
};

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  // ——— Лёгкий ———
  {
    id: "e1",
    difficulty: "easy",
    source: "Типовой сборник, непосредственное интегрирование",
    methodHint: "Метод 1",
    prompt: "\\int (3x^{2} - 5)\\,dx",
    answer: "x^{3} - 5x + C",
    distractors: ["3x^{3}-5x+C", "x^{3}-5+C", "\\dfrac{3x^{3}}{2}-5x+C"],
  },
  {
    id: "e2",
    difficulty: "easy",
    source: "Табличные + под дифференциал",
    methodHint: "Метод 1",
    prompt: "\\int e^{5x}\\,dx",
    answer: "\\dfrac{1}{5}e^{5x} + C",
    distractors: ["5e^{5x}+C", "e^{5x}+C", "\\dfrac{1}{5}e^{x}+C"],
  },
  {
    id: "e3",
    difficulty: "easy",
    source: "Подведение под дифференциал",
    methodHint: "Метод 1",
    prompt: "\\int \\cos 4x\\,dx",
    answer: "\\dfrac{1}{4}\\sin 4x + C",
    distractors: ["4\\sin 4x+C", "-\\dfrac{1}{4}\\sin 4x+C", "\\sin 4x+C"],
  },
  {
    id: "e4",
    difficulty: "easy",
    source: "Таблица / логарифм",
    methodHint: "Метод 1",
    prompt: "\\int \\dfrac{dx}{x+3}",
    answer: "\\ln|x+3| + C",
    distractors: ["\\dfrac{1}{x+3}+C", "\\ln|x|+3+C", "(x+3)\\ln|x|+C"],
  },
  {
    id: "e5",
    difficulty: "easy",
    source: "По частям, базовый",
    methodHint: "Метод 2",
    prompt: "\\int \\ln x\\,dx",
    answer: "x\\ln x - x + C",
    distractors: ["\\dfrac{1}{x}+C", "x\\ln x + C", "\\ln x - x + C"],
  },
  {
    id: "e6",
    difficulty: "easy",
    source: "По частям I тип",
    methodHint: "Метод 2",
    prompt: "\\int x e^{x}\\,dx",
    answer: "e^{x}(x-1) + C",
    distractors: ["e^{x}+C", "xe^{x}+C", "e^{x}(x+1)+C"],
  },
  {
    id: "e7",
    difficulty: "easy",
    source: "Простейшая дробь I типа",
    methodHint: "Метод 3",
    prompt: "\\int \\dfrac{5}{x-2}\\,dx",
    answer: "5\\ln|x-2| + C",
    distractors: ["\\dfrac{5}{x-2}+C", "5(x-2)+C", "\\ln|5x-2|+C"],
  },
  {
    id: "e8",
    difficulty: "easy",
    source: "Чётная степень косинуса",
    methodHint: "Метод 6",
    prompt: "\\int \\cos^{2} x\\,dx",
    answer: "\\dfrac{x}{2}+\\dfrac{\\sin 2x}{4} + C",
    distractors: [
      "\\dfrac{x}{2}-\\dfrac{\\sin 2x}{4}+C",
      "\\dfrac{\\cos^{3}x}{3}+C",
      "\\sin x\\cos x+C",
    ],
  },

  // ——— Средний ———
  {
    id: "m1",
    difficulty: "medium",
    source: "Демидович-стиль / по частям",
    methodHint: "Метод 2",
    prompt: "\\int (2x+3)e^{4x}\\,dx",
    answer: "\\dfrac{1}{4}(2x+3)e^{4x} - \\dfrac{1}{8}e^{4x} + C",
    distractors: [
      "\\dfrac{1}{4}(2x+3)e^{4x}+C",
      "(2x+3)e^{4x}+C",
      "\\dfrac{1}{2}(2x+3)e^{4x}-\\dfrac{1}{4}e^{4x}+C",
    ],
  },
  {
    id: "m2",
    difficulty: "medium",
    source: "Выделение квадрата",
    methodHint: "Метод 3",
    prompt: "\\int \\dfrac{x+1}{x^{2}+8x+20}\\,dx",
    answer:
      "\\dfrac{1}{2}\\ln|(x+4)^{2}+4| - \\dfrac{3}{2}\\operatorname{arctg}\\dfrac{x+4}{2} + C",
    distractors: [
      "\\ln|x^{2}+8x+20|+C",
      "\\dfrac{1}{2}\\ln|x^{2}+8x+20|+C",
      "\\operatorname{arctg}(x+4)+C",
    ],
  },
  {
    id: "m3",
    difficulty: "medium",
    source: "Разложение на простейшие",
    methodHint: "Метод 4",
    prompt: "\\int \\dfrac{x-1}{x(x+2)(x-3)}\\,dx",
    answer:
      "-\\dfrac{3}{10}\\ln|x+2| + \\dfrac{2}{15}\\ln|x-3| + \\dfrac{1}{6}\\ln|x| + C",
    distractors: [
      "\\ln\\left|\\dfrac{x(x-3)}{x+2}\\right|+C",
      "\\dfrac{1}{6}\\ln|x| + \\ln|x-3| + C",
      "-\\dfrac{3}{10}\\ln|x+2| + \\dfrac{1}{6}\\ln|x| + C",
    ],
  },
  {
    id: "m4",
    difficulty: "medium",
    source: "Произведение синусов",
    methodHint: "Метод 6",
    prompt: "\\int \\sin 3x\\sin 5x\\,dx",
    answer: "\\dfrac{\\sin 2x}{4} - \\dfrac{\\sin 8x}{16} + C",
    distractors: [
      "\\dfrac{\\sin 2x}{4} + \\dfrac{\\sin 8x}{16} + C",
      "-\\dfrac{\\cos 3x\\cos 5x}{15}+C",
      "\\dfrac{1}{2}\\sin 8x + C",
    ],
  },
  {
    id: "m5",
    difficulty: "medium",
    source: "Нечётная степень",
    methodHint: "Метод 6",
    prompt: "\\int \\sin^{4}x\\cos^{3}x\\,dx",
    answer: "\\dfrac{\\sin^{5}x}{5} - \\dfrac{\\sin^{7}x}{7} + C",
    distractors: [
      "\\dfrac{\\sin^{5}x}{5} + \\dfrac{\\sin^{7}x}{7} + C",
      "\\dfrac{\\cos^{5}x}{5}+C",
      "-\\dfrac{\\cos^{5}x}{5}+\\dfrac{\\cos^{7}x}{7}+C",
    ],
  },
  {
    id: "m6",
    difficulty: "medium",
    source: "Понижение степени",
    methodHint: "Метод 6",
    prompt: "\\int \\cos^{2} 3x\\,dx",
    answer: "\\dfrac{x}{2} + \\dfrac{1}{12}\\sin 6x + C",
    distractors: [
      "\\dfrac{x}{2} - \\dfrac{1}{12}\\sin 6x + C",
      "\\dfrac{1}{3}\\cos^{3} 3x + C",
      "\\dfrac{\\sin 6x}{6}+C",
    ],
  },
  {
    id: "m7",
    difficulty: "medium",
    source: "t = tg x",
    methodHint: "Метод 5",
    prompt: "\\int \\dfrac{\\sin 2x}{\\sin^{4}x+\\cos^{4}x}\\,dx",
    answer: "\\operatorname{arctg}(\\operatorname{tg}^{2} x) + C",
    distractors: [
      "\\operatorname{arctg}(\\operatorname{tg} x)+C",
      "\\ln|\\sin^{4}x+\\cos^{4}x|+C",
      "\\dfrac{1}{2}\\operatorname{tg}^{2} x + C",
    ],
  },
  {
    id: "m8",
    difficulty: "medium",
    source: "Под дифференциал / корень",
    methodHint: "Метод 1",
    prompt: "\\int \\dfrac{\\sqrt{\\ln x}}{x}\\,dx",
    answer: "\\dfrac{2}{3}(\\ln x)^{3/2} + C",
    distractors: [
      "\\sqrt{\\ln x}+C",
      "\\dfrac{1}{2}(\\ln x)^{2}+C",
      "2\\sqrt{\\ln x}+C",
    ],
  },

  // ——— Сложный ———
  {
    id: "h1",
    difficulty: "hard",
    source: "Циклический интеграл",
    methodHint: "Метод 2, III тип",
    prompt: "\\int e^{2x}\\sin 5x\\,dx",
    answer: "\\dfrac{e^{2x}}{29}(2\\sin 5x - 5\\cos 5x) + C",
    distractors: [
      "\\dfrac{e^{2x}}{29}(2\\sin 5x + 5\\cos 5x)+C",
      "e^{2x}\\sin 5x + C",
      "-\\dfrac{1}{5}e^{2x}\\cos 5x + C",
    ],
  },
  {
    id: "h2",
    difficulty: "hard",
    source: "Неправильная дробь + простейшие",
    methodHint: "Метод 4",
    prompt: "\\int \\dfrac{x^{5}+2x+3}{x^{4}-1}\\,dx",
    answer:
      "\\dfrac{x^{2}}{2} + \\dfrac{3}{2}\\ln|x-1| - \\dfrac{3}{4}\\ln|x^{2}+1| - \\dfrac{3}{2}\\operatorname{arctg} x + C",
    distractors: [
      "\\dfrac{x^{2}}{2}+\\ln|x^{4}-1|+C",
      "x + \\ln|x-1|+C",
      "\\dfrac{x^{2}}{2}+\\dfrac{3}{2}\\ln|x-1|+C",
    ],
    note: "Сначала выделить целую часть, затем разложить остаток.",
  },
  {
    id: "h3",
    difficulty: "hard",
    source: "Иррациональность, НОК",
    methodHint: "Метод 7",
    prompt: "\\int \\dfrac{dx}{\\sqrt{x}+\\sqrt[3]{x}}",
    answer:
      "2\\sqrt{x} - 3\\sqrt[3]{x} + 6\\sqrt[6]{x} - 6\\ln|\\sqrt[6]{x}+1| + C",
    distractors: [
      "2\\sqrt{x}+3\\sqrt[3]{x}+C",
      "\\ln|\\sqrt{x}+\\sqrt[3]{x}|+C",
      "6t - 6\\ln|t+1|+C\\ (t=\\sqrt[6]{x})",
    ],
    note: "x = t⁶, затем деление многочленов.",
  },
  {
    id: "h4",
    difficulty: "hard",
    source: "Тригонометрическая подстановка",
    methodHint: "Метод 7 / триг. подстановка",
    prompt: "\\int \\dfrac{\\sqrt{4-x^{2}}}{x^{4}}\\,dx",
    answer: "-\\dfrac{\\operatorname{ctg}^{3}\\!\\bigl(\\arcsin\\frac{x}{2}\\bigr)}{12} + C",
    distractors: [
      "\\dfrac{\\sqrt{4-x^{2}}}{x}+C",
      "-\\dfrac{\\sqrt{4-x^{2}}}{3x^{3}}+C",
      "\\arcsin\\dfrac{x}{2}+C",
    ],
  },
  {
    id: "h5",
    difficulty: "hard",
    source: "Универсальная подстановка",
    methodHint: "Метод 5",
    prompt: "\\int \\dfrac{dx}{3\\sin x + 5\\cos x}",
    answer:
      "\\dfrac{1}{\\sqrt{34}}\\ln\\left|\\dfrac{\\operatorname{tg}\\frac{x}{2}+3-\\sqrt{34}}{\\operatorname{tg}\\frac{x}{2}+3+\\sqrt{34}}\\right| + C",
    distractors: [
      "\\ln|3\\sin x+5\\cos x|+C",
      "\\dfrac{1}{5}\\operatorname{tg} x + C",
      "\\arcsin\\dfrac{3}{5}x + C",
    ],
    note: "t = tg(x/2).",
  },
  {
    id: "h6",
    difficulty: "hard",
    source: "Рациональная дробь",
    methodHint: "Метод 4",
    prompt: "\\int \\dfrac{x+2}{x^{3}-8}\\,dx",
    answer:
      "\\dfrac{1}{4}\\ln\\left|\\dfrac{(x-2)^{2}}{x^{2}+2x+4}\\right| + \\dfrac{\\sqrt{3}}{6}\\operatorname{arctg}\\dfrac{x+1}{\\sqrt{3}} + C",
    distractors: [
      "\\ln|x-2|+C",
      "\\dfrac{1}{3}\\ln|x^{3}-8|+C",
      "\\dfrac{1}{2}\\ln|x^{2}+2x+4|+C",
    ],
  },
  {
    id: "h7",
    difficulty: "hard",
    source: "ctg⁵ x",
    methodHint: "Метод 5",
    prompt: "\\int \\operatorname{ctg}^{5} x\\,dx",
    answer:
      "-\\dfrac{\\operatorname{ctg}^{4} x}{4} + \\dfrac{\\operatorname{ctg}^{2} x}{2} - \\dfrac{1}{2}\\ln|\\operatorname{ctg}^{2} x+1| + C",
    distractors: [
      "-\\dfrac{\\operatorname{ctg}^{4} x}{4}+C",
      "\\dfrac{\\operatorname{ctg}^{6} x}{6}+C",
      "-\\dfrac{1}{4}\\operatorname{ctg}^{4} x - \\dfrac{1}{2}\\ln|\\sin x|+C",
    ],
  },
  {
    id: "h8",
    difficulty: "hard",
    source: "Корень из квадратного трёхчлена",
    methodHint: "Метод 3",
    prompt: "\\int \\dfrac{dx}{\\sqrt{x^{2}+4x+6}}",
    answer: "\\ln\\bigl|x+2+\\sqrt{x^{2}+4x+6}\\bigr| + C",
    distractors: [
      "\\arcsin\\dfrac{x+2}{\\sqrt{2}}+C",
      "\\ln|x^{2}+4x+6|+C",
      "\\sqrt{x^{2}+4x+6}+C",
    ],
  },
];

export function problemsByDifficulty(level: Difficulty): PracticeProblem[] {
  return PRACTICE_PROBLEMS.filter((p) => p.difficulty === level);
}
