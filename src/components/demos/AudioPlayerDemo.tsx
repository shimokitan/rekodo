import React, { useState } from "react";
import {
  AudioPlayer,
  Button,
  type AudioPlayerSpawnPosition,
} from "@rekodo/react";
import { Sparkles } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

type StaticVariant = "inline" | "square" | "compact";
type NamedSpawn = Exclude<AudioPlayerSpawnPosition, { x: number; y: number }>;

const DEMO_TRACK = {
  title: "Midnight Groove",
  artist: "Shimokita Sessions",
  format: "FLAC",
  bitrate: "320 KBPS",
  cover: "/album-art.jpg",
};

const SQUARE_CODE = `import { AudioPlayer } from "@rekodo/react";

export function SquarePlayerExample() {
  return (
    <AudioPlayer
      variant="square"
      track={{
        title: "Midnight Groove",
        artist: "Shimokita Sessions",
        format: "FLAC",
        bitrate: "320 KBPS",
        cover: "/album-art.jpg",
      }}
    />
  );
}`;

const COMPACT_CODE = `import { AudioPlayer } from "@rekodo/react";

export function CompactPlayerExample() {
  return (
    <AudioPlayer
      variant="compact"
      track={{
        title: "Midnight Groove",
        artist: "Shimokita Sessions",
        format: "FLAC",
        bitrate: "320 KBPS",
        cover: "/album-art.jpg",
      }}
    />
  );
}`;

export function AudioPlayerDemo() {
  const [variant, setVariant] = useState<StaticVariant>("inline");
  const [showTonearm, setShowTonearm] = useState(true);
  const [showFloating, setShowFloating] = useState(false);
  const [spawnPosition, setSpawnPosition] = useState<NamedSpawn>("bottom-center");
  const [floatingExpanded, setFloatingExpanded] = useState(true);
  const [floatingTonearm, setFloatingTonearm] = useState(true);

  const handleVariantChange = (next: StaticVariant) => {
    setVariant(next);
    setShowTonearm(next === "inline");
  };

  const playgroundCode = `import { AudioPlayer } from "@rekodo/react";

export function AudioPlayerExample() {
  return (
    <AudioPlayer
      variant="${variant}"
      showTonearm={${showTonearm}}
      track={{
        title: "Midnight Groove",
        artist: "Shimokita Sessions",
        format: "FLAC",
        bitrate: "320 KBPS",
        cover: "/album-art.jpg",
      }}
    />
  );
}`;

  const floatingCode = `import { AudioPlayer } from "@rekodo/react";

export function FloatingPlayerExample() {
  return (
    <AudioPlayer
      variant="floating"
      spawnPosition="${spawnPosition}"
      defaultExpanded={${floatingExpanded}}
      showTonearm={${floatingTonearm}}
      track={{
        title: "Midnight Groove",
        artist: "Shimokita Sessions",
        format: "FLAC",
        bitrate: "320 KBPS",
        cover: "/album-art.jpg",
      }}
    />
  );
}`;

  return (
    <div className="space-y-10">
      {/* Interactive Layout Playground */}
      <ComponentPreview
        id="playground"
        title="Interactive Playground"
        description="Same full hi-fi controls across every layout — switch between inline, square, and compact."
        filename={`audio-player-${variant}.tsx`}
        code={playgroundCode}
        minHeight={variant === "square" ? 420 : 220}
        onReset={() => {
          setVariant("inline");
          setShowTonearm(true);
        }}
        controls={
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Variant
                </span>
                <div className="inline-flex gap-1">
                  {(["inline", "square", "compact"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => handleVariantChange(v)}
                      className={`rounded-lg px-2.5 py-1 font-medium capitalize transition-all cursor-pointer ${
                        variant === v
                          ? "bg-violet-600 text-white shadow-xs"
                          : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowTonearm((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  showTonearm
                    ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}
              >
                Tonearm: {showTonearm ? "On" : "Off"}
              </button>
            </div>

            <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
              Transport • Repeat • Shuffle • Scrubber • Format
            </span>
          </div>
        }
      >
        <div
          className={
            variant === "square"
              ? "flex justify-center w-full"
              : "w-full max-w-2xl"
          }
        >
          <AudioPlayer variant={variant} showTonearm={showTonearm} track={DEMO_TRACK} />
        </div>
      </ComponentPreview>

      {/* Square Turntable Card */}
      <ComponentPreview
        id="square"
        title="Square Record-Sleeve Card"
        description="Compact square hi-fi deck tailored for sidebars, album grids, and profile cards."
        filename="audio-player-square.tsx"
        code={SQUARE_CODE}
        minHeight={420}
      >
        <AudioPlayer variant="square" track={DEMO_TRACK} />
      </ComponentPreview>

      {/* Compact Strip */}
      <ComponentPreview
        id="compact"
        title="Compact Strip"
        description="Low-profile audio bar with spinning mini disc, scrubber, and transport."
        filename="audio-player-compact.tsx"
        code={COMPACT_CODE}
        minHeight={160}
      >
        <div className="w-full max-w-2xl">
          <AudioPlayer variant="compact" track={DEMO_TRACK} />
        </div>
      </ComponentPreview>

      {/* Draggable Floating Dock */}
      <ComponentPreview
        id="floating"
        title="Draggable Floating Dock"
        description="Shares the exact same hi-fi deck features as inline, with drag-and-drop positioning, minimize-to-disc, and configurable spawn."
        filename="audio-player-floating.tsx"
        code={floatingCode}
        minHeight={180}
        controls={
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Spawn
              </span>
              <div className="inline-flex flex-wrap gap-1">
                {(
                  [
                    "bottom-center",
                    "bottom-left",
                    "bottom-right",
                    "top-right",
                    "center",
                  ] as const
                ).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setSpawnPosition(pos)}
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                      spawnPosition === pos
                        ? "bg-violet-600 text-white shadow-xs"
                        : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFloatingTonearm((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  floatingTonearm
                    ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}
              >
                Tonearm: {floatingTonearm ? "On" : "Off"}
              </button>

              <button
                type="button"
                onClick={() => setFloatingExpanded((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  floatingExpanded
                    ? "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}
              >
                Start Expanded: {floatingExpanded ? "On" : "Off"}
              </button>
            </div>
          </div>
        }
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 px-3 py-1 text-xs text-zinc-600 dark:text-zinc-400">
            <span>
              Spawns at <code className="font-mono text-violet-600 dark:text-violet-400">{spawnPosition}</code>
            </span>
          </div>

          <Button
            onClick={() => setShowFloating((prev) => !prev)}
            variant={showFloating ? "secondary" : "default"}
          >
            <Sparkles className="h-4 w-4" />
            {showFloating ? "Close Floating Player" : "Launch Floating Player"}
          </Button>
        </div>
      </ComponentPreview>

      {showFloating && (
        <AudioPlayer
          key={`${spawnPosition}-${floatingExpanded}`}
          variant="floating"
          spawnPosition={spawnPosition}
          defaultExpanded={floatingExpanded}
          showTonearm={floatingTonearm}
          onClose={() => setShowFloating(false)}
          track={DEMO_TRACK}
        />
      )}
    </div>
  );
}
