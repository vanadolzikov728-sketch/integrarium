"use client";

import katex from "katex";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

type KatexFormulaProps = {
  latex: string;
  display?: boolean;
  className?: string;
};

export function KatexFormula({
  latex,
  display = false,
  className,
}: KatexFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        throwOnError: false,
        displayMode: display,
        strict: "ignore",
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={cn("katex-host inline-block max-w-full overflow-x-auto", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
