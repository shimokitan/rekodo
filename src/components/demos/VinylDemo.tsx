import React, { useState } from "react";
import { Vinyl } from "@rekodo/react";
import { Play, Pause } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

export function VinylDemo() {
  const [isSpinning, setIsSpinning] = useState(true);
  const [size, setSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("md");
  const [showTonearm, setShowTonearm] = useState(true);
  const [hasCover, setHasCover] = useState(true);

  const liveCode = `import { Vinyl } from "@rekodo/react";

export function VinylShowcase() {
  return (
    <Vinyl
      size="${size}"
      isSpinning={${isSpinning}}
      showTonearm={${showTonearm}}${hasCover ? '\n      cover="/album-art.jpg"' : ""}
    />
  );
}`;

  const reset = () => {
    setIsSpinning(true);
    setSize("md");
    setShowTonearm(true);
    setHasCover(true);
  };

  return (
    <ComponentPreview
      id="sandbox"
      title="Interactive Turntable Sandbox"
      description="Toggle spin playback, mechanical tonearm, and disc diameter — the generated code updates live."
      filename="vinyl-sandbox.tsx"
      code={liveCode}
      minHeight={320}
      onReset={reset}
      controls={
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSpinning((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-all cursor-pointer ${
                isSpinning
                  ? "bg-violet-600 text-white shadow-xs"
                  : "bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              {isSpinning ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Spinning
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Paused
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowTonearm((prev) => !prev)}
              className={`rounded-lg border px-3 py-1.5 font-medium transition-all cursor-pointer ${
                showTonearm
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
              }`}
            >
              Tonearm: {showTonearm ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() => setHasCover((prev) => !prev)}
              className={`rounded-lg border px-3 py-1.5 font-medium transition-all cursor-pointer ${
                hasCover
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
              }`}
            >
              Artwork: {hasCover ? "On" : "Off"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Size
            </span>
            <div className="inline-flex gap-1">
              {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium uppercase transition-all cursor-pointer ${
                    size === s
                      ? "bg-violet-600 text-white shadow-xs"
                      : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <div className="flex items-center justify-center py-4">
        <Vinyl
          size={size}
          isSpinning={isSpinning}
          showTonearm={showTonearm}
          cover={hasCover ? "/album-art.jpg" : undefined}
        />
      </div>
    </ComponentPreview>
  );
}
