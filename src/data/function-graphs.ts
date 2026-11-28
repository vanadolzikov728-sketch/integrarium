export type GraphPresetId =
  | "linear"
  | "parabola"
  | "cubic"
  | "hyperbola"
  | "rational"
  | "sqrt"
  | "cbrt"
  | "exp"
  | "log"
  | "gaussian"
  | "sin"
  | "tan"
  | "abs"
  | "abs-quad"
  | "piecewise"
  | "transform-shift"
  | "transform-stretch"
  | "transform-reflect"
  | "transform-abs";

export type GraphCurveSpec = {
  f: (x: number) => number | null;
  color?: string;
  width?: number;
  dash?: string;
  label?: string;
};

export type GraphAsymptoteSpec =
  | { kind: "v"; x: number }
  | { kind: "h"; y: number }
  | { kind: "oblique"; k: number; b: number };

export type GraphPointSpec = {
  x: number;
  y: number;
  label?: string;
};

export type GraphPreset = {
  caption?: string;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  width?: number;
  height?: number;
  samples?: number;
  curves: GraphCurveSpec[];
  asymptotes?: GraphAsymptoteSpec[];
  points?: GraphPointSpec[];
};

type Preset = GraphPreset;

function safe(fn: (x: number) => number): (x: number) => number | null {
  return (x) => {
    const y = fn(x);
    return Number.isFinite(y) ? y : null;
  };
}

