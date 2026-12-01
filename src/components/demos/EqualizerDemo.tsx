import React, { useState } from "react";
import { Equalizer, Button } from "@rekodo/react";
import { Play, Pause } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const VARIANTS_CODE = `import { Equalizer } from "@rekodo/react";

export function EqualizerVariants() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Equalizer isPlaying size="sm" bars={4} color="violet" />
      <Equalizer isPlaying size="default" bars={6} color="emerald" />
      <Equalizer isPlaying size="lg" bars={8} variant="vu" color="violet" />
    </div>
  );
}`;

export function EqualizerDemo() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [variant, setVariant] = useState<"bars" | "vu">("bars");
  const [color, setColor] = useState<"violet" | "emerald" | "rose" | "zinc">("violet");
  const [bars, setBars] = useState(7);

  const playgroundCode = `import { Equalizer } from "@rekodo/react";

export function Example() {
  return (
    <Equalizer
      isPlaying={${isPlaying}}
      variant="${variant}"
      color="${color}"
      bars={${bars}}
      size="lg"
    />
  );
}`;

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Interactive Equalizer"
        description="Lightweight CSS-animated frequency bars and VU-style meter for live audio states."
        filename="equalizer-playground.tsx"
        code={playgroundCode}
        minHeight={200}
        onReset={() => {
          setIsPlaying(true);
          setVariant("bars");
          setColor("violet");
          setBars(7);
        }}
        controls={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
            <Button size="sm" variant="outline" onClick={() => setIsPlaying((p) => !p)}>
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Variant</span>
              <div className="inline-flex gap-1">
                {(["bars", "vu"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] uppercase cursor-pointer ${
                      variant === v
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Color</span>
              <div className="inline-flex gap-1">
                {(["violet", "emerald", "rose", "zinc"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`rounded-lg px-2 py-1 capitalize cursor-pointer ${
                      color === c
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Bars</span>
              <div className="inline-flex gap-1">
                {[4, 7, 12].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBars(b)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] cursor-pointer ${
                      bars === b
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <Equalizer isPlaying={isPlaying} variant={variant} color={color} bars={bars} size="lg" />
      </ComponentPreview>

      <ComponentPreview
        id="variants"
        title="Sizes & VU Meter"
        description="Compact indicators for Tracklist rows or framed VU meters for hi-fi decks."
        filename="equalizer-variants.tsx"
        code={VARIANTS_CODE}
        minHeight={180}
      >
        <div className="flex flex-wrap items-center justify-center gap-8">
          <Equalizer isPlaying size="sm" bars={4} color="violet" />
          <Equalizer isPlaying size="default" bars={6} color="emerald" />
          <Equalizer isPlaying size="lg" bars={8} variant="vu" color="violet" />
        </div>
      </ComponentPreview>
    </div>
  );
}
