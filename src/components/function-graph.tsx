"use client";

import type { GraphPreset } from "@/data/function-graphs";

export type FunctionGraphProps = GraphPreset;

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function buildPath(
  f: (x: number) => number | null,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
  samples: number,
): string {
  const parts: string[] = [];
  let drawing = false;
  const pad = (yMax - yMin) * 0.35;

  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = f(x);
    if (y === null || !Number.isFinite(y) || y < yMin - pad || y > yMax + pad) {
      drawing = false;
      continue;
    }
    const px = toX(x);
    const py = toY(clamp(y, yMin - pad * 0.15, yMax + pad * 0.15));
    if (!drawing) {
      parts.push(`M ${px.toFixed(2)} ${py.toFixed(2)}`);
      drawing = true;
    } else {
      parts.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
  }
  return parts.join(" ");
}

export function FunctionGraph({
  caption,
  xMin = -4,
  xMax = 4,
  yMin = -3,
  yMax = 3,
  width = 420,
  height = 260,
  curves,
  asymptotes = [],
  points = [],
  samples = 220,
}: FunctionGraphProps) {
  const padL = 36;
  const padR = 18;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const axisX = toY(0);
  const axisY = toX(0);
  const showXAxis = yMin < 0 && yMax > 0;
  const showYAxis = xMin < 0 && xMax > 0;

  const colors = ["#0f6e56", "#b45309", "#1d4ed8", "#7c3aed"];

  return (
    <figure className="fn-graph">
      <svg
        className="fn-graph__svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={caption ?? "График функции"}
      >
        <rect
          x={padL}
          y={padT}
          width={plotW}
          height={plotH}
          className="fn-graph__plot"
        />

        {/* grid */}
        {Array.from({ length: Math.floor(xMax - xMin) + 1 }, (_, i) => {
          const x = Math.ceil(xMin) + i;
          if (x > xMax) return null;
          return (
            <line
              key={`gx-${x}`}
              x1={toX(x)}
              y1={padT}
              x2={toX(x)}
              y2={padT + plotH}
              className="fn-graph__grid"
            />
          );
        })}
        {Array.from({ length: Math.floor(yMax - yMin) + 1 }, (_, i) => {
          const y = Math.ceil(yMin) + i;
          if (y > yMax) return null;
          return (
            <line
              key={`gy-${y}`}
              x1={padL}
              y1={toY(y)}
              x2={padL + plotW}
              y2={toY(y)}
              className="fn-graph__grid"
            />
          );
        })}

        {asymptotes.map((a, i) => {
          if (a.kind === "v") {
            return (
              <line
                key={`as-${i}`}
                x1={toX(a.x)}
                y1={padT}
                x2={toX(a.x)}
                y2={padT + plotH}
                className="fn-graph__asymptote"
              />
            );
          }
          if (a.kind === "h") {
            return (
              <line
                key={`as-${i}`}
                x1={padL}
                y1={toY(a.y)}
                x2={padL + plotW}
                y2={toY(a.y)}
                className="fn-graph__asymptote"
              />
            );
          }
          const y1 = a.k * xMin + a.b;
          const y2 = a.k * xMax + a.b;
          return (
            <line
              key={`as-${i}`}
              x1={toX(xMin)}
              y1={toY(y1)}
              x2={toX(xMax)}
              y2={toY(y2)}
              className="fn-graph__asymptote"
            />
          );
        })}

        {showXAxis && (
          <line
            x1={padL}
            y1={axisX}
            x2={padL + plotW}
            y2={axisX}
            className="fn-graph__axis"
          />
        )}
        {showYAxis && (
          <line
            x1={axisY}
            y1={padT}
            x2={axisY}
            y2={padT + plotH}
            className="fn-graph__axis"
          />
        )}

        {/* axis arrows / labels */}
        <text x={padL + plotW - 4} y={showXAxis ? axisX - 6 : padT + 12} className="fn-graph__axis-label">
          x
        </text>
        <text x={showYAxis ? axisY + 8 : padL + 8} y={padT + 12} className="fn-graph__axis-label">
          y
        </text>

        {curves.map((curve, i) => {
          const d = buildPath(
            curve.f,
            xMin,
            xMax,
            yMin,
            yMax,
            toX,
            toY,
            samples,
          );
          if (!d) return null;
          return (
            <path
              key={`c-${i}`}
              d={d}
              fill="none"
              stroke={curve.color ?? colors[i % colors.length]}
              strokeWidth={curve.width ?? 2.4}
              strokeDasharray={curve.dash}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {points.map((p, i) => (
          <g key={`p-${i}`}>
            <circle
              cx={toX(p.x)}
              cy={toY(p.y)}
              r={3.5}
              className="fn-graph__point"
            />
            {p.label && (
              <text
                x={toX(p.x) + 6}
                y={toY(p.y) - 6}
                className="fn-graph__point-label"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}

        {/* legend */}
        {curves.some((c) => c.label) && (
          <g>
            {curves
              .filter((c) => c.label)
              .map((c, i) => (
                <g key={`leg-${i}`} transform={`translate(${padL + 8}, ${padT + 14 + i * 16})`}>
                  <line
                    x1={0}
                    y1={0}
                    x2={16}
                    y2={0}
                    stroke={c.color ?? colors[i % colors.length]}
                    strokeWidth={2.2}
                    strokeDasharray={c.dash}
                  />
                  <text x={22} y={4} className="fn-graph__legend">
                    {c.label}
                  </text>
                </g>
              ))}
          </g>
        )}
      </svg>
      {caption && <figcaption className="fn-graph__caption">{caption}</figcaption>}
    </figure>
  );
}
