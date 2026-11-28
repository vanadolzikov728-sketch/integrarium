"use client";

import { useId } from "react";
import type { GraphPreset } from "@/data/function-graphs";

export type FunctionGraphProps = GraphPreset;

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
  let prev: { x: number; y: number } | null = null;

  const inView = (y: number) => y >= yMin && y <= yMax;

  const edgePoint = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
  ): { x: number; y: number } | null => {
    // Find intersection with horizontal plot edges between two samples.
    const crossings: { x: number; y: number; t: number }[] = [];
    for (const edge of [yMin, yMax]) {
      if ((y0 - edge) * (y1 - edge) <= 0 && y0 !== y1) {
        const t = (edge - y0) / (y1 - y0);
        if (t >= 0 && t <= 1) {
          crossings.push({ x: x0 + t * (x1 - x0), y: edge, t });
        }
      }
    }
    if (!crossings.length) return null;
    crossings.sort((a, b) => a.t - b.t);
    return crossings[0] ?? null;
  };

  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = f(x);
    const valid = y !== null && Number.isFinite(y);

    if (!valid || !inView(y as number)) {
      if (drawing && prev && valid) {
        const hit = edgePoint(prev.x, prev.y, x, y as number);
        if (hit) {
          parts.push(`L ${toX(hit.x).toFixed(2)} ${toY(hit.y).toFixed(2)}`);
        }
      }
      drawing = false;
      prev = valid ? { x, y: y as number } : null;
      continue;
    }

    const px = toX(x);
    const py = toY(y as number);

    if (!drawing) {
      if (prev && !inView(prev.y)) {
        const hit = edgePoint(prev.x, prev.y, x, y as number);
        if (hit) {
          parts.push(`M ${toX(hit.x).toFixed(2)} ${toY(hit.y).toFixed(2)}`);
          parts.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
        } else {
          parts.push(`M ${px.toFixed(2)} ${py.toFixed(2)}`);
        }
      } else {
        parts.push(`M ${px.toFixed(2)} ${py.toFixed(2)}`);
      }
      drawing = true;
    } else {
      parts.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    prev = { x, y: y as number };
  }
  return parts.join(" ");
}

function labelOffset(
  x: number,
  y: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
): { dx: number; dy: number; anchor: "start" | "end" | "middle" } {
  const nearRight = x > (xMin + xMax) / 2;
  const nearTop = y > (yMin + yMax) / 2;
  return {
    dx: nearRight ? -8 : 8,
    dy: nearTop ? 14 : -8,
    anchor: nearRight ? "end" : "start",
  };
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
  samples = 280,
}: FunctionGraphProps) {
  const clipId = useId().replace(/:/g, "");
  const padL = 36;
  const padR = 18;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const axisX = toY(0);
  const axisY = toX(0);
  const showXAxis = yMin < 0 && yMax > 0;
  const showYAxis = xMin < 0 && xMax > 0;

  const colors = ["#0f6e56", "#b45309", "#1d4ed8", "#7c3aed"];
  const legendItems = curves.filter((c) => c.label);

  return (
    <figure className="fn-graph">
      <svg
        className="fn-graph__svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={caption ?? "График функции"}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={padL} y={padT} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        <rect
          x={padL}
          y={padT}
          width={plotW}
          height={plotH}
          className="fn-graph__plot"
        />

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

        <g clipPath={`url(#${clipId})`}>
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
        </g>

        <text
          x={padL + plotW - 4}
          y={showXAxis ? Math.min(axisX - 6, padT + plotH - 4) : padT + 12}
          className="fn-graph__axis-label"
        >
          x
        </text>
        <text
          x={showYAxis ? axisY + 8 : padL + 8}
          y={padT + 12}
          className="fn-graph__axis-label"
        >
          y
        </text>

        {points.map((p, i) => {
          const off = labelOffset(p.x, p.y, xMin, xMax, yMin, yMax);
          return (
            <g key={`p-${i}`}>
              <circle
                cx={toX(p.x)}
                cy={toY(p.y)}
                r={3.5}
                className="fn-graph__point"
              />
              {p.label && (
                <text
                  x={toX(p.x) + off.dx}
                  y={toY(p.y) + off.dy}
                  textAnchor={off.anchor}
                  className="fn-graph__point-label"
                >
                  {p.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {(legendItems.length > 0 || caption) && (
        <div className="fn-graph__meta">
          {legendItems.length > 0 && (
            <ul className="fn-graph__legend-list">
              {legendItems.map((c, i) => (
                <li key={`${c.label}-${i}`}>
                  <span
                    className="fn-graph__swatch"
                    style={{
                      background: c.dash
                        ? "transparent"
                        : (c.color ?? colors[i % colors.length]),
                      borderColor: c.color ?? colors[i % colors.length],
                      borderStyle: c.dash ? "dashed" : "solid",
                    }}
                  />
                  {c.label}
                </li>
              ))}
            </ul>
          )}
          {caption && <figcaption className="fn-graph__caption">{caption}</figcaption>}
        </div>
      )}
    </figure>
  );
}