export const GRAPH_PRESETS: Record<GraphPresetId, Preset> = {
  linear: {
    caption: "y = 2x − 1",
    xMin: -2.5,
    xMax: 2.5,
    yMin: -3,
    yMax: 3,
    curves: [{ f: safe((x) => 2 * x - 1), label: "y = 2x − 1" }],
    points: [
      { x: 0, y: -1, label: "(0;−1)" },
      { x: 1, y: 1, label: "(1;1)" },
    ],
  },
  parabola: {
    caption: "y = x² − 2x − 3",
    xMin: -2,
    xMax: 4,
    yMin: -5,
    yMax: 4,
    curves: [{ f: safe((x) => x * x - 2 * x - 3), label: "y = x² − 2x − 3" }],
    points: [
      { x: 1, y: -4, label: "вершина" },
      { x: -1, y: 0, label: "−1" },
      { x: 3, y: 0, label: "3" },
    ],
  },
  cubic: {
    caption: "y = x³ − 3x",
    xMin: -2.8,
    xMax: 2.8,
    yMin: -3.2,
    yMax: 3.2,
    curves: [{ f: safe((x) => x * x * x - 3 * x), label: "y = x³ − 3x" }],
    points: [
      { x: -1, y: 2, label: "max" },
      { x: 1, y: -2, label: "min" },
    ],
  },
  hyperbola: {
    caption: "y = 1/x",
    xMin: -4,
    xMax: 4,
    yMin: -3.5,
    yMax: 3.5,
    asymptotes: [{ kind: "v", x: 0 }, { kind: "h", y: 0 }],
    curves: [
      {
        f: (x) => (Math.abs(x) < 0.08 ? null : 1 / x),
        label: "y = 1/x",
      },
    ],
  },
  rational: {
    caption: "y = x/(x − 2)",
    xMin: -2,
    xMax: 6,
    yMin: -4,
    yMax: 4,
    asymptotes: [{ kind: "v", x: 2 }, { kind: "h", y: 1 }],
    curves: [
      {
        f: (x) => (Math.abs(x - 2) < 0.08 ? null : x / (x - 2)),
        label: "y = x/(x − 2)",
      },
    ],
  },
  sqrt: {
    caption: "y = √x",
    xMin: -0.5,
    xMax: 5,
    yMin: -0.5,
    yMax: 2.8,
    curves: [
      {
        f: (x) => (x < 0 ? null : Math.sqrt(x)),
        label: "y = √x",
      },
    ],
    points: [{ x: 0, y: 0, label: "(0;0)" }, { x: 4, y: 2, label: "(4;2)" }],
  },
  cbrt: {
    caption: "y = ∛x",
    xMin: -4,
    xMax: 4,
    yMin: -2.2,
    yMax: 2.2,
    curves: [
      {
        f: safe((x) => Math.cbrt(x)),
        label: "y = ∛x",
      },
    ],
    points: [{ x: 0, y: 0, label: "(0;0)" }],
  },
  exp: {
    caption: "y = eˣ",
    xMin: -3,
    xMax: 2.2,
    yMin: -0.5,
    yMax: 5,
    asymptotes: [{ kind: "h", y: 0 }],
    curves: [{ f: safe((x) => Math.exp(x)), label: "y = eˣ" }],
    points: [{ x: 0, y: 1, label: "(0;1)" }],
  },
  log: {
    caption: "y = ln x",
    xMin: -0.4,
    xMax: 5,
    yMin: -3,
    yMax: 2.2,
    asymptotes: [{ kind: "v", x: 0 }],
    curves: [
      {
        f: (x) => (x <= 0.02 ? null : Math.log(x)),
        label: "y = ln x",
      },
    ],
    points: [{ x: 1, y: 0, label: "(1;0)" }],
  },
  gaussian: {
    caption: "y = e⁻ˣ²",
    xMin: -3,
    xMax: 3,
    yMin: -0.3,
    yMax: 1.3,
    asymptotes: [{ kind: "h", y: 0 }],
    curves: [{ f: safe((x) => Math.exp(-x * x)), label: "y = e⁻ˣ²" }],
    points: [{ x: 0, y: 1, label: "max" }],
  },
  sin: {
    caption: "y = sin x",
    xMin: -2 * Math.PI,
    xMax: 2 * Math.PI,
    yMin: -1.8,
    yMax: 1.8,
    curves: [{ f: safe((x) => Math.sin(x)), label: "y = sin x" }],
    points: [
      { x: Math.PI / 2, y: 1, label: "π/2" },
      { x: -Math.PI / 2, y: -1, label: "−π/2" },
    ],
  },
  tan: {
    caption: "y = tg x",
    xMin: -Math.PI,
    xMax: Math.PI,
    yMin: -4,
    yMax: 4,
    asymptotes: [
      { kind: "v", x: -Math.PI / 2 },
      { kind: "v", x: Math.PI / 2 },
    ],
    curves: [
      {
        f: (x) => {
          const dist = Math.min(
            Math.abs(x + Math.PI / 2),
            Math.abs(x - Math.PI / 2),
          );
          if (dist < 0.08) return null;
          const y = Math.tan(x);
          return Math.abs(y) > 8 ? null : y;
        },
        label: "y = tg x",
      },
    ],
  },
  abs: {
    caption: "y = |x|",
    xMin: -3,
    xMax: 3,
    yMin: -0.5,
    yMax: 3.2,
    curves: [{ f: safe((x) => Math.abs(x)), label: "y = |x|" }],
    points: [{ x: 0, y: 0, label: "(0;0)" }],
  },
  "abs-quad": {
    caption: "y = |x² − 1|",
    xMin: -2.5,
    xMax: 2.5,
    yMin: -0.4,
    yMax: 3.2,
    curves: [
      {
        f: safe((x) => Math.abs(x * x - 1)),
        label: "y = |x² − 1|",
        color: "#0f6e56",
      },
      {
        f: safe((x) => x * x - 1),
        label: "y = x² − 1",
        color: "#b45309",
        dash: "5 4",
        width: 1.6,
      },
    ],
  },
  piecewise: {
    caption: "кусочная: x² (x<0) и 2−x (x≥0)",
    xMin: -2.5,
    xMax: 3,
    yMin: -0.5,
    yMax: 4,
    curves: [
      {
        f: (x) => (x < 0 ? x * x : null),
        label: "x², x < 0",
        color: "#0f6e56",
      },
      {
        f: (x) => (x >= 0 ? 2 - x : null),
        label: "2 − x, x ≥ 0",
        color: "#b45309",
      },
    ],
    points: [{ x: 0, y: 2, label: "(0;2)" }],
  },
  "transform-shift": {
    caption: "сдвиг: y = x² → y = (x − 1)² + 2",
    xMin: -2.5,
    xMax: 3.5,
    yMin: -0.5,
    yMax: 5,
    curves: [
      {
        f: safe((x) => x * x),
        label: "y = x²",
        color: "#b45309",
        dash: "5 4",
        width: 1.7,
      },
      {
        f: safe((x) => (x - 1) * (x - 1) + 2),
        label: "y = (x−1)² + 2",
        color: "#0f6e56",
      },
    ],
  },
  "transform-stretch": {
    caption: "растяжение: y = sin x и y = 2 sin(2x)",
    xMin: -2 * Math.PI,
    xMax: 2 * Math.PI,
    yMin: -2.5,
    yMax: 2.5,
    curves: [
      {
        f: safe((x) => Math.sin(x)),
        label: "y = sin x",
        color: "#b45309",
        dash: "5 4",
        width: 1.7,
      },
      {
        f: safe((x) => 2 * Math.sin(2 * x)),
        label: "y = 2 sin(2x)",
        color: "#0f6e56",
      },
    ],
  },
  "transform-reflect": {
    caption: "отражения: y = f(x), −f(x), f(−x)",
    xMin: -3,
    xMax: 3,
    yMin: -3.5,
    yMax: 3.5,
    curves: [
      {
        f: safe((x) => 0.35 * x * x + 0.4 * x),
        label: "y = f(x)",
        color: "#0f6e56",
      },
      {
        f: safe((x) => -(0.35 * x * x + 0.4 * x)),
        label: "y = −f(x)",
        color: "#b45309",
        dash: "5 4",
        width: 1.7,
      },
      {
        f: safe((x) => 0.35 * x * x - 0.4 * x),
        label: "y = f(−x)",
        color: "#1d4ed8",
        dash: "2 3",
        width: 1.7,
      },
    ],
  },
  "transform-abs": {
    caption: "модуль: y = f(x) и y = |f(x)|",
    xMin: -3,
    xMax: 3,
    yMin: -2.5,
    yMax: 3,
    curves: [
      {
        f: safe((x) => x * x - 2),
        label: "y = x² − 2",
        color: "#b45309",
        dash: "5 4",
        width: 1.7,
      },
      {
        f: safe((x) => Math.abs(x * x - 2)),
        label: "y = |x² − 2|",
        color: "#0f6e56",
      },
    ],
  },
};
