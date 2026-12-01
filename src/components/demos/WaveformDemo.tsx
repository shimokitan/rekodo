import React, { useState, useEffect } from "react";
import { Waveform, Button, type WaveformAccent, type WaveformVariant } from "@rekodo/react";
import { Play, Pause } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const CURVE_CODE = `import { useState } from "react";
import { Waveform } from "@rekodo/react";

export function FluidWaveform() {
  const [progress, setProgress] = useState(0.48);

  return (
    <Waveform
      variant="curve"
      accent="violet"
      glow
      progress={progress}
      onSeek={setProgress}
      duration={264}
      showTime
    />
  );
}`;

const MIRROR_CODE = `import { useState } from "react";
import { Waveform } from "@rekodo/react";

export function MirrorWaveform() {
  const [progress, setProgress] = useState(0.42);

  return (
    <Waveform
      variant="mirror"
      accent="rose"
      progress={progress}
      onSeek={setProgress}
      duration={238}
      showTime
    />
  );
}`;

export function WaveformDemo() {
  const [progress, setProgress] = useState(0.36);
  const [isPlaying, setIsPlaying] = useState(false);
  const [variant, setVariant] = useState<WaveformVariant>("curve");
  const [accent, setAccent] = useState<WaveformAccent>("violet");
  const [glow, setGlow] = useState(true);
  const [showNeedle, setShowNeedle] = useState(true);
  const [curveProgress, setCurveProgress] = useState(0.48);
  const [mirrorProgress, setMirrorProgress] = useState(0.42);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 1 ? 0 : Math.min(1, p + 0.01)));
    }, 120);
    return () => clearInterval(id);
  }, [isPlaying]);

  const playgroundCode = `import { useState } from "react";
import { Waveform } from "@rekodo/react";

export function Example() {
  const [progress, setProgress] = useState(${progress.toFixed(2)});

  return (
    <Waveform
      variant="${variant}"
      accent="${accent}"${glow ? "\n      glow" : ""}${!showNeedle ? "\n      showNeedle={false}" : ""}
      progress={progress}
      onSeek={setProgress}
      duration={245}
      showTime
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Waveform Scrubber"
        description="Fluid or bar audio scrubber with pointer dragging, playhead needle, vintage glow, and timestamp tooltip."
        filename="waveform-playground.tsx"
        code={playgroundCode}
        minHeight={220}
        onReset={() => {
          setProgress(0.36);
          setIsPlaying(false);
          setVariant("curve");
          setAccent("violet");
          setGlow(true);
          setShowNeedle(true);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Variant
              </span>
              <div className="inline-flex gap-1">
                {(["curve", "bars", "mirror", "steps"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer transition-colors ${
                      variant === v
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:text-white"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Accent
              </span>
              <div className="inline-flex gap-1">
                {(["violet", "rose", "emerald", "amber", "zinc"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAccent(a)}
                    className={`rounded-lg px-2 py-1 font-medium capitalize cursor-pointer transition-colors ${
                      accent === a
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:text-white"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGlow((g) => !g)}
                className={`rounded-lg px-2 py-1 font-medium cursor-pointer transition-colors ${
                  glow
                    ? "bg-violet-600/30 text-violet-300 border border-violet-500/40"
                    : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-400"
                }`}
              >
                Glow: {glow ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowNeedle((n) => !n)}
                className={`rounded-lg px-2 py-1 font-medium cursor-pointer transition-colors ${
                  showNeedle
                    ? "bg-violet-600/30 text-violet-300 border border-violet-500/40"
                    : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-400"
                }`}
              >
                Needle: {showNeedle ? "ON" : "OFF"}
              </button>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsPlaying((p) => !p)}
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "Pause" : "Simulate Play"}
            </Button>
          </div>
        }
      >
        <div className="w-full max-w-xl pt-4">
          <Waveform
            variant={variant}
            accent={accent}
            glow={glow}
            showNeedle={showNeedle}
            progress={progress}
            onSeek={setProgress}
            duration={245}
            showTime
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="curve"
        title="Fluid Spline Curve"
        description="Continuous Bezier vector wave with gradient fill and playhead needle."
        filename="waveform-curve.tsx"
        code={CURVE_CODE}
        minHeight={180}
      >
        <div className="w-full max-w-xl pt-4">
          <Waveform
            variant="curve"
            accent="violet"
            glow
            progress={curveProgress}
            onSeek={setCurveProgress}
            duration={264}
            showTime
          />
        </div>
      </ComponentPreview>

      <ComponentPreview
        id="mirror"
        title="Mirrored Reflection"
        description="SoundCloud-style upper and dimmed lower waveform reflection."
        filename="waveform-mirror.tsx"
        code={MIRROR_CODE}
        minHeight={180}
      >
        <div className="w-full max-w-xl pt-4">
          <Waveform
            variant="mirror"
            accent="rose"
            progress={mirrorProgress}
            onSeek={setMirrorProgress}
            duration={238}
            showTime
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
