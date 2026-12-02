import React, { useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Eye,
  Grid2x2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { CodeBlock } from "./CodeBlock";

type ViewMode = "preview" | "code";
type CanvasBackdrop = "dots" | "grid" | "clean";

interface ComponentPreviewProps {
  id?: string;
  title?: string;
  description?: string;
  code: string;
  filename?: string;
  children: React.ReactNode;
  controls?: React.ReactNode;
  defaultBackdrop?: CanvasBackdrop;
  align?: "center" | "start" | "stretch";
  minHeight?: number;
  onReset?: () => void;
  badge?: string;
}

export function ComponentPreview({
  id,
  title,
  description,
  code,
  filename,
  children,
  controls,
  defaultBackdrop = "dots",
  align = "center",
  minHeight = 220,
  onReset,
  badge,
}: ComponentPreviewProps) {
  const [mode, setMode] = useState<ViewMode>("preview");
  const [backdrop, setBackdrop] = useState<CanvasBackdrop>(defaultBackdrop);
  const [copied, setCopied] = useState(false);
  const [remountKey, setRemountKey] = useState(0);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code.replace(/^\n+|\n+$/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    setRemountKey((k) => k + 1);
    onReset?.();
  };

  const cycleBackdrop = () => {
    setBackdrop((prev) =>
      prev === "dots" ? "grid" : prev === "grid" ? "clean" : "dots"
    );
  };

  const backdropClass =
    backdrop === "dots"
      ? "rkd-dot-canvas"
      : backdrop === "grid"
      ? "rkd-cyber-grid"
      : "";

  const alignClass =
    align === "center"
      ? "items-center justify-center"
      : align === "start"
      ? "items-start justify-start"
      : "items-stretch justify-center";

  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      {/* Optional Section Heading */}
      {(title || description) && (
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {title && (
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {title}
                </h2>
                {badge && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                    <Sparkles className="h-2.5 w-2.5" />
                    {badge}
                  </span>
                )}
              </div>
            )}
            {description && (
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Unified Studio Frame */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-zinc-950/95 md:bg-white/80 md:dark:bg-zinc-950/70 shadow-sm shadow-zinc-950/[0.03] dark:shadow-none md:backdrop-blur-xl transition-colors">
        {/* Top Studio Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-900/45 px-3 py-2 sm:px-4">
          {/* Segmented View Tabs */}
          <div
            role="tablist"
            aria-label="Component view mode"
            className="inline-flex items-center rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-950/90 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "preview"}
              onClick={() => setMode("preview")}
              className={`inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                mode === "preview"
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "code"}
              onClick={() => setMode("code")}
              className={`inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                mode === "code"
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Code
            </button>
          </div>

          {/* Right Toolbar Actions */}
          <div className="flex items-center gap-1.5">
            {filename && (
              <span className="hidden sm:inline-block mr-1 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                {filename}
              </span>
            )}

            {mode === "preview" && (
              <button
                type="button"
                onClick={cycleBackdrop}
                title={`Canvas background: ${backdrop}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-transparent px-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-white dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all cursor-pointer"
              >
                <Grid2x2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline capitalize">{backdrop}</span>
              </button>
            )}

            {onReset && mode === "preview" && (
              <button
                type="button"
                onClick={handleReset}
                title="Reset preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-500 dark:text-zinc-400 hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-white dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/40 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Studio Body */}
        {mode === "preview" ? (
          <div>
            <div
              key={remountKey}
              className={`relative flex p-6 sm:p-10 ${alignClass} ${backdropClass}`}
              style={{ minHeight: `${minHeight}px` }}
            >
              {/* Subtle radial glow behind component stage */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.09),transparent_68%)]" />
              <div className="relative z-10 w-full flex flex-col items-center justify-center">
                {children}
              </div>
            </div>

            {controls && (
              <div className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-900/40 px-4 py-3.5 sm:px-6">
                {controls}
              </div>
            )}
          </div>
        ) : (
          <CodeBlock code={code} language="tsx" embedded hideCopy showLineNumbers collapsible />
        )}
      </div>
    </section>
  );
}
