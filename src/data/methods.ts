export type ExampleStep =
  | { kind: "text"; content: string }
  | { kind: "latex"; content: string };

export type MethodBlock = {
  title: string;
  body?: string;
  latex?: string[];
  steps?: string[];
  example?: {
    prompt: string;
    steps: ExampleStep[];
    answer: string;
  };
};

export type IntegrationMethod = {
  id: string;
  number: number;
  title: string;
  summary: string;
  blocks: MethodBlock[];
};

export const INTEGRATION_METHODS: IntegrationMethod[] = [
  {
    id: "kinds",
    number: 0,
    title: "Виды интегралов",
    summary:
      "Сначала определите вид подынтегральной функции — от этого зависит выбор метода. Ниже — классификация и алгоритм распознавания.",
    blocks: [
      {
        title: "Зачем различать виды",
        body: "Один и тот же интеграл редко «узнаётся» сам собой. Смотрят на вид подынтегрального выражения: дробь, корень, произведение, тригонометрия. Вид подсказывает метод (1–8), а не наоборот.",
      },
      {
        title: "Основные виды подынтегральных функций",
        steps: [
          "Табличные (элементарные) — сводятся к таблице: степени, exp, sin, cos, 1/(1+x^2), 1/sqrt(1-x^2) и т.п. Часто после подведения под дифференциал.",
          "Рациональные — отношение многочленов P(x)/Q(x). Метод: разложение на простейшие дроби (методы 4–5).",
          "Иррациональные — есть корни от линейного или квадратичного выражения. Метод: подстановки (метод 7).",
          "Тригонометрические — рациональная функция от sin, cos, tg, ctg. Метод: тождества, t = tg(x/2) или степени (методы 5–6).",
          "Показательные и логарифмические — e^(ax), a^x, ln x, иногда в произведении с многочленом. Часто по частям (метод 2).",
          "Произведения разных классов — многочлен на exp/sin/cos/ln/arctg; e^(ax) sin(bx) (циклические). Метод: по частям, типы I–III.",
          "С квадратным трёхчленом — знаменатель или корень вида x^2+px+q. Метод: полный квадрат (метод 3).",
          "Смешанные — после одной подстановки получается другой вид (например, иррациональный → рациональный).",
        ],
      },
      {
        title: "Как выглядят типичные формы",
        latex: [
          "\\text{Табличный: }\\quad \\int x^{n}\\,dx,\\; \\int e^{ax}\\,dx,\\; \\int \\dfrac{dx}{1+x^{2}}",
          "\\text{Рациональный: }\\quad \\int \\dfrac{P(x)}{Q(x)}\\,dx",
          "\\text{Иррациональный: }\\quad \\int R\\bigl(x,\\sqrt[m]{ax+b}\\bigr)\\,dx",
          "\\text{Тригонометрический: }\\quad \\int R(\\sin x,\\cos x)\\,dx",
          "\\text{По частям: }\\quad \\int P_{n}(x)\\ln x\\,dx,\\; \\int e^{ax}\\sin bx\\,dx",
          "\\text{Трёхчлен: }\\quad \\int \\dfrac{dx}{x^{2}+px+q},\\; \\int \\dfrac{dx}{\\sqrt{x^{2}+px+q}}",
        ],
      },
      {
        title: "Алгоритм: как различить и выбрать метод",
        steps: [
          "Упростите выражение: тождества, сокращение, выделение целой части неправильной дроби.",
          "Если сразу табличный или «почти табличный» (нужен только множитель под дифференциалом) → метод 1.",
          "Есть ln, arctg, arcsin или многочлен × (e^(ax), sin, cos) → метод 2. Если e^(ax) sin/cos и после двух шагов снова исходный — III тип (циклический).",
          "В знаменателе или под корнем квадратный трёхчлен x^2+px+q → метод 3 (полный квадрат).",
          "Дробь многочлен/многочлен без корней и без тригонометрии → методы 4–5 (рациональные дроби).",
          "Только sin, cos, tg, ctg (рациональная функция от них) → методы 5–6; при нечётной степени — отщепление дифференциала; при чётных — формулы понижения.",
          "Есть корни от x или от линейного/квадратичного выражения → метод 7.",
          "Не подходит ни один шаблон целиком → комбинация (метод 8): подстановка, затем рациональные дроби или по частям.",
        ],
      },
      {
        title: "Быстрые опознавательные признаки",
        body: "Смотрите на сильный признак в записи интеграла — он часто важнее остальных деталей.",
        steps: [
          "В произведении есть ln x, arctg x или arcsin x → почти всегда по частям (u — эта функция).",
          "Дробь P(x)/Q(x), где Q — многочлен степени не меньше 2 → рациональные дроби.",
          "Есть корни (квадратный, кубический и т.д.) → иррациональность, подстановка.",
          "Подынтегральная — только от sin, cos, tg, ctg, без других множителей от x → тригонометрический класс.",
          "Есть e^(ax)·sin(bx) или e^(ax)·cos(bx) → циклическое интегрирование по частям.",
          "В знаменателе или под корнем стоит x^2+px+q → полный квадрат, затем таблица.",
        ],
      },
      {
        title: "Мини-разбор: что это за вид?",
        latex: [
          "\\int x e^{x}\\,dx \\;\\to\\; \\text{произведение (многочлен × экспонента) → метод 2}",
          "\\int \\dfrac{x+1}{x^{2}-1}\\,dx \\;\\to\\; \\text{рациональная дробь → метод 4}",
          "\\int \\dfrac{dx}{\\sqrt{x^{2}+4x+5}} \\;\\to\\; \\text{трёхчлен под корнем → метод 3}",
          "\\int \\sin^{3}x\\,dx \\;\\to\\; \\text{тригонометрические степени → метод 6}",
          "\\int \\dfrac{dx}{\\sqrt{x}+\\sqrt[3]{x}} \\;\\to\\; \\text{иррациональный → метод 7}",
          "\\int \\dfrac{\\cos x}{2+\\sin x}\\,dx \\;\\to\\; \\text{подведение под дифференциал → метод 1}",
        ],
      },
      {
        title: "Частые ошибки при распознавании",
        steps: [
          "Принимать любую дробь за метод 4: если числитель — производная знаменателя, это метод 1 (подведение под дифференциал).",
          "Путать корень из a^2−x^2 с рациональной дробью: это иррациональность, нужна тригонометрическая или табличная подстановка.",
          "Сразу писать t = tg(x/2) для всякой тригонометрии: сначала проверьте нечётные степени и тождества — универсальная подстановка часто длиннее.",
          "Забывать выделить целую часть у неправильной рациональной дроби (степень числителя ≥ степени знаменателя).",
        ],
      },
    ],
  },
  {
    id: "direct",
    number: 1,
    title: "Непосредственное интегрирование",
    summary:
      "Свести интеграл к табличному с помощью тождеств, свойств и подведения под знак дифференциала.",
    blocks: [
      {
        title: "Суть метода",
        body: "Используют алгебраические и тригонометрические тождества, линейность интеграла и приём «подведения под дифференциал».",
      },
      {
        title: "Подведение под знак дифференциала",
        steps: [
          "Правило 1: dx = d(x ± a) — константа под дифференциалом не меняет его.",
          "Правило 2: dx = (1/a)·d(ax) — при умножении аргумента на a делят весь интеграл на a.",
        ],
        latex: [
          "dx = d(x+a) = d(x-a)",
          "dx = \\dfrac{1}{a}\\,d(ax)",
        ],
      },
      {
        title: "Пример",
        example: {
          prompt: "\\int \\cos 3x\\,dx",
          steps: [
            {
              kind: "latex",
              content: "\\int \\cos 3x\\,dx = \\dfrac{1}{3}\\int \\cos 3x\\,d(3x)",
            },
            {
              kind: "latex",
              content: "= \\dfrac{1}{3}\\sin 3x + C",
            },
          ],
          answer: "\\dfrac{1}{3}\\sin 3x + C",
        },
      },
      {
        title: "Ещё пример",
        example: {
          prompt: "\\int \\dfrac{dx}{\\sin^{2}x\\cos^{2}x}",
          steps: [
            {
              kind: "latex",
              content: "\\int \\dfrac{\\sin^{2}x+\\cos^{2}x}{\\sin^{2}x\\cos^{2}x}\\,dx",
            },
            {
              kind: "latex",
              content: "= \\int \\dfrac{dx}{\\cos^{2}x} + \\int \\dfrac{dx}{\\sin^{2}x}",
            },
            {
              kind: "latex",
              content: "= \\operatorname{tg} x - \\operatorname{ctg} x + C",
            },
          ],
          answer: "\\operatorname{tg} x - \\operatorname{ctg} x + C",
        },
      },
    ],
  },
  {
    id: "parts",
    number: 2,
    title: "Интегрирование по частям",
    summary:
      "Формула ∫ u dv = uv − ∫ v du. Важно правильно выбрать u и dv.",
    blocks: [
      {
        title: "Формула",
        latex: ["\\int u\\,dv = uv - \\int v\\,du"],
        body: "При нахождении v константу +C не пишут.",
      },
      {
        title: "I тип",
        body: "Многочлен берут за u, а экспоненту или тригонометрию — за dv.",
        latex: [
          "\\int P_{n}(x)\\cdot f(ax)\\,dx,\\quad f\\in\\{e^{ax},\\,a^{ax},\\,\\sin ax,\\,\\cos ax\\}",
          "u=P_{n}(x),\\quad dv=f(ax)\\,dx",
          "\\int (x^{2}+1)\\sin 5x\\,dx:\\quad u=x^{2}+1,\\; dv=\\sin 5x\\,dx",
          "\\int x e^{7x}\\,dx:\\quad u=x,\\; dv=e^{7x}\\,dx",
        ],
        example: {
          prompt: "\\int (2x+3)\\,e^{4x}\\,dx",
          steps: [
            {
              kind: "latex",
              content:
                "u=2x+3,\\; du=2\\,dx;\\quad dv=e^{4x}\\,dx,\\; v=\\dfrac{1}{4}e^{4x}",
            },
            {
              kind: "latex",
              content:
                "= (2x+3)\\cdot\\dfrac{1}{4}e^{4x} - \\int \\dfrac{1}{4}e^{4x}\\cdot 2\\,dx",
            },
            {
              kind: "latex",
              content:
                "= \\dfrac{1}{4}(2x+3)e^{4x} - \\dfrac{1}{2}\\int e^{4x}\\,dx",
            },
            {
              kind: "latex",
              content:
                "= \\dfrac{1}{4}(2x+3)e^{4x} - \\dfrac{1}{8}e^{4x} + C",
            },
          ],
          answer: "\\dfrac{1}{4}(2x+3)e^{4x} - \\dfrac{1}{8}e^{4x} + C",
        },
      },
      {
        title: "II тип",
        body: "В качестве u берут трансцендентную функцию, а dv — многочлен (иногда просто dx).",
        latex: [
          "\\int P_{n}(x)\\cdot \\{\\ln x,\\,\\arcsin x,\\,\\arccos x,\\,\\operatorname{arctg} x,\\,\\operatorname{arcctg} x\\}\\,dx",
          "u=\\text{трансц. функция},\\quad dv=P_{n}(x)\\,dx",
        ],
        example: {
          prompt: "\\int \\ln x\\,dx",
          steps: [
            {
              kind: "latex",
              content:
                "u=\\ln x,\\; du=\\dfrac{1}{x}\\,dx;\\quad dv=dx,\\; v=x",
            },
            {
              kind: "latex",
              content:
                "= x\\ln x - \\int x\\cdot\\dfrac{1}{x}\\,dx = x\\ln x - x + C",
            },
          ],
          answer: "x\\ln x - x + C",
        },
      },
      {
        title: "III тип — циклический интеграл",
        body: "После двукратного интегрирования по частям исходный интеграл возвращается. Переносят его влево и решают уравнение.",
        latex: [
          "\\int e^{\\alpha x}\\sin(\\beta x)\\,dx",
          "\\int e^{\\alpha x}\\cos(\\beta x)\\,dx",
          "\\int \\sin(\\ln x)\\,dx,\\quad \\int \\cos(\\ln x)\\,dx",
        ],
        example: {
          prompt: "\\int e^{2x}\\sin 5x\\,dx",
          steps: [
            {
              kind: "text",
              content: "Обозначим интеграл через I. Первый раз по частям:",
            },
            {
              kind: "latex",
              content:
                "u=e^{2x},\\; du=2e^{2x}\\,dx;\\quad dv=\\sin 5x\\,dx,\\; v=-\\dfrac{1}{5}\\cos 5x",
            },
            {
              kind: "latex",
              content:
                "I=-\\dfrac{1}{5}e^{2x}\\cos 5x+\\dfrac{2}{5}\\int e^{2x}\\cos 5x\\,dx",
            },
            {
              kind: "text",
              content: "Второй раз по частям для оставшегося интеграла:",
            },
            {
              kind: "latex",
              content:
                "u=e^{2x},\\; du=2e^{2x}\\,dx;\\quad dv=\\cos 5x\\,dx,\\; v=\\dfrac{1}{5}\\sin 5x",
            },
            {
              kind: "latex",
              content:
                "\\int e^{2x}\\cos 5x\\,dx=\\dfrac{1}{5}e^{2x}\\sin 5x-\\dfrac{2}{5}\\int e^{2x}\\sin 5x\\,dx",
            },
            {
              kind: "text",
              content:
                "Подставляем обратно: исходный интеграл снова появляется.",
            },
            {
              kind: "latex",
              content:
                "I=-\\dfrac{1}{5}e^{2x}\\cos 5x+\\dfrac{2}{5}\\Bigl(\\dfrac{1}{5}e^{2x}\\sin 5x-\\dfrac{2}{5}I\\Bigr)",
            },
            {
              kind: "latex",
              content:
                "I=-\\dfrac{1}{5}e^{2x}\\cos 5x+\\dfrac{2}{25}e^{2x}\\sin 5x-\\dfrac{4}{25}I",
            },
            {
              kind: "latex",
              content:
                "\\dfrac{29}{25}I=-\\dfrac{1}{5}e^{2x}\\cos 5x+\\dfrac{2}{25}e^{2x}\\sin 5x",
            },
            {
              kind: "latex",
              content:
                "I=\\dfrac{e^{2x}}{29}\\bigl(2\\sin 5x-5\\cos 5x\\bigr)+C",
            },
          ],
          answer:
            "\\dfrac{e^{2x}}{29}\\bigl(2\\sin 5x-5\\cos 5x\\bigr)+C",
        },
      },
    ],
  },
  {
    id: "rational-simple",
    number: 3,
    title: "Простейшие рациональные дроби",
    summary:
      "Типы I–III простейших дробей и схема для ∫(Ax+B)/(x²+px+q) dx.",
    blocks: [
      {
        title: "Типы простейших дробей",
        latex: [
          "\\text{I: }\\dfrac{A}{x-a}",
          "\\text{II: }\\dfrac{A}{(x-a)^{n}},\\ n>1",
          "\\text{III: }\\dfrac{Ax+B}{x^{2}+px+q}\\ (\\text{без действительных корней})",
        ],
      },
      {
        title: "Примеры I и II типа",
        latex: [
          "\\int \\dfrac{2}{x-3}\\,dx = 2\\ln|x-3| + C",
          "\\int \\dfrac{3}{(x-7)^{5}}\\,dx = 3\\cdot\\dfrac{(x-7)^{-4}}{-4} + C",
        ],
      },
      {
        title: "III тип — схема",
        steps: [
          "Выделить полный квадрат: x² + px + q = (x + p/2)² + M",
          "Подстановка: x + p/2 = t, dx = dt",
          "Разбить на ∫ t/(t²+M) dt (→ ln) и табличный arctg",
        ],
        example: {
          prompt: "\\int \\dfrac{x+1}{x^{2}+8x+20}\\,dx",
          steps: [
            {
              kind: "latex",
              content: "x^{2}+8x+20=(x+4)^{2}+4,\\quad x+4=t",
            },
            {
              kind: "latex",
              content: "\\int \\dfrac{t-3}{t^{2}+4}\\,dt = \\dfrac{1}{2}\\ln|t^{2}+4| - \\dfrac{3}{2}\\operatorname{arctg}\\dfrac{t}{2}",
            },
            {
              kind: "latex",
              content: "= \\dfrac{1}{2}\\ln|(x+4)^{2}+4| - \\dfrac{3}{2}\\operatorname{arctg}\\dfrac{x+4}{2} + C",
            },
          ],
          answer:
            "\\dfrac{1}{2}\\ln|(x+4)^{2}+4| - \\dfrac{3}{2}\\operatorname{arctg}\\dfrac{x+4}{2} + C",
        },
      },
    ],
  },
  {
    id: "rational-general",
    number: 4,
    title: "Дроби общего вида",
    summary:
      "Правильная/неправильная дробь → выделить целую часть → разложить на простейшие → интегрировать.",
    blocks: [
      {
        title: "Определения",
        body: "Рациональная дробь — отношение многочленов Pₘ(x)/Qₙ(x). Правильная при m < n, неправильная при m ≥ n.",
        latex: [
          "\\dfrac{P_{m}(x)}{Q_{n}(x)} = L(x) + \\dfrac{N(x)}{Q_{n}(x)}\\quad (m\\ge n)",
        ],
      },
      {
        title: "Схема",
        steps: [
          "Выяснить, правильная дробь или нет",
          "Если неправильная — выделить целую часть (деление уголком)",
          "Знаменатель разложить на множители",
          "Разложить правильную дробь на простейшие I–III типов",
          "Найти коэффициенты и проинтегрировать",
        ],
      },
      {
        title: "Утверждение о разложении",
        body: "Всякую правильную дробь с факторизованным знаменателем можно единственным образом представить суммой простейших дробей.",
        latex: [
          "\\dfrac{P}{Q} = \\dfrac{A}{x-x_{1}} + \\sum_{k=1}^{n}\\dfrac{B_{k}}{(x-x_{2})^{k}} + \\dfrac{Cx+D}{x^{2}+px+q}",
        ],
      },
      {
        title: "Пример",
        example: {
          prompt: "\\int \\dfrac{x-1}{x(x+2)(x-3)}\\,dx",
          steps: [
            {
              kind: "latex",
              content: "\\dfrac{x-1}{x(x+2)(x-3)} = \\dfrac{A}{x+2}+\\dfrac{B}{x-3}+\\dfrac{C}{x}",
            },
            {
              kind: "latex",
              content: "A=-\\dfrac{3}{10},\\ B=\\dfrac{2}{15},\\ C=\\dfrac{1}{6}",
            },
            {
              kind: "latex",
              content: "=-\\dfrac{3}{10}\\ln|x+2| + \\dfrac{2}{15}\\ln|x-3| + \\dfrac{1}{6}\\ln|x| + C",
            },
          ],
          answer:
            "-\\dfrac{3}{10}\\ln|x+2| + \\dfrac{2}{15}\\ln|x-3| + \\dfrac{1}{6}\\ln|x| + C",
        },
      },
    ],
  },
  {
    id: "trig-universal",
    number: 5,
    title: "Универсальная тригонометрическая подстановка",
    summary:
      "∫ R(sin x, cos x) dx → t = tg(x/2). Для чётных степеней и tg/ctg часто удобнее t = tg x.",
    blocks: [
      {
        title: "Универсальная подстановка",
        latex: [
          "t = \\operatorname{tg}\\dfrac{x}{2}",
          "dx = \\dfrac{2\\,dt}{1+t^{2}}",
          "\\sin x = \\dfrac{2t}{1+t^{2}},\\quad \\cos x = \\dfrac{1-t^{2}}{1+t^{2}}",
        ],
      },
      {
        title: "Случай чётных степеней / tg, ctg",
        body: "Для ∫ R(sin²x, cos²x, sin 2x, cos 2x, tg x, ctg x) dx:",
        latex: [
          "t = \\operatorname{tg} x,\\quad dx = \\dfrac{dt}{1+t^{2}}",
          "\\sin^{2}x = \\dfrac{t^{2}}{1+t^{2}},\\quad \\cos^{2}x = \\dfrac{1}{1+t^{2}}",
          "\\sin 2x = \\dfrac{2t}{1+t^{2}},\\quad \\cos 2x = \\dfrac{1-t^{2}}{1+t^{2}}",
        ],
      },
      {
        title: "Пример",
        example: {
          prompt: "\\int \\dfrac{\\sin 2x}{\\sin^{4}x+\\cos^{4}x}\\,dx",
          steps: [
            {
              kind: "latex",
              content: "t=\\operatorname{tg} x \\Rightarrow \\int \\dfrac{2t}{t^{4}+1}\\,dt = \\int \\dfrac{d(t^{2})}{(t^{2})^{2}+1}",
            },
            {
              kind: "latex",
              content: "= \\operatorname{arctg}(t^{2}) + C = \\operatorname{arctg}(\\operatorname{tg}^{2} x) + C",
            },
          ],
          answer: "\\operatorname{arctg}(\\operatorname{tg}^{2} x) + C",
        },
      },
    ],
  },
  {
    id: "trig-powers",
    number: 6,
    title: "Степени синуса и косинуса",
    summary:
      "∫ sinᵐ(αx) cosⁿ(βx) dx: при α≠β — формулы произведения; при α=β — понижение степени или отделение нечётной степени.",
    blocks: [
      {
        title: "Случай α ≠ β",
        body: "Школьные формулы преобразования произведения:",
        latex: [
          "\\sin\\alpha\\sin\\beta = \\dfrac{1}{2}\\bigl(\\cos(\\alpha-\\beta)-\\cos(\\alpha+\\beta)\\bigr)",
          "\\cos\\alpha\\cos\\beta = \\dfrac{1}{2}\\bigl(\\cos(\\alpha-\\beta)+\\cos(\\alpha+\\beta)\\bigr)",
          "\\sin\\alpha\\cos\\beta = \\dfrac{1}{2}\\bigl(\\sin(\\alpha-\\beta)+\\sin(\\alpha+\\beta)\\bigr)",
        ],
        example: {
          prompt: "\\int \\sin 3x\\sin 5x\\,dx",
          steps: [
            {
              kind: "latex",
              content: "= \\dfrac{1}{2}\\int(\\cos 2x - \\cos 8x)\\,dx",
            },
            {
              kind: "latex",
              content: "= \\dfrac{\\sin 2x}{4} - \\dfrac{\\sin 8x}{16} + C",
            },
          ],
          answer: "\\dfrac{\\sin 2x}{4} - \\dfrac{\\sin 8x}{16} + C",
        },
      },
      {
        title: "Случай α = β, чётные степени",
        latex: [
          "\\sin^{2}\\alpha = \\dfrac{1-\\cos 2\\alpha}{2}",
          "\\cos^{2}\\alpha = \\dfrac{1+\\cos 2\\alpha}{2}",
        ],
        example: {
          prompt: "\\int \\cos^{2} 3x\\,dx",
          steps: [
            {
              kind: "latex",
              content: "= \\int\\bigl(\\dfrac{1}{2}+\\dfrac{1}{2}\\cos 6x\\bigr)\\,dx",
            },
            {
              kind: "latex",
              content: "= \\dfrac{x}{2} + \\dfrac{1}{12}\\sin 6x + C",
            },
          ],
          answer: "\\dfrac{x}{2} + \\dfrac{1}{12}\\sin 6x + C",
        },
      },
      {
        title: "Нечётная степень",
        steps: [
          "Отделить один множитель от нечётной степени",
          "Подвести его под дифференциал: sin x dx = −d(cos x), cos x dx = d(sin x)",
          "Остаток заменить по sin²+cos²=1",
        ],
        example: {
          prompt: "\\int \\sin^{4}x\\cos^{3}x\\,dx",
          steps: [
            {
              kind: "latex",
              content: "= \\int \\sin^{4}x\\cos^{2}x\\,d(\\sin x) = \\int t^{4}(1-t^{2})\\,dt",
            },
            {
              kind: "latex",
              content: "= \\dfrac{\\sin^{5}x}{5} - \\dfrac{\\sin^{7}x}{7} + C",
            },
          ],
          answer: "\\dfrac{\\sin^{5}x}{5} - \\dfrac{\\sin^{7}x}{7} + C",
        },
      },
    ],
  },
  {
    id: "irrational",
    number: 7,
    title: "Иррациональные функции",
    summary:
      "Подстановка x−a = tᵐ по НОК показателей корней; для √(a²±x²) — тригонометрические подстановки.",
    blocks: [
      {
        title: "Корни линейного выражения",
        body: "Для интегралов с ∛(x−a), √(x−a) и т.п. берут НОК знаменателей показателей m и полагают x−a = tᵐ.",
        latex: [
          "x-a = t^{m},\\quad dx = m t^{m-1}\\,dt",
        ],
        example: {
          prompt: "\\int \\dfrac{\\sqrt[3]{x}}{\\sqrt[3]{x^{2}}-\\sqrt{x}}\\,dx",
          steps: [
            {
              kind: "text",
              content: "НОК(3, 2) = 6. Подстановка:",
            },
            {
              kind: "latex",
              content: "x=t^{6},\\quad dx=6t^{5}\\,dt",
            },
            {
              kind: "latex",
              content:
                "6\\int\\dfrac{t^{4}}{t-1}\\,dt = 6\\int\\bigl(t^{3}+t^{2}+t+1+\\dfrac{1}{t-1}\\bigr)\\,dt",
            },
          ],
          answer:
            "6\\bigl(\\dfrac{t^{4}}{4}+\\dfrac{t^{3}}{3}+\\dfrac{t^{2}}{2}+t+\\ln|t-1|\\bigr)+C",
        },
      },
      {
        title: "Квадратичные иррациональности",
        latex: [
          "\\int R(\\sqrt{a^{2}-x^{2}},x)\\,dx:\\quad x=a\\sin t",
          "\\int R(\\sqrt{x^{2}-a^{2}},x)\\,dx:\\quad x=\\dfrac{a}{\\sin t}",
          "\\int R(\\sqrt{x^{2}+a^{2}},x)\\,dx:\\quad x=a\\operatorname{tg} t",
        ],
      },
    ],
  },
  {
    id: "mixed",
    number: 8,
    title: "Смешанные приёмы",
    summary:
      "Часто методы комбинируют: подстановка + рациональные дроби, тригонометрия + по частям и т.д.",
    blocks: [
      {
        title: "Ориентиры из задач",
        latex: [
          "\\int \\ln(2x+1)\\,dx \\text{ — метод 2}",
          "\\int \\dfrac{dx}{\\sqrt{x^{2}+4x+6}} \\text{ — метод 3}",
          "\\int \\dfrac{x+2}{x^{3}-8}\\,dx \\text{ — метод 4}",
          "\\int \\sqrt{9-x^{2}}\\,dx \\text{ — триг. подстановка}",
          "\\int \\dfrac{dx}{3\\sin x+5\\cos x} \\text{ — универс. подстановка}",
          "\\int \\sin^{5}(2x)\\,dx \\text{ — метод 6}",
          "\\int \\dfrac{dx}{\\sqrt{x}+\\sqrt[3]{x}} \\text{ — метод 7}",
          "\\int \\dfrac{\\sqrt{\\ln x}}{x}\\,dx \\text{ — метод 1}",
        ],
      },
    ],
  },
];
