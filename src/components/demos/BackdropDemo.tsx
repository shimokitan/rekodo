import React, { useState } from "react";
import { Backdrop, Badge, Button } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const BACKDROP_CODE = `import { Backdrop, Badge } from "@rekodo/react";

export function BackdropExample() {
  return (
    <Backdrop pattern="grid" glow noise className="p-10 text-center">
      <Badge variant="primary">Studio Stage</Badge>
      <h3 className="mt-3 text-xl font-bold">Atmospheric Surface</h3>
      <p className="mt-1 text-sm text-zinc-500">
        Composable dots, grid, subtle noise, and radial glow.
      </p>
    </Backdrop>
  );
}`;

export function BackdropDemo() {
  const [pattern, setPattern] = useState<"dots" | "grid" | "none">("grid");
  const [glow, setGlow] = useState(true);
  const [noise, setNoise] = useState(true);
  const [scanlines, setScanlines] = useState(false);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Backdrop"
        description="Composable atmospheric container supporting dot/grid patterns, radial glow, film grain noise, and subtle scanlines."
        filename="backdrop-example.tsx"
        code={BACKDROP_CODE}
        minHeight={260}
        onReset={() => {
          setPattern("grid");
          setGlow(true);
          setNoise(true);
          setScanlines(false);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Pattern</span>
              <div className="inline-flex gap-1">
                {(["dots", "grid", "none"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPattern(p)}
                    className={`rounded-lg px-2 py-1 capitalize cursor-pointer ${
                      pattern === p
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setGlow((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                glow
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Glow: {glow ? "On" : "Off"}
            </button>
            <button
              type="button"
              onClick={() => setNoise((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                noise
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Noise: {noise ? "On" : "Off"}
            </button>
            <button
              type="button"
              onClick={() => setScanlines((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                scanlines
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              Scanlines: {scanlines ? "On" : "Off"}
            </button>
          </div>
        }
      >
        <Backdrop
          pattern={pattern}
          glow={glow}
          noise={noise}
          scanlines={scanlines}
          className="w-full max-w-lg p-10 text-center"
        >
          <Badge variant="primary">Studio Stage</Badge>
          <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Atmospheric Surface
          </h3>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Works cleanly in both light and dark themes with zero external CSS.
          </p>
          <div className="mt-5">
            <Button size="sm">Explore Stage</Button>
          </div>
        </Backdrop>
      </ComponentPreview>
    </div>
  );
}
